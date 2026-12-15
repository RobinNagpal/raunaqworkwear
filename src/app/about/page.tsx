import type { Metadata } from "next";
import Image from "next/image";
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
  { src: "/images/company/manufacturing-unit.webp", alt: "Manufacturing unit", w: 1000, h: 750 },
  { src: "/images/company/machinery.webp", alt: "Our machinery", w: 635, h: 1000 },
  { src: "/images/company/signboard.webp", alt: "Raunaq Traders shop front and sign board", w: 622, h: 889 },
  { src: "/images/company/iso-certificate.webp", alt: "ISO 9001:2015 certificate", w: 706, h: 1000 },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`About ${site.name}`} intro={site.tagline + "."} />

      <Section title="Who we are">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-5 text-lg leading-8 text-slate-600 lg:col-span-3">
            <p>
              Welcome to Raunaq Traders, where we strive to provide you with top-quality products and exceptional
              customer service. We have established ourselves as a reputable workwear manufacturer in the clothing
              industry.
            </p>
            <p>
              Our company consists of a team of dedicated professionals who are passionate about what they do. Our
              manufacturing facility is equipped with state-of-the-art technology and equipment that enable us to
              produce quality products efficiently.
            </p>
            <p>
              We specialize in producing a range of products that cater to different industries, including
              construction, defence, oil and gas, and many more. Our product portfolio includes well-sewn workwear
              for your needs. We are committed to providing our clients with products that meet their specifications
              and exceed their expectations.
            </p>
            <p>
              We work closely with our clients to understand their specific needs and requirements, and our
              experienced team uses their expertise to tailor solutions to those needs.
            </p>
            <p>
              Quality is a top priority for our team, and we ensure that each piece we produce undergoes rigorous
              testing and quality-control checks before it is shipped. Our dedication to quality has earned us a
              reputation as a reliable manufacturer.
            </p>
            <p>
              We value our clients and believe in building long-term relationships with them. Thank you for choosing
              Raunaq Traders — we look forward to working with you.
            </p>
          </div>
          <aside className="lg:col-span-2">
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
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {gallery.map((g) => (
            <figure key={g.src} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative aspect-[3/4]">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <figcaption className="px-3 py-2 text-sm font-semibold text-navy-900">{g.alt}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
