import type { Product } from "@/lib/catalog";

// Groups the catalogue's free-text fabric values ("Twill Cotton", "Blended Polyester Cotton",
// "Polycotton" …) into a few filter options for the product finder.
export const FABRICS = ["Cotton", "Poly-cotton", "Polyester", "Other"] as const;
export type Fabric = (typeof FABRICS)[number];

export function productFabric(product: Product): Fabric | null {
  const value = product.specs.find(([k]) => /^(fabric|material)$/i.test(k))?.[1];
  if (!value) return null;
  const v = value.toLowerCase();
  const poly = /poly/.test(v);
  const cotton = /cotton/.test(v);
  if (poly && cotton) return "Poly-cotton";
  if (cotton) return "Cotton";
  if (poly) return "Polyester";
  return "Other";
}
