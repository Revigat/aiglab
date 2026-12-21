"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ctas } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { EditorialVisualFrame } from "@/components/ui/EditorialVisualFrame";
import { editorialPhotos } from "@/config/editorial";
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
          tl.fromTo("[data-intro='sub']", { y: 10 }, { y: 0, duration: 0.38, ease: "power3.out" }, 0.08)
            .fromTo(
              "[data-intro='cta'] > *",
              { y: 10 },
              { y: 0, duration: 0.32, stagger: 0.06, ease: "power3.out" },
              0.22,
            )
            .fromTo("[data-intro='method']", { y: 8 }, { y: 0, duration: 0.32, ease: "power3.out" }, 0.34)
            .fromTo(
              "[data-intro='visual']",
              { y: 16 },
              { y: 0, duration: 0.55, ease: "power3.out" },
              0.18,
            );
          if (tl.duration() > 1.2) tl.timeScale(tl.duration() / 1.2);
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
    <section ref={root} data-hero className="relative overflow-hidden border-b border-line bg-bg pt-10 sm:pt-14 lg:pt-16">
      {live
        ? createPortal(
            <button
              type="button"
              className="fixed bottom-5 right-5 z-[60] inline-flex items-center rounded-md border border-line bg-bg px-3 py-1.5 text-xs text-fg-muted shadow-sm"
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
        <div className="grid items-center gap-10 pb-12 lg:grid-cols-12 lg:gap-12 lg:pb-16">
          <div className="lg:col-span-6">
            <div data-intro="sub">
              <Eyebrow>AI Governance · Risk · Agentes</Eyebrow>
            </div>
            <h1
              data-intro="title"
              className="font-display mt-4 text-[2.15rem] text-fg sm:text-[2.85rem] lg:text-[3.45rem]"
            >
              Sua empresa usa IA.{" "}
              <span>Mas consegue provar que ela está sob controle?</span>
            </h1>
            <p data-intro="sub" className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-fg-muted">
              Identificamos, avaliamos, controlamos e monitoramos seus sistemas e agentes de IA.
              E transformamos governança em <span className="font-medium text-fg">evidência técnica</span>.
            </p>
            <div data-intro="cta" className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={ctas.primary.href} size="lg" arrow className="w-full sm:w-auto">
                {ctas.primary.label}
              </Button>
              <Button href={ctas.secondary.href} size="lg" variant="secondary" className="w-full sm:w-auto">
                {ctas.secondary.label}
              </Button>
            </div>
            <ol
              data-intro="method"
              className="font-misc mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-[11px] text-fg-subtle"
            >
              {method.map((m, i) => (
                <li key={m} className="flex items-center gap-2">
                  <span className={i === 0 ? "text-brand-500" : ""}>{m}</span>
                  {i < method.length - 1 && (
                    <span aria-hidden className="text-fg-subtle/60">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div data-intro="visual" className="min-w-0 lg:col-span-6">
            <EditorialVisualFrame
              src={editorialPhotos.aiHuman.src}
              alt={editorialPhotos.aiHuman.alt}
              eyebrow="Liderança e IA"
              caption="A decisão continua humana. A operação da IA precisa de limite, rastro e prova."
              priority
              eager
            />
          </div>
        </div>
      </Container>
      {live ? <span className="sr-only">Introdução em andamento. Escape ou o botão Pular encerra.</span> : null}
    </section>
  );
}
