"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/ProductCard";
import type { Category, Product } from "@/lib/catalog";
import { productColours } from "@/lib/colours";
import { FABRICS, type Fabric, productFabric } from "@/lib/fabric";

// Filters on the Products page. With no filter set it shows every product grouped by
// category (the same page search engines see); with any filter or sort it shows one
// matching grid.
const PRICES = [
  { id: "all", label: "Any price", test: () => true },
  { id: "lt500", label: "Under ₹500", test: (p: number | null) => p != null && p < 500 },
  { id: "500-800", label: "₹500 – ₹800", test: (p: number | null) => p != null && p >= 500 && p <= 800 },
  { id: "gt800", label: "Over ₹800", test: (p: number | null) => p != null && p > 800 },
] as const;

const SORTS = [
  { id: "default", label: "Recommended" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
] as const;

type Item = { category: Category; product: Product; colours: string[]; fabric: Fabric | null };

const select =
  "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy-900 focus:border-safety-500 focus:outline-none focus:ring-2 focus:ring-safety-500/30";

export function ProductFinder({ categories }: { categories: Category[] }) {
  const items = useMemo<Item[]>(
    () =>
      categories.flatMap((category) =>
        category.products.map((product) => ({
          category,
          product,
          colours: productColours(product).swatches.map((s) => s.name),
          fabric: productFabric(product),
        })),
      ),
    [categories],
  );

  // Colour options, most common first, each with its swatch.
  const colourOptions = useMemo(() => {
    const counts = new Map<string, { hex: string; n: number }>();
    for (const c of categories)
      for (const p of c.products)
        for (const s of productColours(p).swatches) {
          const e = counts.get(s.name) ?? { hex: s.hex, n: 0 };
          e.n++;
          counts.set(s.name, e);
        }
    return [...counts].sort((a, b) => b[1].n - a[1].n).map(([name, { hex }]) => ({ name, hex }));
  }, [categories]);

  const [colours, setColours] = useState<string[]>([]);
  const [fabric, setFabric] = useState<Fabric | "all">("all");
  const [price, setPrice] = useState<(typeof PRICES)[number]["id"]>("all");
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("default");

  const filtering = colours.length > 0 || fabric !== "all" || price !== "all" || sort !== "default";

  const results = useMemo(() => {
    const priceTest = PRICES.find((p) => p.id === price)!.test;
    const list = items.filter(
      (i) =>
        (colours.length === 0 || colours.some((c) => i.colours.includes(c))) &&
        (fabric === "all" || i.fabric === fabric) &&
        priceTest(i.product.price),
    );
    if (sort !== "default") {
      const dir = sort === "price-asc" ? 1 : -1;
      // Products without a price go last either way.
      list.sort((a, b) => {
        const pa = a.product.price, pb = b.product.price;
        if (pa == null) return pb == null ? 0 : 1;
        if (pb == null) return -1;
        return (pa - pb) * dir;
      });
    }
    return list;
  }, [items, colours, fabric, price, sort]);

  function toggleColour(name: string) {
    setColours((cs) => (cs.includes(name) ? cs.filter((c) => c !== name) : [...cs, name]));
  }

  function clear() {
    setColours([]);
    setFabric("all");
    setPrice("all");
    setSort("default");
  }

  return (
    <>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Filter</p>
          <label className="sr-only" htmlFor="pf-fabric">Fabric</label>
          <select id="pf-fabric" className={select} value={fabric} onChange={(e) => setFabric(e.target.value as Fabric | "all")}>
            <option value="all">Any fabric</option>
            {FABRICS.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="pf-price">Price</label>
          <select id="pf-price" className={select} value={price} onChange={(e) => setPrice(e.target.value as typeof price)}>
            {PRICES.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="pf-sort">Sort by</label>
          <select id="pf-sort" className={select} value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
          {filtering && (
            <button type="button" onClick={clear} className="text-sm font-bold text-safety-600 hover:text-safety-700">
              Clear all
            </button>
          )}
        </div>
        <fieldset className="mt-4">
          <legend className="sr-only">Colour</legend>
          <div className="flex flex-wrap gap-2">
            {colourOptions.map((c) => {
              const on = colours.includes(c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleColour(c.name)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
                    on ? "border-navy-900 bg-navy-900 text-white" : "border-slate-300 bg-white text-navy-800 hover:border-safety-500"
                  }`}
                >
                  <span className="h-3.5 w-3.5 rounded-full ring-1 ring-black/20" style={{ backgroundColor: c.hex }} aria-hidden />
                  {c.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {filtering ? (
        <section className="pt-8" aria-live="polite">
          <p className="mb-5 text-sm font-semibold text-slate-600">
            {results.length} product{results.length === 1 ? "" : "s"} found
          </p>
          {results.length > 0 ? (
            <ProductGrid items={results} />
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
              <p className="font-bold text-navy-900">No products match these filters.</p>
              <p className="mt-1 text-sm text-slate-600">
                We make most items in other colours and fabrics on order. Clear a filter, or ask us for a quote.
              </p>
              <button type="button" onClick={clear} className="mt-4 rounded-lg bg-safety-500 px-5 py-2.5 font-bold text-white hover:bg-safety-600">
                Clear filters
              </button>
            </div>
          )}
        </section>
      ) : (
        <>
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Categories">
            {categories.map((c) => (
              <a
                key={c.slug}
                href={`#${c.slug}`}
                className="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-semibold text-navy-800 transition hover:border-safety-500 hover:text-safety-600"
              >
                {c.name} <span className="text-slate-400">({c.products.length})</span>
              </a>
            ))}
          </nav>
          {categories.map((c) => (
            <section key={c.slug} id={c.slug} className="scroll-mt-24 pt-12">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-extrabold text-navy-900">{c.name}</h2>
                  <p className="text-slate-600">{c.description}</p>
                </div>
                <Link href={`/products/${c.slug}/`} className="text-sm font-bold text-safety-600 hover:underline">
                  Open category →
                </Link>
              </div>
              <ProductGrid items={c.products.map((product) => ({ category: c, product }))} />
            </section>
          ))}
        </>
      )}
    </>
  );
}
