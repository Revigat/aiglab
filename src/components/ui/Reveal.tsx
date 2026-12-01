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

      const play = (tilt: boolean) => {
        const isCard = root.classList.contains("card") || root.classList.contains("feature-card");
        if (isCard) {
          if (kids.length) gsap.set(kids, { autoAlpha: 1 });
          gsap.fromTo(
            root,
            {
              autoAlpha: 0,
              y: tilt ? 36 : 16,
              rotationX: tilt ? 8 : 0,
              transformPerspective: tilt ? 900 : undefined,
              transformOrigin: "50% 0%",
            },
            {
              autoAlpha: 1,
              y: 0,
              rotationX: 0,
              duration: tilt ? 0.9 : 0.7,
              ease: "power3.out",
              delay: delay / 1000,
              scrollTrigger: { trigger: root, start: "top 88%", once: true },
              onComplete: () => gsap.set(root, { clearProps: "transform" }),
            },
          );
          return;
        }
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: tilt ? 18 : 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: kids.length > 1 ? 0.08 : 0,
            delay: delay / 1000,
            scrollTrigger: { trigger: root, start: "top 88%", once: true },
          },
        );
      };

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        play(true);
      });
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        play(false);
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
