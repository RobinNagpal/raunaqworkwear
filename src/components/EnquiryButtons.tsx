import { Fragment } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { mailHref, site, telHref, whatsappHref } from "@/lib/site";

// Call / WhatsApp / email buttons. A button whose contact detail is not set in
// `src/lib/site.ts` is left out.
export function EnquiryButtons({ subject, message, dark = false }: { subject: string; message: string; dark?: boolean }) {
  const wa = whatsappHref(message);
  const mail = mailHref(subject, message);
  const secondary = dark
    ? "border-white/40 text-white hover:bg-white/10"
    : "border-navy-200 text-navy-800 hover:border-navy-600 hover:bg-navy-50";

  return (
    <div className="flex flex-wrap gap-3">
      {site.phones.map((p, i) => (
        <Fragment key={p}>
          <a
            href={telHref(p)}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 font-bold transition ${
              i === 0 ? "bg-safety-500 text-white shadow-sm hover:bg-safety-600" : `border ${secondary}`
            }`}
          >
            <PhoneIcon /> Call {p}
          </a>
          {/* The WhatsApp button sits right after the main number, which is the WhatsApp number. */}
          {i === 0 && wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp us on ${p}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 font-bold text-white shadow-sm transition hover:brightness-95"
            >
              <WhatsAppIcon /> WhatsApp us
            </a>
          )}
        </Fragment>
      ))}
      {mail && (
        <a href={mail} className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3 font-bold transition ${secondary}`}>
          Email enquiry
        </a>
      )}
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
    </svg>
  );
}
