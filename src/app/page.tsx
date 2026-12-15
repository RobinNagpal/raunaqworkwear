import Image from "next/image";
import Link from "next/link";
import { BrandMark, ShieldIcon } from "@/components/Brand";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { FactoryTour } from "@/components/FactoryTour";
import { IndustryTabs } from "@/components/IndustryTabs";
import { ProductGrid } from "@/components/ProductCard";
import { QuoteForm } from "@/components/QuoteForm";
import { Section } from "@/components/Section";
import { categories, featured, productCount } from "@/lib/catalog";
import { industries } from "@/lib/industries";
import { keywordGroups } from "@/lib/keywords";
import { faqs } from "@/lib/faq";
import { reviews, site } from "@/lib/site";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// Trust strip under the hero. Every claim here comes from src/lib/site.ts.
const trust = [
  { value: "ISO 9001:2015", label: "Certified quality" },
  { value: `${site.rating.value.toFixed(1)}★`, label: `Rated by ${site.rating.count} buyers` },
  { value: `${productCount}+`, label: "Workwear products" },
  { value: "GST registered", label: `Since ${site.facts.gstRegistered}` },
  { value: "Own factory", label: `${site.facts.employees.replace(" People", "")} staff in Punjab` },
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
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_minmax(0,34rem)] lg:px-8 lg:py-20">
          <div className="lg:pt-6">
            <BrandMark />
            <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Boiler suits, coveralls &amp; <span className="text-safety-500">industrial uniforms</span> built for hard work
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-navy-100">
              {site.brand} is made by {site.legalName}: well-sewn workwear for oil &amp; gas, construction,
              defence, marine and manufacturing — from a single sample piece to bulk orders with your logo.
            </p>
            <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-navy-200">Prefer to talk?</p>
            <div className="mt-3">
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

          {/* Quote form, so visitors can ask for a price without leaving the top of the page. */}
          <div id="quote" className="scroll-mt-24 rounded-2xl bg-white p-6 text-navy-900 shadow-2xl sm:p-8">
            <h2 className="text-2xl font-extrabold">Get a free quote</h2>
            <p className="mt-1 text-sm text-slate-600">
              Tell us the product, quantity and sizes. We&apos;ll send you our best price.
            </p>
            <div className="mt-6">
              <QuoteForm />
            </div>
          </div>
        </div>
        <div className="hazard h-2" aria-hidden />
      </section>

      {/* Trust strip */}
      <section className="border-b border-slate-200 bg-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:px-8">
          {trust.map((t) => (
            <div key={t.value} className="flex items-center gap-3">
              <ShieldIcon size={28} className="shrink-0 text-safety-500" />
              <div className="flex flex-col">
                <dt className="text-xs text-slate-500">{t.label}</dt>
                <dd className="order-first text-base font-extrabold text-navy-900">{t.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* Shop by industry */}
      <Section
        eyebrow="Shop by industry"
        title="Uniforms for your industry"
        intro="Pick your industry to see the workwear we make for it. Every piece can carry your company logo."
      >
        <IndustryTabs industries={industries} />
      </Section>

      {/* Categories */}
      <Section eyebrow="Our range" title="Browse by product type" intro="Pick a category to see prices, specifications and photos." className="bg-slate-50">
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

      {/* Factory tour videos */}
      <Section
        eyebrow="Factory tour"
        title="See our two production units"
        intro="Walk through our stitching floors, where every Safeguard Workwear boiler suit and uniform is cut, sewn and finished."
        className="bg-slate-50"
      >
        <FactoryTour withJsonLd />
      </Section>

      {/* Reviews */}
      <Section
        eyebrow="Buyer reviews"
        title={`Rated ${site.rating.value.toFixed(1)} out of 5 by ${site.rating.count} buyers`}
        className="bg-navy-50"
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

      {/* FAQ: short factual answers for buyers, search engines and AI assistants. */}
      <Section eyebrow="FAQ" title="Questions buyers ask">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
          {faqs.map((f, i) => (
            <details key={f.q} className="group bg-white open:bg-slate-50" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-navy-900 hover:text-safety-600 [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span aria-hidden className="text-xl text-safety-500 transition group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 leading-7 text-slate-600">{f.a}</p>
            </details>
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
          <a href="#quote" className="rounded-lg bg-navy-900 px-6 py-3 font-bold text-white hover:bg-navy-800">
            Request a bulk quote
          </a>
        </div>
      </section>
    </>
  );
}
