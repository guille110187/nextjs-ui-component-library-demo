import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "atmospheric-gradient border border-transparent text-accent-foreground shadow-[0_18px_32px_-18px_rgba(37,76,228,0.7)] hover:scale-[1.02] hover:shadow-[0_24px_40px_-20px_rgba(37,76,228,0.75)] focus-visible:outline-accent disabled:scale-100 disabled:bg-surface-highest disabled:text-foreground-muted disabled:shadow-none",
  secondary:
    "border border-transparent bg-secondary-surface text-secondary-foreground shadow-[0_12px_32px_-24px_rgba(67,82,111,0.5)] hover:bg-[#ccdafd] hover:text-foreground focus-visible:outline-accent disabled:bg-surface-highest disabled:text-foreground-muted disabled:shadow-none",
  ghost:
    "border border-transparent bg-transparent text-accent hover:bg-accent/5 focus-visible:outline-accent disabled:text-foreground-muted",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 rounded-lg px-4 text-sm",
  md: "h-11 rounded-lg px-5 text-sm",
  lg: "h-14 rounded-xl px-8 text-lg",
};

export function Button({
  className = "",
  fullWidth = false,
  size = "md",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold tracking-tight transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      type={type}
      {...props}
    />
  );
}
