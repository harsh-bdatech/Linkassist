import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import Category from "@/lib/models/Category";
import Settings from "@/lib/models/Settings";
import { projectFilter } from "@/lib/blogProject";

export async function GET() {
  await dbConnect();

  // Get settings for sitemap configuration
  const settings = await Settings.findOne(projectFilter());

  const sitemapIncludePosts = settings?.sitemapIncludePosts !== false;
  const sitemapIncludeCategories = settings?.sitemapIncludeCategories !== false;
  const sitemapIncludePages = settings?.sitemapIncludePages !== false;
  const changefreq = settings?.sitemapChangefreq || "weekly";
  const priority = settings?.sitemapPriority || "0.8";
  const customUrls = settings?.customSitemapUrls || "";

  // Fetch data based on settings
  const [posts, categories] = await Promise.all([
    sitemapIncludePosts
      ? Post.find({ status: "published" })
          .select("slug updatedAt publishedAt")
          .sort({ publishedAt: -1 })
      : [],
    sitemapIncludeCategories ? Category.find().select("slug updatedAt") : [],
  ]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://linkassist.ai";

  // Parse custom URLs
  const customUrlList = customUrls
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));

  // Build sitemap
  let sitemapEntries = [];

  // Homepage (always included)
  sitemapEntries.push(`  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`);

  // Blog index (always included)
  sitemapEntries.push(`  <url>
    <loc>${siteUrl}/blog</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`);

  // Static pages
  if (sitemapIncludePages) {
    const staticPages = [
      { path: "/about", changefreq: "monthly", priority: "0.7" },
      { path: "/pricing", changefreq: "weekly", priority: "0.8" },
      { path: "/contact", changefreq: "monthly", priority: "0.6" },
      { path: "/privacy", changefreq: "yearly", priority: "0.3" },
      { path: "/terms", changefreq: "yearly", priority: "0.3" },
    ];

    staticPages.forEach((page) => {
      sitemapEntries.push(`  <url>
    <loc>${siteUrl}${page.path}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`);
    });
  }

  // Categories (now use query params instead of separate routes)
  if (sitemapIncludeCategories && categories.length > 0) {
    categories.forEach((cat) => {
      sitemapEntries.push(`  <url>
    <loc>${siteUrl}/blog?category=${cat.slug}</loc>
    <lastmod>${(cat.updatedAt || new Date()).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`);
    });
  }

  // Blog posts
  if (sitemapIncludePosts && posts.length > 0) {
    posts.forEach((post) => {
      sitemapEntries.push(`  <url>
    <loc>${siteUrl}/blog/${post.slug}</loc>
    <lastmod>${(post.updatedAt || post.publishedAt).toISOString()}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`);
    });
  }

  // Custom URLs
  customUrlList.forEach((url) => {
    // Ensure URL is absolute
    const fullUrl = url.startsWith("http")
      ? url
      : `${siteUrl}${url.startsWith("/") ? "" : "/"}${url}`;
    sitemapEntries.push(`  <url>
    <loc>${fullUrl}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`);
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.join("\n")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
