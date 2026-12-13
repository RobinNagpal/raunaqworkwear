// Search keywords, grouped by product type. They go into each page's <meta name="keywords">.
// Each group's `text` is shown in the "What we make" section on the home page and is written
// to use the keywords in plain sentences: search engines weigh visible text far more than the
// meta tag. To add a keyword, put it in the group it belongs to, and work it into `text` if
// the company really makes that product.

export type KeywordGroup = {
  id: "boiler-suit" | "coverall" | "dangri";
  title: string;
  href: string;
  linkText: string;
  text: string;
  keywords: string[];
};

export const keywordGroups: KeywordGroup[] = [
  {
    id: "boiler-suit",
    title: "Boiler suits",
    href: "/products/industrial-uniform/",
    linkText: "See boiler suits",
    text:
      "Industrial boiler suits for men in 100% cotton or poly-cotton, with reflective tape. Made in orange, navy, blue and khaki, as one-piece or two-piece boiler suits, for welding, marine and merchant navy work, and ONGC and IOCL uniforms. We are boiler suit manufacturers and sell wholesale.",
    keywords: [
      "Boiler Suit for Men",
      "Boiler Suit Men's",
      "Boiler Suit for Marine",
      "Boiler Suit for Welding",
      "Boiler Suit with Reflective Tape",
      "Boiler Suit Cotton",
      "Boiler Suit Blue",
      "Boiler Suit Khaki",
      "Boiler Suit Navy",
      "Boiler Suit Orange",
      "Boiler Suit for Work",
      "Boiler Suit Overalls",
      "Boiler Suit Merchant Navy",
      "Boiler Suit Two Piece",
      "Boiler Suit Workwear",
      "Boiler Suit Manufacturers",
      "Boiler Suit Wholesale",
      "Industrial Boiler Suit",
      "Coverall Boiler Suit",
      "2 piece coverall",
      "ONGC Uniform",
      "IOCL Uniform",
    ],
  },
  {
    id: "coverall",
    title: "Coveralls",
    href: "/products/worker-uniform/",
    linkText: "See coveralls",
    text:
      "Industrial and safety coveralls for men, for the oil and gas industry, factories and cleaning crews. Coverall suits and coverall uniforms with reflectors, in navy and orange, with your company logo on bulk orders. Coverall manufacturers in India, from single PPE coveralls to coverall dress for whole teams of workers.",
    keywords: [
      "Coverall for oil and gas industry",
      "Coverall for men",
      "Coverall with reflector",
      "Coverall boiler suit",
      "Coverall dress",
      "Coverall dress for workers",
      "Coverall jacket",
      "Coverall logo",
      "Coverall manufacturers in India",
      "Coverall navy",
      "Coverall orange",
      "Coverall PPE",
      "Coverall suit",
      "Coverall uniform",
      "Coverall cleaning",
      "Industrial coverall",
      "Safety coverall",
    ],
  },
  {
    id: "dangri",
    title: "Dangri suits",
    href: "/products/safety-dangri-suit/",
    linkText: "See dangri suits",
    text:
      "Cotton dangri for men: one-piece dangri suits and dangri dress with reflective tape, and dangri tops with full sleeves. Hard-wearing dangri uniform and industrial dress for refinery, factory and site work, in cotton and poly-cotton.",
    keywords: [
      "Dangri for men",
      "Cotton Dangri for men",
      "Dangri with shirt",
      "Dangri dress",
      "Dangri dress for men",
      "Dangri clothes",
      "Dangri one piece",
      "Dangri suit",
      "Dangri pant",
      "Dangri top",
      "Dangri uniform",
      "Dangri industrial dress",
    ],
  },
];

// Which keyword groups apply to each product category page.
const categoryGroups: Record<string, KeywordGroup["id"][]> = {
  "industrial-uniform": ["boiler-suit", "coverall"],
  "boiler-suit": ["boiler-suit"],
  "industrial-clothing": ["boiler-suit"],
  "poly-cotton-boiler-suit": ["boiler-suit", "dangri"],
  "safety-dangri-suit": ["dangri", "boiler-suit"],
  "safety-suit": ["coverall", "boiler-suit"],
  "worker-uniform": ["coverall"],
  "protective-coverall": ["coverall"],
};

function keywordsFor(ids: KeywordGroup["id"][]) {
  const all = ids.flatMap((id) => keywordGroups.find((g) => g.id === id)?.keywords ?? []);
  // Drop repeats that differ only in case, such as "Coverall Boiler Suit" and "Coverall boiler suit".
  const seen = new Set<string>();
  return all.filter((k) => !seen.has(k.toLowerCase()) && seen.add(k.toLowerCase()));
}

export const allKeywords = keywordsFor(keywordGroups.map((g) => g.id));

export function categoryKeywords(categorySlug: string) {
  const ids = categoryGroups[categorySlug];
  return ids ? keywordsFor(ids) : undefined;
}
