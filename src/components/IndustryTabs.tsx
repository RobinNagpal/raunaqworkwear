"use client";

import { useRef, useState } from "react";
import { ProductGrid } from "@/components/ProductCard";
import type { Industry } from "@/lib/industries";

// "Shop by industry" tabs on the home page. Arrow keys move between tabs.
export function IndustryTabs({ industries }: { industries: Industry[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = industries[active];

  function onKeyDown(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + industries.length) % industries.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  if (!current) return null;

  return (
    <div>
      <div role="tablist" aria-label="Industries" onKeyDown={onKeyDown} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {industries.map((ind, i) => (
          <button
            key={ind.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`industry-tab-${ind.id}`}
            aria-selected={i === active}
            aria-controls={`industry-panel-${ind.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-bold transition ${
              i === active
                ? "border-navy-900 bg-navy-900 text-white"
                : "border-slate-300 bg-white text-navy-800 hover:border-navy-600"
            }`}
          >
            {ind.name}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`industry-panel-${current.id}`} aria-labelledby={`industry-tab-${current.id}`} className="mt-6">
        <p className="mb-6 max-w-2xl text-slate-600">{current.text}</p>
        <ProductGrid items={current.items} />
      </div>
    </div>
  );
}
