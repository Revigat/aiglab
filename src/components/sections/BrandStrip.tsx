"use client";

import { useEffect, useRef } from "react";
import { loadScrollTrigger, scheduleAfterPaint } from "@/lib/gsap";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

const phrases = [
  "Não apenas compliance. Controle.",
  "Não apenas documentação. Evidência.",
  "Não apenas diagnóstico. Implementação.",
  "Não apenas monitoramento. Resposta.",
  "Governança de IA que sai do papel e entra na operação.",
  "Identificamos. Avaliamos. Controlamos. Monitoramos. Evidenciamos. Resolvemos.",
];

export function BrandStrip() {
  const items = [...phrases, ...phrases];
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let revert: (() => void) | undefined;
    const cancel = scheduleAfterPaint(() => {
      void loadScrollTrigger().then(({ gsap, ScrollTrigger }) => {
        const list = root.current?.querySelector("ul");
        if (cancelled || !list) return;
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const tween = gsap.to(list, {
            xPercent: -50,
            duration: 36,
            ease: "none",
            repeat: -1,
          });
          let scale = 0.8;
          ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (self) => {
              const speed = Math.abs(self.getVelocity());
              const target = gsap.utils.clamp(0.45, 3.2, 0.75 + speed / 2800);
              scale += (target - scale) * 0.12;
              tween.timeScale(scale);
            },
          });
        });
        revert = () => mm.revert();
      });
    });
    return () => {
      cancelled = true;
      cancel();
      revert?.();
    };
  }, []);

  return (
    <div
      ref={root}
      data-marquee
      className="marquee-mask overflow-hidden border-y border-line bg-bg-elevated py-4"
      aria-hidden
    >
      <ul className="flex w-max gap-10 whitespace-nowrap">
        {items.map((p, i) => (
          <li key={i} className="flex items-center gap-10 text-sm text-fg-muted">
            <span>{p}</span>
            <span className="size-1 rounded-full bg-brand-400/70" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BrandStatement() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div aria-hidden className="dots-bg absolute inset-0 -z-10 opacity-40" />
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="font-misc text-xs text-brand-300">Nossa proposta</p>
        <SplitHeadline
          as="h2"
          mask
          className="font-display mt-5 text-[1.85rem] text-fg sm:text-[2.35rem] lg:text-[2.75rem]"
        >
          Demonstramos, com evidências técnicas, que seus sistemas de IA estão identificados,
          avaliados, controlados e monitorados.
        </SplitHeadline>
        <p className="mt-5 text-lg text-fg-muted">Não entregamos documentos. Resolvemos problemas de IA.</p>
      </div>
    </section>
  );
}
