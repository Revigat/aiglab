import type { loadGsap } from "@/lib/gsap";

/**
 * Coreografia dos finais do hero: o peso da letra (eixo wght da Newsreader) e uma
 * linha verde que muda de papel em cada tema.
 *
 *  governança  as letras chegam soltas e assentam na linha
 *  controle    a linha vira um controle deslizante que regula o peso
 *  segurança   duas portas se fecham e a palavra fica protegida no bloco
 *  custo       a palavra chega toda pesada e perde peso até o fim
 *  prova       um código se decifra na palavra e o marca-texto confirma
 */

export type HeroTheme = "governanca" | "controle" | "seguranca" | "custo" | "prova";

type Gsap = Awaited<ReturnType<typeof loadGsap>>;
type Timeline = ReturnType<Gsap["timeline"]>;

type Parts = {
  gsap: Gsap;
  tl: Timeline;
  letters: HTMLElement[];
  find: (selector: string) => HTMLElement;
};

const THIN = 200;
const HEAVY = 800;
/** Segundos em que o final fica parado, já completo, para leitura. */
const HOLD = 3;
/** Degraus de 20 no peso: invisíveis a olho nu e poucas instâncias da fonte para o navegador rasterizar. */
const WEIGHT_STEP = 20;
const snap = { fontWeight: WEIGHT_STEP };

const CODE = "0123456789abcdef#";

const restingWeight = (_: number, letter: HTMLElement) =>
  Number(letter.parentElement?.style.fontWeight) || HEAVY;

const smoothstep = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

/** Um só bloco visto por duas portas: cada uma avança `closed`% a partir da sua borda. */
const doors = (closed: number) => {
  const left = `${closed}%`;
  const right = `${100 - closed}%`;
  return `polygon(0% 0%, ${left} 0%, ${left} 100%, ${right} 100%, ${right} 0%, 100% 0%, 100% 100%, 0% 100%)`;
};

function governanca({ tl, letters, find }: Parts) {
  tl.fromTo(find(".hero-rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.inOut" }, 0)
    .fromTo(
      letters,
      {
        yPercent: (i: number) => (i % 2 ? 46 : -58) + ((i * 37) % 24),
        rotation: (i: number) => (i % 2 ? 1 : -1) * (9 + ((i * 29) % 13)),
      },
      { yPercent: 0, rotation: 0, duration: 0.75, ease: "back.out(1.9)", stagger: 0.045 },
      0.08,
    )
    .fromTo(letters, { opacity: 0 }, { opacity: 1, duration: 0.22, stagger: 0.045 }, 0.08)
    .fromTo(
      letters,
      { fontWeight: THIN },
      { fontWeight: HEAVY, duration: 0.6, ease: "power2.inOut", stagger: 0.045, snap },
      0.42,
    );
}

/** Na primeira visita o final 1 já está pintado: a onda de peso passa por ele sem escondê-lo. */
function governancaInPlace({ tl, letters, find }: Parts) {
  tl.to(find(".hero-rule"), { scaleX: 0, duration: 0.4, ease: "power2.in" }, 0)
    .to(letters, { fontWeight: THIN, duration: 0.4, ease: "power2.inOut", stagger: 0.04, snap }, 0)
    .to(find(".hero-rule"), { scaleX: 1, duration: 0.7, ease: "power3.out" }, 0.5)
    .to(letters, { fontWeight: HEAVY, duration: 0.6, ease: "power2.inOut", stagger: 0.045, snap }, 0.55);
}

function controle({ tl, letters, find }: Parts) {
  const rail = find(".hero-rail");
  const dial = { at: 0 };
  const apply = () => {
    rail.style.transform = `translateX(${(dial.at - 1) * 100}%)`;
    letters.forEach((letter, i) => {
      const center = (i + 0.5) / letters.length;
      const amount = smoothstep((dial.at * 1.3 - center) / 0.3);
      const weight = THIN + (HEAVY - THIN) * amount;
      letter.style.fontWeight = String(Math.round(weight / WEIGHT_STEP) * WEIGHT_STEP);
    });
  };
  apply();
  tl.fromTo(find(".hero-rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.out" }, 0)
    .fromTo(letters, { opacity: 0 }, { opacity: 1, duration: 0.25, stagger: 0.02 }, 0)
    .fromTo(rail, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.05)
    .to(dial, { at: 0.72, duration: 0.55, ease: "power2.inOut", onUpdate: apply }, 0.2)
    .to(dial, { at: 0.4, duration: 0.35, ease: "power2.inOut", onUpdate: apply }, 0.8)
    .to(dial, { at: 1, duration: 0.55, ease: "power3.inOut", onUpdate: apply }, 1.18);
}

function seguranca({ tl, letters, find }: Parts) {
  const closing = 0.6;
  /** Instante em que a porta alcança a letra: inverso de power3.in, que é t^4. */
  const covered = (i: number) => {
    const center = (i + 0.5) / letters.length;
    return closing * Math.pow(2 * Math.min(center, 1 - center), 1 / 4);
  };
  tl.fromTo(find(".hero-rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power3.out" }, 0)
    .fromTo(
      letters,
      { opacity: 0, fontWeight: THIN, color: "#008751" },
      { opacity: 1, duration: 0.25, stagger: 0.015 },
      0,
    )
    .fromTo(
      find(".hero-doors"),
      { clipPath: doors(0) },
      { clipPath: doors(50.5), duration: closing, ease: "power3.in" },
      0.35,
    )
    .to(letters, { color: "#ffffff", duration: 0.04, stagger: covered }, 0.35)
    .to(letters, { fontWeight: HEAVY, duration: 0.5, ease: "power3.out", stagger: covered, snap }, 0.37)
    .fromTo(find(".hero-key"), { scale: 1 }, { scale: 1.035, duration: 0.09, ease: "power2.out" }, 0.93)
    .to(find(".hero-key"), { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.45)" }, 1.02);
}

function custo({ tl, letters, find }: Parts) {
  tl.fromTo(
    letters,
    { opacity: 0, yPercent: -34, fontWeight: HEAVY },
    { opacity: 1, yPercent: 0, duration: 0.34, ease: "power3.in", stagger: 0.012 },
    0,
  )
    .fromTo(
      find(".hero-rule"),
      { scaleX: 0, clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
      { scaleX: 1, duration: 0.4, ease: "power3.out" },
      0.2,
    )
    .to(
      letters,
      { fontWeight: restingWeight, duration: 0.75, ease: "power2.inOut", stagger: 0.03, snap },
      0.62,
    )
    .to(
      find(".hero-rule"),
      { clipPath: "polygon(0% 0%, 100% 85%, 100% 100%, 0% 100%)", duration: 0.95, ease: "power2.inOut" },
      0.7,
    );
}

function prova({ gsap, tl, letters, find }: Parts) {
  const state = { step: 0 };
  const settleAt = (i: number) => 7 + i * 3;
  const total = settleAt(letters.length - 1) + 1;
  const draw = () => {
    const step = Math.floor(state.step);
    letters.forEach((letter, i) => {
      const coded = step < settleAt(i);
      letter.classList.toggle("is-code", coded);
      letter.textContent = coded
        ? CODE[(step * 7 + i * 5 + ((step * i) % 3)) % CODE.length]
        : (letter.parentElement?.dataset.c ?? "");
    });
  };
  draw();
  gsap.set(letters, { fontWeight: 500 });
  tl.fromTo(letters, { opacity: 0 }, { opacity: 1, duration: 0.12, stagger: 0.03 }, 0)
    .to(state, { step: total, duration: total * 0.042, ease: "none", onUpdate: draw }, 0)
    .to(
      letters,
      { fontWeight: HEAVY, duration: 0.4, ease: "back.out(2)", stagger: 0.126, snap },
      settleAt(0) * 0.042,
    )
    .fromTo(find(".hero-marker"), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power3.inOut" }, 0.95);
}

const signatures: Record<HeroTheme, (parts: Parts) => void> = {
  governanca,
  controle,
  seguranca,
  custo,
  prova,
};

/** Limpa o que a animação escreveu e devolve o final ao estado descrito no CSS. */
function restore(ending: HTMLElement) {
  ending.querySelectorAll<HTMLElement>("[data-letter]").forEach((letter) => {
    letter.classList.remove("is-code");
    letter.textContent = letter.parentElement?.dataset.c ?? "";
  });
  ending
    .querySelectorAll<HTMLElement>("[data-letter], [data-word], .hero-key, .hero-mark, .hero-mark > span")
    .forEach((node) => node.removeAttribute("style"));
}

export function startHeroEndings(gsap: Gsap, root: HTMLElement) {
  const endings = Array.from(root.querySelectorAll<HTMLElement>(".hero-ending"));
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    let current: Timeline | null = null;
    let index = 0;
    let onScreen = true;

    const show = (active: number) =>
      endings.forEach((ending, i) => ending.classList.toggle("is-active", i === active));

    const play = (first: boolean) => {
      const ending = endings[index];
      const letters = Array.from(ending.querySelectorAll<HTMLElement>("[data-letter]"));
      const words = ending.querySelectorAll<HTMLElement>("[data-word]");
      const find = (selector: string) => ending.querySelector<HTMLElement>(selector)!;

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          tl.kill();
          restore(ending);
          index = (index + 1) % endings.length;
          play(false);
        },
      });
      const parts = { gsap, tl, letters, find };

      if (first) {
        governancaInPlace(parts);
      } else {
        signatures[ending.dataset.theme as HeroTheme](parts);
        tl.fromTo(
          words,
          { opacity: 0, yPercent: 45, fontWeight: THIN },
          { opacity: 1, yPercent: 0, fontWeight: 400, duration: 0.5, ease: "power3.out", stagger: 0.045, snap },
          0.55,
        );
      }

      const leave = tl.duration() + HOLD;
      tl.to(
        letters,
        {
          fontWeight: THIN,
          opacity: 0,
          duration: 0.26,
          ease: "power2.in",
          stagger: { amount: 0.16, from: "end" },
          snap,
        },
        leave,
      )
        .fromTo(
          find(".hero-mark"),
          { clipPath: "inset(-20% -6% -20% -6%)" },
          { clipPath: "inset(-20% 106% -20% -6%)", duration: 0.4, ease: "power2.inOut", immediateRender: false },
          leave,
        )
        .to(words, { opacity: 0, duration: 0.22, ease: "power1.in", stagger: { amount: 0.08, from: "end" } }, leave);

      show(index);
      current = tl;
      if (onScreen) tl.play();
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) current?.play();
      else current?.pause();
    });
    observer.observe(root);
    play(true);

    return () => {
      observer.disconnect();
      current?.kill();
      endings.forEach(restore);
      show(0);
    };
  });

  return () => mm.revert();
}
