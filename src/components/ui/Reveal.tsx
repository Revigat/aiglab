"use client";

import { useRef, type ComponentProps, type CSSProperties, type ElementType } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = ComponentProps<"div"> & {
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "ul";
};

/**
 * Fade curto com deslocamento vertical. Filhos diretos entram em sequência.
 * Uma vez só. Sem movimento quando o usuário prefere redução de animação.
 */
export function Reveal({
  delay = 0,
  as: Tag = "div",
  className,
  style,
  children,
  ...props
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const kids = Array.from(root.children);
      const targets: Element[] = kids.length > 0 ? kids : [root];
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(targets, { autoAlpha: 1, y: 0, clearProps: "opacity,visibility,transform" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: kids.length > 1 ? 0.08 : 0,
            delay: delay / 1000,
            scrollTrigger: {
              trigger: root,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    },
    { scope: ref, dependencies: [delay] },
  );

  const Component = Tag as ElementType;
  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      data-reveal
      className={cn(className)}
      style={style as CSSProperties}
      {...props}
    >
      {children}
    </Component>
  );
}
