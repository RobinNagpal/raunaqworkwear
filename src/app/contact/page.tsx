import type { Metadata } from "next";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { QuoteForm } from "@/components/QuoteForm";
import { PageHeader } from "@/components/Section";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { GoogleQR } from "@/components/GoogleQR";
import { WhatsAppQR } from "@/components/WhatsAppQR";
import { addressLine, mapsEmbedSrc, mapsHref, site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.legalName} for Boiler Suits, Coveralls and Industrial Uniforms. Call ${site.phones.join(" or ")}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact & Bulk Orders" intro="Tell us what you need and we will send you our best price." />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="space-y-6">
          <div className="rounded-2xl bg-navy-900 p-6 text-white">
            <h2 className="text-lg font-extrabold">{site.legalName}</h2>
            <address className="mt-4 space-y-3 text-sm not-italic text-navy-100">
              <p>
                {addressLine}, {site.address.country}
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-1 block font-bold text-white hover:text-safety-500">
                  Get directions on Google Maps →
                </a>
              </p>
              <p>Contact person: {site.owner} (Owner)</p>
              <div className="flex gap-1">
                <span>Phone:</span>
                <span className="flex flex-col">
                  {site.phones.map((p, i) => (
                    <span key={p} className="flex flex-wrap items-center gap-x-3">
                      <a href={telHref(p)} className="font-bold text-white hover:text-safety-500">{p}</a>
                      {i === 0 && site.whatsapp && (
                        <a
                          href={whatsappHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp us on ${p}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#25D366] hover:underline"
                        >
                          <WhatsAppIcon size={15} /> WhatsApp
                        </a>
                      )}
                    </span>
                  ))}
                </span>
              </div>
              {site.email && (
                <p>
                  Email: <a href={`mailto:${site.email}`} className="font-bold text-white hover:text-safety-500">{site.email}</a>
                </p>
              )}
              <p>GST: {site.facts.gstNumber}</p>
              <p>
                Also on{" "}
                <a href={site.indiamartUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-safety-500">IndiaMART</a>
                {", "}
                <a href={site.justdialUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-safety-500">JustDial</a>
                {", "}
                <a href={site.exportersindiaUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-safety-500">ExportersIndia</a>
                {", "}
                <a href={site.aajjoUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-safety-500">Aajjo</a>
                {" "}and{" "}
                <a href={site.tradeindiaUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-safety-500">TradeIndia</a>
              </p>
            </address>
            <div className="mt-6">
              <EnquiryButtons dark subject="Workwear enquiry" message={`Hello ${site.name}, I would like a quote for workwear.`} />
            </div>
            <div className="mt-6 space-y-3">
              <WhatsAppQR dark />
              <GoogleQR dark />
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <iframe
              title={`Map showing ${site.legalName}, ${site.address.locality}, ${site.address.district}`}
              src={mapsEmbedSrc}
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 p-6 lg:col-span-2">
          <h2 className="text-xl font-extrabold text-navy-900">Request a quote</h2>
          <p className="mt-1 text-sm text-slate-600">Fill in the details and send them to us directly.</p>
          <div className="mt-6">
            <QuoteForm />
          </div>
        </div>
      </div>
    </>
  );
}
