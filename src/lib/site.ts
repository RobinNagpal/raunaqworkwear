// Business details shown across the site. Everything here comes from the company's
// IndiaMART profile (https://www.indiamart.com/raunaq-traders-punjab/).
//
// TODO before launch: fill in `email`. Buttons for an empty field are hidden
// automatically.
export const site = {
  name: "Raunaq Traders",
  legalName: "M/S Raunaq Traders",
  // The company's product brand. Shown on every product and prominently on the home page.
  brand: "Safeguard Workwear",
  url: "https://raunaqworkwear.com",
  tagline: "Manufacturer of industrial uniforms, boiler suits & safety dangri suits",
  description:
    "Raunaq Traders is a workwear manufacturer in Raman, Bathinda (Punjab) making Safeguard Workwear boiler suits, coveralls, safety dangri suits and industrial uniforms for oil & gas, construction, defence, marine and manufacturing.",
  // The first number is the main one, used where only one number fits (header, call buttons).
  phones: ["+91 70875 64617", "+91 98159 43349"],
  whatsapp: "917087564617", // country code + number, digits only. Same as the main phone number.
  email: "", // e.g. "sales@raunaqworkwear.com"
  // The quote form on /contact/ emails enquiries through Web3Forms (https://web3forms.com).
  // The access key decides which inbox they go to; it is safe to publish. Leave it empty
  // to turn emailing off: the form then offers only WhatsApp.
  quoteForm: {
    web3formsKey: "13dfb266-4314-4875-99c3-49c95a20c7e5",
    subject: "Independent",
  },
  owner: "Snehlata Bansal",
  ceo: "H Bansal",
  address: {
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
    employees: "26 to 50 People",
    gstNumber: "03ADQPB6566K1ZA",
    gstRegistered: "2018",
    iec: "ADQPB6566K",
    banker: "HDFC Bank",
    iso: "ISO 9001:2015 (Certificate No. 24MEQRB82)",
  },
  rating: { value: 5.0, count: 38, userSatisfaction: 95, quality: 100, delivery: 95, response: 95 },
  indiamartUrl: "https://www.indiamart.com/raunaq-traders-punjab/",
} as const;

export const addressLine = `${site.address.locality}, ${site.address.district}, ${site.address.state} ${site.address.postalCode}`;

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

export const industries = [
  { name: "Oil & Gas", text: "Refinery and fuel-station uniforms for IOCL, BPCL and HPCL contractors." },
  { name: "Construction", text: "Hard-wearing coveralls with reflective tape for site crews." },
  { name: "Defence", text: "Durable work suits made to the specification you send." },
  { name: "Marine", text: "Navy boiler suits for merchant navy and port work." },
  { name: "Manufacturing", text: "Plant and factory uniforms in cotton and poly-cotton." },
  { name: "Housekeeping & Municipal", text: "Housekeeping, Safai Mitra and toll-plaza uniforms." },
];

// Written reviews left by buyers on the company's IndiaMART page.
export const reviews = [
  { name: "Global Trade", place: "Ghaziabad, Uttar Pradesh", product: "Worker Uniform", text: "Great Product and even better service. Highly recommended." },
  { name: "Dhanasekaran", place: "Bhilai, Chhattisgarh", product: "Boiler Suits", text: "Good quality boiler suits received an affordable price." },
  { name: "PANAMA MARKETING", place: "Mangalore, Karnataka", product: "Boiler Suits", text: "Good fabric and Quality stiching." },
  { name: "Aakash Sharma", place: "Panipat, Haryana", product: "Safety Dangri Suits", text: "Wonderful item in such good rate." },
  { name: "Bharti Gaharana", place: "Agra, Uttar Pradesh", product: "Safety Dangri Suits", text: "Very good product to use" },
];
