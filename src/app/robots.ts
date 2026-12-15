import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Every crawler may read the whole site. The AI assistants' crawlers are also named, so
// it is plain that answer engines (Claude, ChatGPT, Perplexity, Gemini) are welcome to read
// and cite it.
const aiCrawlers = [
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
