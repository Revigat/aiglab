"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import { cn, withBasePath } from "@/lib/utils";

type Aspect = "16/9" | "4/3";

export function EditorialVisualFrame({
  src,
  alt,
  eyebrow,
  caption,
  priority = false,
  eager = false,
  aspect = "16/9",
  objectPosition = "center",
  parallax = true,
  multiply = false,
  className,
}: {
  src: string;
  alt: string;
  eyebrow?: string;
  caption?: string;
  priority?: boolean;
  eager?: boolean;
  aspect?: Aspect;
  objectPosition?: string;
  parallax?: boolean;
  multiply?: boolean;
  className?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const accent = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (eager || reduce) {
      el.dataset.motion = "in";
      return;
    }
    el.dataset.motion = "pending";
  }, [eager]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (eager || reduce) {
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
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  useEffect(() => {
    const el = root.current;
    const accentEl = accent.current;
    const mediaEl = media.current;
    if (!el || !parallax || !accentEl || !mediaEl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const accentAmp = mobile ? 8 : 16;
    const mediaAmp = mobile ? 3 : 7;
    let raf = 0;
    let active = true;

    const update = () => {
      raf = 0;
      if (!active) return;
      const rect = el.getBoundingClientRect();
      const view = window.innerHeight || 1;
      const progress = (view - rect.top) / (view + rect.height);
      const centered = Math.max(-1, Math.min(1, (progress - 0.5) * 2));
      accentEl.style.transform = `translate3d(0, ${(-centered * accentAmp).toFixed(2)}px, 0)`;
      mediaEl.style.transform = `translate3d(0, ${(centered * mediaAmp).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      active = false;
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [parallax]);

  return (
    <figure
      ref={root}
      className={cn("editorial-frame group relative isolate min-w-0", className)}
      data-motion={eager ? "in" : undefined}
    >
      <div
        ref={accent}
        aria-hidden
        className="editorial-frame-accent pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <span className="editorial-frame-orb editorial-frame-orb-a" />
        <span className="editorial-frame-orb editorial-frame-orb-b" />
        <span className="editorial-frame-grid" />
      </div>

      <div className="editorial-frame-clip relative overflow-hidden rounded-xl border border-line bg-bg-elevated">
        <div
          className={cn("relative w-full overflow-hidden", aspect === "4/3" ? "aspect-[4/3]" : "aspect-[16/9]")}
        >
          <div ref={media} className="editorial-frame-media absolute inset-[-2.5%] overflow-hidden">
            <Image
              src={withBasePath(src)}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={cn(
                "editorial-frame-image object-cover",
                multiply && "mix-blend-multiply",
              )}
              style={{ objectPosition } as CSSProperties}
            />
          </div>
        </div>
        <span aria-hidden className="editorial-frame-rule" />
      </div>

      {(eyebrow || caption) && (
        <figcaption className="editorial-frame-caption mt-3 min-w-0">
          {eyebrow ? (
            <p className="font-misc text-[11px] text-brand-500 sm:text-xs">{eyebrow}</p>
          ) : null}
          {caption ? <p className="mt-1 text-sm leading-relaxed text-fg-muted">{caption}</p> : null}
        </figcaption>
      )}
    </figure>
  );
}
