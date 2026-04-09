import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { navLinks } from "@/lib/ui-library/component-data";

export function UiLibraryTopNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border-soft bg-surface/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-12">
          <a className="font-headline text-xl font-bold tracking-tight text-foreground" href="#">
            ElevatedUI
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                className={[
                  "pb-1 text-sm transition-colors",
                  link.active
                    ? "border-b-2 border-accent font-semibold text-accent"
                    : "text-foreground-muted hover:text-foreground",
                ].join(" ")}
                href={link.href}
                key={link.label}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative hidden lg:block">
            <Input
              className="w-64"
              leading={<span className="text-sm text-foreground-subtle">S</span>}
              placeholder="Search components..."
            />
          </div>
          <Button size="sm">Get Started</Button>
        </div>
      </nav>
    </header>
  );
}
