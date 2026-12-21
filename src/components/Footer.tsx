import Link from "next/link";
import { categories } from "@/lib/catalog";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { GoogleQR } from "@/components/GoogleQR";
import { WhatsAppQR } from "@/components/WhatsAppQR";
import { addressLine, site, telHref, whatsappHref } from "@/lib/site";

export function Footer() {
  const wa = whatsappHref();
  return (
    <footer className="mt-auto bg-navy-900 text-navy-100">
      <div className="hazard h-2" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <p className="text-lg font-extrabold text-white">{site.legalName}</p>
          <p className="mt-3 text-sm leading-6 text-navy-200">{site.tagline}.</p>
          <p className="mt-4 text-xs text-navy-200">GST: {site.facts.gstNumber}</p>
          <p className="text-xs text-navy-200">{site.facts.iso}</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Products</p>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.slice(0, 7).map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}/`} className="hover:text-safety-500">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about/" className="hover:text-safety-500">About Us</Link></li>
            <li><Link href="/products/" className="hover:text-safety-500">All Products</Link></li>
            <li><Link href="/size-guide/" className="hover:text-safety-500">Size Guide</Link></li>
            <li><Link href="/locations/" className="hover:text-safety-500">Locations We Serve</Link></li>
            <li><Link href="/guides/" className="hover:text-safety-500">Buying Guides</Link></li>
            <li><Link href="/contact/" className="hover:text-safety-500">Contact & Bulk Orders</Link></li>
            <li><Link href="/export/" className="hover:text-safety-500">Export Enquiries</Link></li>
            <li>
              <a href={site.amazonStoreUrl} className="font-semibold text-[#FF9900] hover:underline" target="_blank" rel="noopener noreferrer">
                Shop on Amazon.in
              </a>
            </li>
            <li>
              <a href={site.indiamartUrl} className="hover:text-safety-500" target="_blank" rel="noopener noreferrer">
                Reviews on IndiaMART
              </a>
            </li>
            <li>
              <a href={site.tradeindiaUrl} className="hover:text-safety-500" target="_blank" rel="noopener noreferrer">
                Our TradeIndia catalogue
              </a>
            </li>
            <li>
              <a href={site.justdialUrl} className="hover:text-safety-500" target="_blank" rel="noopener noreferrer">
                Find us on JustDial
              </a>
            </li>
            <li>
              <a href={site.exportersindiaUrl} className="hover:text-safety-500" target="_blank" rel="noopener noreferrer">
                Our ExportersIndia catalogue
              </a>
            </li>
            <li>
              <a href={site.aajjoUrl} className="hover:text-safety-500" target="_blank" rel="noopener noreferrer">
                Our Aajjo store
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Reach Us</p>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p>{addressLine}, {site.address.country}</p>
            <p>{site.owner} (Owner)</p>
            {site.phones.map((p, i) => (
              <p key={p} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a href={telHref(p)} className="font-semibold text-white hover:text-safety-500">{p}</a>
                {i === 0 && wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp us on ${p}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#25D366] hover:underline"
                  >
                    <WhatsAppIcon size={16} /> WhatsApp
                  </a>
                )}
              </p>
            ))}
            {site.email && (
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-safety-500">{site.email}</a>
              </p>
            )}
          </address>
          <div className="mt-5 space-y-3">
            <WhatsAppQR dark />
            <GoogleQR dark />
          </div>
        </div>
      </div>
      <div className="border-t border-navy-800">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-navy-200 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
