import Image from "next/image";
import { mapsHref, site } from "@/lib/site";

// QR code for our verified Google Business Profile. It encodes the same link as the QR in
// Google's "Get your Google QR" download, drawn with plain square modules (like the WhatsApp
// code) because Google's dotted design does not scan reliably at this size. Scanning it with a phone opens the listing (reviews, photos,
// directions); clicking the card opens the same listing on a computer. Hidden on phones,
// where a code on the screen cannot be scanned.
//
// public/images/company/google-qr.svg encodes
//   https://local.google.com/place?placeid=ChIJUzGtn4DVFjkRrm0Qcb5TKZQ&utm_medium=noren&utm_source=gbp&utm_campaign=2026
// which is the same listing as mapsHref (cid 10676156469064265134). To regenerate:
//   npx qrcode@1.5.4 -t svg -e M -q 1 -d "#121e34" -l "#ffffff" -o public/images/company/google-qr.svg "<link>"
export function GoogleQR({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href={mapsHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`hidden items-center gap-4 rounded-xl p-3 transition md:flex ${
        dark ? "bg-white/5 ring-1 ring-white/10 hover:bg-white/10" : "border border-slate-200 bg-white shadow-sm hover:border-slate-300"
      }`}
    >
      <Image
        src="/images/company/google-qr.svg"
        alt={`QR code to see ${site.name} on Google`}
        width={96}
        height={96}
        unoptimized
        className="shrink-0 rounded-md bg-white p-1"
      />
      <div className="text-sm">
        <p className={`font-bold ${dark ? "text-white" : "text-navy-900"}`}>Scan to find us on Google</p>
        <p className={dark ? "text-navy-200" : "text-slate-500"}>See our reviews, photos and directions, or leave us a review.</p>
      </div>
    </a>
  );
}
