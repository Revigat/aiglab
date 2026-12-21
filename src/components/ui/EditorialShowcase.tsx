"use client";

import Image from "next/image";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { editorialPhotos } from "@/config/editorial";
import { cn, withBasePath } from "@/lib/utils";

const pillars = [
  {
    id: "governanca",
    label: "Governança",
    photo: editorialPhotos.aiHuman,
    caption: "A liderança define o uso. A operação passa a ter dono, regra e evidência.",
    indicators: ["Inventário de sistemas", "Papéis e responsabilidades", "Controles implementados"],
  },
  {
    id: "auditoria",
    label: "Auditoria",
    photo: editorialPhotos.governanceBars,
    caption: "O comitê vê o que foi testado, o gap encontrado e o que ainda precisa de prova.",
    indicators: ["Gap frente a normas", "Trilha de auditoria", "Plano de remediação"],
  },
  {
    id: "monitoramento",
    label: "Monitoramento Contínuo",
    photo: editorialPhotos.monitoringTrend,
    caption: "Modelo, prompt e fornecedor mudam. O acompanhamento precisa acompanhar a curva.",
    indicators: ["Mudança de modelo", "Drift e incidentes", "Alertas para o owner"],
  },
  {
    id: "agentes",
    label: "Controle de Agentes",
    photo: editorialPhotos.riskGauge,
    caption: "Autonomia sem limite vira risco. A maturidade aparece no que o agente pode fazer.",
    indicators: ["Identidade e propósito", "Permissões e limites", "Aprovação humana"],
  },
] as const;

export function EditorialShowcase({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const accent = useRef<HTMLDivElement>(null);
  const tablistId = useId();
  const [active, setActive] = useState(0);
  const current = pillars[active];

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.dataset.motion = reduce ? "in" : "pending";
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.dataset.motion = "in";
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      el.dataset.motion = "in";
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.dataset.motion = "in";
        observer.disconnect();
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    const accentEl = accent.current;
    if (!el || !accentEl) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const amp = mobile ? 8 : 14;
    let raf = 0;
    let alive = true;

    const update = () => {
      raf = 0;
      if (!alive) return;
      const rect = el.getBoundingClientRect();
      const view = window.innerHeight || 1;
      const progress = (view - rect.top) / (view + rect.height);
      const centered = Math.max(-1, Math.min(1, (progress - 0.5) * 2));
      accentEl.style.transform = `translate3d(0, ${(-centered * amp).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      alive = false;
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const select = (index: number) => {
    setActive(index);
    const next = pillars[index];
    const tab = document.getElementById(`${tablistId}-${next.id}`);
    tab?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") {
      return;
    }
    event.preventDefault();
    const last = pillars.length - 1;
    if (event.key === "Home") select(0);
    else if (event.key === "End") select(last);
    else if (event.key === "ArrowRight") select(active === last ? 0 : active + 1);
    else select(active === 0 ? last : active - 1);
  };

  return (
    <div ref={root} className={cn("editorial-showcase relative isolate min-w-0", className)}>
      <div
        ref={accent}
        aria-hidden
        className="editorial-frame-accent pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <span className="editorial-frame-orb editorial-frame-orb-a" />
        <span className="editorial-frame-orb editorial-frame-orb-b" />
        <span className="editorial-frame-grid" />
      </div>

      <div
        role="tablist"
        aria-label="Pilares da operação de governança"
        className="flex flex-wrap gap-2"
        onKeyDown={onKeyDown}
      >
        {pillars.map((pillar, index) => {
          const selected = index === active;
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              id={`${tablistId}-${pillar.id}`}
              aria-selected={selected}
              aria-controls={`${tablistId}-panel`}
              tabIndex={selected ? 0 : -1}
              className={cn(
                "rounded-md border px-3 py-2 text-left text-[13px] font-medium transition-colors sm:text-sm",
                selected
                  ? "border-brand-500 bg-brand-500 text-white"
                  : "border-line bg-bg text-fg-muted hover:border-brand-500/50 hover:text-fg",
              )}
              onClick={() => setActive(index)}
            >
              {pillar.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${tablistId}-panel`}
        aria-labelledby={`${tablistId}-${current.id}`}
        className="editorial-showcase-panel mt-5 grid items-center gap-6 lg:grid-cols-12 lg:gap-10"
      >
        <figure className="editorial-frame group relative min-w-0 lg:col-span-7" data-motion="in">
          <div className="editorial-frame-clip relative overflow-hidden rounded-xl border border-line bg-bg-elevated">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              {pillars.map((pillar, index) => (
                <Image
                  key={pillar.id}
                  src={withBasePath(pillar.photo.src)}
                  alt={index === active ? pillar.photo.alt : ""}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  aria-hidden={index !== active}
                  className={cn(
                    "editorial-frame-image object-cover object-center",
                    index === active ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
            <span aria-hidden className="editorial-frame-rule" />
          </div>
        </figure>

        <div className="min-w-0 lg:col-span-5">
          <p className="font-misc text-[11px] text-brand-500 sm:text-xs">{current.label}</p>
          <p className="mt-3 text-pretty text-lg leading-relaxed text-fg">{current.caption}</p>
          <ul className="mt-6 grid gap-2">
            {current.indicators.map((item) => (
              <li key={item} className="insight-bar text-[14px] text-fg-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
