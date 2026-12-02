"use client";

import { useEffect, useRef } from "react";
import { ControlCenter } from "@/components/mockups/ControlCenter";
import { Container } from "@/components/ui/Container";
import { loadScrollTrigger, scheduleAfterPaint } from "@/lib/gsap";

/** Mockup da plataforma preso no scroll: escala e recorte abrem junto com a rolagem. */
export function PlatformStage() {
  const wrap = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let revert: (() => void) | undefined;
    const cancel = scheduleAfterPaint(() => {
      void loadScrollTrigger().then(({ gsap }) => {
        if (cancelled) return;
        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
          if (!frame.current) return;
          gsap.fromTo(
            frame.current,
            { scale: 0.88, clipPath: "inset(9% 7% round 18px)" },
            {
              scale: 1,
              clipPath: "inset(0% 0% round 18px)",
              ease: "none",
              scrollTrigger: {
                trigger: wrap.current,
                start: "top top+=72",
                end: "bottom bottom",
                pin: pin.current,
                pinSpacing: false,
                scrub: 0.6,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            },
          );
        });
        mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
          if (!frame.current) return;
          gsap.fromTo(
            frame.current,
            { autoAlpha: 0, y: 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: { trigger: frame.current, start: "top 90%", once: true },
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
  }, []);

  return (
    <div ref={wrap} className="platform-stage mt-16">
      <div ref={pin} className="platform-pin">
        <Container className="w-full">
          <p className="font-misc mb-4 text-xs text-brand-300">Control Center</p>
          <div ref={frame} className="platform-frame origin-center">
            <ControlCenter parallax={false} />
          </div>
        </Container>
      </div>
    </div>
  );
}
