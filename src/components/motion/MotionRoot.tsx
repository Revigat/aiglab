"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Configura o ScrollTrigger uma vez e recalcula posições a cada troca de rota.
 * ignoreMobileResize evita refresh quando a barra do navegador móvel aparece.
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
  }, []);

  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(refresh);
    });
    const timer = window.setTimeout(refresh, 180);
    void document.fonts?.ready.then(refresh);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
