// /llms.txt: a plain-text summary of the business and its catalogue for AI assistants
// (https://llmstxt.org). Built from the same data as the pages, so it stays in step.
import { categories, formatPrice, productCount, productHref } from "@/lib/catalog";
import { faqs } from "@/lib/faq";
import { guides } from "@/lib/guides";
import { keywordGroups } from "@/lib/keywords";
import { regionCount, suppliedCount } from "@/lib/regions";
import { addressLine, geo, mapsHref, site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.brand} by ${site.legalName}`,
    "",
    `> ${site.description}`,
    "",
    `- Manufacturer: ${site.legalName}, ${addressLine}, ${site.address.country}`,
    `- Location: ${geo.latitude}, ${geo.longitude} (${mapsHref})`,
    `- Brand: ${site.brand}`,
    `- Owner: ${site.owner}. Led by ${site.ceo}, ${site.ceoBio}`,
    `- Vendor to public-sector undertakings: ${site.psuClients.join(", ")}`,
    `- Serving major Indian refinery and petrochemical plant locations: ${site.refinerySites.join(", ")}`,
    `- Also serving almost all LPG bottling plants of ${site.lpgBottlers.join(", ")}`,
    `- Also serving major shipyards: ${site.shipyards.join(", ")}`,
    `- Phone and WhatsApp: ${site.phones.join(", ")} (WhatsApp on ${site.phones[0]})`,
    `- Email: ${site.email}`,
    `- Quality: ${site.facts.iso}; GST ${site.facts.gstNumber}, registered ${site.facts.gstRegistered}; IEC ${site.facts.iec}; Udyam (MSME) ${site.facts.udyam}`,
    `- Buyer rating: ${site.rating.value.toFixed(1)}/5 from ${site.rating.count} ratings on IndiaMART (${site.indiamartUrl})`,
    `- Also listed on: IndiaMART (${site.indiamartUrl}), TradeIndia (${site.tradeindiaUrl}), JustDial (${site.justdialUrl}), ExportersIndia (${site.exportersindiaUrl}) and Aajjo (${site.aajjoUrl})`,
    `- Products: ${productCount}, sold across India; bulk orders and custom colours on request`,
    "",
    "## What we make",
    "",
    ...keywordGroups.map((g) => `- [${g.title}](${site.url}${g.href}): ${g.text}`),
    "",
    "## Product categories",
    "",
    ...categories.map(
      (c) => `- [${c.name}](${site.url}/products/${c.slug}/): ${c.products.length} product${c.products.length === 1 ? "" : "s"}`,
    ),
    "",
    "## Products",
    "",
    ...categories.flatMap((c) =>
      c.products.map((p) => `- [${p.name}](${site.url}${productHref(c, p)}): ${formatPrice(p)}${p.moq ? `, minimum order ${p.moq}` : ""}`),
    ),
    "",
    "## Frequently asked questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Pages",
    "",
    `- [About ${site.name}](${site.url}/about/)`,
    `- [Contact and quote form](${site.url}/contact/)`,
    `- [Size guide: coverall and pant-shirt size charts in inches](${site.url}/size-guide/)`,
    `- [Locations we serve: supplied to ${suppliedCount} of India's ${regionCount} states and union territories](${site.url}/locations/)`,
    `- [Export enquiries: OEM and private-label workwear for buyers outside India](${site.url}/export/)`,
    ...guides.map((g) => `- [Buying guide: ${g.title}](${site.url}/guides/${g.slug}/): ${g.summary}`),
    "",
  ];
  // S3 serves .txt without a charset, so spell the rupee sign as INR to keep the file ASCII-safe.
  return new Response(lines.join("\n").replaceAll("₹", "INR "), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
