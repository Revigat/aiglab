"use client";

import { useEffect, useId, useRef, useState } from "react";
import { methodology } from "@/config/services";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { loadDrawSVG, loadScrollTrigger, scheduleAfterPaint } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const STEP_COUNT = methodology.length;

export function Methodology({ detailed = false, showLink = true }: { detailed?: boolean; showLink?: boolean }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const stackRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<SVGPathElement>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const scrollApi = useRef<{ getById: (id: string) => { start: number; end: number } | undefined } | null>(null);
  const stId = `metodologia-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const pin = pinRef.current;
    if (!wrapper || !pin) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    const cancel = scheduleAfterPaint(() => {
      void Promise.all([loadScrollTrigger(), loadDrawSVG()]).then(([{ gsap, ScrollTrigger }]) => {
        if (cancelled) return;
        scrollApi.current = ScrollTrigger;
        const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          id: stId,
          trigger: wrapper,
          start: "top top+=72",
          end: "bottom bottom",
          pin,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const next = Math.min(STEP_COUNT - 1, Math.floor(self.progress * STEP_COUNT));
            if (next !== activeRef.current) {
              activeRef.current = next;
              setActive(next);
            }
          },
        });

        const path = pathRef.current;
        const pills = pillsRef.current;
        if (path && pills) {
          const draw = () => {
            const buttons = Array.from(pills.querySelectorAll<HTMLButtonElement>("[data-step]"));
            const origin = pills.getBoundingClientRect();
            if (!buttons.length || origin.width === 0) return;
            const d = buttons
              .map((button, index) => {
                const r = button.getBoundingClientRect();
                const x = r.left - origin.left + r.width / 2;
                const y = r.top - origin.top + r.height / 2;
                return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
              })
              .join(" ");
            path.setAttribute("d", d);
          };
          draw();
          gsap.fromTo(
            path,
            { drawSVG: "0% 0%" },
            {
              drawSVG: "0% 100%",
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                start: "top top+=72",
                end: "bottom bottom",
                scrub: true,
                invalidateOnRefresh: true,
                onRefresh: draw,
              },
            },
          );
        }
      });

      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        const stack = stackRef.current;
        const rail = railRef.current;
        if (!stack || !rail) return;
        const build = () => {
          const height = stack.offsetHeight;
          rail.setAttribute("d", `M8 4 L8 ${Math.max(8, height - 8)}`);
        };
        build();
        gsap.fromTo(
          rail,
          { drawSVG: "0% 0%" },
          {
            drawSVG: "0% 100%",
            ease: "none",
            scrollTrigger: {
              trigger: stack,
              start: "top 75%",
              end: "bottom 70%",
              scrub: true,
              invalidateOnRefresh: true,
              onRefresh: build,
            },
          },
        );
      });
        revert = () => mm.revert();
      });
    });

    return () => {
      cancelled = true;
      cancel();
      revert?.();
    };
  }, [stId]);

  const scrollToStep = (index: number) => {
    const st = scrollApi.current?.getById(stId);
    if (!st) return;
    const progress = (index + 0.5) / STEP_COUNT;
    const y = st.start + (st.end - st.start) * progress;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="metodologia" className="relative">
      <div className="method-stack">
        <Section>
          <SectionHeading
            eyebrow="Metodologia"
            title="Identificar → Avaliar → Controlar → Monitorar → Evidenciar → Melhorar"
            description="Um ciclo, não um projeto com fim. Cada etapa alimenta a próxima."
            align="center"
          />

          <ol ref={stackRef} className="relative mt-14 grid gap-3 pl-6 sm:grid-cols-2 sm:pl-6 lg:grid-cols-3">
            <svg className="method-rail pointer-events-none absolute bottom-2 left-0 top-2 w-4" aria-hidden>
              <path ref={railRef} className="method-draw" />
            </svg>
            {methodology.map((m, i) => (
              <Reveal
                as="li"
                key={m.step}
                delay={i * 70}
                className="feature-card card card-hover relative flex flex-col p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="feature-num font-misc text-xs text-brand-300">{m.step}</span>
                  <span
                    aria-hidden
                    className="grid size-6 place-items-center rounded-full border border-brand-500/40 bg-bg"
                  >
                    <span className="size-2 rounded-full bg-brand-400" />
                  </span>
                </div>
                <h3 className="feature-title font-display mt-4 text-[1.85rem] text-fg">
                  {m.name}
                  <span className="feature-line" aria-hidden />
                </h3>
                <p className="mt-1 text-sm text-fg-muted">{m.short}</p>
                {detailed && (
                  <>
                    <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">{m.desc}</p>
                    <ul className="mt-4 grid gap-1 border-t border-line pt-3">
                      {m.outputs.map((o) => (
                        <li key={o} className="font-misc text-xs text-fg-subtle">
                          · {o}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </Reveal>
            ))}
          </ol>

          {showLink && (
            <Reveal delay={200} className="mt-10 text-center">
              <Button href="/metodologia" variant="secondary" arrow>
                Ver metodologia completa
              </Button>
            </Reveal>
          )}
        </Section>
      </div>

      <div
        ref={wrapperRef}
        className="method-desktop"
        style={{ ["--method-steps" as string]: STEP_COUNT }}
      >
        <div ref={pinRef} className="method-pin bg-bg">
          <Container className="flex h-full flex-col justify-center py-8">
            <p className="font-misc text-xs text-brand-300">Metodologia</p>
            <h2 className="font-display mt-3 max-w-5xl text-[1.7rem] text-fg sm:text-[2.15rem] lg:text-[2.7rem]">
              Identificar → Avaliar → Controlar → Monitorar → Evidenciar → Melhorar
            </h2>
            <p className="mt-3 max-w-2xl text-base text-fg-muted sm:text-lg">
              Um ciclo, não um projeto com fim. Cada etapa alimenta a próxima.
            </p>

            <div
              className="mt-6 h-0.5 w-full bg-line"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={STEP_COUNT}
              aria-valuenow={active + 1}
              aria-label="Progresso da metodologia"
            >
              <span ref={barRef} className="block h-0.5 w-full origin-left scale-x-0 bg-brand-400" />
            </div>

            <div ref={pillsRef} className="relative mt-5">
              <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
                <path ref={pathRef} className="method-draw" />
              </svg>
              <div className="relative z-[1] flex flex-wrap gap-2" role="tablist" aria-label="Etapas da metodologia">
              {methodology.map((m, i) => (
                <button
                  key={m.step}
                  type="button"
                  role="tab"
                  data-step={m.step}
                  aria-selected={i === active}
                  onClick={() => scrollToStep(i)}
                  className={cn(
                    "misc-tight font-misc border px-3 py-1.5 text-xs transition-colors sm:text-xs",
                    i === active
                      ? "border-brand-400/70 bg-brand-500/10 text-brand-300"
                      : "border-line text-fg-subtle hover:border-line-strong hover:text-fg",
                  )}
                >
                  <span className="text-brand-300">{m.step}</span> {m.name}
                </button>
              ))}
              </div>
            </div>

            <div className="method-panels mt-8">
              {methodology.map((m, i) => (
                <article
                  key={m.step}
                  id={`${stId}-panel-${i}`}
                  role="tabpanel"
                  className={cn("method-panel", i === active && "is-active")}
                  inert={i === active ? undefined : true}
                  aria-hidden={i !== active}
                >
                  <p className="font-misc text-[12px] text-brand-300">
                    {m.step}
                    <span className="text-fg-subtle"> / {String(STEP_COUNT).padStart(2, "0")}</span>
                  </p>
                  <h3 className="font-display mt-2 text-[clamp(2rem,4.4vw,3.15rem)] text-fg">{m.name}</h3>
                  <p className="mt-3 max-w-2xl text-lg text-fg">{m.short}</p>
                  <p className="mt-2 max-w-2xl leading-relaxed text-fg-muted">{m.desc}</p>
                  {detailed && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {m.outputs.map((o) => (
                        <li key={o} className="font-misc border border-line px-2.5 py-1 text-xs text-fg-subtle">
                          {o}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </Container>
        </div>
      </div>

      {showLink && (
        <div className="method-desktop-link">
          <Container className="pb-16 text-center">
            <Button href="/metodologia" variant="secondary" arrow>
              Ver metodologia completa
            </Button>
          </Container>
        </div>
      )}
    </section>
  );
}
