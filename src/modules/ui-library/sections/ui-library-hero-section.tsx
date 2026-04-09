import { Badge } from "@/components/ui/badge";
import { heroMeta, heroVisual } from "@/lib/ui-library/component-data";

export function UiLibraryHeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-40 pt-32 md:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="relative">
          <div className="max-w-3xl">
            <Badge className="mb-8" tone="neutral">
              Frontend Primitives
            </Badge>
            <h1 className="font-headline mb-8 text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-[3.5rem]">
              Systematic Excellence
            </h1>
            <p className="mb-10 max-w-xl text-xl leading-relaxed text-foreground-muted">
              A refined collection of UI components architected for Next.js and Tailwind
              CSS. Built with accessibility and editorial aesthetics at its core.
            </p>
            <div className="flex flex-wrap gap-3">
              {heroMeta.map((item) => (
                <div
                  className="flex items-center gap-2 rounded-lg border border-border-soft bg-surface-lowest px-4 py-2 shadow-sm"
                  key={item.label}
                >
                  {item.pulse ? <span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> : null}
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute right-[-100px] top-10 hidden h-[500px] w-[700px] xl:block">
            <div className="relative p-8">{heroVisual}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
