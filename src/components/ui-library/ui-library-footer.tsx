import { footerLinks } from "@/lib/ui-library/component-data";

export function UiLibraryFooter() {
  return (
    <footer className="w-full border-t border-border-soft bg-surface">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-8 px-6 py-24 text-sm md:flex-row md:px-12">
        <div className="flex flex-col items-center gap-4 md:items-start">
          <span className="font-headline text-lg font-bold text-foreground">ElevatedUI</span>
          <p className="text-center text-foreground-muted md:text-left">
            2024 ElevatedUI. Crafted for editorial excellence.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {footerLinks.map((link) => (
            <a className="text-foreground-muted transition-colors hover:text-accent" href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
