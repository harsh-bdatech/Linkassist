import { NextResponse } from "next/server";

// Cache for redirects to avoid DB calls on every request
let redirectsCache = null;
let redirectsCacheTime = 0;
const CACHE_TTL = 60000; // 1 minute cache

async function getRedirects() {
  const now = Date.now();
  
  // Return cached redirects if still valid
  if (redirectsCache && (now - redirectsCacheTime) < CACHE_TTL) {
    return redirectsCache;
  }
  
  try {
    // Fetch redirects from API (this runs in Edge runtime, can't use mongoose directly)
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/redirects/active`, {
      cache: 'no-store',
    });
    
    if (res.ok) {
      const data = await res.json();
      redirectsCache = data.redirects || [];
      redirectsCacheTime = now;
      return redirectsCache;
    }
  } catch (error) {
    console.error("Error fetching redirects:", error);
  }
  
  return [];
}

// Next.js 16: proxy.ts replaces middleware.ts
// The exported function must be named 'proxy'
export default async function proxy(request) {
  const path = request.nextUrl.pathname;
  
  // Skip API routes and static files
  if (path.startsWith('/api') || path.startsWith('/_next') || path.includes('.')) {
    return NextResponse.next();
  }
  
  // Check for redirects (only for non-admin routes)
  if (!path.startsWith('/admin')) {
    try {
      const redirects = await getRedirects();
      const redirect = redirects.find(r => r.from === path);
      
      if (redirect) {
        const destinationUrl = redirect.to.startsWith('http') 
          ? redirect.to 
          : new URL(redirect.to, request.url).toString();
        
        return NextResponse.redirect(destinationUrl, {
          status: redirect.type === '301' ? 301 : 302,
        });
      }
    } catch (error) {
      console.error("Redirect check error:", error);
    }
  }
  
  // Get the session token from cookies
  const sessionToken = request.cookies.get("next-auth.session-token")?.value ||
                       request.cookies.get("__Secure-next-auth.session-token")?.value;
  
  // Protect admin routes (except login)
  if (path.startsWith('/admin') && !path.startsWith('/admin/login')) {
    if (!sessionToken) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('callbackUrl', path);
      return NextResponse.redirect(loginUrl);
    }
  }
  
  // Redirect logged-in users away from login page
  if (path === '/admin/login') {
    if (sessionToken) {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
