import { type Category, type Product, getCategory, getProduct } from "@/lib/catalog";

// "Shop by industry" on the home page. Each industry lists catalogue products picked for it,
// as [category slug, product slug]. A product that is missing from the catalogue is skipped.
const INDUSTRIES = [
  {
    id: "oil-gas",
    name: "Oil & Gas",
    text: "Refinery and fuel-station uniforms for IOCL, BPCL and HPCL contractors, with reflective tape.",
    products: [
      ["industrial-uniform", "indian-oil-uniform"],
      ["industrial-uniform", "coverall-for-oil-and-gas-industry"],
      ["safety-uniform", "bpcl-bharat-petroleum-boiler-suit-manufacturer"],
      ["industrial-uniform", "hpcl-hindustan-petroleum-boiler-suit-manufacturer"],
    ],
  },
  {
    id: "construction",
    name: "Construction",
    text: "Hard-wearing coveralls and pant-shirt sets with reflective tape for site crews.",
    products: [
      ["industrial-worker-uniform", "construction-workers-uniform"],
      ["industrial-uniform", "boiler-suits-manufacturer"],
      ["safety-suit", "boiler-suit-with-reflective-tape"],
      ["safety-uniform", "dangri-top-coverall-jacket-with-reflective-tape"],
    ],
  },
  {
    id: "marine",
    name: "Marine",
    text: "Navy boiler suits for merchant navy, ship and port work.",
    products: [
      ["industrial-uniform", "navy-boiler-suit-for-marine"],
      ["industrial-uniform", "240-gsm-pure-cotton-boiler-suit"],
      ["worker-uniform", "navy-blue-cotton-premium-dungaree-dangri-safety-boiler-suit-with-fluorescent-silver-reflector"],
      ["industrial-uniform", "navy-blue-cotton-boiler-suit-with-cargo-pockets-and-retro-reflective-tape"],
    ],
  },
  {
    id: "municipal",
    name: "Municipal & Housekeeping",
    text: "Safai Mitra, housekeeping and toll-plaza uniforms for municipal and facility teams.",
    products: [
      ["industrial-uniform", "safai-mitra-suraksha-challenge-uniform"],
      ["industrial-uniform", "housekeeping-uniform"],
      ["industrial-uniform", "nhai-uniform-toll-collector-toll-plaza-uniforms-toll-staff"],
      ["industrial-uniform", "yellow-iocl-indian-oil-housekeeping-pant-shirt-boiler-suit-manufacturer"],
    ],
  },
  {
    id: "factories",
    name: "Factories & Workshops",
    text: "Plant, workshop and welding uniforms in cotton and poly-cotton.",
    products: [
      ["mechanic-uniform", "mechanic-workshop-uniform"],
      ["industrial-uniform", "grey-polycotton-worker-uniform-with-retro-reflective-tape-and-cargo-pants"],
      ["industrial-uniform", "mens-industrial-worker-uniform"],
      ["safety-suit", "boiler-suit-with-reflective-tape-for-welding"],
    ],
  },
] as const;

export type Industry = {
  id: string;
  name: string;
  text: string;
  items: { category: Category; product: Product }[];
};

export const industries: Industry[] = INDUSTRIES.map((i) => ({
  id: i.id,
  name: i.name,
  text: i.text,
  items: i.products.flatMap(([c, p]) => {
    const category = getCategory(c);
    const product = getProduct(c, p);
    return category && product ? [{ category, product }] : [];
  }),
}));
