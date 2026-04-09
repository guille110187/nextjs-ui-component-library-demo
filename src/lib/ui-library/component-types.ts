import type { ReactNode } from "react";

export type NavLink = {
  href: string;
  label: string;
  active?: boolean;
};

export type MetaBadge = {
  label: string;
  pulse?: boolean;
};

export type SelectOption = {
  label: string;
  value: string;
};

export type ComponentExample = {
  title: string;
  description: string;
  preview: ReactNode;
};

export type ComponentPreview = {
  id: string;
  name: string;
  category: string;
  summary: string;
  tone?: "default" | "dark" | "muted" | "bright";
  span?: "wide" | "narrow";
  examples: ComponentExample[];
};

export type ComparisonCell = {
  key: string;
  preview: ReactNode;
};

export type ComparisonRow = {
  state: string;
  active?: boolean;
  muted?: boolean;
  cells: ComparisonCell[];
};

export type PatternItem = {
  title: string;
  icon: string;
  active?: boolean;
};

export type FooterLink = {
  href: string;
  label: string;
};
