"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { loadScrollTrigger, scheduleAfterPaint } from "@/lib/gsap";

/**
 * Parallax leve e contagem de números marcados com data-count.
 * No celular não há parallax. Com redução de movimento, nada se move.
 */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let revert: (() => void) | undefined;
    const cancel = scheduleAfterPaint(() => {
      void loadScrollTrigger().then(({ gsap }) => {
        if (cancelled) return;
        const mm = gsap.matchMedia();

        const count = () => {
          gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
            const target = Number(el.dataset.count);
            if (!Number.isFinite(target)) return;
            const suffix = el.dataset.suffix ?? "";
            const obj = { v: 0 };
            gsap.to(obj, {
              v: target,
              duration: 1.15,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
              onUpdate: () => {
                el.textContent = `${Math.round(obj.v)}${suffix}`;
              },
            });
          });
        };

        mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            const depth = Number(el.dataset.parallax) || 24;
            gsap.fromTo(
              el,
              { y: depth * 0.35 },
              {
                y: -depth,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
          count();
        });

        mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
          count();
        });

        revert = () => mm.revert();
      });
    });
    return () => {
      cancelled = true;
      cancel();
      revert?.();
    };
  }, [pathname]);

  return null;
}
