import dbConnect from "@/lib/db";
import Settings from "@/lib/models/Settings";
import { projectFilter } from "@/lib/blogProject";

export async function GET() {
  await dbConnect();

  const settings = await Settings.findOne(projectFilter());
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://linkassist.ai";

  // Use custom robots.txt from settings or default
  const robotsTxt =
    settings?.robotsTxt ||
    `# LinkAssist Robots.txt
User-agent: *
Allow: /

# Disallow admin routes
Disallow: /admin/

# Sitemap
Sitemap: ${siteUrl}/sitemap.xml`;

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
