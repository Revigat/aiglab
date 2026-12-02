"use client";

/**
 * GSAP entra depois do primeiro paint, em chunks separados (núcleo, ScrollTrigger,
 * SplitText, DrawSVG). O bundle inicial não espera esses plugins para pintar o texto.
 */

type GsapCore = typeof import("gsap").gsap;

let gsapPromise: Promise<GsapCore> | null = null;
let scrollPromise: Promise<{
  gsap: GsapCore;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
}> | null = null;
let splitPromise: Promise<{
  gsap: GsapCore;
  SplitText: typeof import("gsap/SplitText").SplitText;
}> | null = null;
let drawPromise: Promise<{
  gsap: GsapCore;
  DrawSVGPlugin: typeof import("gsap/DrawSVGPlugin").DrawSVGPlugin;
}> | null = null;

export function loadGsap() {
  gsapPromise ??= import("gsap").then((mod) => mod.gsap);
  return gsapPromise;
}

export function loadScrollTrigger() {
  scrollPromise ??= Promise.all([loadGsap(), import("gsap/ScrollTrigger")]).then(([gsap, mod]) => {
    gsap.registerPlugin(mod.ScrollTrigger);
    return { gsap, ScrollTrigger: mod.ScrollTrigger };
  });
  return scrollPromise;
}

export function loadSplitText() {
  splitPromise ??= Promise.all([loadGsap(), import("gsap/SplitText")]).then(([gsap, mod]) => {
    gsap.registerPlugin(mod.SplitText);
    return { gsap, SplitText: mod.SplitText };
  });
  return splitPromise;
}

export function loadDrawSVG() {
  drawPromise ??= Promise.all([loadScrollTrigger(), import("gsap/DrawSVGPlugin")]).then(
    ([{ gsap }, mod]) => {
      gsap.registerPlugin(mod.DrawSVGPlugin);
      return { gsap, DrawSVGPlugin: mod.DrawSVGPlugin };
    },
  );
  return drawPromise;
}

/** Roda depois do primeiro frame, no idle, para não competir com o LCP. */
export function scheduleAfterPaint(run: () => void) {
  let cancelled = false;
  let idle = 0;
  let timer = 0;
  let raf2 = 0;
  const raf1 = requestAnimationFrame(() => {
    raf2 = requestAnimationFrame(() => {
      if (cancelled) return;
      if (typeof requestIdleCallback === "function") {
        idle = requestIdleCallback(
          () => {
            if (!cancelled) run();
          },
          { timeout: 1200 },
        );
      } else {
        timer = window.setTimeout(() => {
          if (!cancelled) run();
        }, 1);
      }
    });
  });
  return () => {
    cancelled = true;
    cancelAnimationFrame(raf1);
    cancelAnimationFrame(raf2);
    if (idle && typeof cancelIdleCallback === "function") cancelIdleCallback(idle);
    clearTimeout(timer);
  };
}
