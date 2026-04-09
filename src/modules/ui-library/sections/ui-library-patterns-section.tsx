import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/ui/section-heading";
import { ModalDemo } from "@/components/ui-library/modal-demo";

export function UiLibraryPatternsSection() {
  return (
    <section className="border-t border-surface-container bg-white px-6 py-32 md:px-12" id="patterns">
      <div className="mx-auto max-w-[1440px] space-y-16">
        <SectionHeading
          description="Components are only half the story. These layouts show how the primitives combine into more complete interface patterns."
          eyebrow="System Thinking"
          title="Composition beyond isolated parts"
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-2xl bg-surface-low p-1">
              <Card className="rounded-[14px] border-border-soft p-6 shadow-sm">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="min-w-[200px] flex-grow">
                    <Input
                      leading={<span className="text-sm text-foreground-subtle">S</span>}
                      placeholder="Search resources..."
                    />
                  </div>
                  <Button className="bg-surface-low text-foreground-muted hover:bg-surface-high" variant="secondary">
                    Filters
                  </Button>
                  <div className="hidden h-8 w-px bg-border-soft md:block" />
                  <Button>Create New</Button>
                </div>
              </Card>
            </div>

            <EmptyState
              actionSlot={
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>x</span>
                  Clear All Filters
                </button>
              }
              description="We couldn't find any components matching your search criteria. Try a different term or browse the categories."
              icon="IN"
              title="No results found"
            />
          </div>
          <ModalDemo />
        </div>
      </div>
    </section>
  );
}
