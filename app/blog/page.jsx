import BlogIndexV2 from "@/components/landingpage/BlogIndexV2";
import { BLOG_AUTHOR } from "@/lib/blogAuthor";
import { getPosts, getCategories, categoryName } from "@/lib/blog";

export const revalidate = 300;

const PAGE_SIZE = 12;
const BLOG_URL = "https://linkassist.ai/blog";

function readParams(sp) {
  const page = Math.max(1, parseInt(sp?.page, 10) || 1);
  const category = typeof sp?.category === "string" ? sp.category : null;
  return { page, category };
}

export async function generateMetadata({ searchParams }) {
  const { page } = readParams(await searchParams);
  const title =
    page > 1
      ? `Blog - Page ${page} | LinkAssist`
      : "Blog | LinkAssist - LinkedIn Growth Tips & Strategies";
  const description =
    "Expert tips, strategies and insights to grow your LinkedIn presence: create engaging content, build your network and grow your personal brand.";

  return {
    title,
    description,
    alternates: { canonical: page > 1 ? `${BLOG_URL}?page=${page}` : BLOG_URL },
    openGraph: { title: "Blog | LinkAssist", description, type: "website", url: BLOG_URL },
  };
}

function formatDate(iso) {
  return iso
    ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "";
}

function toCard(p) {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || "",
    image: p.featuredImage?.url || null,
    imageAlt: p.featuredImage?.alt || p.title,
    date: formatDate(p.publishedAt),
    category: categoryName(p.category) || "LinkedIn",
    read: `${Math.max(1, p.readingTime || 1)} min`,
    author: { name: BLOG_AUTHOR, avatar: "/assets/logo-icon.png" },
    featured: Boolean(p.featured),
  };
}

export default async function BlogPage({ searchParams }) {
  const { page, category } = readParams(await searchParams);

  const [data, categories] = await Promise.all([
    getPosts({ limit: PAGE_SIZE, page, category }),
    getCategories(),
  ]);

  const posts = (data?.posts || []).map(toCard);
  // Only the first unfiltered page gets a hero, so the same post is not promoted on every page.
  if (page === 1 && !category && posts.length && !posts.some((p) => p.featured)) {
    posts[0].featured = true;
  } else if (page > 1 || category) {
    posts.forEach((p) => (p.featured = false));
  }

  return (
    <BlogIndexV2
      posts={posts}
      categories={categories.map((c) => ({ name: c.name, slug: c.slug })).filter((c) => c.name && c.slug)}
      activeCategory={category}
      page={data?.pagination?.page || page}
      totalPages={data?.pagination?.totalPages || 1}
    />
  );
}
