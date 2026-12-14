import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { phone, telHref, whatsappHref } from "@/lib/site";

// Call / WhatsApp bar fixed to the bottom of the screen on phones, so a visitor can get in
// touch from anywhere on the page. The layout adds bottom padding (pb-16) on phones so it
// never covers the footer.
export function MobileContactBar() {
  const wa = whatsappHref();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white/95 p-2 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
      <a
        href={telHref()}
        aria-label={`Call ${phone}`}
        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-safety-500 py-3 font-bold text-white"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
        </svg>
        Call now
      </a>
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp us on ${phone}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] py-3 font-bold text-white"
        >
          <WhatsAppIcon /> WhatsApp
        </a>
      )}
    </div>
  );
}
