/**
 * Visita as páginas principais em 390, 768 e 1440 e lista elementos
 * cujo texto passa da caixa (scrollWidth > clientWidth).
 *
 * Uso: node scripts/check-overflow.mjs [baseUrl]
 * O Chrome precisa estar instalado. Sobe um headless se a porta 9222 estiver livre.
 */
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const base = process.argv[2] || "http://127.0.0.1:3000";
const pages = ["/", "/contato", "/metodologia", "/plataforma", "/solucoes", "/casos", "/conteudos", "/assessment"];
const widths = [390, 768, 1440];

const chromeBins = [
  "google-chrome",
  "google-chrome-stable",
  "chromium",
  "chromium-browser",
];

async function launchChrome() {
  const existing = await fetch("http://127.0.0.1:9222/json/version").then((r) => r.json()).catch(() => null);
  if (existing?.webSocketDebuggerUrl) return { ws: existing.webSocketDebuggerUrl, owned: false };

  let bin = process.env.CHROME_PATH;
  if (!bin) {
    for (const name of chromeBins) {
      const found = await new Promise((resolve) => {
        const p = spawn("which", [name]);
        let out = "";
        p.stdout.on("data", (d) => (out += d));
        p.on("close", (code) => resolve(code === 0 ? out.trim() : ""));
      });
      if (found) {
        bin = found;
        break;
      }
    }
  }
  if (!bin) throw new Error("Chrome não encontrado");

  const proc = spawn(bin, [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--remote-debugging-port=9222",
    "--user-data-dir=/tmp/chrome-overflow",
    "about:blank",
  ], { stdio: "ignore" });

  for (let i = 0; i < 40; i++) {
    await delay(150);
    const info = await fetch("http://127.0.0.1:9222/json/version").then((r) => r.json()).catch(() => null);
    if (info?.webSocketDebuggerUrl) return { ws: info.webSocketDebuggerUrl, owned: true, proc };
  }
  proc.kill();
  throw new Error("Chrome não abriu a porta 9222");
}

function cdp(ws) {
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  });
  return (method, params = {}) =>
    new Promise((resolve, reject) => {
      const msgId = ++id;
      pending.set(msgId, { resolve, reject });
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
}

const probe = `(() => {
  const skip = (el) => {
    if (!el || el.nodeType !== 1) return true;
    if (el.closest("[data-marquee], [data-allow-overflow], script, style, svg, noscript")) return true;
    const s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden") return true;
    if (el.clientWidth < 2 || el.clientHeight < 2) return true;
    return false;
  };
  const hits = [];
  const nodes = document.querySelectorAll("h1,h2,h3,h4,p,a,button,label,li,span,input,textarea,select,div");
  for (const el of nodes) {
    if (skip(el)) continue;
    const overflow = el.scrollWidth - el.clientWidth;
    if (overflow <= 2) continue;
    const text = (el.innerText || el.getAttribute("aria-label") || "").replace(/\\s+/g, " ").trim().slice(0, 80);
    if (!text) continue;
    const s = getComputedStyle(el);
    if (s.textOverflow === "ellipsis") continue;
    if (s.overflowX === "hidden" || s.overflowX === "clip" || s.overflowX === "scroll" || s.overflowX === "auto") continue;
    if ([...el.children].some((c) => getComputedStyle(c).position === "absolute" || getComputedStyle(c).position === "fixed")) continue;
    if ([...el.querySelectorAll("*")].some((c) => c !== el && c.scrollWidth > c.clientWidth + 2 && !c.closest("[data-marquee]"))) continue;
    const tag = el.tagName.toLowerCase();
    const cls = (el.className && el.className.baseVal === undefined ? String(el.className) : "").slice(0, 120);
    hits.push({ tag, cls, text, overflow, w: el.clientWidth, sw: el.scrollWidth });
  }
  const page = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  return { hits: hits.slice(0, 40), page };
})()`;

async function main() {
  const chrome = await launchChrome();
  const browser = new WebSocket(chrome.ws);
  await new Promise((resolve, reject) => {
    browser.addEventListener("open", resolve);
    browser.addEventListener("error", reject);
  });
  const send = cdp(browser);
  await send("Target.createTarget", { url: "about:blank" });
  await delay(200);
  const tabs = await fetch("http://127.0.0.1:9222/json/list").then((r) => r.json());
  const page = tabs.find((p) => p.type === "page" && p.webSocketDebuggerUrl);
  if (!page) throw new Error("Aba do Chrome não encontrada");
  browser.close();
  const tab = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    tab.addEventListener("open", resolve);
    tab.addEventListener("error", reject);
  });
  const call = cdp(tab);

  await call("Page.enable");
  await call("Runtime.enable");
  await call("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await call("Page.addScriptToEvaluateOnNewDocument", {
    source: "try{sessionStorage.setItem('polaris-intro','1')}catch(e){}",
  });

  const problems = [];
  for (const width of widths) {
    await call("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    for (const path of pages) {
      await call("Page.navigate", { url: base.replace(/\/$/, "") + path });
      await call("Runtime.evaluate", {
        expression: "new Promise((r)=>document.readyState==='complete'?r():addEventListener('load',()=>r(),{once:true}))",
        awaitPromise: true,
      });
      await call("Runtime.evaluate", {
        expression: "document.fonts && document.fonts.ready ? document.fonts.ready : 1",
        awaitPromise: true,
      });
      await delay(400);
      const result = await call("Runtime.evaluate", { expression: probe, returnByValue: true });
      const value = result.result?.value;
      if (!value) continue;
      if (value.page > 8) {
        problems.push({ width, path, text: "(página)", overflow: value.page, cls: "documentElement" });
      }
      for (const hit of value.hits) {
        problems.push({ width, path, ...hit });
      }
    }
  }

  tab.close();
  if (chrome.owned) chrome.proc.kill();

  if (!problems.length) {
    console.log("OK: nenhum texto estourando a caixa.");
    return;
  }
  console.log(`Encontrados ${problems.length} estouro(s):`);
  for (const p of problems) {
    console.log(`- ${p.width}px ${p.path} +${p.overflow}px <${p.tag || "doc"}> ${p.text} | ${p.cls}`);
  }
  process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
