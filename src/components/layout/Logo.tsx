import Link from "next/link";
import { site } from "@/config/site";
import { cn, withBasePath } from "@/lib/utils";

/**
 * Ícone Polaris (estrela) — uso avulso quando só o símbolo cabe.
 */
export function LogoMark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath("/brand/polaris-icone.svg")}
      alt=""
      width={40}
      height={40}
      aria-hidden={title ? undefined : true}
      title={title}
      className={cn("size-10 shrink-0 select-none object-contain", className)}
    />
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
  /**
   * No mobile, usa a versão reforçada (pequeno) do lockup;
   * a partir de `sm`, o lockup completo com descriptor.
   */
  markOnlyOnMobile?: boolean;
  /** Versão clara do lockup (fundo escuro). */
  inverted?: boolean;
}) {
  const fullSrc = withBasePath(
    inverted ? "/brand/polaris-fundo-escuro.svg" : "/brand/polaris-fundo-claro.svg",
  );
  const smallSrc = withBasePath(
    inverted
      ? "/brand/polaris-pequeno-fundo-escuro.svg"
      : "/brand/polaris-pequeno-fundo-claro.svg",
  );

  // Compact / mobile-first: reforçado. Desktop com markOnlyOnMobile: completo.
  const primarySrc = compact || markOnlyOnMobile ? smallSrc : fullSrc;
  const desktopSrc = fullSrc;

  return (
    <Link
      href="/"
      className={cn(
        "flex items-center overflow-visible rounded-md",
        inverted ? "text-white" : "text-fg",
        className,
      )}
      aria-label={`${site.name}, ${site.tagline}, página inicial`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={primarySrc}
        alt=""
        width={compact ? 200 : 220}
        height={compact ? 54 : 60}
        className={cn(
          "w-auto select-none object-contain object-left",
          markOnlyOnMobile
            ? "max-w-[min(100%,9.75rem)] h-9"
            : compact
              ? "max-w-[min(100%,14.5rem)] h-10 sm:h-11"
              : "max-w-[min(100%,14.5rem)] h-10 sm:h-11",
          markOnlyOnMobile ? "sm:hidden" : "block",
        )}
      />
      {markOnlyOnMobile ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={desktopSrc}
          alt=""
          width={240}
          height={72}
          className="hidden h-12 w-auto max-w-[min(100%,16.5rem)] select-none object-contain object-left sm:block lg:h-[52px]"
        />
      ) : null}
    </Link>
  );
}
