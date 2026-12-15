// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver...) about every page in the
// built sitemap, so they recrawl soon after a deploy instead of waiting for their crawlers.
// Run after the site is uploaded:  node scripts/indexnow.mjs
//
// Ownership is proven by the key file public/<KEY>.txt, served at the site root. The key is
// public by design (https://www.indexnow.org/documentation). To rotate it, replace that file
// and KEY together.
import { readFileSync } from "node:fs";

const KEY = "865c46fe9b316f4bfa9e3e8ba9365e0c";
const HOST = "raunaqworkwear.com";

const sitemap = readFileSync(new URL("../out/sitemap.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (urlList.length === 0) throw new Error("No URLs found in out/sitemap.xml: run `npm run build` first.");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});

// 200 = accepted, 202 = accepted while the key is being checked. Anything else is an error.
console.log(`IndexNow: submitted ${urlList.length} URLs, HTTP ${res.status} ${res.statusText}`);
if (res.status !== 200 && res.status !== 202) {
  console.log(await res.text());
  process.exit(1);
}
