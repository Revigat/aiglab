import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { cn, withBasePath } from "@/lib/utils";

/**
 * Símbolo AIG Lab em 96px (arte em /public/brand, fundo transparente).
 * Sem preload: o LCP da home é o título, não o símbolo.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src={withBasePath("/brand/aig-mark-96.png")}
      alt=""
      aria-hidden
      width={96}
      height={96}
      loading="lazy"
      fetchPriority="low"
      className={cn("size-9 select-none object-contain", className)}
    />
  );
}

/** Wordmark "AIG Lab": sigla em peso forte, "Lab" em peso leve. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-1.5 leading-none text-fg", className)}>
      <span className="font-bold tracking-tight">{site.wordmark.strong}</span>
      <span className="font-light tracking-normal">{site.wordmark.light}</span>
    </span>
  );
}

export function Logo({
  className,
  compact = false,
  markOnlyOnMobile = false,
}: {
  className?: string;
  compact?: boolean;
  /** Esconde o wordmark abaixo de `sm`, deixando só o símbolo. */
  markOnlyOnMobile?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 rounded-md", className)}
      aria-label={`AIG Lab, ${site.tagline}, página inicial`}
    >
      <LogoMark className="size-10" />
      <span className={cn("flex-col leading-none", markOnlyOnMobile ? "hidden sm:flex" : "flex")}>
        <Wordmark className="text-[19px]" />
        {!compact && (
          <span className="logo-tagline font-misc mt-1 text-xs text-fg-subtle">{site.tagline}</span>
        )}
      </span>
    </Link>
  );
}
