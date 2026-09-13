import { getRaw } from "@/lib/blog";

export const revalidate = 3600;

export async function GET() {
  const body = await getRaw("/api/v1/llms-full.txt");
  if (body === null) return new Response("Upstream unavailable", { status: 502 });
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
