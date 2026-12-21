import Image from "next/image";
import { cn, withBasePath } from "@/lib/utils";

export type EditorialVariant = "circle" | "gauge" | "trend" | "bars" | "wave";

const photos = {
  hero: { src: "/editorial/hero-collab.jpg", alt: "Dois profissionais revisando um laptop em uma mesa de trabalho" },
  women: { src: "/editorial/women-laptop.jpg", alt: "Duas profissionais colaborando em um laptop" },
  review: { src: "/editorial/review-laptop.jpg", alt: "Dois profissionais analisando informações em um laptop" },
  team: { src: "/editorial/team-review.jpg", alt: "Equipe revisando um tablet em conjunto" },
  group: { src: "/editorial/team-laptop.jpg", alt: "Três profissionais acompanhando o trabalho em um laptop" },
  analyst: { src: "/editorial/analyst.jpg", alt: "Profissional analisando dados em um laptop" },
} as const;

export type EditorialPhoto = keyof typeof photos;

function Overlay({ variant }: { variant: EditorialVariant }) {
  if (variant === "gauge") {
    return (
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M120 300 A200 200 0 0 1 520 300" fill="none" stroke="#d7ddd9" strokeWidth="28" />
        <path d="M120 300 A200 200 0 0 1 250 118" fill="none" stroke="#6cc24a" strokeWidth="28" />
        <path d="M250 118 A200 200 0 0 1 390 118" fill="none" stroke="#008751" strokeWidth="28" />
        <path d="M390 118 A200 200 0 0 1 520 300" fill="none" stroke="#005a36" strokeWidth="28" />
      </svg>
    );
  }
  if (variant === "trend") {
    return (
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="430" cy="168" r="132" fill="#008751" opacity="0.92" />
        <polyline
          points="24,268 92,248 148,256 210,214 268,228 340,176 410,188 490,132 616,78"
          fill="none"
          stroke="#008751"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (variant === "bars") {
    return (
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect x="78" y="168" width="28" height="132" fill="#0b2545" />
        <rect x="118" y="128" width="28" height="172" fill="#008751" />
        <rect x="158" y="188" width="28" height="112" fill="#0b2545" />
        <rect x="198" y="96" width="28" height="204" fill="#6cc24a" />
        <rect x="238" y="148" width="28" height="152" fill="#008751" />
        <circle cx="470" cy="150" r="118" fill="#eceeed" />
      </svg>
    );
  }
  if (variant === "wave") {
    return (
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="168" cy="210" r="118" fill="#ffffff" opacity="0.72" />
        <circle cx="470" cy="188" r="148" fill="#ffffff" opacity="0.78" />
        <path
          d="M0 250 C80 210, 140 290, 220 248 S360 190, 440 236 S560 300, 640 246"
          fill="none"
          stroke="#ffffff"
          strokeWidth="10"
          opacity="0.7"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" aria-hidden>
      <circle cx="455" cy="168" r="138" fill="#6cc24a" opacity="0.28" />
      <circle cx="455" cy="168" r="108" fill="#008751" opacity="0.88" />
      <circle cx="118" cy="292" r="78" fill="#ffffff" opacity="0.8" />
      <path
        d="M0 318 C90 286, 150 346, 240 312 S400 268, 500 308 S600 340, 640 318"
        fill="none"
        stroke="#ffffff"
        strokeWidth="8"
        opacity="0.55"
      />
    </svg>
  );
}

export function EditorialVisual({
  photo = "hero",
  variant = "circle",
  className,
  priority = false,
}: {
  photo?: EditorialPhoto;
  variant?: EditorialVariant;
  className?: string;
  priority?: boolean;
}) {
  const image = photos[photo];
  return (
    <figure
      className={cn(
        "editorial-grid relative isolate aspect-[16/10] overflow-hidden rounded-xl border border-line",
        className,
      )}
    >
      <Overlay variant={variant} />
      <Image
        src={withBasePath(image.src)}
        alt={image.alt}
        width={1280}
        height={720}
        priority={priority}
        className="absolute inset-0 z-10 h-full w-full object-cover object-bottom mix-blend-multiply"
      />
    </figure>
  );
}
