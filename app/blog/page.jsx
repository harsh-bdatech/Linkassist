import BlogIndexV2 from "@/components/landingpage/BlogIndexV2";
import { BLOG_AUTHOR } from "@/lib/blogAuthor";

// Enable ISR - revalidate every 5 minutes
export const revalidate = 300;

export async function generateMetadata({ searchParams }) {
  const page = parseInt((await searchParams)?.page) || 1;
  const category = (await searchParams)?.category;

  let title = "Blog | LinkAssist - LinkedIn Growth Tips & Strategies";
  let description =
    "Discover expert tips, strategies, and insights to grow your LinkedIn presence. Learn how to create engaging content, build your network, and boost your personal brand.";

  if (page > 1) {
    title = `Blog - Page ${page} | LinkAssist`;
  }

  if (category) {
    title = `${category} Articles${page > 1 ? ` - Page ${page}` : ""
      } | LinkAssist`;
  }

  return {
    title,
    description,
    openGraph: {
      title: "Blog | LinkAssist",
      description: "Expert LinkedIn growth tips and strategies",
      type: "website",
      url: "https://linkassist.ai/blog",
    },
  };
}

// The index renders every post: category tabs and search filter client-side over
// what was loaded, so a page limit would silently narrow the search too.
// The cap is a runaway guard, not pagination.
const MAX_POSTS = 500;

async function getPosts(page = 1, limit = MAX_POSTS, categorySlug = null) {
  const [
    { default: dbConnect },
    { default: Post },
    { default: Category },
    { default: Settings },
    { getCachedData },
    { projectFilter, BLOG_PROJECT_ID },
  ] = await Promise.all([
    import("@/lib/db"),
    import("@/lib/models/Post"),
    import("@/lib/models/Category"),
    import("@/lib/models/Settings"),
    import("@/lib/cache/redis"),
    import("@/lib/blogProject"),
  ]);

  // The CMS is shared with other projects, so the id is part of the cache key.
  const cacheKey = `blog:posts:${BLOG_PROJECT_ID || "all"}:p${page}:l${limit}:${categorySlug || "all"}`;

  return await getCachedData(
    cacheKey,
    async () => {
      await dbConnect();

      const start = Date.now();
      const skip = (page - 1) * limit;

      const scope = projectFilter();

      // Resolve category filter id if provided
      let categoryId = null;
      if (categorySlug) {
        const category = await Category.findOne({
          slug: categorySlug,
          ...scope,
        }).select("_id");
        if (category) categoryId = category._id;
      }

      // Build base match
      const baseMatch = { status: "published", ...scope };
      if (categoryId) baseMatch.category = categoryId;

      // The other facets must carry the scope too — they do not use baseMatch.
      const publishedInProject = { status: "published", ...scope };

      // Use a single aggregation with facets to reduce round-trips
      const facetResult = await Post.aggregate([
        {
          $facet: {
            posts: [
              { $match: baseMatch },
              { $sort: { publishedAt: -1 } },
              { $skip: skip },
              { $limit: limit },
              {
                $lookup: {
                  from: "categories",
                  localField: "category",
                  foreignField: "_id",
                  as: "category",
                },
              },
              {
                $unwind: {
                  path: "$category",
                  preserveNullAndEmptyArrays: true,
                },
              },
              {
                $lookup: {
                  from: "users",
                  localField: "author",
                  foreignField: "_id",
                  as: "author",
                },
              },
              {
                $unwind: { path: "$author", preserveNullAndEmptyArrays: true },
              },
              {
                $project: {
                  title: 1,
                  slug: 1,
                  excerpt: 1,
                  featuredImage: 1,
                  publishedAt: 1,
                  views: 1,
                  "category._id": 1,
                  "category.name": 1,
                  "category.slug": 1,
                  "author.name": 1,
                  "author.email": 1,
                  content: 1,
                },
              },
            ],
            total: [{ $match: baseMatch }, { $count: "count" }],
            featuredPosts: [
              { $match: publishedInProject },
              { $sort: { views: -1 } },
              { $limit: 6 },
              {
                $lookup: {
                  from: "categories",
                  localField: "category",
                  foreignField: "_id",
                  as: "category",
                },
              },
              {
                $unwind: {
                  path: "$category",
                  preserveNullAndEmptyArrays: true,
                },
              },
              {
                $lookup: {
                  from: "users",
                  localField: "author",
                  foreignField: "_id",
                  as: "author",
                },
              },
              {
                $unwind: { path: "$author", preserveNullAndEmptyArrays: true },
              },
              {
                $project: {
                  title: 1,
                  slug: 1,
                  excerpt: 1,
                  featuredImage: 1,
                  publishedAt: 1,
                  views: 1,
                  "category._id": 1,
                  "category.name": 1,
                  "category.slug": 1,
                  "author.name": 1,
                  "author.email": 1,
                  content: 1,
                },
              },
            ],
            heroFeaturedPost: [
              { $match: { ...publishedInProject, featured: true } },
              { $limit: 1 },
              {
                $lookup: {
                  from: "categories",
                  localField: "category",
                  foreignField: "_id",
                  as: "category",
                },
              },
              {
                $unwind: {
                  path: "$category",
                  preserveNullAndEmptyArrays: true,
                },
              },
              {
                $lookup: {
                  from: "users",
                  localField: "author",
                  foreignField: "_id",
                  as: "author",
                },
              },
              {
                $unwind: { path: "$author", preserveNullAndEmptyArrays: true },
              },
              {
                $project: {
                  title: 1,
                  slug: 1,
                  excerpt: 1,
                  featuredImage: 1,
                  publishedAt: 1,
                  views: 1,
                  content: 1,
                  "category._id": 1,
                  "category.name": 1,
                  "category.slug": 1,
                  "author.name": 1,
                  "author.email": 1,
                },
              },
            ],
            categoryCounts: [
              { $match: publishedInProject },
              { $group: { _id: "$category", count: { $sum: 1 } } },
            ],
          },
        },
      ]).allowDiskUse(true);

      const facet = facetResult[0] || {};

      // Reading time needs the body, the cache does not. Measure, then drop it,
      // so Redis holds card-sized documents instead of whole articles.
      const measure = (p) => {
        if (!p) return p;
        const { content, ...rest } = p;
        return { ...rest, readingTime: readingTimeFromHtml(content) };
      };

      const posts = (facet.posts || []).map(measure);
      const total =
        (facet.total && facet.total[0] && facet.total[0].count) || 0;
      const featuredPosts = (facet.featuredPosts || []).map(measure);
      const heroFeaturedPost = measure(
        (facet.heroFeaturedPost && facet.heroFeaturedPost[0]) || null,
      );
      const categoryCounts = facet.categoryCounts || [];

      const categories = await Category.find(scope)
        .select("name slug")
        .sort({ name: 1 })
        .lean();

      // Map category counts
      const countMap = new Map(
        categoryCounts.map((c) => [c._id?.toString(), c.count])
      );
      const categoriesWithCounts = categories.map((cat) => ({
        ...cat,
        postCount: countMap.get(cat._id.toString()) || 0,
      }));

      // Get trending threshold from settings (cached for 5 minutes)
      const { unstable_cache } = await import("next/cache");
      const getSettings = unstable_cache(
        async () => {
          const settings = await Settings.findOne(scope)
            .select("trendingThreshold")
            .lean();
          return settings?.trendingThreshold || 500;
        },
        ["blog-settings"],
        { revalidate: 300 }
      );
      const trendingThreshold = await getSettings();

      const result = {
        posts: JSON.parse(JSON.stringify(posts)),
        total,
        totalPages: Math.ceil(total / limit),
        categories: JSON.parse(JSON.stringify(categoriesWithCounts)),
        featuredPosts: JSON.parse(JSON.stringify(featuredPosts)),
        totalPublished: await Post.countDocuments(publishedInProject),
        heroFeaturedPost: heroFeaturedPost
          ? JSON.parse(JSON.stringify(heroFeaturedPost))
          : null,
        trendingThreshold,
      };

      return result;
    },
    600 // 10 minute Redis cache TTL
  );
}

// Words, not characters: the markup-to-text ratio swings 2-3x between posts,
// so any character-count estimate is wrong by a multiple.
function readingTimeFromHtml(html) {
  if (!html) return 1;
  const words = html.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function formatViews(n) {
  const v = Number(n) || 0;
  if (v >= 1000) return `${(v / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(v);
}

function mapPost(p, featured = false) {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || "",
    image: p.featuredImage?.url || null,
    imageAlt: p.featuredImage?.alt || p.title,
    date: p.publishedAt
      ? new Date(p.publishedAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "",
    category: p.category?.name || "Strategy",
    read: `${Math.max(1, p.readingTime || 1)} min`,
    views: formatViews(p.views),
    author: {
      name: BLOG_AUTHOR,
      avatar: "/assets/logo-icon.png",
    },
    featured,
  };
}

export default async function BlogPage({ searchParams }) {
  const page = parseInt((await searchParams)?.page) || 1;
  const categorySlug = (await searchParams)?.category || null;

  let posts = [];
  let categories = [];

  if (process.env.MONGODB_URI) {
    try {
      const data = await getPosts(page, MAX_POSTS, categorySlug);
      const hero =
        data.heroFeaturedPost ||
        (data.featuredPosts?.length > 0 ? data.featuredPosts[0] : data.posts[0]);
      posts = (data.posts || []).map((p) =>
        mapPost(p, Boolean(hero && p.slug === hero.slug)),
      );
      if (hero && !posts.some((p) => p.featured)) {
        posts = [mapPost(hero, true), ...posts.filter((p) => p.slug !== hero.slug)];
      }
      categories = (data.categories || []).map((c) => c.name).filter(Boolean);
    } catch (error) {
      // No sample fallback any more: the index renders empty rather than inventing posts.
      console.error("Blog index failed to load posts, rendering empty:", error?.message);
    }
  }

  return <BlogIndexV2 posts={posts} categories={categories} />;
}
