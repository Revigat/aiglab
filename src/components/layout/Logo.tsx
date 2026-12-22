import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Emblema portal/escudo "A" em SVG vetorial.
 * Pilares usam `currentColor` para inverter em fundos escuros; a trave permanece esmeralda.
 */
export function LogoMark({
  className,
  title,
}: {
  className?: string;
  /** Se definido, o SVG deixa de ser aria-hidden e usa este título acessível. */
  title?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 106"
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      className={cn("size-9 shrink-0 select-none", className)}
    >
      {title ? <title>{title}</title> : null}
      <path
        fill="currentColor"
        d="M46.40,1.20 L46.40,28.00 L35.00,35.50 L32.00,56.50 L32.00,58.80 L11.80,58.80 L30.00,71.20 L30.50,72.00 L28.80,90.00 L13.80,99.20 L2.00,91.00 L13.20,18.00 Z"
      />
      <path
        fill="currentColor"
        d="M53.60,1.20 L53.60,28.00 L65.00,35.50 L68.00,56.50 L68.00,58.80 L88.20,58.80 L70.00,71.20 L69.50,72.00 L71.20,90.00 L86.20,99.20 L98.00,91.00 L86.80,18.00 Z"
      />
      <path
        className="fill-brand-500"
        d="M11.80,58.80 L88.20,58.80 L70.00,71.20 L30.00,71.20 Z"
      />
    </svg>
  );
}

/** Wordmark "AIG | LAB": ambos em caixa alta bold extended, divisor esmeralda. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "logo-wordmark inline-flex items-center",
        className,
      )}
    >
      <span className="logo-wordmark-text">{site.wordmark.strong}</span>
      <span className="logo-wordmark-divider bg-brand-500" aria-hidden />
      <span className="logo-wordmark-text">{site.wordmark.light}</span>
    </span>
  );
}

export function Logo({
  className,
  compact = false,
  markOnlyOnMobile = false,
  inverted = false,
}: {
  className?: string;
  compact?: boolean;
  /** Esconde o wordmark abaixo de `sm`, deixando só o símbolo. */
  markOnlyOnMobile?: boolean;
  /** Pilares e texto claros; trave esmeralda permanece. Use em fundo escuro. */
  inverted?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2.5 rounded-md",
        inverted ? "text-white" : "text-fg",
        className,
      )}
      aria-label={`AIG Lab, ${site.tagline}, página inicial`}
    >
      <LogoMark className="size-10" />
      <span
        className={cn(
          "min-w-0 flex-col leading-none",
          markOnlyOnMobile ? "hidden sm:flex" : "flex",
        )}
      >
        <Wordmark />
        {!compact && (
          <span
            className={cn(
              "logo-tagline mt-1",
              inverted ? "text-white/70" : "text-fg-subtle",
            )}
          >
            {site.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
