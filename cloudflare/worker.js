addEventListener("fetch", (event) => {
  // Pass the whole event to the handler so we can use event.waitUntil() safely
  event.respondWith(handle(event));
});

/**
 * @param {FetchEvent} event
 */
async function handle(event) {
  const request = event.request;
  const url = new URL(request.url);

  // Only cache blog listing pages and blog detail pages
  if (!url.pathname.startsWith("/blog")) {
    return fetch(request);
  }

  // Normalize cache key for listings: only page & category matter
  if (url.pathname === "/blog") {
    const page = url.searchParams.get("page") || "1";
    const category = url.searchParams.get("category") || "all";
    const cacheKey = new Request(
      `${url.origin}/blog?page=${page}&category=${category}`,
      request
    );

    const cache = caches.default;
    const cached = await cache.match(cacheKey);
    if (cached) return cached;

    const originRes = await fetch(request);
    // Only cache 200 HTML
    if (
      originRes.status === 200 &&
      originRes.headers.get("content-type")?.includes("text/html")
    ) {
      const res = new Response(originRes.body, originRes);
      // Let Cloudflare store it in edge cache for 5 minutes and allow stale while revalidate
      res.headers.set(
        "Cache-Control",
        "public, max-age=0, s-maxage=300, stale-while-revalidate=60"
      );
      event.waitUntil(cache.put(cacheKey, res.clone()));
      return res;
    }

    return originRes;
  }

  // For blog detail pages (e.g., /blog/my-article) use a simple cache key based on path
  const cacheKey = new Request(url.href, request);
  const cache = caches.default;
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const originRes = await fetch(request);
  if (
    originRes.status === 200 &&
    originRes.headers.get("content-type")?.includes("text/html")
  ) {
    const res = new Response(originRes.body, originRes);
    res.headers.set(
      "Cache-Control",
      "public, max-age=0, s-maxage=600, stale-while-revalidate=60"
    );
    event.waitUntil(cache.put(cacheKey, res.clone()));
    return res;
  }

  return originRes;
}
