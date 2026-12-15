import Image from "next/image";
import { phone } from "@/lib/site";

// Scan-to-chat QR code for visitors on a computer: scanning it with a phone opens WhatsApp
// with our number and the usual greeting already filled in. Hidden on phones, where the
// WhatsApp buttons already open the app directly.
//
// public/images/company/whatsapp-qr.svg encodes
//   https://wa.me/917087564617?text=Hello%20Raunaq%20Traders%2C%20I%20would%20like%20a%20quote%20for%20workwear.
// If the WhatsApp number changes, regenerate it:
//   npx qrcode@1.5.4 -t svg -e M -q 1 -d "#121e34" -l "#ffffff" -o public/images/company/whatsapp-qr.svg "<new wa.me link>"
export function WhatsAppQR({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`hidden items-center gap-4 rounded-xl p-3 md:flex ${
        dark ? "bg-white/5 ring-1 ring-white/10" : "border border-slate-200 bg-white shadow-sm"
      }`}
    >
      <Image
        src="/images/company/whatsapp-qr.svg"
        alt={`QR code to chat with us on WhatsApp at ${phone}`}
        width={96}
        height={96}
        unoptimized
        className="shrink-0 rounded-md bg-white p-1"
      />
      <div className="text-sm">
        <p className={`font-bold ${dark ? "text-white" : "text-navy-900"}`}>Scan to chat on WhatsApp</p>
        <p className={dark ? "text-navy-200" : "text-slate-500"}>Point your phone camera at the code to message us on {phone}.</p>
      </div>
    </div>
  );
}
