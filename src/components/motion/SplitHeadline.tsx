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
}: {
  as?: Tag;
  className?: string;
  children: ReactNode;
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
          type: "words,lines",
          tag: "span",
          linesClass: "split-line",
          wordsClass: "split-word",
          autoSplit: true,
          aria: "auto",
          reduceWhiteSpace: true,
          onSplit(self) {
            el.classList.add("is-ready");
            const done = played.current;
            const tween = gsap.from(self.words, {
              y: 16,
              autoAlpha: 0,
              duration: done ? 0 : 0.9,
              ease: "power3.out",
              stagger: done ? 0 : 0.04,
              immediateRender: !done,
              scrollTrigger: done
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
            if (done) tween.progress(1);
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
