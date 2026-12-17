import type { MetadataRoute } from "next";
import { categories, productHref } from "@/lib/catalog";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/products/", "/about/", "/contact/", "/size-guide/", "/locations/", "/guides/", "/export/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...guides.map((g) => ({ url: `${site.url}/guides/${g.slug}/` })),
    ...categories.map((c) => ({ url: `${site.url}/products/${c.slug}/` })),
    ...categories.flatMap((c) => c.products.map((p) => ({ url: `${site.url}${productHref(c, p)}` }))),
  ];
}
