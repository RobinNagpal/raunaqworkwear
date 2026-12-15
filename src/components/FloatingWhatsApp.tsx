import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { phone, whatsappHref } from "@/lib/site";

// Round WhatsApp button fixed to the bottom-right corner on tablets and desktops.
// Phones get the full-width MobileContactBar instead, so this is hidden below md.
export function FloatingWhatsApp() {
  const wa = whatsappHref();
  if (!wa) return null;
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${phone}`}
      className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-[#25D366] py-3.5 pl-4 pr-5 font-bold text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5b] hover:shadow-xl md:flex"
    >
      <span className="relative flex h-7 w-7 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-white/40 motion-safe:animate-ping [animation-iteration-count:4]" aria-hidden />
        <WhatsAppIcon size={22} />
      </span>
      Chat on WhatsApp
    </a>
  );
}
