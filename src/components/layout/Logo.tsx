import Link from "next/link";
import { site } from "@/config/site";
import { cn, withBasePath } from "@/lib/utils";

/**
 * Emblema portal/escudo "A" vetorizado a partir da arte aprovada.
 * Pilares usam `currentColor`; a trave permanece esmeralda.
 */
export function LogoMark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 276 297"
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      className={cn("h-9 w-auto shrink-0 select-none", className)}
    >
      {title ? <title>{title}</title> : null}
      <g transform="translate(0 297) scale(0.1 -0.1)">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M960 2794 c-162 -96 -361 -211 -441 -256 l-145 -83 -47 -280 c-104 -628 -305 -1851 -312 -1905 l-6 -45 169 -113 169 -112 215 132 216 133 6 50 c3 28 19 151 35 275 16 124 26 228 23 232 -4 3 -153 103 -332 222 l-324 216 347 0 c191 0 347 2 347 5 0 3 18 146 40 317 22 172 40 318 40 325 0 7 68 58 150 115 l150 102 0 423 c0 233 -1 423 -2 422 -2 0 -136 -79 -298 -175z"
        />
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M1460 2548 l1 -423 149 -100 c112 -75 150 -106 154 -125 3 -14 21 -149 41 -300 19 -151 38 -290 40 -307 l6 -33 341 -2 341 -3 -326 -217 c-221 -148 -327 -224 -327 -235 0 -10 14 -134 32 -275 l31 -258 111 -67 c61 -36 160 -98 219 -135 l108 -69 170 112 c123 81 168 116 165 128 -2 9 -7 39 -11 66 -7 51 -57 365 -170 1050 -35 215 -90 549 -122 744 l-58 354 -50 32 c-27 18 -108 66 -180 107 -71 41 -220 127 -330 190 -110 63 -230 132 -267 152 l-68 38 0 -424z"
        />
        <path
          className="fill-brand-500"
          fillRule="evenodd"
          d="M239 1250 c-7 -5 5 -18 31 -36 22 -16 61 -44 85 -61 24 -18 47 -33 50 -33 4 0 43 -25 88 -57 107 -73 190 -129 236 -158 9 -5 41 -27 71 -47 l56 -38 511 0 c442 0 512 2 523 15 7 8 16 15 21 15 5 0 46 26 92 57 171 118 224 153 232 153 5 0 15 7 24 16 9 8 65 48 125 87 60 40 111 77 113 84 5 13 -2236 16 -2258 3z"
        />
      </g>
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
  /** Esconde o lockup abaixo de `sm`, deixando só o símbolo. */
  markOnlyOnMobile?: boolean;
  /** Usa a versão clara do lockup (fundo escuro). */
  inverted?: boolean;
}) {
  const lockupSrc = withBasePath(
    inverted ? "/brand/aig-lockup-inverted.svg" : "/brand/aig-lockup.svg",
  );

  return (
    <Link
      href="/"
      className={cn(
        "flex items-center rounded-md",
        inverted ? "text-white" : "text-fg",
        className,
      )}
      aria-label={`AIG Lab, ${site.tagline}, página inicial`}
    >
      {markOnlyOnMobile ? <LogoMark className="h-10 sm:hidden" /> : null}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={lockupSrc}
        alt=""
        width={220}
        height={60}
        className={cn(
          "w-auto max-w-[min(100%,22rem)] select-none object-contain object-left",
          compact ? "h-11 sm:h-12" : "h-12 sm:h-[52px]",
          markOnlyOnMobile ? "hidden sm:block" : "block",
        )}
      />
    </Link>
  );
}
