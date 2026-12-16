import type { Metadata } from "next";
import Image from "next/image";
import { UnitGallery, units } from "@/components/UnitGallery";
import { FactoryTour } from "@/components/FactoryTour";
import { certificates } from "@/lib/certificates";
import { PageHeader, Section } from "@/components/Section";
import { addressLine, site, townLine } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.legalName}, maker of ${site.brand} and a workwear manufacturer in ${townLine}.`,
};

const factsheet: [string, string][] = [
  ["Brand", site.brand],
  ["Nature of Business", site.facts.natureOfBusiness],
  ["Additional Business", site.facts.additionalBusiness.join(", ")],
  ["Company CEO", site.ceo],
  ["Owner", site.owner],
  ["Registered Address", addressLine],
  ["Total Number of Employees", site.facts.employees],
  ["Legal Status of Firm", site.facts.legalStatus],
  ["GST Number", site.facts.gstNumber],
  ["GST Registration", site.facts.gstRegistered],
  ["Import Export Code (IEC)", site.facts.iec],
  ["Udyam (MSME) Registration", site.facts.udyam],
  ["Banker", site.facts.banker],
  ["Quality Standard", site.facts.iso],
];

const gallery = [
  { src: "/images/company/manufacturing-unit.webp", alt: "Manufacturing unit: the Unit 1 stitching floor", fit: "object-cover" },
  { src: "/images/unit-2/coverall-section-3.webp", alt: "Unit 2: the Coverall section", fit: "object-cover" },
  { src: "/images/company/machinery.webp", alt: "Our machinery: straight-knife cutting machine", fit: "object-cover" },
  { src: "/images/unit-2/two-piece-section-1.webp", alt: "Our machinery: industrial lockstitch sewing machines", fit: "object-cover" },
  { src: "/images/company/signboard.webp", alt: "Raunaq Traders shop front and sign board", fit: "object-cover object-top" },
  { src: "/images/company/iso-certificate.webp", alt: "ISO 9001:2015 certificate", fit: "object-contain p-3" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`About ${site.name}`} intro={site.tagline + "."} />

      <Section title="Who we are">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-5 text-lg leading-8 text-slate-600 lg:col-span-3">
            {/* Written in the company's own voice. Every fact here comes from src/lib/site.ts
                or the catalogue; add the founding story here once the owner shares it. */}
            <p>
              We&apos;re {site.name}, a workwear maker in {site.address.locality}, a small town in{" "}
              {site.address.district} district, Punjab. You&apos;ll find our shop at the Grain Market, and the
              clothes we make go out under our own brand, {site.brand}.
            </p>
            <p>
              The business is owned by {site.owner} and led by {site.ceo}, {site.ceoBio}.{" "}
              {site.facts.employees} work with us across our two production units,
              cutting, stitching, finishing and checking every garment before it leaves.
            </p>
            <p>
              We are proud to be a vendor to public-sector undertakings, including{" "}
              {site.psuClients.slice(0, -1).join(", ")} and the {site.psuClients[site.psuClients.length - 1]}.
            </p>
            <p>
              We make one kind of clothing, and we make it for people who work hard in it: Boiler Suits, Coveralls,
              Dangri Suits and Industrial Uniforms for refinery crews, construction sites, workshops, ships and
              factories. A suit that tears on the second day, or a reflective strip that peels off in the wash, lets
              down the person wearing it. That is what we work to avoid.
            </p>
            <p>
              Most of our products can be ordered as a single piece, and we think that&apos;s the right way to begin. Feel the
              fabric, look at the stitching, try the fit, then order for your whole team. Every bulk order can carry
              your company&apos;s logo and colours.
            </p>
            <p>
              We are ISO 9001:2015 certified, and {site.rating.count} buyers have rated us{" "}
              {site.rating.value.toFixed(1)} out of 5 on IndiaMART. Their reviews mention the things we care about
              most: good fabric, neat stitching and a fair price.
            </p>
            <p>
              If you need workwear, call or WhatsApp us on {site.phones[0]} and tell us what you need. We&apos;ll
              send you our best price.
            </p>
          </div>
          <aside className="space-y-6 lg:col-span-2">
            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Image
                src="/images/company/harbans-lal-bansal.webp"
                alt={`${site.ceo}, who leads ${site.name}`}
                width={600}
                height={724}
                sizes="(min-width:1024px) 30vw, 100vw"
                className="aspect-[4/3] w-full object-cover object-[50%_20%]"
              />
              <figcaption className="border-t-4 border-safety-500 p-5">
                <p className="text-lg font-extrabold text-navy-900">{site.ceo}</p>
                <p className="text-sm font-semibold text-safety-600">Leads {site.name}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {site.ceoBio.charAt(0).toUpperCase() + site.ceoBio.slice(1)}.
                </p>
              </figcaption>
            </figure>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-extrabold text-navy-900">Factsheet</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {factsheet.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-semibold text-slate-500">{k}</dt>
                    <dd className="text-navy-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </Section>

      <Section eyebrow="Factory tour" title="Inside our two production units">
        <FactoryTour />
      </Section>

      <Section eyebrow="Unit 1" title="Inside Unit 1" className="bg-slate-50">
        <UnitGallery unit={units.unit1} />
      </Section>

      <Section eyebrow="Unit 2" title="Inside Unit 2">
        <UnitGallery unit={units.unit2} />
      </Section>

      <Section
        eyebrow="Registrations"
        title="Government registrations and certificates"
        intro="Every registration below can be checked on the government's own website. Click a certificate to open it full size."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {certificates.map((c) => (
            <figure key={c.slug} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <a href={c.image} target="_blank" rel="noopener noreferrer" className="block border-b border-slate-200 bg-slate-50 p-4">
                <Image
                  src={c.image}
                  alt={`${site.name} ${c.title} certificate, ${c.number}`}
                  width={c.width}
                  height={c.height}
                  sizes="(min-width:768px) 30vw, 90vw"
                  className="mx-auto h-72 w-auto object-contain shadow"
                />
              </a>
              <figcaption className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-extrabold text-navy-900">{c.title}</h3>
                <p className="mt-1 font-mono text-sm font-bold text-safety-600">{c.number}</p>
                <p className="mt-2 text-sm text-slate-600">{c.issuer}</p>
                <p className="text-sm text-slate-500">{c.detail}</p>
                <a
                  href={c.verifyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-4 text-sm font-bold text-navy-900 hover:text-safety-600"
                >
                  {c.verifyLabel} →
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section eyebrow="Infrastructure" title="Our factory and certification" className="bg-slate-50">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {gallery.map((g) => (
            <figure key={g.src} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative aspect-[4/3]">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 33vw, 50vw" className={g.fit} />
              </div>
              <figcaption className="px-3 py-2 text-sm font-semibold text-navy-900">{g.alt}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
