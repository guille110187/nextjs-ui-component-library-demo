import { Card } from "@/components/ui/card";
import type { ComponentExample } from "@/lib/ui-library/component-types";

type ComponentExampleRowProps = {
  example: ComponentExample;
};

export function ComponentExampleRow({ example }: ComponentExampleRowProps) {
  return (
    <Card className="border-border-soft bg-white/80 p-0 shadow-none">
      <div className="space-y-5 rounded-[14px] p-5">
        <div>
          <h4 className="font-headline text-base font-bold tracking-tight text-foreground">{example.title}</h4>
          <p className="mt-2 text-sm leading-6 text-foreground-muted">
            {example.description}
          </p>
        </div>
        <div className="rounded-xl border border-border-soft bg-surface-low p-5">
          {example.preview}
        </div>
      </div>
    </Card>
  );
}
