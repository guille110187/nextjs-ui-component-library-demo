import type { InputHTMLAttributes } from "react";
import type { ReactNode } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
  hint?: string;
  label?: string;
  leading?: ReactNode;
};

export function Input({
  error,
  hint,
  id,
  label,
  className = "",
  leading,
  ...props
}: InputProps) {
  const describedBy = [
    hint ? `${id}-hint` : null,
    error ? `${id}-error` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className="flex w-full flex-col gap-2 text-sm">
      {label ? <span className="font-medium text-foreground">{label}</span> : null}
      <div className="relative">
        {leading ? (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-foreground-subtle">
            {leading}
          </span>
        ) : null}
        <input
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          id={id}
          className={[
            "h-11 w-full rounded-xl border border-border-soft bg-surface-low px-4 text-sm text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] outline-none transition-all placeholder:text-foreground-subtle focus:border-accent/20 focus:bg-surface-lowest focus:ring-2",
            leading ? "pl-10" : "",
            error ? "focus:ring-danger/20" : "focus:ring-accent/10",
            className,
          ].join(" ")}
          {...props}
        />
      </div>
      {hint ? (
        <span className="text-xs leading-5 text-foreground-subtle" id={`${id}-hint`}>
          {hint}
        </span>
      ) : null}
      {error ? (
        <span className="text-xs font-medium leading-5 text-danger" id={`${id}-error`}>
          {error}
        </span>
      ) : null}
    </label>
  );
}
