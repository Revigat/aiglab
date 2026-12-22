"use client";

import { useEffect, useRef } from "react";
import { startHeroEndings, type HeroTheme } from "@/components/sections/heroSignatures";
import { loadGsap, scheduleAfterPaint } from "@/lib/gsap";

const heroLead = "Nós implementamos IA na sua empresa.";

type Ending = { theme: HeroTheme; key: string; tail: string };

const endings: readonly Ending[] = [
  { theme: "governanca", key: "governança.", tail: "Antes que ela vire risco." },
  { theme: "controle", key: "controle.", tail: "Você sabe o que ela acessa, decide e faz." },
  { theme: "seguranca", key: "segurança.", tail: "Seus dados não viram porta aberta." },
  { theme: "custo", key: "redução de custo.", tail: "E prova de onde veio a economia." },
  { theme: "prova", key: "prova.", tail: "Cada decisão rastreada, cada ação registrada." },
];

const HEAVY = 800;
const LIGHT = 260;

/** Em "redução de custo" o próprio peso cai ao longo da palavra. Nas outras, tudo termina pesado. */
function restingWeight(theme: HeroTheme, position: number, total: number) {
  if (theme !== "custo") return HEAVY;
  return Math.round((HEAVY - (HEAVY - LIGHT) * (position / (total - 1))) / 20) * 20;
}

function KeyLetters({ theme, text }: { theme: HeroTheme; text: string }) {
  const letters = Array.from(text);
  return letters.map((letter, i) =>
    letter === " " ? (
      " "
    ) : (
      <span
        key={i}
        className="hero-cell"
        data-c={letter}
        style={{ fontWeight: restingWeight(theme, i, letters.length) }}
      >
        <span className="hero-glyph" data-letter>
          {letter}
        </span>
      </span>
    ),
  );
}

function TailWords({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 ? " " : null}
      <span className="hero-cell" data-c={word}>
        <span className="hero-glyph" data-word>
          {word}
        </span>
      </span>
    </span>
  ));
}

function Mark({ theme }: { theme: HeroTheme }) {
  return (
    <span className="hero-mark">
      {theme === "prova" ? <span className="hero-marker" /> : <span className="hero-rule" />}
      {theme === "controle" ? <span className="hero-rail" /> : null}
      {theme === "seguranca" ? <span className="hero-doors" /> : null}
    </span>
  );
}

export function HeroHeadline() {
  const rotator = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let cancelled = false;
    let stop: (() => void) | undefined;
    const cancelSchedule = scheduleAfterPaint(() => {
      void Promise.all([loadGsap(), document.fonts?.ready]).then(([gsap]) => {
        if (cancelled || !rotator.current) return;
        stop = startHeroEndings(gsap, rotator.current);
      });
    });
    return () => {
      cancelled = true;
      cancelSchedule();
      stop?.();
    };
  }, []);

  return (
    <h1
      data-intro="title"
      className="font-display mt-4 text-[2.15rem] text-fg sm:text-[2.85rem] lg:text-[3.45rem]"
    >
      <span className="block">{heroLead}</span>{" "}
      <span className="sr-only">{`Com ${endings[0].key} ${endings[0].tail}`}</span>
      <span ref={rotator} className="hero-rotate mt-1" aria-hidden="true">
        {endings.map(({ theme, key, tail }, i) => (
          <span key={theme} data-theme={theme} className={i === 0 ? "hero-ending is-active" : "hero-ending"}>
            <span className="hero-line">
              <span className="hero-lead">Com</span>{" "}
              <span className="hero-key">
                <Mark theme={theme} />
                <KeyLetters theme={theme} text={key} />
              </span>
            </span>{" "}
            <span className="hero-tail">
              <TailWords text={tail} />
            </span>
          </span>
        ))}
      </span>
    </h1>
  );
}
