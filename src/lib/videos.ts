import { site } from "@/lib/site";

// Factory tour videos, in public/videos/. Each was compressed for the web with
//   ffmpeg -i in.mp4 -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart out.mp4
// and its poster is a frame grabbed with  ffmpeg -ss <seconds> -i in.mp4 -frames:v 1 out.webp
export type FactoryVideo = {
  slug: string;
  title: string;
  description: string;
  src: string;
  poster: string;
  /** ISO 8601 duration, for search engines. */
  duration: string;
  /** Shown on the card. */
  length: string;
  /** When the video was published on this site. */
  published: string;
};

export const factoryVideos: FactoryVideo[] = [
  {
    slug: "factory-unit-1",
    title: "Factory tour: Unit 1",
    description:
      "Tailors stitching orange Boiler Suits on the production floor, and fabric being cut for the next batch.",
    src: "/videos/factory-unit-1.mp4",
    poster: "/videos/factory-unit-1.webp",
    duration: "PT33S",
    length: "0:33",
    published: "2026-12-15",
  },
  {
    slug: "unit-2-coveralls",
    title: "Unit 2: Coverall section",
    description:
      "The cutting table and a long hall of sewing machines stitching Coveralls with reflective tape.",
    src: "/videos/unit-2-coveralls.mp4",
    poster: "/videos/unit-2-coveralls.webp",
    duration: "PT39S",
    length: "0:39",
    published: "2026-12-16",
  },
  {
    slug: "unit-2-two-piece",
    title: "Unit 2: two-piece uniform section",
    description: "Tailors stitching shirts and trousers for two-piece work uniforms in Unit 2.",
    src: "/videos/unit-2-two-piece.mp4",
    poster: "/videos/unit-2-two-piece.webp",
    duration: "PT34S",
    length: "0:34",
    published: "2026-12-16",
  },
];

// VideoObject structured data, so the tours can show up in Google's video results.
export const factoryVideosJsonLd = factoryVideos.map((v) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: `${v.title} | ${site.legalName}`,
  description: `${v.description} ${site.brand} workwear factory in ${site.address.locality}, ${site.address.district}, ${site.address.state}.`,
  thumbnailUrl: `${site.url}${v.poster}`,
  contentUrl: `${site.url}${v.src}`,
  uploadDate: v.published,
  duration: v.duration,
}));
