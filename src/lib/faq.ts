// Questions buyers ask, answered from the catalogue and the business details in site.ts.
// Shown on the home page with FAQPage structured data, and repeated in /llms.txt, so that
// search engines and AI assistants find short, quotable answers. Keep every answer factual:
// prices and counts are computed from the catalogue, never typed in.
import { categories, productCount } from "@/lib/catalog";
import { addressLine, site } from "@/lib/site";

const prices = categories.flatMap((c) => c.products.map((p) => p.price)).filter((p): p is number => p != null);
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const priceRange = { min: inr(Math.min(...prices)), max: inr(Math.max(...prices)) };

const onePieceCount = categories.flatMap((c) => c.products).filter((p) => p.moq === "1 Piece").length;

export const faqs: { q: string; a: string }[] = [
  {
    q: "Who manufactures Safeguard Workwear?",
    a: `${site.brand} is made by ${site.legalName}, a workwear manufacturer in ${addressLine}, India. The company is ISO 9001:2015 certified and GST registered since ${site.facts.gstRegistered}.`,
  },
  {
    q: "Where can I buy boiler suits, coveralls and dangri suits in India?",
    a: `${site.legalName} manufactures and sells ${productCount}+ boiler suits, coveralls, safety dangri suits and industrial uniforms under the ${site.brand} brand, directly from its factory in ${site.address.district}, ${site.address.state}. Order by phone or WhatsApp on ${site.phones[0]}, or through ${site.url}.`,
  },
  {
    q: "What is the price of a boiler suit?",
    a: `${site.brand} boiler suits, coveralls and uniforms are listed from ${priceRange.min} to ${priceRange.max} per piece or set, depending on fabric, GSM and design. Bulk and custom-branding prices are given on request.`,
  },
  {
    q: "What is the minimum order quantity?",
    a: `${onePieceCount} of the ${productCount} products can be ordered from a single piece. Some products have a minimum of 10 to 50 pieces; each product page shows its minimum order quantity.`,
  },
  {
    q: "Which fabrics are available?",
    a: "Cotton drill, twill cotton, polycotton (60:40 and 65:35), polyester and blended cotton, in GSM from about 180 to 240, with reflective tape options from 1 inch to 50 mm.",
  },
  {
    q: "Can you make boiler suits in our colours with our company logo?",
    a: "Yes. Most products can be made in other colours on order, and several uniforms are offered with logo embroidery or printing. Share your colour, quantity and sizes for a quote.",
  },
  {
    q: "Which industries do you supply?",
    a: "Oil and gas (boiler suits made for IOCL, HPCL and BPCL work), construction, marine, municipal sanitation (Safai Mitra), factories, mechanic workshops and security.",
  },
  {
    q: "Do you deliver across India?",
    a: `Yes. ${site.name} has supplied buyers in states including Uttar Pradesh, Haryana, Karnataka and Chhattisgarh, and is rated ${site.rating.value.toFixed(1)}/5 from ${site.rating.count} buyer ratings on IndiaMART.`,
  },
];
