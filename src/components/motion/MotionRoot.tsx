"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { loadScrollTrigger, scheduleAfterPaint } from "@/lib/gsap";

/**
 * Configura o ScrollTrigger uma vez e recalcula posições a cada troca de rota.
 * ignoreMobileResize evita refresh quando a barra do navegador móvel aparece.
 * O plugin só carrega depois do primeiro paint.
 */
export function MotionRoot() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    document.documentElement.classList.add("js");
  }, [pathname]);

  useEffect(() => {
    let cancelled = false;
    const cancel = scheduleAfterPaint(() => {
      void loadScrollTrigger().then(({ ScrollTrigger }) => {
        if (!cancelled) ScrollTrigger.config({ ignoreMobileResize: true });
      });
    });
    return () => {
      cancelled = true;
      cancel();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    const cancel = scheduleAfterPaint(() => {
      void loadScrollTrigger().then(({ ScrollTrigger }) => {
        if (cancelled) return;
        const refresh = () => {
          if (!cancelled) ScrollTrigger.refresh();
        };
        refresh();
        timer = window.setTimeout(refresh, 180);
        void document.fonts?.ready.then(refresh);
      });
    });
    return () => {
      cancelled = true;
      cancel();
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
