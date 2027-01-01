import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { categories, productHref } from "@/lib/catalog";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Date of the last commit that touched any of the given files, so each URL's <lastmod>
// changes only when its content does. Left out if git history isn't available.
function lastCommit(...paths: string[]): Date | undefined {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], { encoding: "utf8" }).trim();
    return iso ? new Date(iso) : undefined;
  } catch {
    return undefined;
  }
}

const shared = ["src/app/layout.tsx", "src/lib/site.ts", "src/components"];
const catalogue = ["src/data/catalog.json", "src/lib/catalog.ts", ...shared];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, string][] = [
    ["/", "src/app/page.tsx"],
    ["/products/", "src/app/products/page.tsx"],
    ["/about/", "src/app/about"],
    ["/contact/", "src/app/contact"],
    ["/size-guide/", "src/app/size-guide"],
    ["/locations/", "src/app/locations"],
    ["/guides/", "src/app/guides/page.tsx"],
    ["/export/", "src/app/export"],
  ];
  const guidesDate = lastCommit("src/lib/guides.ts", "src/app/guides", ...shared);
  const categoryDate = lastCommit("src/app/products/[category]/page.tsx", ...catalogue);
  const productDate = lastCommit("src/app/products/[category]/[product]/page.tsx", ...catalogue);
  return [
    ...pages.map(([p, file]) => ({ url: `${site.url}${p}`, lastModified: lastCommit(file, ...(p === "/" || p === "/products/" ? catalogue : shared)) })),
    ...guides.map((g) => ({ url: `${site.url}/guides/${g.slug}/`, lastModified: guidesDate })),
    ...categories.map((c) => ({ url: `${site.url}/products/${c.slug}/`, lastModified: categoryDate })),
    ...categories.flatMap((c) =>
      c.products.map((p) => ({
        url: `${site.url}${productHref(c, p)}`,
        lastModified: productDate,
        images: p.images.map((i) => `${site.url}${i}`),
      })),
    ),
  ];
}
