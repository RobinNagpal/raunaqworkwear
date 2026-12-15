import type { Product } from "@/lib/catalog";

// Swatch colours for the colour names used in the IndiaMART catalogue. These are close
// matches to typical workwear fabric shades, not exact dye references.
const SWATCH: Record<string, string> = {
  orange: "#f47a20",
  "navy blue": "#1f2a52",
  "royal blue": "#2b5cc8",
  blue: "#2f6fd0",
  khaki: "#b9a073",
  brown: "#6b4a2b",
  grey: "#8a8f98",
  yellow: "#f2c230",
  green: "#2f7d3a",
  red: "#c62828",
  white: "#ffffff",
  black: "#111111",
};

const MORE = /\b(others?|any|all)\b.*\b(order|colou?rs?)\b|\bcust?om colou?r/i;

export type Swatch = { name: string; hex: string };

// Colours a product comes in, read from its "Color" spec and any "Colours: …" feature line.
// `more` is true when the listing says other colours can be made on order.
export function productColours(product: Product): { swatches: Swatch[]; more: boolean } {
  const sources = [
    ...product.specs.filter(([k]) => /^colou?rs?$/i.test(k)).map(([, v]) => v),
    ...product.features.filter((f) => /^colou?rs?:/i.test(f)).map((f) => f.replace(/^colou?rs?:\s*/i, "")),
  ];
  const seen = new Map<string, Swatch>();
  let more = false;
  for (const text of sources) {
    if (MORE.test(text)) more = true;
    for (const part of text.split(/,|\band\b|\bor\b|\//i)) {
      const key = part.trim().toLowerCase();
      const hex = SWATCH[key];
      if (hex && !seen.has(key)) {
        seen.set(key, { name: key.replace(/\b\w/g, (c) => c.toUpperCase()), hex });
      }
    }
  }
  return { swatches: [...seen.values()], more };
}
