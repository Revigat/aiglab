import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: ReactNode;
};

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-center font-misc text-[10px] text-brand-300 sm:text-[11px]",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-brand-400" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  className,
  children,
}: Props) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
      <Tag
        className={cn(
          "text-balance font-display text-fg",
          Tag === "h1"
            ? "text-[2.75rem] sm:text-6xl lg:text-[5.25rem]"
            : "text-[2.15rem] sm:text-[2.85rem] lg:text-[3.6rem]",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className="mt-5 text-pretty text-base leading-relaxed text-fg-muted sm:text-lg">
          {description}
        </p>
      )}
      {children}
    </Reveal>
  );
}
