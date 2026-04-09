import type { ComponentPropsWithoutRef, ReactNode } from "react";

type CardProps = ComponentPropsWithoutRef<"div"> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  footer?: ReactNode;
  tone?: "default" | "muted" | "dark";
};

const toneClasses = {
  dark: "border-transparent bg-foreground text-surface-lowest shadow-[var(--shadow-card)]",
  default: "border border-border-soft bg-surface-lowest shadow-[var(--shadow-soft)]",
  muted: "border border-border-soft bg-surface-low shadow-none",
};

export function Card({
  children,
  className = "",
  description,
  eyebrow,
  footer,
  tone = "default",
  title,
  ...props
}: CardProps) {
  return (
    <div
      className={[
        "rounded-2xl p-8",
        tone === "default" ? "backdrop-blur-[2px]" : "",
        toneClasses[tone],
        className,
      ].join(" ")}
      {...props}
    >
      {eyebrow || title || description ? (
        <header className="mb-5 space-y-2">
          {eyebrow ? (
            <p
              className={[
                "text-[10px] font-bold uppercase tracking-[0.2em]",
                tone === "dark" ? "text-white/60" : "text-foreground-subtle",
              ].join(" ")}
            >
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h3
              className={[
                "font-headline text-2xl font-bold tracking-tight",
                tone === "dark" ? "text-surface-lowest" : "text-foreground",
              ].join(" ")}
            >
              {title}
            </h3>
          ) : null}
          {description ? (
            <p
              className={[
                "max-w-2xl text-sm leading-6",
                tone === "dark" ? "text-white/70" : "text-foreground-muted",
              ].join(" ")}
            >
              {description}
            </p>
          ) : null}
        </header>
      ) : null}
      <div>{children}</div>
      {footer ? (
        <div
          className={[
            "mt-6 pt-4",
            tone === "dark" ? "border-t border-white/10" : "border-t border-border-soft",
          ].join(" ")}
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
}
