import { UiLibraryFooter } from "@/components/ui-library/ui-library-footer";
import { UiLibraryTopNav } from "@/components/ui-library/ui-library-top-nav";
import { UiLibraryComponentsSection } from "@/modules/ui-library/sections/ui-library-components-section";
import { UiLibraryCtaSection } from "@/modules/ui-library/sections/ui-library-cta-section";
import { UiLibraryHeroSection } from "@/modules/ui-library/sections/ui-library-hero-section";
import { UiLibraryPatternsSection } from "@/modules/ui-library/sections/ui-library-patterns-section";
import { UiLibraryStatesSection } from "@/modules/ui-library/sections/ui-library-states-section";

export function UiLibraryPage() {
  return (
    <div className="min-h-screen bg-surface selection:bg-accent-soft selection:text-accent">
      <UiLibraryTopNav />
      <main className="pt-20">
        <UiLibraryHeroSection />
        <UiLibraryComponentsSection />
        <UiLibraryStatesSection />
        <UiLibraryPatternsSection />
        <UiLibraryCtaSection />
      </main>
      <UiLibraryFooter />
    </div>
  );
}
