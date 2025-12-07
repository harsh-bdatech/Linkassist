import { NextResponse } from "next/server";

// Next.js 16: proxy.ts replaces middleware.ts
// The exported function must be named 'proxy'
export default function proxy(request) {
  const path = request.nextUrl.pathname;
  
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
  matcher: ['/admin/:path*'],
};
