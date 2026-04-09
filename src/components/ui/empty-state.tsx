import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type EmptyStateProps = {
  actionLabel?: string;
  actionSlot?: ReactNode;
  icon?: ReactNode;
  onAction?: () => void;
  title: string;
  description: string;
};

export function EmptyState({
  actionLabel,
  actionSlot,
  description,
  icon,
  onAction,
  title,
}: EmptyStateProps) {
  return (
    <Card className="border-2 border-dashed border-border-soft bg-surface-low px-8 py-14 text-center shadow-none">
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-high text-lg text-foreground-subtle shadow-[0_10px_30px_-22px_rgba(42,52,57,0.3)]">
          {icon ?? "[]"}
        </div>
        <div className="space-y-2">
          <h3 className="font-headline text-xl font-bold tracking-tight text-foreground">{title}</h3>
          <p className="max-w-md text-sm leading-6 text-foreground-muted">{description}</p>
        </div>
        {actionSlot ? actionSlot : null}
        {actionLabel && onAction ? (
          <Button onClick={onAction} variant="ghost">
            {actionLabel}
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
