import type { SelectHTMLAttributes } from "react";

import type { SelectOption } from "@/lib/ui-library/component-types";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: SelectOption[];
};

export function Select({ className = "", id, label, options, ...props }: SelectProps) {
  return (
    <label className="flex w-full flex-col gap-2 text-sm">
      {label ? <span className="font-medium text-foreground">{label}</span> : null}
      <div className="relative">
        <select
          id={id}
          className={[
            "h-11 w-full appearance-none rounded-xl border border-border-soft bg-surface-low px-4 pr-10 text-sm text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] outline-none transition-all focus:border-accent/20 focus:bg-surface-lowest focus:ring-2 focus:ring-accent/10",
            className,
          ].join(" ")}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs text-foreground-subtle">
          v
        </span>
      </div>
    </label>
  );
}
