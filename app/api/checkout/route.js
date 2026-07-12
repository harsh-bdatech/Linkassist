import { NextResponse } from "next/server";

const APP_ORIGIN = process.env.APP_ORIGIN || "https://app.linkassist.ai";

// Proxies an anonymous Chargebee checkout through the webapp server-side, so
// the browser never has to call app.linkassist.ai directly (no CORS needed).
// The webapp's subscription_created webhook creates a PendingOnboard record;
// the buyer claims it via /claim/[token] -> LinkedIn OAuth -> /claim/complete
// once they sign in, all of which already exists in the webapp.
export async function POST(request) {
  try {
    const { plan, billing, couponCode } = await request.json();

    if (!plan || !billing) {
      return NextResponse.json({ error: "Missing plan or billing" }, { status: 400 });
    }

    // Forward the visitor's real IP so the webapp's rate limiter keys off the
    // actual visitor, not this server's own IP for every checkout attempt.
    const visitorIp =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const res = await fetch(`${APP_ORIGIN}/api/payments/chargebee-checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": visitorIp,
      },
      body: JSON.stringify({ plan, billing, couponCode }),
    });

    const data = await res.json();

    if (!res.ok || !data.url) {
      return NextResponse.json({ error: data.error || "Could not start checkout" }, { status: res.status || 502 });
    }

    return NextResponse.json({ url: data.url });
  } catch (error) {
    console.error("Checkout proxy error", { error: error.message });
    return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
  }
}
