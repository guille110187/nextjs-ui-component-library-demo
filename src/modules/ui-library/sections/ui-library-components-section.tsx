import { ComponentPreviewCard } from "@/components/ui-library/component-preview-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { componentPreviews } from "@/lib/ui-library/component-data";

export function UiLibraryComponentsSection() {
  return (
    <section className="bg-surface-low py-32 px-6 md:px-12" id="components">
      <div className="mx-auto max-w-[1440px] space-y-16">
        <SectionHeading
          action={
            <button className="group inline-flex items-center gap-2 font-semibold text-accent">
              Browse Full Registry
              <span className="transition-transform group-hover:translate-x-1">{"->"}</span>
            </button>
          }
          description="Every primitive is designed to be highly composable, strictly typed, and visually cohesive across page modules."
          eyebrow="Architecture of Elements"
          title="Architecture of elements"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {componentPreviews.map((preview) => (
            <ComponentPreviewCard key={preview.id} preview={preview} />
          ))}
        </div>
      </div>
    </section>
  );
}
