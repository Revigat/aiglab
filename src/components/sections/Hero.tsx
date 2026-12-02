"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ctas } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ControlCenter } from "@/components/mockups/ControlCenter";
import { NetworkCanvas } from "@/components/ui/NetworkCanvas";
import { LogoMark, Wordmark } from "@/components/layout/Logo";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

const INTRO_KEY = "aig-intro";
const method = ["Identificar", "Avaliar", "Controlar", "Monitorar", "Evidenciar", "Melhorar"];

function markVisit() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* armazenamento indisponível: a intro só não repete nesta carga */
  }
}

function revealIntro() {
  document.documentElement.classList.remove("intro-pending");
  document.documentElement.classList.add("intro-done");
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const skipRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [live, setLive] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const show = () => {
        gsap.set(el.querySelectorAll("[data-intro]"), {
          autoAlpha: 1,
          y: 0,
          yPercent: 0,
          scale: 1,
          clearProps: "opacity,visibility,transform",
        });
        revealIntro();
        setLive(false);
      };

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let seen = false;
      try {
        seen = sessionStorage.getItem(INTRO_KEY) === "1";
      } catch {
        seen = true;
      }
      const pending = document.documentElement.classList.contains("intro-pending");
      if (reduced || seen || !pending) {
        show();
        return;
      }

      setLive(true);

      const finish = () => {
        markVisit();
        revealIntro();
        setLive(false);
      };

      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") skip();
      };
      const skip = () => {
        skipRef.current = true;
        markVisit();
        if (tlRef.current) {
          tlRef.current.progress(1);
          tlRef.current.kill();
        }
        show();
      };
      window.addEventListener("keydown", onKey);

      const run = () => {
        if (skipRef.current) {
          show();
          return;
        }
        const title = el.querySelector<HTMLElement>("[data-intro='title']");
        if (!title) {
          show();
          return;
        }
        const split = SplitText.create(title, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          aria: "auto",
          reduceWhiteSpace: true,
          onSplit(self) {
            self.lines.forEach((line) => {
              const maskEl = line.parentElement;
              if (maskEl && maskEl !== title) maskEl.classList.add("split-mask");
            });
            title.classList.add("is-ready");
            const tl = gsap.timeline({ onComplete: finish });
            tlRef.current = tl;
            tl.fromTo("[data-intro='mark']", { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.36, ease: "power3.out" }, 0)
              .set(title, { autoAlpha: 1 }, 0.12)
              .from(self.lines, { yPercent: 110, duration: 0.5, ease: "power3.out", stagger: 0.06 }, 0.12)
              .fromTo("[data-intro='sub']", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.38, ease: "power3.out" }, 0.4)
              .set("[data-intro='cta']", { autoAlpha: 1 }, 0.52)
              .fromTo("[data-intro='cta'] > *", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.06, ease: "power3.out" }, 0.52)
              .fromTo("[data-intro='method']", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.32, ease: "power3.out" }, 0.66)
              .fromTo("[data-intro='net']", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7, ease: "power1.out" }, 0.16)
              .set("[data-intro='mock']", { autoAlpha: 1 }, 0.68)
              .fromTo("[data-intro='mock']", { scale: 0.94, y: 22 }, { scale: 1, y: 0, duration: 0.62, ease: "power3.out" }, 0.68)
              .fromTo("[data-intro='panel']", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.36, stagger: 0.05, ease: "power2.out" }, 0.82);
            if (tl.duration() > 1.45) tl.timeScale(tl.duration() / 1.45);
        if (skipRef.current) {
          tl.progress(1);
          tl.kill();
          show();
        }
            return tl;
          },
        });
        return () => split.revert();
      };

      let cancelSplit: (() => void) | void;
      const start = () => {
        if (skipRef.current) {
          show();
          return;
        }
        cancelSplit = run();
      };

      if (document.fonts?.status === "loaded") start();
      else void document.fonts?.ready.then(start);

      return () => {
        window.removeEventListener("keydown", onKey);
        cancelSplit?.();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero className="relative overflow-hidden pt-14 sm:pt-20 lg:pt-24">
      <div aria-hidden data-parallax="14" className="grid-bg absolute inset-0 -z-10" />
      <div aria-hidden data-intro="net" data-parallax="28" className="network-fade absolute inset-0 -z-10">
        <NetworkCanvas />
      </div>
      <div aria-hidden className="network-dim absolute inset-0 -z-10" />
      <div aria-hidden data-parallax="16" className="glow-brand absolute inset-x-0 top-0 -z-10 h-[520px]" />

      {live
        ? createPortal(
            <button
              type="button"
              className="fixed bottom-5 right-5 z-[60] inline-flex items-center rounded-full border border-line bg-bg/90 px-3 py-1.5 font-misc text-[10px] text-fg-muted shadow-lg backdrop-blur"
              onClick={() => {
                skipRef.current = true;
                markVisit();
                tlRef.current?.progress(1);
                tlRef.current?.kill();
                const title = root.current?.querySelector<HTMLElement>("[data-intro='title']");
                gsap.set(root.current?.querySelectorAll("[data-intro]") ?? [], {
                  autoAlpha: 1,
                  y: 0,
                  yPercent: 0,
                  scale: 1,
                  clearProps: "opacity,visibility,transform",
                });
                if (title) gsap.set(title.querySelectorAll(".split-line"), { yPercent: 0 });
                revealIntro();
                setLive(false);
              }}
            >
              Pular
            </button>,
            document.body,
          )
        : null}

      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <div data-intro="mark" className="flex flex-col items-center">
            <LogoMark className="size-24 sm:size-28" priority />
            <Wordmark className="mt-3 text-3xl sm:text-4xl" />
            <p className="font-misc mt-3 text-[10px] text-fg-subtle sm:text-[11px]">
              Governança de Inteligência Artificial
            </p>
          </div>
          <div data-intro="sub" className="mt-8">
            <Eyebrow>AI Governance · Risk · Agentes</Eyebrow>
          </div>
          <h1
            data-intro="title"
            className="font-display text-glow mt-6 text-[2.55rem] text-fg sm:text-[3.4rem] lg:text-[4.5rem]"
          >
            Sua empresa usa IA.{" "}
            <span className="text-brand-300">Mas consegue provar que ela está sob controle?</span>
          </h1>
          <p data-intro="sub" className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-fg-muted sm:text-xl">
            Identificamos, avaliamos, controlamos e monitoramos seus sistemas e agentes de IA.
            E transformamos governança em <span className="font-medium text-fg">evidência técnica</span>.
          </p>
          <div data-intro="cta" className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={ctas.primary.href} size="lg" arrow className="w-full sm:w-auto">
              {ctas.primary.label}
            </Button>
            <Button href={ctas.secondary.href} size="lg" variant="secondary" className="w-full sm:w-auto">
              {ctas.secondary.label}
            </Button>
          </div>
          <ol
            data-intro="method"
            className="font-misc mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-[10px] text-fg-subtle sm:text-[11px]"
          >
            {method.map((m, i) => (
              <li key={m} className="flex items-center gap-2">
                <span className={i === 0 ? "text-brand-300" : ""}>{m}</span>
                {i < method.length - 1 && (
                  <span aria-hidden className="text-fg-subtle/60">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div data-intro="mock" className="relative mt-14 sm:mt-16 lg:mt-20">
          <div
            aria-hidden
            className="absolute -inset-x-10 top-10 -z-10 h-[70%] rounded-full bg-brand-500/10 blur-3xl"
          />
          <ControlCenter introCount />
          <p className="font-misc mt-4 text-center text-[10px] text-fg-subtle">
            Interface demonstrativa da plataforma em desenvolvimento · dados fictícios
          </p>
        </div>
      </Container>
      {live ? <span className="sr-only">Introdução em andamento. Escape ou o botão Pular encerra.</span> : null}
    </section>
  );
}
