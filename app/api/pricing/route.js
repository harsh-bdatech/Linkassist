import { NextResponse } from "next/server";

const APP_ORIGIN = process.env.APP_ORIGIN || "https://app.linkassist.ai";

// Proxies the webapp's pricing catalog server-side so this page always
// reflects lib/plans.js without needing a redeploy of this repo.
export async function GET() {
  try {
    const res = await fetch(`${APP_ORIGIN}/api/pricing/plans`, {
      next: { revalidate: 300 },
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
      return NextResponse.json({ error: "Failed to fetch pricing" }, { status: 502 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Pricing proxy error", { error: error.message });
    return NextResponse.json({ error: "Failed to fetch pricing" }, { status: 502 });
  }
}
