import type { HTMLAttributes } from "react";

type BadgeTone = "neutral" | "accent" | "success" | "warning";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
};

const toneClasses: Record<BadgeTone, string> = {
  neutral: "border border-border-soft bg-surface-high text-foreground-muted shadow-[0_6px_24px_-18px_rgba(42,52,57,0.3)]",
  accent: "border border-accent/10 bg-accent-soft text-accent shadow-[0_8px_24px_-18px_rgba(37,76,228,0.45)]",
  success: "border border-secondary-surface/60 bg-secondary-surface text-secondary-foreground",
  warning: "border border-danger/10 bg-danger-soft/20 text-danger",
};

export function Badge({ children, className = "", tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.18em] uppercase",
        toneClasses[tone],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
