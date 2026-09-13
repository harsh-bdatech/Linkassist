import { pingView } from "@/lib/blog";

export async function POST(_request, { params }) {
  const { slug } = await params;
  pingView(slug).catch(() => {});
  return new Response(null, { status: 204 });
}
