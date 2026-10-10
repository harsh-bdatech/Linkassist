import { getRaw } from "@/lib/blog";
import { cmsSections, getPlans, llmsProduct } from "@/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const [cms, plans] = await Promise.all([getRaw("/api/v1/llms-full.txt"), getPlans()]);
  const blog = cmsSections(cms);
  return new Response(`${llmsProduct(plans, { full: true })}${blog ? `\n${blog}\n` : ""}`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
