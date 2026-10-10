import { getRaw } from "@/lib/blog";
import { SITE_URL } from "@/lib/redirect";

export const revalidate = 3600;

// A 5xx robots.txt makes Google pause crawling the whole site, so fall back rather than fail.
const FALLBACK = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

export async function GET() {
  const body = (await getRaw("/api/v1/robots.txt")) || FALLBACK;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
