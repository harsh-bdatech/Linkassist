import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import Category from "@/lib/models/Category";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Eye,
  ArrowRight,
  ArrowLeft,
  Clock,
  TrendingUp,
} from "lucide-react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
import { notFound } from "next/navigation";
import { NewsletterCTA } from "@/components/blog/footer-cta";

// Generate metadata for SEO
export async function generateMetadata({ params, searchParams }) {
  await dbConnect();

  const { slug } = await params;
  const page = parseInt((await searchParams)?.page) || 1;

  const category = await Category.findOne({ slug }).lean();

  if (!category) {
    return {
      title: "Category Not Found | LinkAssist",
    };
  }

  const baseTitle = `${category.name} Articles`;
  const title =
    page > 1
      ? `${baseTitle} - Page ${page} | LinkAssist`
      : `${baseTitle} | LinkAssist`;

  return {
    title,
    description:
      category.description ||
      `Browse all ${category.name} articles on LinkAssist. Expert tips and strategies for LinkedIn growth.`,
    openGraph: {
      title,
      description:
        category.description || `Browse all ${category.name} articles`,
      type: "website",
      url: `https://linkassist.in/blog/category/${slug}`,
    },
  };
}

// Generate static params for SSG
export async function generateStaticParams() {
  await dbConnect();

  const categories = await Category.find().select("slug").lean();

  return categories.map((category) => ({
    slug: category.slug,
  }));
}

async function getCategoryPosts(slug, page = 1, limit = 12) {
  await dbConnect();

  const category = await Category.findOne({ slug }).lean();

  if (!category) {
    return { category: null, posts: [], total: 0 };
  }

  const skip = (page - 1) * limit;

  const [posts, total] = await Promise.all([
    Post.find({
      category: category._id,
      status: "published",
    })
      .populate("category", "name slug")
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Post.countDocuments({
      category: category._id,
      status: "published",
    }),
  ]);

  return {
    category: JSON.parse(JSON.stringify(category)),
    posts: JSON.parse(JSON.stringify(posts)),
    total,
    totalPages: Math.ceil(total / limit),
  };
}

// Calculate reading time
function calculateReadingTime(content) {
  if (!content) return 5;
  const text = content.replace(/<[^>]*>/g, "");
  const wordCount = text.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);
  return readingTime < 1 ? 1 : readingTime;
}

// Blog Card Component
function BlogCard({ post, category }) {
  const readTime = calculateReadingTime(post.content);
  const isTrending = (post.views || 0) > 500;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col lg:flex-row gap-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-lg"
    >
      <div className="relative h-48 sm:h-56 lg:h-64 w-full shrink-0 overflow-hidden lg:w-[40%] lg:h-72">
        {post.featuredImage?.url ? (
          <img
            src={post.featuredImage.url}
            alt={post.featuredImage.alt || post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-blue-400 to-blue-600" />
        )}

        {/* Trending Badge */}
        {isTrending && (
          <div className="absolute top-4 right-4 z-10">
            <span className="inline-flex items-center gap-1 bg-white text-orange-600 px-3 py-1.5 rounded-full text-xs font-semibold shadow-md">
              <TrendingUp className="w-3.5 h-3.5" />
              Trending
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between lg:w-[60%] p-4 sm:p-6">
        {/* Date and category */}
        <div className="flex items-center gap-3 mb-3">
          <time className="text-xs font-medium uppercase tracking-wide text-gray-500">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
            {category.name}
          </span>
        </div>

        {/* Title */}
        <h3 className="mb-3 text-lg sm:text-xl lg:text-xl font-bold leading-snug text-gray-900 group-hover:text-blue-600 transition line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        {(post.excerpt || post.metaDescription) && (
          <p className="mb-4 text-sm text-gray-600 line-clamp-2 leading-relaxed flex-grow">
            {post.excerpt || post.metaDescription}
          </p>
        )}

        {/* Metadata footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {readTime} min
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-gray-400" />
              {(post.views || 0) > 1000
                ? `${((post.views || 0) / 1000).toFixed(1)}K`
                : post.views || 0}
            </span>
          </div>

          <span className="flex items-center gap-1 text-blue-600 text-sm font-medium group-hover:gap-2 transition-all">
            Read article <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default async function CategoryPage({ params, searchParams }) {
  const { slug } = await params;
  const page = parseInt((await searchParams)?.page) || 1;
  const limit = 12;

  const { category, posts, total, totalPages } = await getCategoryPosts(
    slug,
    page,
    limit
  );

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 text-white overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-blue-100 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <div className="mb-4">
            <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm px-4 py-1.5">
              Category
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {page > 1 ? (
              <>
                {category.name}{" "}
                <span className="text-blue-200">- Page {page}</span>
              </>
            ) : (
              <>{category.name}</>
            )}
          </h1>

          {category.description && (
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-6">
              {category.description}
            </p>
          )}

          <p className="text-blue-100">
            <span className="font-semibold text-white">{total}</span>{" "}
            {total === 1 ? "article" : "articles"} published
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <p className="text-gray-500 text-lg mb-4">
              No posts in this category yet.
            </p>
            <Link
              href="/blog"
              className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-2"
            >
              Browse all posts <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {posts.map((post) => (
                <BlogCard key={post._id} post={post} category={category} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                {page > 1 && (
                  <Link
                    href={`/blog/category/${slug}?page=${page - 1}`}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    ← Previous
                  </Link>
                )}

                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(
                      (p) =>
                        p === 1 ||
                        p === totalPages ||
                        (p >= page - 2 && p <= page + 2)
                    )
                    .map((p, i, arr) => {
                      // Add ellipsis
                      const prev = arr[i - 1];
                      const showEllipsis = prev && p - prev > 1;

                      return (
                        <span key={p} className="flex items-center">
                          {showEllipsis && (
                            <span className="px-2 text-gray-400">...</span>
                          )}
                          <Link
                            href={`/blog/category/${slug}?page=${p}`}
                            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                              p === page
                                ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
                                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                            }`}
                          >
                            {p}
                          </Link>
                        </span>
                      );
                    })}
                </div>

                {page < totalPages && (
                  <Link
                    href={`/blog/category/${slug}?page=${page + 1}`}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Next →
                  </Link>
                )}
              </div>
            )}
          </>
        )}
      </section>

      {/* Newsletter CTA */}
      <NewsletterCTA />

      {/* Footer */}
      <Footer />
    </div>
  );
}

// Enable ISR - revalidate every hour
export const revalidate = 3600;
