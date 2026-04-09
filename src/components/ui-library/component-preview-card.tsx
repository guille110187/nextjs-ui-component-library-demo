import { Card } from "@/components/ui/card";
import { ComponentExampleRow } from "@/components/ui-library/component-example-row";
import type { ComponentPreview } from "@/lib/ui-library/component-types";

type ComponentPreviewCardProps = {
  preview: ComponentPreview;
};

export function ComponentPreviewCard({ preview }: ComponentPreviewCardProps) {
  const tone =
    preview.tone === "dark"
      ? "dark"
      : preview.tone === "muted"
        ? "muted"
        : "default";

  return (
    <Card
      className={[
        preview.span === "wide" ? "md:col-span-3" : "md:col-span-2",
        tone === "muted" ? "bg-surface-highest" : "",
      ].join(" ")}
      description={preview.summary}
      eyebrow={preview.category}
      title={preview.name}
      tone={tone}
    >
      <div className="space-y-4">
        {preview.examples.map((example) => (
          <ComponentExampleRow example={example} key={example.title} />
        ))}
      </div>
    </Card>
  );
}
