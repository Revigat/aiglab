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
   * @deprecated Prefer `compact` no header. Mantido por compatibilidade:
   * no mobile usa a versão reforçada; a partir de `sm`, o lockup completo.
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

  // Header (`compact`): sempre a versão reforçada, sem descriptor ilegível.
  // Footer / demais: lockup completo com "Governança + Engenharia de IA".
  const useSmall = compact || markOnlyOnMobile;

  return (
    <Link
      href="/"
      className={cn(
        "flex shrink-0 items-center overflow-visible rounded-md",
        inverted ? "text-white" : "text-fg",
        className,
      )}
      aria-label={`${site.name}, ${site.tagline}, página inicial`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={useSmall ? smallSrc : fullSrc}
        alt=""
        width={compact ? 180 : 240}
        height={compact ? 48 : 72}
        className={cn(
          "w-auto select-none object-contain object-left",
          compact
            ? // Mobile: compacto o bastante para caber com menu; sm+: um pouco maior
              "h-8 max-w-[7.25rem] min-[400px]:max-w-[8.25rem] sm:h-10 sm:max-w-[11.5rem] lg:h-11 lg:max-w-[13rem]"
            : markOnlyOnMobile
              ? "h-8 max-w-[7.25rem] sm:hidden"
              : "h-10 max-w-[min(100%,14.5rem)] sm:h-11 sm:max-w-[min(100%,16rem)]",
        )}
      />
      {markOnlyOnMobile && !compact ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fullSrc}
          alt=""
          width={240}
          height={72}
          className="hidden h-11 w-auto max-w-[min(100%,15rem)] select-none object-contain object-left sm:block lg:h-12"
        />
      ) : null}
    </Link>
  );
}
