"use client";

import { useEffect, useState } from "react";

export const heroLead = "Nós implementamos IA na sua empresa.";

export const heroEndings = [
  "Com governança. Antes que ela vire risco.",
  "Com controle. Você sabe o que ela acessa, decide e faz.",
  "Com segurança. Seus dados não viram porta aberta.",
  "Com redução de custo. E prova de onde veio a economia.",
  "Com prova. Cada decisão rastreada, cada ação registrada.",
] as const;

export function HeroHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroEndings.length);
    }, 3400);

    const onChange = () => {
      if (media.matches) {
        window.clearInterval(timer);
        setIndex(0);
      }
    };
    media.addEventListener("change", onChange);

    return () => {
      window.clearInterval(timer);
      media.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <h1
      data-intro="title"
      className="font-display mt-4 text-[2.15rem] text-fg sm:text-[2.85rem] lg:text-[3.45rem]"
    >
      <span className="block">{heroLead}</span>
      <span className="sr-only">{heroEndings[0]}</span>
      <span className="hero-rotate mt-1 text-brand-500" aria-hidden="true">
        {heroEndings.map((ending, i) => (
          <span key={ending} className={i === index ? "is-active" : undefined}>
            {ending}
          </span>
        ))}
      </span>
    </h1>
  );
}
