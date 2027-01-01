import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandMark, ShieldIcon } from "@/components/Brand";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { FactoryTour } from "@/components/FactoryTour";
import { HeroVideo } from "@/components/HeroVideo";
import { IndustryTabs } from "@/components/IndustryTabs";
import { ProductGrid } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { categories, featured, productCount } from "@/lib/catalog";
import { comparison } from "@/lib/comparison";
import { industries } from "@/lib/industries";
import { keywordGroups } from "@/lib/keywords";
import { faqs } from "@/lib/faq";
import { pageKeywordTags } from "@/lib/seo";
import { reviews, site } from "@/lib/site";

export const metadata: Metadata = { keywords: pageKeywordTags["/"] };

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
  { value: "Own factory", label: `${site.facts.employees.replace(" people", "")} staff in Punjab` },
];

const features = [
  "Two-way front zipper with storm flap",
  "1\" or 2\" grey, silver or fluorescent reflective tape",
  "6 utility pockets including pen & radio pockets",
  "100% cotton drill or 60:40 poly-cotton fabric",
  "Sizes M to 4XL, custom sizes on order",
  "Your company logo and colours on bulk orders",
];

// Cover photo for a category card when its first product's photo would repeat another
// card's (Industrial Uniforms and Safety Dangri Suits both start with the same orange suit).
const categoryCover: Record<string, string> = {
  "safety-dangri-suit": "/images/products/khaki-indian-oil-dangri-boiler-suit-uniform-manufacturer-1.webp",
};

// Short names and logos for the public-sector clients in site.psuClients. The owner
// confirmed in December 2026 that the company has permission to show these logos.
// Logo files are from Wikipedia (public/images/psu/).
const psu: Record<string, { short: string; logo: string }> = {
  "Indian Oil Corporation Limited": { short: "IOCL", logo: "/images/psu/iocl.svg" },
  "Hindustan Petroleum Corporation Limited": { short: "HPCL", logo: "/images/psu/hpcl.svg" },
  "Damodar Valley Corporation": { short: "DVC", logo: "/images/psu/dvc.svg" },
  "National Highways Authority of India": { short: "NHAI", logo: "/images/psu/nhai.svg" },
};

// "How ordering works" steps. No delivery times are promised here: they depend on the
// order, and the owner has not given standard timelines.
// Photos from the owner, December 2026 (public/images/dispatch/).
const dispatchPhotos = [
  { src: "/images/dispatch/packed-bale-1.webp", width: 676, alt: "A bulk order packed in a white woven sack, strapped for transport", caption: "A bulk order, packed and strapped" },
  { src: "/images/dispatch/packed-bale-3.webp", width: 676, alt: "Strapped bale of workwear next to more packed orders", caption: "Strapped tight for the journey" },
  { src: "/images/dispatch/woven-label.webp", width: 900, alt: "Red Safeguard Workwear woven label showing size XL, stitched inside a garment", caption: "Our woven Safeguard Workwear label" },
  { src: "/images/dispatch/label-rolls.webp", width: 674, alt: "Rolls of red Safeguard Workwear woven size labels in sizes L and M", caption: "Woven size labels, ready to stitch" },
];

const orderSteps = [
  {
    title: "Enquiry",
    text: "Tell us the product, quantity, sizes and colours by phone, WhatsApp or the quote form. We reply with our best price.",
    icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 9h8M8 13h5",
  },
  {
    title: "Sample",
    text: "Most products can be ordered as a single piece, so you can check the fabric, stitching and fit before a bulk order.",
    icon: "M16 3l5 3-2 4-2-1v12H7V9L5 10 3 6l5-3a4 4 0 0 0 8 0z",
  },
  {
    title: "Bulk production",
    text: "We cut and stitch in our own two production units, add your logo and reflective tape, and check every piece.",
    icon: "M3 21V10l6 4V10l6 4V4h6v17zM7 18h2M12 18h2M17 18h1",
  },
  {
    title: "Dispatch",
    text: "Your finished order is packed and dispatched to you, anywhere in India.",
    icon: "M1 4h14v12H1zM15 9h4l4 4v3h-8zM5.5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18.5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <HeroVideo />
        <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_minmax(0,34rem)] lg:px-8 lg:py-20">
          <div className="lg:pt-6">
            <BrandMark />
            <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Boiler Suits, Coveralls &amp; <span className="text-safety-500">Industrial Uniforms</span> built for hard work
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

          {/* Two product photos in place of the quote form; each opens its product page. */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { href: "/products/industrial-uniform/orange-cotton-boiler-suit/", src: "/images/products/orange-cotton-boiler-suit-1.webp", w: 315, name: "Orange Cotton Boiler Suit" },
              { href: "/products/poly-cotton-boiler-suit/dangri-dress-for-men/", src: "/images/products/dangri-dress-for-men-1.webp", w: 333, name: "Dangri Dress for Men" },
            ].map((ph) => (
              <Link key={ph.src} href={ph.href} className="group overflow-hidden rounded-2xl bg-white shadow-2xl">
                <Image
                  src={ph.src}
                  alt={`${ph.name} by ${site.brand}`}
                  width={ph.w}
                  height={500}
                  priority
                  sizes="(min-width:1024px) 17rem, 50vw"
                  className="aspect-[2/3] w-full object-contain transition group-hover:scale-105"
                />
                <p className="border-t-4 border-safety-500 px-3 py-2 text-sm font-bold text-navy-900">{ph.name} →</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="hazard relative h-2" aria-hidden />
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

      {/* Public-sector clients, with their logos (permission confirmed by the owner). */}
      <section className="bg-navy-900 text-white" aria-labelledby="psu-heading">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
          <div className="shrink-0 lg:max-w-[14rem]">
            <h2 id="psu-heading" className="text-lg font-bold leading-snug text-white">
              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-safety-500">Trusted vendor to</span>
              Public-sector undertakings
            </h2>
            <p className="mt-1 text-xs leading-5 text-navy-200">Vendor registration details available on request.</p>
          </div>
          <ul className="grid flex-1 grid-cols-2 gap-3 lg:grid-cols-4">
            {site.psuClients.map((name) => (
              <li key={name} className="flex flex-col items-start gap-2 rounded-lg bg-white px-3 py-3 text-navy-900 sm:flex-row sm:items-center sm:gap-3">
                {psu[name] && (
                  // Plain <img>: SVG logos need no resizing.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={psu[name].logo} alt={`${name} logo`} width={56} height={56} className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14" />
                )}
                <span className="min-w-0">
                  <span className="block font-display text-xl font-extrabold tracking-wide">{psu[name]?.short ?? name}</span>
                  <span className="block text-xs leading-4 text-slate-600">{name}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto max-w-7xl border-t border-white/10 px-4 py-6 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold text-white">
            Serving major Indian refinery and petrochemical plant locations
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {site.refinerySites.map((place) => (
              <li key={place} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-navy-100">
                {place}
              </li>
            ))}
          </ul>
          <h3 className="mt-5 text-sm font-bold text-white">Also serving almost all LPG bottling plants</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {site.lpgBottlers.map((brand) => (
              <li key={brand} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-navy-100">
                {brand}
              </li>
            ))}
          </ul>
          <h3 className="mt-5 text-sm font-bold text-white">Also serving major shipyards</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {site.shipyards.map((place) => (
              <li key={place} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-navy-100">
                {place}
              </li>
            ))}
          </ul>
        </div>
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
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.slice(0, 8).map((c) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}/`}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-safety-500 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                {(categoryCover[c.slug] ?? c.products[0]?.images[0]) && (
                  <Image
                    src={categoryCover[c.slug] ?? c.products[0].images[0]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-contain p-3 transition duration-500 ease-out group-hover:scale-110"
                  />
                )}
              </div>
              <div className="flex flex-1 items-end justify-between gap-3 border-t-4 border-navy-900 bg-navy-900 px-4 py-3 transition group-hover:border-safety-500">
                <div>
                  <h3 className="text-lg font-bold leading-tight text-white">{c.name}</h3>
                  <p className="text-xs text-navy-200">
                    {c.products.length} product{c.products.length > 1 ? "s" : ""}
                  </p>
                </div>
                <span aria-hidden className="text-xl text-safety-500 transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* How ordering works */}
      <Section
        eyebrow="How ordering works"
        title="From enquiry to delivery in four steps"
        intro="Order one piece to check the quality, or thousands for your whole workforce. The process is the same."
        className="border-t border-slate-200"
      >
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {orderSteps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-safety-50 text-safety-600">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={s.icon} />
                  </svg>
                </span>
                <span className="font-display text-4xl font-extrabold text-slate-200" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-navy-900">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="/contact/" className="rounded-lg bg-safety-500 px-6 py-3 font-bold text-white transition hover:bg-safety-600">
            Start with a free quote
          </a>
          <p className="text-sm text-slate-500">Or call or WhatsApp us on {site.phones[0]}.</p>
        </div>
      </Section>

      {/* What we make: copy written around the search keywords in src/lib/keywords.ts */}
      <Section
        eyebrow="What we make"
        title="Boiler Suits, Coveralls and Dangri Suits"
        intro="Workwear for men, made in our own factory in Punjab and supplied across India, from a single piece to wholesale orders."
        className="border-t border-slate-200"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {keywordGroups.map((g) => (
            <article key={g.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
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
              <Image src="/images/company/manufacturing-unit.webp" alt="Rows of sewing machines on the Raunaq Traders stitching floor" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/company/machinery.webp" alt="Straight-knife cutting machine on our cutting table" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/unit-2/coverall-section-2.webp" alt="Coveralls with reflective tape being stitched" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </Section>

      {/* Why Safeguard: our suits next to common shortcuts in low-cost suits (src/lib/comparison.ts). */}
      <Section
        eyebrow="Why Safeguard"
        title="Not all Boiler Suits are made the same"
        intro="A cheap suit can cost more in the end, if it tears, fades or stops being visible at night. Here is what to check before you buy."
        className="bg-navy-50"
      >
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className="hidden bg-slate-50 px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 md:table-cell md:w-1/5">
                  What to check
                </th>
                <th scope="col" className="bg-navy-900 px-5 py-4 text-white">
                  <span className="flex items-center gap-2 font-display text-lg font-bold">
                    <ShieldIcon size={20} className="text-safety-500" /> {site.brand}
                  </span>
                </th>
                <th scope="col" className="bg-slate-100 px-5 py-4 font-display text-lg font-bold text-slate-500">
                  Many low-cost suits
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparison.map((row) => (
                <tr key={row.check} className="align-top">
                  <th scope="row" className="hidden px-5 py-4 font-bold text-navy-900 md:table-cell">{row.check}</th>
                  <td className="bg-safety-50/40 px-5 py-4 text-navy-900">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500 md:hidden">{row.check}</span>
                    <span className="flex gap-2">
                      <span aria-hidden className="mt-0.5 font-bold text-green-600">✓</span>
                      {row.safeguard}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-500">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-transparent md:hidden" aria-hidden>
                      {row.check}
                    </span>
                    <span className="flex gap-2">
                      <span aria-hidden className="mt-0.5 font-bold text-red-500">✕</span>
                      {row.cheap}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Ask for a single piece first and check it yourself: feel the fabric, look at the stitching and test the tape with
          a torch.
        </p>
      </Section>

      {/* Factory tour videos */}
      <Section
        eyebrow="Factory tour"
        title="See our two production units"
        intro="Walk through our stitching floors, where every Safeguard Workwear Boiler Suit and uniform is cut, sewn and finished."
        className="bg-slate-50"
      >
        <FactoryTour withJsonLd />
      </Section>

      {/* Packing and dispatch. Buyers' names and addresses were erased from the bale photos
          (the owner asked for buyer details to be hidden), so none of these name a customer. */}
      <Section
        eyebrow="Packed for dispatch"
        title="Packed, labelled and ready to ship"
        intro="Bulk orders leave our unit in strapped woven sacks, each one marked for its buyer. Buyer details are hidden in these photos."
      >
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {dispatchPhotos.map((p) => (
            <figure key={p.src} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={1200}
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                className="aspect-[3/4] w-full object-cover transition duration-500 hover:scale-105"
              />
              <figcaption className="border-t border-slate-100 p-3 text-sm text-slate-600">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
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
          <a href="/contact/" className="rounded-lg bg-navy-900 px-6 py-3 font-bold text-white hover:bg-navy-800">
            Request a bulk quote
          </a>
        </div>
      </section>
    </>
  );
}
