import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Web app manifest: the name and icon a phone uses when someone adds the site to their home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.legalName} - ${site.brand}`,
    short_name: site.name,
    description: "Manufacturer of industrial uniforms, boiler suits and safety dangri suits in Raman, Bathinda, Punjab.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#121e34",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
