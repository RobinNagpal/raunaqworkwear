import { site } from "@/lib/site";

// Buying guides at /guides/<slug>/. Product facts here (fabrics, 180–240 GSM, 1- to 2-inch
// reflective tape, sizes S–4XL, logo on bulk orders, single-piece samples) come from the
// catalogue and src/lib/comparison.ts. General advice is kept general: no safety standard,
// lead time or price is promised that the company has not confirmed.
export type Block = string | { list: string[] };
export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** Shown on the guide list. */
  summary: string;
  sections: { heading: string; body: Block[] }[];
  related: { href: string; label: string }[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-choose-a-boiler-suit",
    title: "How to choose a Boiler Suit",
    description:
      "A buyer's guide to Boiler Suits and Coveralls: fabric, GSM, reflective tape, zips, pockets and sizes, and what to ask a manufacturer before a bulk order.",
    summary: "Fabric, GSM, reflective tape, closures, pockets and sizes: what to check before you buy.",
    sections: [
      {
        heading: "Start with the work",
        body: [
          "The right suit depends on where it will be worn. Before comparing prices, write down four things: how hot the site is, how dirty the work is, whether people work near traffic or at night, and how often the suits will be washed.",
          "A refinery crew working outdoors in summer needs a cooler fabric than a workshop team in winter. A team on a highway or a plant road needs good reflective tape. Suits washed every day need a stronger fabric and colours that do not fade.",
        ],
      },
      {
        heading: "Fabric: cotton or poly-cotton",
        body: [
          {
            list: [
              "100% cotton (drill or twill weave) breathes well and is the most comfortable in Indian summers. It is the usual choice for hot sites and outdoor work.",
              "Poly-cotton (for example 60:40 or 65:35 polyester to cotton) wrinkles less, keeps its colour longer and often costs less. It suits workshops, factories and housekeeping teams.",
              "Plain polyester is the cheapest, but it is hot to wear and can melt if it touches sparks or hot surfaces. Avoid it for welding and hot work.",
            ],
          },
          "Ordinary cotton is not flame-resistant. If your site permit asks for flame-resistant (FR) or arc-rated clothing, ask for a certified FR fabric and its test certificate.",
        ],
      },
      {
        heading: "GSM: how heavy the fabric is",
        body: [
          "GSM means grams per square metre. A higher number means a heavier, stronger fabric. Most industrial Boiler Suits are made between 180 and 240 GSM.",
          {
            list: [
              "180–200 GSM: lighter and cooler, for hot weather and lighter work.",
              "210–220 GSM: a good all-round weight for daily use.",
              "240 GSM: heavy and hard-wearing, for rough work and frequent washing.",
            ],
          },
          "Always ask for the GSM in writing. A low price with no GSM stated often means thin fabric.",
        ],
      },
      {
        heading: "Reflective tape",
        body: [
          "Retro-reflective tape shines light back towards its source, so a worker shows up in vehicle headlights. Plain grey or silver tape that only looks shiny does not do this.",
          "Tape usually comes 1 inch (25 mm) or 2 inches (50 mm) wide, in grey, silver or fluorescent yellow-green. Wider tape is easier to see. Bands on the arms, legs and chest keep the outline of the body visible from every side.",
          "Check the tape with a torch in the dark before you place a bulk order.",
        ],
      },
      {
        heading: "Zips, buttons and pockets",
        body: [
          {
            list: [
              "A two-way front zip lets the wearer open the suit from the bottom, which is more comfortable when sitting or squatting.",
              "A storm flap over the zip keeps out dust and splashes.",
              "Buttons are easier to repair but let in more dust. Some suits use both.",
              "Four to six pockets is normal: chest, hip and leg pockets, plus a pen pocket. Teams that carry radios or tools may need extra or larger pockets.",
            ],
          },
        ],
      },
      {
        heading: "Sizes and fit",
        body: [
          "A Boiler Suit that is too tight tears at the seat and shoulders; one that is too long catches on ladders and machines. Ask for a size chart in inches and measure a few workers before you order.",
          "Collect a size list for your whole team, and allow a few spare pieces in the common sizes for new joiners.",
        ],
      },
      {
        heading: "Check a sample first",
        body: [
          `Order one piece before a bulk order. Feel the fabric, look at the stitching inside the seams and pockets, test the zip, and shine a torch on the tape. Most ${site.brand} products can be ordered as a single piece for exactly this reason.`,
        ],
      },
    ],
    related: [
      { href: "/size-guide/", label: "Coverall and pant-shirt size charts" },
      { href: "/products/boiler-suit/", label: "Boiler Suits" },
      { href: "/products/protective-coverall/", label: "Protective Coveralls" },
    ],
  },
  {
    slug: "boiler-suit-vs-coverall-vs-dangri-suit",
    title: "Boiler Suit, Coverall, Dangri Suit or two-piece: what is the difference?",
    description:
      "Boiler Suit, Coverall, Dangri Suit, dungaree and two-piece uniform explained: what each name means in India and which one suits your team.",
    summary: "The names explained, and which style suits which kind of work.",
    sections: [
      {
        heading: "One garment, several names",
        body: [
          "In India the same one-piece work suit is sold as a Boiler Suit, Coverall, Dangri Suit or dungaree. Buyers and suppliers often use the names interchangeably, which can cause confusion in a quotation.",
          {
            list: [
              "Boiler Suit: the common Indian name for a one-piece suit with full sleeves and full-length legs, worn over or instead of normal clothes.",
              "Coverall: the international name for the same one-piece suit. Tender documents and multinational companies often use this word.",
              "Dangri Suit or dungaree: used across North India for the same one-piece suit. A 'dangri top' is usually a jacket-style top.",
              "Two-piece Boiler Suit or pant-shirt uniform: a separate shirt or jacket and trousers in the same fabric, often with matching reflective tape.",
            ],
          },
          "When you ask for a quotation, describe the garment (one-piece or two-piece, full or half sleeves, zip or buttons) as well as giving the name.",
        ],
      },
      {
        heading: "One-piece or two-piece?",
        body: [
          {
            list: [
              "One-piece suits protect better: there is no gap at the waist when bending or climbing, so they suit refineries, plants, shipyards and dirty work.",
              "Two-piece uniforms are easier to wear all day and to use in the toilet, and the shirt and trousers can be replaced separately. They suit drivers, supervisors, housekeeping and site staff.",
              "Many companies use both: one-piece suits for field crews and two-piece uniforms for drivers and staff.",
            ],
          },
        ],
      },
      {
        heading: "Which colour?",
        body: [
          "Orange is the most visible and is popular on roads, plants and outdoor sites. Navy blue and khaki hide dirt better in workshops and factories. Many companies choose a colour to match their brand, or follow the colour given in their contract.",
          "If a client or work order specifies the colour, logo or tape layout, send us a copy or a photo and we will match it.",
        ],
      },
    ],
    related: [
      { href: "/products/safety-dangri-suit/", label: "Safety Dangri Suits" },
      { href: "/products/boiler-suit/", label: "Boiler Suits" },
      { href: "/products/industrial-uniform/", label: "Industrial Uniforms, including two-piece suits" },
    ],
  },
  {
    slug: "workwear-for-oil-and-gas-contractors",
    title: "Workwear for refinery, LPG plant and oil and gas contractors",
    description:
      "What contractors at refineries, LPG bottling plants and oil and gas sites should check when buying Boiler Suits, Coveralls and uniforms for their crews.",
    summary: "What to check when your crew works at a refinery, LPG plant or fuel site.",
    sections: [
      {
        heading: "Follow the site's rules first",
        body: [
          "Refineries, LPG bottling plants and terminals set their own rules for contractor clothing. These are usually written in the work order or the site's safety rules, and can cover the garment type, colour, company logo, reflective tape and whether flame-resistant clothing is needed.",
          "Get these details in writing before you order. Sending them to your manufacturer with the quotation request avoids costly re-orders.",
        ],
      },
      {
        heading: "Points to check",
        body: [
          {
            list: [
              "Fabric: 100% cotton is the usual choice for hot sites. Avoid plain polyester near heat and sparks, because it can melt.",
              "Flame resistance: ordinary cotton is not flame-resistant. If the permit asks for FR clothing, buy certified FR fabric and keep its test certificate on file.",
              "Reflective tape: crews who work near tankers, trucks and plant roads should have retro-reflective tape on the arms, legs and chest.",
              "Logo and name: many sites ask for the contractor's name or logo, or the client's name, on the chest or back. Confirm the wording and position.",
              "Durability: choose 210–240 GSM fabric for suits that are washed often.",
              "Sizes: collect a size list from the crew. A spare stock of the common sizes helps when new workers join mid-contract.",
            ],
          },
        ],
      },
      {
        heading: "Our experience",
        body: [
          `${site.name} supplies workwear to public-sector undertakings including ${site.psuClients.slice(0, 2).join(" and ")}, and to crews at major refinery and petrochemical plant locations, almost all LPG bottling plants of ${site.lpgBottlers.join(", ")}, and major shipyards.`,
          "Send us your work order requirements or a photo of the uniform you need, and we will quote for the same garment, colour, tape and logo.",
        ],
      },
    ],
    related: [
      { href: "/locations/", label: "Locations we serve" },
      { href: "/products/industrial-uniform/", label: "Industrial Uniforms" },
      { href: "/guides/how-to-choose-a-boiler-suit/", label: "How to choose a Boiler Suit" },
    ],
  },
  {
    slug: "bulk-uniform-order-checklist",
    title: "Bulk uniform order checklist",
    description:
      "A step-by-step checklist for ordering workwear in bulk: quantities, size lists, fabric, colour, reflective tape, logo, samples and delivery.",
    summary: "Everything to decide before you place a bulk workwear order.",
    sections: [
      {
        heading: "Before you ask for a quotation",
        body: [
          {
            list: [
              "Garment: one-piece Boiler Suit, Coverall or Dangri Suit, or two-piece shirt and trousers.",
              "Quantity: the total number of pieces, plus a few spares.",
              "Fabric and GSM: for example 100% cotton, 220 GSM.",
              "Colour: the main colour, and any contrast colour on the collar, cuffs or panels.",
              "Reflective tape: width (1 or 2 inches), colour, and where it goes.",
              "Logo: embroidery or printing, its size and position, and a clear logo file.",
              "Delivery: the address, and the date you need the uniforms by.",
            ],
          },
          "The more of this you send, the more exact the quotation will be.",
        ],
      },
      {
        heading: "Make a size list",
        body: [
          "Ask each worker for their size, or measure chest, waist and height for a few people. Use the size chart to turn measurements into sizes, then count how many pieces you need in each size. For workers outside the standard sizes, uniforms can be made to their own measurements.",
        ],
      },
      {
        heading: "Approve a sample",
        body: [
          "Before production starts, approve one sample piece: check the fabric, colour, stitching, tape and logo. Keep the approved sample, and compare the bulk delivery against it.",
        ],
      },
      {
        heading: "On delivery",
        body: [
          {
            list: [
              "Count the pieces in each size against your order.",
              "Open a few pieces from different bales and compare them with the approved sample.",
              "Check the logo and tape on a few pieces from every size.",
              "Report any problem to the supplier straight away, with photos.",
            ],
          },
        ],
      },
    ],
    related: [
      { href: "/size-guide/", label: "Size guide" },
      { href: "/contact/", label: "Request a quote" },
      { href: "/guides/how-to-choose-a-boiler-suit/", label: "How to choose a Boiler Suit" },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
