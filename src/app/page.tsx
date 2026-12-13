import Image from "next/image";
import Link from "next/link";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { ProductGrid } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { categories, featured, productCount } from "@/lib/catalog";
import { keywordGroups } from "@/lib/keywords";
import { industries, reviews, site } from "@/lib/site";

const stats = [
  { value: `${site.rating.value.toFixed(1)}★`, label: `Rating from ${site.rating.count} buyers` },
  { value: `${productCount}+`, label: "Workwear products" },
  { value: "26–50", label: "People in our team" },
  { value: "ISO", label: "9001:2015 certified" },
];

const features = [
  "Two-way front zipper with storm flap",
  "1\" or 2\" grey, silver or fluorescent reflective tape",
  "6 utility pockets including pen & radio pockets",
  "100% cotton drill or 60:40 poly-cotton fabric",
  "Sizes M to 4XL, custom sizes on order",
  "Your company logo and colours on bulk orders",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="inline-block rounded-lg bg-safety-500/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-safety-500">
              Manufacturer · Raman, Bathinda, Punjab
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Boiler suits, coveralls &amp; <span className="text-safety-500">industrial uniforms</span> built for hard work
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-navy-100">
              {site.legalName} makes well-sewn workwear for oil &amp; gas, construction, defence, marine and
              manufacturing — from a single sample piece to bulk orders with your logo.
            </p>
            <div className="mt-8">
              <EnquiryButtons
                dark
                subject="Workwear enquiry"
                message="Hello Raunaq Traders, I would like a quote for workwear."
              />
            </div>
            <Link href="/products/" className="mt-6 inline-block font-semibold text-navy-100 underline-offset-4 hover:underline">
              Browse all {productCount} products →
            </Link>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-white">
                <Image src={featured[0]?.product.images[0] ?? ""} alt="Orange cotton boiler suit" fill priority sizes="(min-width:1024px) 25vw, 50vw" className="object-contain p-3" />
              </div>
              <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-2xl bg-white">
                <Image src={featured[2]?.product.images[0] ?? ""} alt="Navy blue coverall" fill priority sizes="(min-width:1024px) 25vw, 50vw" className="object-contain p-3" />
              </div>
            </div>
          </div>
        </div>
        <div className="hazard h-2" aria-hidden />
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200 bg-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="text-sm text-slate-500">{s.label}</dt>
              <dd className="order-first text-3xl font-extrabold text-navy-900">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Categories */}
      <Section eyebrow="Our range" title="Workwear for every industry" intro="Pick a category to see prices, specifications and photos.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.slice(0, 8).map((c) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}/`}
              className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-safety-500 hover:shadow-md"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-50">
                {c.products[0]?.images[0] && (
                  <Image src={c.products[0].images[0]} alt="" fill sizes="80px" className="object-contain p-1" />
                )}
              </div>
              <div>
                <h3 className="font-bold text-navy-900 group-hover:text-safety-600">{c.name}</h3>
                <p className="text-sm text-slate-500">
                  {c.products.length} product{c.products.length > 1 ? "s" : ""}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* What we make: copy written around the search keywords in src/lib/keywords.ts */}
      <Section
        eyebrow="What we make"
        title="Boiler suits, coveralls and dangri suits"
        intro="Workwear for men, made in our own factory in Punjab and supplied across India, from a single piece to wholesale orders."
        className="border-t border-slate-200"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {keywordGroups.map((g) => (
            <article key={g.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-extrabold text-navy-900">{g.title}</h3>
              <p className="mt-3 flex-1 leading-7 text-slate-600">{g.text}</p>
              <Link href={g.href} className="mt-5 font-bold text-safety-600 hover:text-safety-700">
                {g.linkText} →
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* Featured */}
      <Section eyebrow="Popular" title="Best-selling workwear" className="bg-slate-50">
        <ProductGrid items={featured} />
        <div className="mt-10 text-center">
          <Link href="/products/" className="inline-block rounded-lg bg-navy-800 px-6 py-3 font-bold text-white hover:bg-navy-900">
            View complete range
          </Link>
        </div>
      </Section>

      {/* Why us */}
      <Section eyebrow="Why Raunaq" title="Made in our own factory, checked before it ships">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-lg leading-8 text-slate-600">
              Our manufacturing unit in Raman, Punjab is run by a team of dedicated professionals and equipped to
              produce quality workwear efficiently. Every piece goes through quality checks before it is
              dispatched, and we tailor fabric, colour, reflective tape and branding to your specification.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-slate-700">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-sm bg-safety-500" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/company/manufacturing-unit.webp" alt="Tailors stitching orange boiler suits in the Raunaq Traders manufacturing unit" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </Section>

      {/* Industries */}
      <Section eyebrow="Industries we serve" title="Trusted on refineries, sites and shop floors" className="bg-navy-50">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <div key={i.name} className="rounded-xl border-l-4 border-safety-500 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-navy-900">{i.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{i.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Reviews */}
      <Section
        eyebrow="Buyer reviews"
        title={`Rated ${site.rating.value.toFixed(1)} out of 5 by ${site.rating.count} buyers`}
        intro={`${site.rating.userSatisfaction}% user satisfaction · ${site.rating.quality}% quality · ${site.rating.delivery}% delivery · ${site.rating.response}% response (reviews on IndiaMART).`}
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-safety-500" aria-label="5 stars">★★★★★</div>
              <blockquote className="mt-3 text-slate-700">“{r.text}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-bold text-navy-900">{r.name}</span>
                <span className="text-slate-500"> · {r.place}</span>
                <span className="block text-xs text-slate-400">Bought: {r.product}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-safety-500">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Need uniforms for your team?</h2>
            <p className="mt-2 text-safety-50">Tell us the product, quantity and sizes — we&apos;ll send you the best quote.</p>
          </div>
          <Link href="/contact/" className="rounded-lg bg-navy-900 px-6 py-3 font-bold text-white hover:bg-navy-800">
            Request a bulk quote
          </Link>
        </div>
      </section>
    </>
  );
}
