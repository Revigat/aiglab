import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** Largura tipográfica do lockup (viewBox); subtítulo usa o mesmo valor em textLength. */
const WORDMARK_WIDTH = 248;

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
        d="M46.40,1.20 L46.40,28.00 L35.00,35.50 L32.00,55.20 L32.00,57.60 L10.80,57.60 L28.80,72.40 L29.50,73.20 L28.80,90.00 L13.80,99.20 L2.00,91.00 L13.20,18.00 Z"
      />
      <path
        fill="currentColor"
        d="M53.60,1.20 L53.60,28.00 L65.00,35.50 L68.00,55.20 L68.00,57.60 L89.20,57.60 L71.20,72.40 L70.50,73.20 L71.20,90.00 L86.20,99.20 L98.00,91.00 L86.80,18.00 Z"
      />
      <path
        className="fill-brand-500"
        d="M10.80,57.60 L89.20,57.60 L71.20,72.40 L28.80,72.40 Z"
      />
    </svg>
  );
}

/**
 * Wordmark + subtítulo em SVG.
 * `spacingAndGlyphs` estica os glifos (efeito extended) sem abrir lacunas exageradas;
 * o subtítulo compartilha a mesma largura via textLength.
 */
export function Wordmark({
  className,
  showTagline = true,
  inverted = false,
}: {
  className?: string;
  showTagline?: boolean;
  inverted?: boolean;
}) {
  const tag = site.tagline.toUpperCase();
  const font = "var(--font-sans), ui-sans-serif, system-ui, sans-serif";
  const leftW = 102;
  const gap = 10;
  const dividerW = 3.2;
  const dividerX = leftW + gap;
  const rightX = dividerX + dividerW + gap;
  const rightW = WORDMARK_WIDTH - rightX;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={showTagline ? `0 0 ${WORDMARK_WIDTH} 52` : `0 0 ${WORDMARK_WIDTH} 28`}
      fill="none"
      aria-hidden
      className={cn(
        showTagline ? "h-[2.4rem]" : "h-7",
        "w-auto max-w-full select-none",
        className,
      )}
    >
      <text
        x="0"
        y="22"
        fill="currentColor"
        fontFamily={font}
        fontSize="26"
        fontWeight="700"
        textLength={leftW}
        lengthAdjust="spacingAndGlyphs"
      >
        {site.wordmark.strong}
      </text>
      <rect
        x={dividerX}
        y="2.5"
        width={dividerW}
        height="21.5"
        className="fill-brand-500"
      />
      <text
        x={rightX}
        y="22"
        fill="currentColor"
        fontFamily={font}
        fontSize="26"
        fontWeight="700"
        textLength={rightW}
        lengthAdjust="spacingAndGlyphs"
      >
        {site.wordmark.light}
      </text>
      {showTagline ? (
        <text
          x="0"
          y="44"
          fill={inverted ? "rgba(255,255,255,0.72)" : "#4f5855"}
          fontFamily={font}
          fontSize="9"
          fontWeight="500"
          textLength={WORDMARK_WIDTH}
          lengthAdjust="spacing"
        >
          {tag}
        </text>
      ) : null}
    </svg>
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
      <LogoMark className="h-10 w-auto" />
      <Wordmark
        className={cn(markOnlyOnMobile && "hidden sm:block")}
        showTagline={!compact}
        inverted={inverted}
      />
    </Link>
  );
}
