// Page titles and extra lines chosen from Google Keyword Planner (India) and Search Console data.
// catalog.json is generated, so search-led wording for catalogue pages lives here instead.
// Keep every line true to the product: check specs in catalog.json before adding one.

/** Product page <title> overrides, keyed by product slug. "| Raunaq Traders" is added by the layout. */
export const productTitles: Record<string, string> = {
  "240-gsm-pure-cotton-boiler-suit": "Cotton Boiler Suit for Men, 240 GSM Pure Cotton",
  "orange-cotton-boiler-suit": "Orange Boiler Suit in Cotton with Reflective Tape",
  "navy-boiler-suit-for-marine": "Boiler Suit for Merchant Navy & Marine, Navy Blue Polycotton",
  "boiler-suit-men-s": "Boiler Suit for Men, Cotton with Reflective Tape",
  "industrial-boiler-suit": "Industrial Boiler Suit, Polycotton",
  "two-piece-boiler-suit": "Two Piece Boiler Suit (2 Piece Pant Shirt), Cotton",
  "winter-boiler-suit-jacket": "Winter Boiler Suit Jacket, Navy Blue",
  "housekeeping-uniform": "Housekeeping Uniform for Men, Pant Shirt for Housekeeping Staff",
  "security-guard-uniform": "Security Guard Uniform Set, Shirt & Pant (Poly Viscose)",
  "indian-oil-uniform": "IOCL / Indian Oil Uniform for Men",
  "iocl-boiler-suit-manufacturer": "IOCL Uniform Boiler Suit Manufacturer",
  "bpcl-bharat-petroleum-boiler-suit-manufacturer": "BPCL / Bharat Petroleum Uniform Boiler Suit",
  "hpcl-hindustan-petroleum-boiler-suit-manufacturer": "HPCL Uniform Boiler Suit (Hindustan Petroleum)",
  "hpcl-bpcl-iocl-coverall-dangri-suit-manufacturer": "HPCL, BPCL & IOCL Uniform Coverall Dangri Suit",
  "nhai-uniform-toll-collector-toll-plaza-uniforms-toll-staff": "NHAI Toll Plaza Uniform for Toll Staff",
  "dangri-dress-for-men": "Dangri Dress for Men & Workers",
  "mechanic-workshop-uniform": "Mechanic Uniform & Garage Workshop Suit",
  // Cotton with reflective tape per its specs; not sold as fire-resistant, so the title says what it is.
  "fireman-dangri-suit": "Fireman Dangri Suit, Cotton with Reflective Tape",
};

/** Category page overrides, keyed by category slug. */
export const categorySeo: Record<string, { title: string; h1?: string; intro?: string; showAllBoilerSuits?: boolean }> = {
  "boiler-suit": {
    title: "Boiler Suit Price List: Cotton & Industrial Boiler Suits for Men",
    h1: "Boiler Suit Price List",
    intro:
      "Boiler suit prices in India, per piece plus 5% GST, for every boiler suit we make: cotton and polycotton, one piece and two piece, with reflective tape. Sizes M to 5XL. We are a boiler suit manufacturer and supplier, so bulk orders get factory rates.",
    showAllBoilerSuits: true,
  },
  "safety-dangri-suit": { title: "Dangri Suit & Dangri Dress for Men and Workers" },
  "worker-uniform": { title: "Worker Uniform & Factory Uniform Manufacturer" },
  "industrial-uniform": { title: "Industrial Uniform Manufacturers & Suppliers in India" },
  "security-uniform": { title: "Security Guard Uniforms Manufacturer" },
};

/** Largest sizes, shown next to every product's size chart (owner confirmed 4XL and 5XL). */
export const extendedSizesLine = "Sizes go up to 5XL.";

// <meta name="keywords"> for each page, from Keyword Planner (India). Google ignores this tag;
// it is kept so every page's tag matches what that page is about. Titles and visible text matter more.
const boilerSuitWords = ["boiler suit", "boiler suit price", "boiler suit for men", "cotton boiler suit", "industrial boiler suit", "boiler suit manufacturer", "boiler suit supplier"];
const coverallWords = ["coverall suit", "coverall for men", "coverall suit manufacturers in india", "coverall price in india", "coverall dress for workers"];
const dangriWords = ["dangri suit", "dangri dress for men", "dangri dress for workers", "dangri uniform", "dangri suit for men"];
const psuWords = ["iocl uniform", "indian oil uniform", "bpcl uniform", "bharat petroleum uniform", "hpcl uniform"];
const uniformMakerWords = ["uniform manufacturer in india", "industrial uniform manufacturers", "industrial uniform suppliers", "worker uniform", "factory uniform"];

/** Keyword tags for product pages, by product slug. Products not listed use their category's. */
export const productKeywords: Record<string, string[]> = {
  "housekeeping-uniform": ["housekeeping uniform", "housekeeping uniform male", "housekeeping uniform men", "uniform for housekeeping staff", "housekeeping dress male", "house keeping uniform"],
  "yellow-iocl-indian-oil-housekeeping-pant-shirt-boiler-suit-manufacturer": ["iocl housekeeping uniform", "housekeeping uniform", "indian oil uniform", "iocl uniform", "yellow pant shirt uniform"],
  "security-guard-uniform": ["security guard uniform", "security guard uniform set", "security uniforms", "security guard dress", "security guard shirt", "security guard pants", "security officer uniform"],
  "indian-oil-uniform": ["indian oil uniform", "iocl uniform", "indian oil uniform for men", "indian oil corporation uniform", "iocl uniform new"],
  "iocl-boiler-suit-manufacturer": ["iocl uniform", "iocl boiler suit", "indian oil uniform", "indian oil corporation uniform", "boiler suit manufacturer"],
  "bpcl-bharat-petroleum-boiler-suit-manufacturer": ["bpcl uniform", "bharat petroleum uniform", "bpcl staff uniform", "bpcl boiler suit", "bharat petroleum new uniform"],
  "hpcl-hindustan-petroleum-boiler-suit-manufacturer": ["hpcl uniform", "hindustan petroleum uniform", "hpcl uniform new", "hpcl dress", "hpcl boiler suit"],
  "hpcl-bpcl-iocl-coverall-dangri-suit-manufacturer": ["hpcl uniform", "bpcl uniform", "iocl uniform", "coverall dangri suit", "dangri uniform"],
  "nhai-uniform-toll-collector-toll-plaza-uniforms-toll-staff": ["nhai uniform", "nhai toll uniform", "toll plaza uniform", "toll staff uniform", "toll collector uniform"],
  "khaki-indian-oil-driver-pant-shirt-uniform-manufacturer": ["driver uniform", "indian oil driver uniform", "truck driver uniform", "khaki driver uniform", "pant shirt uniform"],
  "mechanic-workshop-uniform": ["mechanic uniform", "mechanic uniform for men", "mechanic suit", "mechanic work uniforms", "garage uniform", "workshop uniform"],
  "cotton-industrial-uniforms": ["mechanic uniform", "mechanic dress", "industrial uniform", "cotton uniform"],
  "fireman-dangri-suit": ["fireman dangri suit", "fireman suit", "fire crew dangri", "cotton dangri with reflective tape"],
  "construction-workers-uniform": ["construction worker uniform", "safety uniform for construction workers", "construction uniform", "construction labour uniform", "construction work uniforms"],
  "safaimitra-uniform": ["safai mitra uniform", "safaimitra uniform", "sanitation worker uniform"],
  "safai-mitra-suraksha-challenge-uniform": ["safai mitra suraksha challenge uniform", "safai mitra uniform", "sanitation worker uniform"],
  "safaimitra-suraksha-challenge-uniforms": ["safai mitra suraksha challenge uniform", "safai mitra uniform", "sanitation worker uniform"],
  "dangri-dress-for-men": ["dangri dress for men", "dangri dress for workers", "dangri dress men", "men dangri dress", "dangri suit"],
  "yellow-indian-oil-boiler-dangri-suit-manufacturer": ["yellow dangri", "yellow dangri dress", "yellow colour dangri", "indian oil uniform", "dangri suit"],
  "240-gsm-pure-cotton-boiler-suit": ["cotton boiler suit", "cotton boiler suits", "100 cotton boiler suit", "cotton boiler suit mens", "boiler suit price"],
  "orange-cotton-boiler-suit": ["orange boiler suit", "boiler suit orange", "cotton boiler suit", "boiler suit with reflective tape"],
  "navy-boiler-suit-for-marine": ["boiler suit merchant navy", "boiler suit for marine", "marine boiler suit", "navy boiler suit", "navy blue boiler suit", "coverall suit for seaman"],
  "boiler-suit-men-s": ["boiler suit for men", "boiler suit men", "men's boiler suits", "cotton boiler suit", "boiler suit with reflective tape"],
  "industrial-boiler-suit": ["industrial boiler suit", "boiler suit", "boiler suit price", "polycotton boiler suit"],
  "white-boiler-suit": ["white boiler suit", "white cotton boiler suit", "white boiler suit mens"],
  "two-piece-boiler-suit": ["two piece boiler suit", "2 piece boiler suit", "boiler suit pant shirt", "2 piece coverall"],
  "pant-shirt-boiler-suit-manufacturer": ["boiler suit pant shirt", "pant shirt uniform", "two piece boiler suit", "2 piece boiler suit"],
  "winter-boiler-suit-jacket": ["winter boiler suit", "boiler suit winter", "thermal boiler suit", "padded boiler suit"],
  "boiler-suit-with-reflective-tape": ["boiler suit with reflective tape", "reflective uniforms", "coverall with reflector", "reflective coverall"],
  "boiler-suit-with-reflective-tape-for-welding": ["boiler suit for welding", "welding boiler suit", "boiler suit for welder", "boiler suit with reflective tape"],
  "coverall-for-oil-and-gas-industry": ["coverall suit for oil and gas industry", "coverall for oil and gas industry", "oil and gas coverall", "boiler suit refinery"],
  "coverall-dress-for-workers": ["coverall dress for workers", "coverall dress", "worker coverall", "coverall suit"],
  "coverall-dress-ppe-suit": ["coverall ppe", "ppe coverall suit", "coverall suit", "coverall dress"],
  "industrial-coverall-for-men": ["coverall for men", "coverall suit for men", "industrial coverall", "coverall suit"],
  "safety-coverall": ["safety coverall", "coverall with reflector", "reflective coverall", "coverall suit"],
  "two-piece-coverall-boiler-suit": ["coverall two piece", "two piece coverall", "2 piece coverall", "two piece boiler suit"],
  "2-piece-coverall-boiler-suit-pant-shirt-manufacturer": ["coverall pant shirt", "2 piece coverall", "boiler suit pant shirt", "two piece boiler suit"],
};

/** Keyword tags for category pages, by category slug. */
export const categoryKeywordTags: Record<string, string[]> = {
  "boiler-suit": [...boilerSuitWords, "cotton boiler suits", "boiler suit price in india", "boiler suit with reflective tape", "two piece boiler suit", "boiler suit merchant navy"],
  "industrial-uniform": [...uniformMakerWords, "industrial uniform", "industrial uniforms", "industrial worker uniform", ...psuWords],
  "safety-dangri-suit": [...dangriWords, "yellow dangri", "men dangri dress", "dungaree suit for men"],
  "poly-cotton-boiler-suit": [...dangriWords, "polycotton boiler suit", ...boilerSuitWords.slice(0, 3)],
  "worker-uniform": ["worker uniform", "factory uniform", "factory worker uniform", "coverall suit", "coverall dress for workers", "industrial worker uniform"],
  "industrial-worker-uniform": ["industrial worker uniform", "construction worker uniform", "worker uniform", "factory uniform", "safety uniform for construction workers"],
  "security-uniform": ["security uniforms", "security guard uniform", "security uniforms manufacturers", "security guard uniform set", "private security guard uniform", "watchman uniform"],
  "safety-uniform": ["safety uniform", "safety uniforms", "bpcl uniform", "fireman dangri suit", "utility uniform"],
  "safety-suit": ["safety boiler suit", "boiler suit with reflective tape", "boiler suit for welding", "safety suit", "2 piece coverall"],
  "mechanic-uniform": ["mechanic uniform", "mechanic uniform for men", "mechanic suit", "garage uniform", "mechanic dress"],
  "protective-coverall": ["coverall suit", "yellow dangri", "protective coverall", "indian oil uniform"],
  "industrial-clothing": ["industrial clothing", "two piece boiler suit", "boiler suit pant shirt", "industrial uniform"],
};

/** Keyword tags for other pages, by path. */
export const pageKeywordTags: Record<string, string[]> = {
  "/": [...uniformMakerWords, ...boilerSuitWords, ...coverallWords.slice(0, 3), ...dangriWords.slice(0, 3), "housekeeping uniform", "security guard uniform", ...psuWords.slice(0, 3)],
  "/size-guide/": ["boiler suit size chart india", "boiler suit size chart", "coverall size chart for men", "coverall size chart", "pant shirt size chart", "boiler suit size 5xl"],
  "/locations/": ["uniform manufacturers in punjab", "uniform manufacturer in ludhiana", "uniform manufacturers in chandigarh", "uniform manufacturer in delhi", "uniform manufacturers in jaipur", "uniform manufacturer in india"],
  "/products/": ["workwear products", "boiler suit price", "industrial uniform", "coverall suit", "dangri suit", "uniform manufacturer in india"],
};

/** Keyword tag for a product page: its own list, or words that match its name. */
export function keywordsForProduct(productSlug: string, productName: string) {
  if (productKeywords[productSlug]) return productKeywords[productSlug];
  const name = productName.toLowerCase();
  const byName = /boiler/.test(name) ? boilerSuitWords : /coverall|overall/.test(name) ? coverallWords : /dangri|dungaree/.test(name) ? dangriWords : [];
  const pantShirt = /pant|shirt|trouser/.test(name) ? ["pant shirt uniform", "boiler suit pant shirt"] : [];
  const words = [name, ...byName, ...(byName.length ? [] : [...pantShirt, ...uniformMakerWords])];
  return [...new Set(words)];
}

/** A buying guide linked from a product page, by product slug. */
export const productGuides: Record<string, { href: string; label: string }> = {
  "housekeeping-uniform": { href: "/guides/housekeeping-uniforms-for-contractors/", label: "Housekeeping uniforms for haulage and housekeeping contractors" },
  "yellow-iocl-indian-oil-housekeeping-pant-shirt-boiler-suit-manufacturer": { href: "/guides/housekeeping-uniforms-for-contractors/", label: "Housekeeping uniforms for haulage and housekeeping contractors" },
  "security-guard-uniform": { href: "/guides/security-guard-uniform-list/", label: "Security guard uniform list: what a full set includes" },
};
