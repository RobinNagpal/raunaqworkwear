import { site } from "@/lib/site";

// The Safeguard Workwear brand (`site.brand`): a shield with a check, like a safety mark.
export function ShieldIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z" fill="currentColor" />
      <path d="M8.5 12.2l2.4 2.4 4.6-4.8" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Small label for product cards and product pages.
export function BrandBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md bg-navy-900 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${className}`}
    >
      <ShieldIcon size={12} className="text-safety-500" />
      {site.brand}
    </span>
  );
}

// Large brand mark for the home page hero (on the dark background).
export function BrandMark() {
  const [first, ...rest] = site.brand.split(" ");
  return (
    <div className="flex items-center gap-4">
      <ShieldIcon size={56} className="shrink-0 text-safety-500" />
      <div>
        <p className="text-3xl font-extrabold uppercase leading-none tracking-[0.08em] sm:text-4xl">
          {first} <span className="text-safety-500">{rest.join(" ")}</span>
        </p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-navy-200">
          Made by {site.legalName} · Raman, Bathinda, Punjab
        </p>
      </div>
    </div>
  );
}
