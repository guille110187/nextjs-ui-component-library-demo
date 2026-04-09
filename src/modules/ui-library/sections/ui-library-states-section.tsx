import { SectionHeading } from "@/components/ui/section-heading";
import { VariantGrid } from "@/components/ui-library/variant-grid";
import { comparisonRows } from "@/lib/ui-library/component-data";

export function UiLibraryStatesSection() {
  return (
    <section className="px-6 py-32 md:px-12" id="states">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          align="center"
          description="We believe in visual exhaustive testing. The comparison below shows how the button system behaves across core interaction states."
          eyebrow="States & Variants"
          title="Comparison across interaction states"
        />
        <div className="mt-14">
          <VariantGrid rows={comparisonRows} />
        </div>
      </div>
    </section>
  );
}
