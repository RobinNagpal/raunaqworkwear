import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { PageHeader, Section } from "@/components/Section";
import { site } from "@/lib/site";

// A page for buyers outside India. Every fact comes from src/lib/site.ts. Prices, minimum
// order, lead time and payment terms are not stated here: they are quoted per order.
export const metadata: Metadata = {
  title: "Export Enquiries: Workwear Manufacturer in India",
  description: `${site.legalName} (${site.brand}) makes cotton and poly-cotton coveralls, boiler suits and work uniforms in Punjab, India, for buyers abroad. OEM and private label with your logo. ISO 9001:2015.`,
};

const products = [
  "One-piece coveralls and boiler suits in 100% cotton or poly-cotton",
  "Safety dungarees (dangri suits) with retro-reflective tape",
  "Two-piece work uniforms: shirt and trousers, or jacket and trousers",
  "High-visibility workwear in orange and two-tone colours",
  "Winter work jackets, and security and staff uniforms",
];

const oem = [
  "Your colour, fabric and GSM, from light 180 GSM to heavy 240 GSM",
  "Your size chart, or our standard sizes",
  "Your logo, embroidered or printed, and your own labels",
  "Reflective tape in the width, colour and layout you need",
  "A sample for approval before bulk production",
];

const enquiry = [
  "The product, or a photo or drawing of the garment you need",
  "Quantity, with a breakdown by size",
  "Fabric, GSM and colour",
  "Logo, labels and packing requirements",
  "Destination country and port",
  "The date you need the goods by",
];

export default function ExportPage() {
  const message = `Hello ${site.name}, we are a buyer from ____ (country). We are interested in: ____. Quantity: ____. Destination port: ____.`;
  const facts: [string, string][] = [
    ["Business", `${site.facts.natureOfBusiness}, with our own brand ${site.brand}`],
    ["Location", `${site.address.locality}, ${site.address.district}, ${site.address.state}, India`],
    ["People", `${site.facts.employees}, across two production units`],
    ["Quality", site.facts.iso],
    ["Export registration", `Importer-Exporter Code (IEC) ${site.facts.iec}`],
    ["Experience", `Supplier to Indian public-sector companies including ${site.psuClients.slice(0, 2).join(" and ")}`],
  ];

  return (
    <>
      <PageHeader
        title="Export Enquiries"
        intro="Workwear made in India for buyers abroad: coveralls, boiler suits and work uniforms, with your logo."
      />

      <Section
        eyebrow="Made in India"
        title="Workwear manufacturer for importers, distributors and contractors"
        intro={`${site.legalName} makes durable workwear in ${site.address.state}, India, under our own brand ${site.brand}. We also make to your specification, with your logo and labels.`}
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-extrabold text-navy-900">What we make</h3>
            <List items={products} />
            <p className="mt-4 text-slate-600">
              See the full range with photos and specifications on our{" "}
              <Link href="/products/" className="font-semibold text-safety-600 hover:underline">products page</Link>.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-navy-900">OEM and private label</h3>
            <List items={oem} />
          </div>
        </div>
      </Section>

      <Section title="About us" className="bg-slate-50">
        <dl className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {facts.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-3 sm:gap-4">
              <dt className="font-semibold text-slate-600">{k}</dt>
              <dd className="text-navy-900 sm:col-span-2">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-slate-600">
          More about our team and production units on the{" "}
          <Link href="/about/" className="font-semibold text-safety-600 hover:underline">About Us page</Link>.
        </p>
      </Section>

      <Section
        title="Send an export enquiry"
        intro="We quote each export order separately. Include as much of the following as you can, and we will reply with a price, minimum order and delivery time."
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <List items={enquiry} />
          <div className="rounded-2xl bg-navy-900 p-6 text-white">
            <h3 className="text-xl font-extrabold">Contact our sales team</h3>
            <p className="mt-2 text-navy-100">
              Email{" "}
              <a href={`mailto:${site.email}`} className="font-bold text-white hover:text-safety-500">{site.email}</a>{" "}
              or message us on WhatsApp.
            </p>
            <div className="mt-5">
              <EnquiryButtons subject="Export enquiry" message={message} dark />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-lg leading-7 text-slate-700">
          <span className="mt-2.5 h-2 w-2 shrink-0 rounded-sm bg-safety-500" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}
