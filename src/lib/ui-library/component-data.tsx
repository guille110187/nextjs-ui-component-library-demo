import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type {
  ComparisonRow,
  ComponentPreview,
  FooterLink,
  MetaBadge,
  NavLink,
  PatternItem,
  SelectOption,
} from "@/lib/ui-library/component-types";

export const navLinks: NavLink[] = [
  { href: "#components", label: "Components", active: true },
  { href: "#patterns", label: "Patterns" },
  { href: "#readme", label: "GitHub" },
];

export const heroMeta: MetaBadge[] = [
  { label: "v1.0.0", pulse: true },
  { label: "TypeScript" },
  { label: "Tailwind CSS" },
];

export const sizeOptions: SelectOption[] = [
  { label: "Starter", value: "starter" },
  { label: "Growth", value: "growth" },
  { label: "Scale", value: "scale" },
];

export const componentPreviews: ComponentPreview[] = [
  {
    id: "buttons",
    name: "Buttons",
    category: "Interactions",
    summary:
      "Layered CTA styles with a gradient primary, softened secondary surface, and a quieter outline treatment.",
    span: "wide",
    tone: "default",
    examples: [
      {
        title: "Action hierarchy",
        description: "Primary, secondary, and outline actions mirror the approved composition rhythm.",
        preview: (
          <div className="flex flex-wrap gap-4">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <button className="rounded-lg border border-border bg-transparent px-6 py-2.5 text-sm text-foreground-muted transition-colors hover:text-foreground">
              Outline
            </button>
          </div>
        ),
      },
    ],
  },
  {
    id: "overlays",
    name: "Overlays",
    category: "Dynamic",
    summary:
      "Dark elevated surfaces create contrast for modal and overlay moments without pulling away from the page.",
    span: "wide",
    tone: "dark",
    examples: [
      {
        title: "Layered sheet",
        description: "Blurred interior panel treatment echoes the approved reference hero cards.",
        preview: (
          <div className="relative mt-4 min-h-28 overflow-hidden">
            <div className="translate-y-4 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-md transition-transform group-hover:translate-y-0">
              <div className="mb-3 h-2 w-16 rounded-full bg-white/40" />
              <div className="h-12 w-full rounded-lg bg-white/10" />
            </div>
            <div className="absolute -bottom-14 -right-10 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
          </div>
        ),
      },
    ],
  },
  {
    id: "feedback",
    name: "Feedback",
    category: "Utility",
    summary:
      "Alert and info surfaces use tinted containers, subtle borders, and restrained iconography.",
    span: "narrow",
    tone: "muted",
    examples: [
      {
        title: "Status messaging",
        description: "Two semantic tones show feedback rhythm and hierarchy.",
        preview: (
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-lg border border-danger/10 bg-danger-soft/20 p-3">
              <span className="text-sm text-danger">!</span>
              <div className="h-2 w-24 rounded-full bg-danger/20" />
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-accent/10 bg-accent-soft/30 p-3">
              <span className="text-sm text-accent">i</span>
              <div className="h-2 w-32 rounded-full bg-accent/20" />
            </div>
          </div>
        ),
      },
    ],
  },
  {
    id: "inputs",
    name: "Inputs",
    category: "Forms",
    summary:
      "Search and form controls share the same low-contrast shells, generous radii, and subtle focus treatment.",
    span: "narrow",
    tone: "default",
    examples: [
      {
        title: "Text fields",
        description: "Base and active inputs use consistent shape and spacing.",
        preview: (
          <div className="space-y-4">
            <Input id="base-input" placeholder="Search components..." />
            <Input
              className="border-accent/20 ring-2 ring-accent/10"
              id="active-input"
              placeholder="Focused input"
            />
          </div>
        ),
      },
    ],
  },
  {
    id: "surfaces",
    name: "Surfaces",
    category: "Structural",
    summary:
      "Cards, trays, and background layers create the surface hierarchy used across the page.",
    span: "narrow",
    tone: "default",
    examples: [
      {
        title: "Surface stack",
        description: "A quick comparison of three interface levels.",
        preview: (
          <div className="flex gap-2">
            <div className="h-16 w-1/3 rounded-lg border border-border-soft bg-white shadow-sm" />
            <div className="h-16 w-1/3 rounded-lg bg-surface-low" />
            <div className="h-16 w-1/3 rounded-lg bg-surface-container" />
          </div>
        ),
      },
    ],
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    state: "Default",
    cells: [
      { key: "primary", preview: <Button size="sm">Click me</Button> },
      { key: "secondary", preview: <Button size="sm" variant="secondary">Click me</Button> },
      { key: "ghost", preview: <Button size="sm" variant="ghost">Click me</Button> },
    ],
  },
  {
    state: "Hover",
    active: true,
    cells: [
      { key: "primary", preview: <Button className="scale-[1.03]" size="sm">Click me</Button> },
      {
        key: "secondary",
        preview: <Button className="bg-[#ccdafd]" size="sm" variant="secondary">Click me</Button>,
      },
      {
        key: "ghost",
        preview: <Button className="bg-accent/5" size="sm" variant="ghost">Click me</Button>,
      },
    ],
  },
  {
    state: "Focus",
    cells: [
      {
        key: "primary",
        preview: <Button className="ring-4 ring-accent/20" size="sm">Click me</Button>,
      },
      {
        key: "secondary",
        preview: (
          <Button className="ring-4 ring-secondary-surface/60" size="sm" variant="secondary">
            Click me
          </Button>
        ),
      },
      {
        key: "ghost",
        preview: <Button className="underline underline-offset-4" size="sm" variant="ghost">Click me</Button>,
      },
    ],
  },
  {
    state: "Disabled",
    muted: true,
    cells: [
      { key: "primary", preview: <Button disabled size="sm">Click me</Button> },
      { key: "secondary", preview: <Button disabled size="sm" variant="secondary">Click me</Button> },
      { key: "ghost", preview: <Button disabled size="sm" variant="ghost">Click me</Button> },
    ],
  },
];

export const patternMenuItems: PatternItem[] = [
  { title: "Profile Settings", icon: "P", active: true },
  { title: "Security", icon: "S" },
  { title: "Billing", icon: "B" },
];

export const footerLinks: FooterLink[] = [
  { href: "#", label: "Documentation" },
  { href: "#", label: "Changelog" },
  { href: "#", label: "License" },
  { href: "#", label: "Support" },
];

export const ctaButtons = (
  <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
    <Button className="bg-white text-accent hover:bg-white/95 hover:text-accent" size="lg">
      Download Core
    </Button>
    <Button
      className="border border-white/20 bg-accent-dim text-white hover:bg-accent-dim/90 hover:text-white"
      size="lg"
      variant="secondary"
    >
      Documentation
    </Button>
  </div>
);

export const heroVisual = (
  <div className="relative">
    <div className="absolute inset-0 rounded-[40px] bg-accent/5 rotate-3 blur-3xl" />
    <Card className="relative rounded-[2rem] p-8 shadow-[var(--shadow-hero)]" tone="default">
      <div className="mb-8 flex items-center gap-4">
        <div className="atmospheric-gradient flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white">
          *
        </div>
        <div>
          <div className="mb-2 h-4 w-32 rounded-full bg-surface-high" />
          <div className="h-3 w-20 rounded-full bg-surface-container" />
        </div>
      </div>
      <div className="space-y-4">
        <div className="h-32 rounded-xl bg-surface-low" />
        <div className="grid grid-cols-3 gap-4">
          <div className="h-20 rounded-lg bg-surface-high" />
          <div className="h-20 rounded-lg bg-surface-high" />
          <div className="h-20 rounded-lg bg-surface-high" />
        </div>
      </div>
    </Card>
  </div>
);
