import { NextResponse } from "next/server";

// Redirects are managed in the Blog Desk CMS; cached per instance so every request does not hit it.
const CACHE_TTL = 60_000;
let redirectsCache = [];
let redirectsCacheTime = 0;

async function getRedirects() {
  const now = Date.now();
  if (redirectsCacheTime && now - redirectsCacheTime < CACHE_TTL) return redirectsCache;

  const base = process.env.BLOG_API_URL;
  const key = process.env.BLOG_API_KEY;
  if (!base || !key) return [];

  try {
    const res = await fetch(`${base}/api/redirects/active`, {
      headers: { Authorization: `Bearer ${key}` },
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      redirectsCache = data.redirects || [];
    }
  } catch (error) {
    console.error("Error fetching redirects:", error?.message);
  }
  // Stamp on failure too, so a CMS outage costs one request a minute rather than one per page view.
  redirectsCacheTime = now;
  return redirectsCache;
}

export default async function proxy(request) {
  const path = request.nextUrl.pathname;
  if (path.startsWith("/api") || path.startsWith("/_next") || path.includes(".")) {
    return NextResponse.next();
  }

  const redirect = (await getRedirects()).find((r) => r.from === path);
  if (redirect?.to) {
    const destination = redirect.to.startsWith("http") ? redirect.to : new URL(redirect.to, request.url);
    const permanent = String(redirect.type ?? redirect.statusCode ?? "301") !== "302";
    return NextResponse.redirect(destination, permanent ? 301 : 302);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
