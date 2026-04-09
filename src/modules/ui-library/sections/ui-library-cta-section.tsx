import { ctaButtons } from "@/lib/ui-library/component-data";

export function UiLibraryCtaSection() {
  return (
    <section className="px-6 py-32 md:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="atmospheric-gradient relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center shadow-[var(--shadow-hero)] md:px-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="relative z-10">
            <h2 className="font-headline mb-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              Ready to build better?
            </h2>
            <p className="mx-auto mb-10 max-w-xl text-lg text-white/80">
              Join thousands of developers building editorial-grade interfaces with our
              Next.js primitive library.
            </p>
            {ctaButtons}
          </div>
        </div>
      </div>
    </section>
  );
}
