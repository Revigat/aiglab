"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ctas } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ControlCenter } from "@/components/mockups/ControlCenter";
import { NetworkCanvas } from "@/components/ui/NetworkCanvas";
import { LogoMark, Wordmark } from "@/components/layout/Logo";
import { loadGsap, scheduleAfterPaint } from "@/lib/gsap";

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

type Timeline = {
  progress: (value: number) => Timeline;
  kill: () => void;
  duration: () => number;
  timeScale: (value: number) => Timeline;
};

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const skipRef = useRef(false);
  const tlRef = useRef<Timeline | null>(null);
  const gsapRef = useRef<Awaited<ReturnType<typeof loadGsap>> | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    let unkey: (() => void) | undefined;

    const show = () => {
      const gsap = gsapRef.current;
      if (gsap) {
        // O h1 do hero é o LCP: não escrevemos estilo nele, para a primeira pintura continuar valendo.
        gsap.set(el.querySelectorAll("[data-intro]:not([data-intro='title'])"), {
          y: 0,
          yPercent: 0,
          scale: 1,
          clearProps: "transform",
        });
      }
      revealIntro();
      setLive(false);
    };

    const cancelSchedule = scheduleAfterPaint(() => {
      void (async () => {
        if (cancelled) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let seen = false;
        try {
          seen = sessionStorage.getItem(INTRO_KEY) === "1";
        } catch {
          seen = true;
        }
        const pending = document.documentElement.classList.contains("intro-pending");
        if (reduced || seen || !pending) {
          revealIntro();
          return;
        }

        const gsap = await loadGsap();
        if (cancelled) return;
        gsapRef.current = gsap;
        if (skipRef.current) {
          show();
          return;
        }

        setLive(true);
        const finish = () => {
          markVisit();
          revealIntro();
          setLive(false);
        };
        const skip = () => {
          skipRef.current = true;
          markVisit();
          tlRef.current?.progress(1);
          tlRef.current?.kill();
          show();
        };
        const onKey = (event: KeyboardEvent) => {
          if (event.key === "Escape") skip();
        };
        window.addEventListener("keydown", onKey);
        unkey = () => window.removeEventListener("keydown", onKey);

        if (document.fonts && document.fonts.status !== "loaded") {
          await document.fonts.ready;
        }
        if (cancelled || skipRef.current) {
          show();
          return;
        }

        const ctx = gsap.context(() => {
          const tl = gsap.timeline({ onComplete: finish });
          tlRef.current = tl;
          tl.fromTo("[data-intro='mark']", { scale: 0.92 }, { scale: 1, duration: 0.36, ease: "power3.out" }, 0)
            .fromTo("[data-intro='sub']", { y: 14 }, { y: 0, duration: 0.38, ease: "power3.out" }, 0.4)
            .fromTo(
              "[data-intro='cta'] > *",
              { y: 12 },
              { y: 0, duration: 0.32, stagger: 0.06, ease: "power3.out" },
              0.52,
            )
            .fromTo("[data-intro='method']", { y: 10 }, { y: 0, duration: 0.32, ease: "power3.out" }, 0.66)
            .fromTo("[data-intro='net']", { y: 8 }, { y: 0, duration: 0.7, ease: "power1.out" }, 0.16)
            .fromTo(
              "[data-intro='mock']",
              { scale: 0.94, y: 22 },
              { scale: 1, y: 0, duration: 0.62, ease: "power3.out" },
              0.68,
            )
            .fromTo(
              "[data-intro='panel']",
              { y: 16 },
              { y: 0, duration: 0.36, stagger: 0.05, ease: "power2.out" },
              0.82,
            );
          if (tl.duration() > 1.45) tl.timeScale(tl.duration() / 1.45);
          if (skipRef.current) {
            tl.progress(1);
            tl.kill();
            show();
          }
        }, el);
        revert = () => ctx.revert();
      })();
    });

    return () => {
      cancelled = true;
      cancelSchedule();
      unkey?.();
      revert?.();
    };
  }, []);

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
              className="fixed bottom-5 right-5 z-[60] inline-flex items-center rounded-full border border-line bg-bg/90 px-3 py-1.5 font-misc text-xs text-fg-muted shadow-lg backdrop-blur"
              onClick={() => {
                skipRef.current = true;
                markVisit();
                tlRef.current?.progress(1);
                tlRef.current?.kill();
                const gsap = gsapRef.current;
                if (gsap && root.current) {
                  gsap.set(root.current.querySelectorAll("[data-intro]:not([data-intro='title'])"), {
                    y: 0,
                    yPercent: 0,
                    scale: 1,
                    clearProps: "transform",
                  });
                }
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
            <LogoMark className="size-24 sm:size-28" />
            <Wordmark className="mt-3 text-3xl sm:text-4xl" />
            <p className="font-misc mt-3 text-xs text-fg-subtle">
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
            className="font-misc mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-xs text-fg-subtle"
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
          <p className="font-misc mt-4 text-center text-xs text-fg-subtle">
            Interface demonstrativa da plataforma em desenvolvimento · dados fictícios
          </p>
        </div>
      </Container>
      {live ? <span className="sr-only">Introdução em andamento. Escape ou o botão Pular encerra.</span> : null}
    </section>
  );
}
