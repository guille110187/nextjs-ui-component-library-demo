import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

type SectionHeadingProps = {
  align?: "left" | "center";
  action?: ReactNode;
  eyebrow: string;
  description: string;
  title: string;
};

export function SectionHeading({
  action,
  align = "left",
  description,
  eyebrow,
  title,
}: SectionHeadingProps) {
  const alignmentClass = align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";

  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
      }
    >
      <div className={alignmentClass}>
        <Badge tone="neutral">{eyebrow}</Badge>
        <h2 className="font-headline mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-base leading-7 text-foreground-muted">{description}</p>
      </div>
      {action ? (
        <div className="flex items-center gap-8 lg:min-w-[320px] lg:justify-end">
          <div className="hidden h-px flex-1 bg-border-soft lg:block" />
          <div className="shrink-0">{action}</div>
        </div>
      ) : null}
    </div>
  );
}
