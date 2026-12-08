import type { NextConfig } from "next";

// The site is a static export: `next build` writes plain HTML/CSS/JS to `out/`,
// which is uploaded to S3 and served through CloudFront. No server runs.
const nextConfig: NextConfig = {
  output: "export",
  // `/products/` is written as `/products/index.html`, which S3 + CloudFront can serve.
  trailingSlash: true,
  // There is no image-optimisation server in a static export; the importer already
  // stores product photos as resized WebP files.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
