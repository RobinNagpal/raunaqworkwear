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
      "Boiler suit prices in India, per piece, for every boiler suit we make: cotton and polycotton, one piece and two piece, with reflective tape. Sizes M to 5XL. We are a boiler suit manufacturer and supplier, so bulk orders get factory rates.",
    showAllBoilerSuits: true,
  },
  "safety-dangri-suit": { title: "Dangri Suit & Dangri Dress for Men and Workers" },
  "worker-uniform": { title: "Worker Uniform & Factory Uniform Manufacturer" },
  "industrial-uniform": { title: "Industrial Uniform Manufacturers & Suppliers in India" },
  "security-uniform": { title: "Security Guard Uniforms Manufacturer" },
};

/** Largest sizes, shown next to every product's size chart (owner confirmed 4XL and 5XL). */
export const extendedSizesLine = "Sizes go up to 5XL.";
