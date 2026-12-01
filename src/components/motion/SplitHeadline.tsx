"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "p";

/**
 * Revela o título por palavras e linhas. Sem máscara, para não cortar acentos.
 * Com prefers-reduced-motion o texto fica estático.
 */
export function SplitHeadline({
  as = "h2",
  className,
  children,
  mask = false,
}: {
  as?: Tag;
  className?: string;
  children: ReactNode;
  /** Revela a linha inteira subindo dentro de uma máscara. Sem isso, as palavras entram soltas. */
  mask?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const played = useRef(false);
  const TagName = as as ElementType;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { autoAlpha: 1, y: 0, clearProps: "opacity,visibility,transform" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, {
          type: mask ? "lines" : "words,lines",
          mask: mask ? "lines" : undefined,
          tag: "span",
          linesClass: "split-line",
          wordsClass: "split-word",
          autoSplit: true,
          aria: "auto",
          reduceWhiteSpace: true,
          onSplit(self) {
            if (mask) {
              self.lines.forEach((line) => {
                const maskEl = line.parentElement;
                if (maskEl && maskEl !== el) maskEl.classList.add("split-mask");
              });
            }
            el.classList.add("is-ready");
            const done = played.current;
            const hidden = el.getClientRects().length === 0;
            const targets = mask ? self.lines : self.words;
            const tween = gsap.from(targets, {
              ...(mask ? { yPercent: 110 } : { y: 16, autoAlpha: 0 }),
              duration: done || hidden ? 0 : 0.85,
              ease: "power3.out",
              stagger: done || hidden ? 0 : mask ? 0.08 : 0.04,
              immediateRender: !done && !hidden,
              scrollTrigger:
                done || hidden
                  ? undefined
                  : {
                      trigger: el,
                      start: "top 88%",
                      once: true,
                    },
              onComplete: () => {
                played.current = true;
              },
            });
            if (done || hidden) tween.progress(1);
            return tween;
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <TagName ref={ref} data-split className={cn(className)}>
      {children}
    </TagName>
  );
}
