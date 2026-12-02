"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { loadScrollTrigger, loadSplitText, scheduleAfterPaint } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "p";

/**
 * Revela o título por palavras e linhas. Sem máscara, para não cortar acentos,
 * exceto quando `mask` pede a linha inteira. Com prefers-reduced-motion o texto fica estático.
 * aria "none" em <p>: aria-label nesse elemento não é nome acessível confiável.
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    const cancel = scheduleAfterPaint(() => {
      void Promise.all([loadScrollTrigger(), loadSplitText()]).then(([{ gsap }, { SplitText }]) => {
        if (cancelled || !ref.current) return;
        const node = ref.current;
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: reduce)", () => {
          gsap.set(node, { autoAlpha: 1, y: 0, clearProps: "opacity,visibility,transform" });
        });

        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const split = SplitText.create(node, {
            type: mask ? "lines" : "words,lines",
            mask: mask ? "lines" : undefined,
            tag: "span",
            linesClass: "split-line",
            wordsClass: "split-word",
            autoSplit: true,
            aria: as === "p" ? "none" : "auto",
            reduceWhiteSpace: true,
            onSplit(self) {
              if (mask) {
                self.lines.forEach((line) => {
                  const maskEl = line.parentElement;
                  if (maskEl && maskEl !== node) maskEl.classList.add("split-mask");
                });
              }
              node.classList.add("is-ready");
              const done = played.current;
              const hidden = node.getClientRects().length === 0;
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
                        trigger: node,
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

        revert = () => mm.revert();
      });
    });
    return () => {
      cancelled = true;
      cancel();
      revert?.();
    };
  }, [as, mask]);

  return (
    <TagName ref={ref} data-split className={cn(className)}>
      {children}
    </TagName>
  );
}
