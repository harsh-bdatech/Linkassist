import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import Category from "@/lib/models/Category";
import Settings from "@/lib/models/Settings";
import Link from "next/link";
import Image from "next/image";
import { Eye, ArrowRight, Clock, TrendingUp } from "lucide-react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
import { BlogHero } from "@/components/blog/blog-hero";
import { FeaturedPosts } from "@/components/blog/featured-posts";
import { NewsletterCTA } from "@/components/blog/footer-cta";
import { BlogGridWithFilters } from "@/components/blog/blog-grid-with-filters";
import { getCachedData, invalidateBlogCache } from "@/lib/cache/redis";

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
    title = `${category} Articles${
      page > 1 ? ` - Page ${page}` : ""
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

async function getPosts(page = 1, limit = 12, categorySlug = null) {
  // Use Redis cache with fallback to direct DB query
  const cacheKey = `blog:posts:p${page}:l${limit}:${categorySlug || "all"}`;

  return await getCachedData(
    cacheKey,
    async () => {
      await dbConnect();

      const start = Date.now();
      const skip = (page - 1) * limit;

      // Resolve category filter id if provided
      let categoryId = null;
      if (categorySlug) {
        const category = await Category.findOne({ slug: categorySlug }).select(
          "_id"
        );
        if (category) categoryId = category._id;
      }

      // Build base match
      const baseMatch = { status: "published" };
      if (categoryId) baseMatch.category = categoryId;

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
                },
              },
            ],
            total: [{ $match: baseMatch }, { $count: "count" }],
            featuredPosts: [
              { $match: { status: "published" } },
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
                },
              },
            ],
            heroFeaturedPost: [
              { $match: { status: "published", featured: true } },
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
              { $match: { status: "published" } },
              { $group: { _id: "$category", count: { $sum: 1 } } },
            ],
          },
        },
      ]).allowDiskUse(true);

      const facet = facetResult[0] || {};

      const posts = facet.posts || [];
      const total =
        (facet.total && facet.total[0] && facet.total[0].count) || 0;
      const featuredPosts = facet.featuredPosts || [];
      const heroFeaturedPost =
        (facet.heroFeaturedPost && facet.heroFeaturedPost[0]) || null;
      const categoryCounts = facet.categoryCounts || [];

      const categories = await Category.find()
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
          const settings = await Settings.findOne()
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
        totalPublished: await Post.countDocuments({ status: "published" }),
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

// Calculate reading time
function calculateReadingTime(content) {
  if (!content) return 5;
  const text = content.replace(/<[^>]*>/g, "");
  const wordCount = text.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);
  return readingTime < 1 ? 1 : readingTime;
}

// Featured Post Component (Hero Featured)
function FeaturedPost({ post }) {
  if (!post) return null;

  const readTime = calculateReadingTime(post.content);

  return (
    <section className="container mx-auto px-6 -mt-16 mb-12 relative z-20">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Left: Image */}
          <div className="relative h-64 md:h-auto min-h-[300px]">
            {post.featuredImage?.url ? (
              <Image
                src={post.featuredImage.url}
                alt={post.featuredImage.alt || post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-linear-to-br from-[#0066B2] to-[#004D8A]" />
            )}
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent"></div>

            {/* Featured Badge */}
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-2 bg-linear-to-r from-[#0066B2] to-[#004D8A] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                <TrendingUp className="w-4 h-4" /> Featured
              </span>
            </div>
          </div>

          {/* Right: Content */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            {/* Category Badge */}
            {post.category && (
              <span className="inline-flex w-fit items-center px-3 py-1 rounded-full text-xs font-medium bg-[#0066B2]/10 dark:bg-[#0066B2]/20 text-[#0066B2] dark:text-[#0066B2] mb-4">
                {post.category.name}
              </span>
            )}

            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">
              {post.title}
            </h2>

            {/* Excerpt */}
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 line-clamp-3">
              {post.excerpt || post.metaDescription}
            </p>

            {/* Meta Info - stacked on small screens, row on sm+ */}
            <div className="flex flex-col sm:flex-row gap-3 text-sm text-gray-500 dark:text-gray-400 mb-6">
              <div className="w-full sm:w-auto flex items-center  sm:gap-1 gap-2 justify-start border-b sm:border-b-0 border-gray-100 pb-2 sm:pb-0">
                <Clock className="w-4 h-4" />
                <span>{readTime} min read</span>
              </div>

              <div className="w-full sm:w-auto flex items-center sm:gap-1 gap-2 justify-start border-b sm:border-b-0 border-gray-100 pb-2 sm:pb-0">
                <Eye className="w-4 h-4" />
                <span>{post.views || 0} views</span>
              </div>

              <div className="w-full sm:w-auto flex items-center sm:gap-1 gap-2 justify-start">
                <span>
                  <time className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                </span>
              </div>
            </div>

            {/* CTA */}
            <Link
              href={`/blog/${post.slug}`}
              prefetch={true}
              className="inline-flex items-center gap-2 bg-linear-to-r from-[#0066B2] to-[#004D8A] text-white px-6 py-3 rounded-full font-semibold hover:from-[#004D8A] hover:to-[#003A70] hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl group w-fit"
            >
              Read Full Article
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function BlogPage({ searchParams }) {
  const page = parseInt((await searchParams)?.page) || 1;
  const categorySlug = (await searchParams)?.category || null;
  const limit = 12;

  const {
    posts,
    total,
    totalPages,
    categories,
    featuredPosts,
    totalPublished,
    heroFeaturedPost,
    trendingThreshold,
  } = await getPosts(page, limit, categorySlug);

  // Use admin-selected featured post, or fallback to most viewed post
  const heroPost =
    heroFeaturedPost ||
    (featuredPosts.length > 0 ? featuredPosts[0] : posts[0]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navigation />

      {/* Hero Section */}
      <BlogHero totalPosts={totalPublished} />

      {/* Featured Post (admin selected or most viewed) */}
      {heroPost && page === 1 && !categorySlug && (
        <FeaturedPost post={heroPost} />
      )}

      {/* Featured Posts Carousel */}
      {page === 1 && !categorySlug && featuredPosts.length > 1 && (
        <FeaturedPosts posts={featuredPosts.slice(1, 7)} />
      )}

      {/* Blog Grid with Sidebar Filters */}
      <BlogGridWithFilters
        initialPosts={posts}
        categories={categories}
        currentPage={page}
        totalPages={totalPages}
        total={total}
        categorySlug={categorySlug}
        trendingThreshold={trendingThreshold}
      />

      {/* Newsletter CTA */}
      <NewsletterCTA />

      {/* Footer */}
      <Footer />
    </div>
  );
}
