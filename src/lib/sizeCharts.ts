import type { Product } from "@/lib/catalog";

// Size charts supplied by the owner (December 2026). All measurements in inches.
//   Coverall: "Size Chart for boiler suit, dangri suit, dungaree, coverall, overall.jpeg"
//   Pant shirt: "Pant Shirt Size Chart.pdf" (jacket and pants graded specification sheets)
export type SizeTable = {
  id: string;
  title: string;
  measures: string[];
  rows: { size: string; values: number[] }[];
  note?: string;
};

export type SizeChart = { id: "coverall" | "pant-shirt"; title: string; appliesTo: string; tables: SizeTable[] };

export const coverallChart: SizeChart = {
  id: "coverall",
  title: "Coverall size chart",
  appliesTo: "Boiler Suits, Dangri Suits, Dungarees, Coveralls and Overalls (one-piece)",
  tables: [
    {
      id: "coverall",
      title: "One-piece suit",
      measures: ["Chest", "Waist", "Body length"],
      note: "Body length is measured from the neck to the ankle.",
      rows: [
        { size: "M", values: [40, 38, 60] },
        { size: "L", values: [44, 40, 60] },
        { size: "XL", values: [46, 42, 62] },
        { size: "XXL", values: [48, 44, 62] },
        { size: "XXXL", values: [52, 48, 62] },
        // Not on the original chart: the owner asked for 4XL as XXXL + 2" chest and waist
        // (December 2026), and body length + 2".
        { size: "4XL", values: [54, 50, 64] },
        // 5XL: the owner asked for 4XL + 2" in every measurement (January 2027).
        { size: "5XL", values: [56, 52, 66] },
      ],
    },
  ],
};

export const pantShirtChart: SizeChart = {
  id: "pant-shirt",
  title: "Pant shirt size chart",
  appliesTo: "Two-piece Boiler Suits and pant-shirt uniforms",
  tables: [
    {
      id: "jacket",
      title: "Shirt / jacket",
      measures: ["Chest", "Back", "Sleeve length", "Cuff"],
      rows: [
        { size: "S", values: [34, 33, 23, 9] },
        { size: "M", values: [38, 37, 24, 9.5] },
        { size: "L", values: [40, 39, 24, 9.5] },
        { size: "XL", values: [42, 41, 24.5, 10] },
        { size: "2XL", values: [44, 43, 25, 10] },
        { size: "3XL", values: [46, 45, 25, 10.5] },
        { size: "4XL", values: [48, 47, 26, 10.5] },
        { size: "5XL", values: [50, 49, 27, 11] }, // 4XL + 2" chest and back; sleeve + 1" and cuff + 0.5" like the other sizes (owner, January 2027)
      ],
    },
    {
      id: "pants",
      title: "Pants",
      measures: ["Waist", "Outseam", "Inseam", "Leg cuff"],
      rows: [
        { size: "S", values: [28, 38, 29, 24] },
        { size: "M", values: [32, 40, 30, 26] },
        { size: "L", values: [34, 40, 30, 27] },
        { size: "XL", values: [36, 42, 30.5, 28] },
        { size: "2XL", values: [38, 42, 32.5, 30] },
        { size: "3XL", values: [40, 44, 33, 32] },
        { size: "4XL", values: [42, 44, 33, 34] },
        { size: "5XL", values: [44, 46, 35, 36] }, // 4XL + 2" in every measurement (owner, January 2027)
      ],
    },
  ],
};

const TWO_PIECE = /\b(pant|pants|shirt|trousers?|two[- ]?piece|2[- ]?piece)\b/i;
const ONE_PIECE = /\b(boiler suit|coverall|dangri|dungaree|overall)s?\b/i;

// Which size chart(s) fit a product, judged from its name and "Suit Type" / "Type" spec.
// A two-piece hint wins ("Pant Shirt Boiler Suit" is a two-piece set). Jackets, and
// products that match neither ("Housekeeping Uniform"), get both charts.
export function sizeChartsFor(product: Product): SizeChart[] {
  const type = product.specs.find(([k]) => /^(suit )?type$/i.test(k))?.[1] ?? "";
  const text = `${product.name} ${type}`;
  // Jackets ("Dangri Top Coverall Jacket") are tops only: neither chart is a clear fit.
  if (/\bjacket\b/i.test(text)) return [coverallChart, pantShirtChart];
  if (TWO_PIECE.test(text)) return [pantShirtChart];
  if (ONE_PIECE.test(text)) return [coverallChart];
  return [coverallChart, pantShirtChart];
}
