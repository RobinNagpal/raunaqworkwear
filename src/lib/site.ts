// Business details shown across the site. Everything here comes from the company's
// IndiaMART profile (https://www.indiamart.com/raunaq-traders-punjab/).
//
// Buttons for an empty contact field are hidden automatically.
export const site = {
  name: "Raunaq Traders",
  legalName: "M/S Raunaq Traders",
  // The company's product brand. Shown on every product and prominently on the home page.
  brand: "Safeguard Workwear",
  url: "https://raunaqworkwear.com",
  tagline: "Manufacturer of Industrial Uniforms, Boiler Suits & Safety Dangri Suits",
  description:
    "Raunaq Traders is a workwear manufacturer in Raman, Bathinda (Punjab) making Safeguard Workwear Boiler Suits, Coveralls, Safety Dangri Suits and Industrial Uniforms for oil & gas, construction, defence, marine and manufacturing.",
  // The first number is the main one, used where only one number fits (header, call buttons).
  phones: ["+91 70875 64617", "+91 98159 43349"],
  whatsapp: "917087564617", // country code + number, digits only. Same as the main phone number.
  // Primary email (Google Workspace, December 2026). Shown on the site and used by email buttons.
  email: "sales@raunaqworkwear.com",
  // The quote form on /contact/ emails enquiries through Web3Forms (https://web3forms.com).
  // The access key decides which inbox they go to; it is safe to publish. Leave it empty
  // to turn emailing off: the form then offers only WhatsApp.
  // Google tags for visitor tracking. Each is either a "GTM-…" ID from Google's install snippet
  // (GTM-WMVF49LT sends to Analytics property G-WNC0P8C708) or a plain "G-…" measurement ID
  // (G-NCTEGHDMKE, added December 2026). Page views and events go to every tag listed.
  // An empty list turns visitor tracking off: no Google script is loaded.
  googleTagIds: ["GTM-WMVF49LT", "G-NCTEGHDMKE"] as string[],
  quoteForm: {
    web3formsKey: "13dfb266-4314-4875-99c3-49c95a20c7e5",
    subject: "Independent",
  },
  owner: "Snehlata Bansal",
  ceo: "Harbans Lal Bansal",
  // Confirmed by the owner, December 2026.
  ceoBio: "a gold medallist with a master's degree in Chemistry from Guru Nanak Dev University, Amritsar",
  // Public-sector buyers the company has supplied as a vendor. Confirmed by the owner, December 2026.
  psuClients: [
    "Indian Oil Corporation Limited",
    "Hindustan Petroleum Corporation Limited",
    "Damodar Valley Corporation",
    "National Highways Authority of India",
  ],
  // Refinery and petrochemical plant locations the company serves. From the owner, December 2026.
  refinerySites: [
    "Raman Mandi (Bathinda)",
    "Panipat",
    "Pachpadra (Balotra)",
    "Mathura",
    "Barauni (Begusarai)",
    "Paradip (Jagatsinghpur)",
    "Numaligarh (Golaghat)",
    "Dahej (Bharuch)",
    "Bina (Sagar)",
    "Koyali (Vadodara)",
    "Manali (Chennai, CPCL)",
  ],
  // LPG brands whose bottling plants the company serves ("almost all" of them). From the owner, December 2026.
  lpgBottlers: ["Indane (IOCL)", "HP Gas (HPCL)", "Bharatgas (BPCL)"],
  // Shipyards the company serves. From the owner, December 2026.
  shipyards: ["Karwar (Karnataka)", "Cochin (Kerala)", "Visakhapatnam (Andhra Pradesh)"],
  // Keep this identical to the Google Business Profile: search engines match the two.
  address: {
    street: "Shop No. 80, Grain Market, Opposite Shiv Photostat",
    locality: "Raman",
    district: "Bathinda",
    state: "Punjab",
    postalCode: "151301",
    country: "India",
  },
  facts: {
    natureOfBusiness: "Manufacturer",
    additionalBusiness: ["Works Contract", "Retail Business", "Wholesale Business", "Supplier of Services"],
    legalStatus: "Proprietorship",
    employees: "Around 60 people", // confirmed by the owner, December 2026
    gstNumber: "03ADQPB6566K1ZA",
    gstRegistered: "2018",
    iec: "ADQPB6566K",
    udyam: "UDYAM-PB-03-0010186",
    banker: "HDFC Bank",
    iso: "ISO 9001:2015 (Certificate No. 24MEQRB82)",
  },
  rating: { value: 5.0, count: 38, userSatisfaction: 95, quality: 100, delivery: 95, response: 95 },
  indiamartUrl: "https://www.indiamart.com/raunaq-traders-punjab/",
  // The company's TradeIndia catalogue site, hosted by TradeIndia on the brand's own domain.
  tradeindiaUrl: "https://www.safeguardworkwear.com/",
  // The company's Amazon.in storefront (seller store page, with Amazon's referral tag).
  amazonStoreUrl:
    "https://www.amazon.in/l/27943762031?me=A1HIKGSG5J6V1P&tag=ShopReferral_9c235a29-a20f-4467-abc3-7970eb42e5c3&ref=ls_srb_sn",
  // The company's ExportersIndia catalogue.
  exportersindiaUrl: "https://www.exportersindia.com/raunaqtraders/",
  // The company's Aajjo store.
  aajjoUrl: "https://www.aajjo.com/store/raunaq-traders",
  justdialUrl: "https://www.justdial.com/Bhatinda/Raunaq-Traders-Opposite-Shiv-Photostat-Raman/9999PX164-X164-240413130410-M4U1_BZDET",
} as const;

// The town, for sentences ("a manufacturer in Raman, Bathinda, Punjab 151301").
export const townLine = `${site.address.locality}, ${site.address.district}, ${site.address.state} ${site.address.postalCode}`;
// The full postal address, wherever the address is shown.
export const addressLine = `${site.address.street}, ${townLine}`;

// The verified Google Business Profile (December 2026), found by its customer ID (cid), and its
// pin. Links and the contact-page map open the listing itself, with its reviews and photos,
// rather than a search on the address text, which Google matches to the wrong place.
export const googleBusinessCid = "10676156469064265134";
export const geo = { latitude: 29.960643, longitude: 74.9639084 };
export const mapsHref = `https://maps.google.com/?cid=${googleBusinessCid}`;
// Google's "Share > Embed a map" format, pointing at the listing by its place ID.
const googlePlaceId = "0x3916d5809fad3153:0x942953be71106dae";
export const mapsEmbedSrc =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500" +
  `!2d${geo.longitude}!3d${geo.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1` +
  `!3m3!1m2!1s${encodeURIComponent(googlePlaceId)}!2s${encodeURIComponent(site.name)}!5e0!3m2!1sen!2sin!4v1766300000000!5m2!1sen!2sin`;

export const phone = site.phones[0];

export function telHref(number: string = phone) {
  return `tel:${number.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(message = `Hello ${site.name}, I would like a quote for workwear.`) {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : "";
}

export function mailHref(subject: string, body = "") {
  return site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : "";
}

// Written reviews left by buyers on the company's IndiaMART page.
export const reviews = [
  { name: "Global Trade", place: "Ghaziabad, Uttar Pradesh", product: "Worker Uniform", text: "Great Product and even better service. Highly recommended." },
  { name: "Dhanasekaran", place: "Bhilai, Chhattisgarh", product: "Boiler Suits", text: "Good quality boiler suits received an affordable price." },
  { name: "PANAMA MARKETING", place: "Mangalore, Karnataka", product: "Boiler Suits", text: "Good fabric and Quality stiching." },
  { name: "Aakash Sharma", place: "Panipat, Haryana", product: "Safety Dangri Suits", text: "Wonderful item in such good rate." },
  { name: "Bharti Gaharana", place: "Agra, Uttar Pradesh", product: "Safety Dangri Suits", text: "Very good product to use" },
];
