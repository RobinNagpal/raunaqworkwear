// "Why Safeguard" comparison on the home page. The Safeguard column only states what the
// catalogue's own specs and features say (GSM 180–240, two-way zippers with storm flap,
// 25–50 mm retro-reflective tape, 4–6 pockets, size charts S–4XL, ISO 9001:2015). The other
// column describes common shortcuts in low-cost suits in general, hedged with "often":
// it names no seller and makes no claim about any particular product.
export const comparison: { check: string; safeguard: string; cheap: string }[] = [
  {
    check: "Fabric",
    safeguard: "Cotton drill, twill or poly-cotton, 180–240 GSM, stated on every listing",
    cheap: "Often thin fabric, with the GSM not stated",
  },
  {
    check: "Reflective tape",
    safeguard: "1-inch (25 mm) to 2-inch (50 mm) retro-reflective tape on sleeves, knees and chest",
    cheap: "Often narrow, plain tape that does not shine back in headlights",
  },
  {
    check: "Front closure",
    safeguard: "Two-way zipper with a storm flap on many suits",
    cheap: "Often buttons only, or a single zipper with no flap",
  },
  {
    check: "Pockets",
    safeguard: "4 to 6 pockets, with a pen pocket on most suits",
    cheap: "Often two or three basic pockets",
  },
  {
    check: "Sizes",
    safeguard: "Published size charts from S to 4XL, and custom sizes on order",
    cheap: "Often no size chart",
  },
  {
    check: "Your branding",
    safeguard: "Your company logo and colours on bulk orders",
    cheap: "Often stock colours only",
  },
  {
    check: "Quality system",
    safeguard: "ISO 9001:2015 certified manufacturer with its own factory",
    cheap: "Often traded stock with no maker named",
  },
  {
    check: "Try before you buy",
    safeguard: "Most products can be ordered as a single piece first",
    cheap: "Often bulk-only, so you see the quality after paying",
  },
];
