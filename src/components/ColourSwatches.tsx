import type { Product } from "@/lib/catalog";
import { productColours } from "@/lib/colours";

// Coloured dots for the colours a product comes in. `size="sm"` is for product cards
// (dots only); the default shows a label and the colour names for the product page.
export function ColourSwatches({ product, size = "md" }: { product: Product; size?: "sm" | "md" }) {
  const { swatches, more } = productColours(product);
  if (swatches.length === 0) return null;

  if (size === "sm") {
    const shown = swatches.slice(0, 6);
    const extra = swatches.length - shown.length;
    return (
      <div className="mt-2 flex items-center gap-1" aria-label={`Colours: ${swatches.map((s) => s.name).join(", ")}`}>
        {shown.map((s) => (
          <span
            key={s.name}
            title={s.name}
            className="h-3.5 w-3.5 rounded-full ring-1 ring-black/15"
            style={{ backgroundColor: s.hex }}
          />
        ))}
        {(extra > 0 || more) && <span className="ml-0.5 text-[11px] font-semibold text-slate-500">+{extra > 0 ? extra : ""}</span>}
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Available colours</h2>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-3">
        {swatches.map((s) => (
          <li key={s.name} className="flex items-center gap-2 text-sm text-navy-900">
            <span className="h-6 w-6 rounded-full shadow-inner ring-1 ring-black/15" style={{ backgroundColor: s.hex }} aria-hidden />
            {s.name}
          </li>
        ))}
        {more && <li className="flex items-center text-sm text-slate-500">+ other colours on order</li>}
      </ul>
    </div>
  );
}
