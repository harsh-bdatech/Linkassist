import { getPosts, getRaw } from "@/lib/blog";
import { fallbackSitemap } from "@/lib/seo";

export const revalidate = 3600;

// Blog Desk owns the sitemap; when it fails, a 502 would leave crawlers with nothing, so build one.
export async function GET() {
  const body = (await getRaw("/api/v1/sitemap.xml")) || fallbackSitemap((await getPosts({ limit: 100 }))?.posts || []);
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
