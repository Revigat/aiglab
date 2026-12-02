import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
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
        "inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 whitespace-normal rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-center font-misc text-[10px] text-brand-300 sm:text-[11px]",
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
  const titleClass = cn(
    "font-display text-fg",
    Tag === "h1"
      ? "text-[2.75rem] sm:text-6xl lg:text-[5.25rem]"
      : "text-[2.15rem] sm:text-[2.85rem] lg:text-[3.6rem]",
  );

  return (
    <div className={cn("max-w-3xl min-w-0", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal>
          <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
        </Reveal>
      )}
      {typeof title === "string" ? (
        <SplitHeadline as={Tag} mask className={titleClass}>
          {title}
        </SplitHeadline>
      ) : (
        <Reveal>
          <Tag className={cn(titleClass, "text-balance")}>{title}</Tag>
        </Reveal>
      )}
      {description && (
        <Reveal>
          <p className="mt-5 text-pretty text-base leading-relaxed text-fg-muted sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
      {children ? <Reveal>{children}</Reveal> : null}
    </div>
  );
}
