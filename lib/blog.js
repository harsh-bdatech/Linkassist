import "server-only";

// Blog Desk headless CMS. Server-only: the bearer key must never reach a browser bundle.
const BASE = process.env.BLOG_API_URL;
const KEY = process.env.BLOG_API_KEY;

function authHeaders() {
  return { Authorization: `Bearer ${KEY}` };
}

async function api(path, { revalidate = 300 } = {}) {
  if (!BASE || !KEY) {
    console.warn("[blog] BLOG_API_URL / BLOG_API_KEY unset; blog renders empty");
    return null;
  }
  try {
    const res = await fetch(`${BASE}${path}`, { headers: authHeaders(), next: { revalidate } });
    if (!res.ok) {
      console.error(`[blog] ${path} -> ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.error(`[blog] ${path} failed:`, err?.message);
    return null;
  }
}

export async function getPosts(params = {}) {
  const clean = Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ""),
  );
  const qs = new URLSearchParams(clean).toString();
  return api(`/api/v1/posts${qs ? `?${qs}` : ""}`);
}

export async function getPost(slug) {
  const data = await api(`/api/v1/posts/${encodeURIComponent(slug)}`);
  return data?.post ?? null;
}

export async function getRelated(slug) {
  const data = await api(`/api/v1/posts/${encodeURIComponent(slug)}/related`);
  return data?.posts ?? [];
}

export async function getCategories() {
  const data = await api(`/api/v1/categories`);
  return data?.categories ?? [];
}

export async function getActiveRedirects() {
  const data = await api(`/api/redirects/active`, { revalidate: 60 });
  return data?.redirects ?? [];
}

// Raw passthrough for sitemap/robots/rss/llms; null on failure so routes can 502 instead of serving empty.
export async function getRaw(path) {
  if (!BASE || !KEY) return null;
  try {
    const res = await fetch(`${BASE}${path}`, { headers: authHeaders(), next: { revalidate: 3600 } });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

export async function pingView(slug) {
  if (!BASE || !KEY) return;
  await fetch(`${BASE}/api/v1/posts/${encodeURIComponent(slug)}`, {
    method: "POST",
    headers: authHeaders(),
    cache: "no-store",
  });
}

// Category arrives as a name string in lists and may be an object on the enriched post.
export function categoryName(category) {
  if (!category) return null;
  return typeof category === "string" ? category : category.name || null;
}

export function categorySlug(category) {
  if (!category || typeof category === "string") return null;
  return category.slug || null;
}
