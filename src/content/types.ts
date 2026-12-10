export type Content = {
  brand: string; vars: Record<string, string>;
  nav: { links: string[]; cta: string };
  hero: { line1: [string, string]; line2: string; lead: [string, string]; demo: string; discover: string };
  lens: { title: string; item: string; scoreLabel: string; metrics: { label: string; value: string }[] };
  clarity: { line1: [string, string]; line2: string; text: string; stats: { value: string; text: string }[] };
  art: Record<string, never>;
};
