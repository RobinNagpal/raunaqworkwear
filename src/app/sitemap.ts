import type { MetadataRoute } from "next";
import { categories, productHref } from "@/lib/catalog";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/products/", "/about/", "/contact/", "/size-guide/", "/locations/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...categories.map((c) => ({ url: `${site.url}/products/${c.slug}/` })),
    ...categories.flatMap((c) => c.products.map((p) => ({ url: `${site.url}${productHref(c, p)}` }))),
  ];
}
