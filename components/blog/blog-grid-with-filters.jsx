"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { sendGTMEvent } from "@/lib/gtm";
import {
  Search,
  LayoutGrid,
  List,
  ChevronDown,
  Check,
  Clock,
  Eye,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "popular", label: "Most Popular" },
  { value: "a-z", label: "A to Z" },
];

// Calculate reading time
function calculateReadingTime(content) {
  if (!content) return 5;
  const text = content.replace(/<[^>]*>/g, "");
  const wordCount = text.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);
  return readingTime < 1 ? 1 : readingTime;
}

// Grid View Blog Card
function GridBlogCard({ post, trendingThreshold = 500 }) {
  const readTime = calculateReadingTime(post.content);
  const isTrending = (post.views || 0) > trendingThreshold;

  const colorMap = {
    default: {
      bg: "bg-[#0077B5]/10 dark:bg-[#0077B5]/20",
      text: "text-[#0077B5] dark:text-[#0077B5]",
      gradient: "from-[#0077B5] to-[#005582]",
    },
  };
  const color = colorMap.default;

  return (
    <Link
      href={`/blog/${post.slug}`}
      onClick={() => {
        sendGTMEvent({
          event: "blog_grid_card_click",
          blog_title: post.title,
          blog_category: post.category?.name || "General",
          blog_views: post.views || 0,
          is_trending: isTrending,
        });
      }}
      className="group flex flex-col lg:flex-row gap-6 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm transition-all duration-300 hover:border-[#0077B5] dark:hover:border-[#0077B5] hover:shadow-lg hover:shadow-[#0077B5]/10"
    >
      <div className="relative h-48 sm:h-56 w-full shrink-0 overflow-hidden lg:w-[40%] lg:h-72">
        {post.featuredImage?.url ? (
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt || post.title}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className={`h-full w-full bg-gradient-to-br ${color.gradient}`}
          />
        )}

        {/* Trending Badge */}
        {isTrending && (
          <div className="absolute top-4 right-4 z-10">
            <span className="inline-flex items-center gap-1 bg-white dark:bg-gray-800 text-orange-600 dark:text-orange-400 px-3 py-1.5 rounded-full text-xs font-semibold shadow-md">
              <TrendingUp className="w-3.5 h-3.5" />
              Trending
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between lg:w-[60%] p-4 sm:p-6">
        {/* Date and category */}
        <div className="flex items-center gap-3 mb-3">
          <time className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          {post.category && (
            <span
              className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${color.bg} ${color.text}`}
            >
              {post.category.name}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="mb-3 text-lg sm:text-xl lg:text-xl font-bold leading-snug text-gray-900 dark:text-gray-100 group-hover:text-[#0077B5] dark:group-hover:text-[#0077B5] transition line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        {(post.excerpt || post.metaDescription) && (
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed flex-grow">
            {post.excerpt || post.metaDescription}
          </p>
        )}

        {/* Metadata footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
              {readTime} min
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
              {(post.views || 0) > 1000
                ? `${((post.views || 0) / 1000).toFixed(1)}K`
                : post.views || 0}
            </span>
          </div>

          <span className="flex items-center gap-1 text-[#0077B5] dark:text-[#0077B5] text-sm font-medium group-hover:gap-2 transition-all">
            Read article <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

// Inline Newsletter Component
function InlineNewsletter() {
  return (
    <div className="w-full">
      <div className="relative bg-linear-to-r from-[#0077B5] to-[#005582] rounded-2xl p-8 md:p-10 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0077B5]/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Get weekly growth tips
          </h3>
          <p className="text-blue-50 text-base mb-6">
            Join 50,000+ professionals getting proven strategies and exclusive
            insights delivered every week.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-full bg-white/95 backdrop-blur-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-[#0077B5] rounded-full font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-200 shadow-lg whitespace-nowrap"
            >
              Subscribe Free
            </button>
          </form>

          <p className="text-blue-100 text-xs mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </div>
  );
}

export function BlogGridWithFilters({
  initialPosts,
  categories,
  currentPage,
  totalPages,
  total,
  categorySlug,
  trendingThreshold = 500,
}) {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [sortOpen, setSortOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(true);
  const [selectedCategories, setSelectedCategories] = useState(
    categorySlug ? [categorySlug] : []
  );
  const [searchQuery, setSearchQuery] = useState("");

  const toggleCategory = (categoryName) => {
    setSelectedCategories((prev) => {
      const updated = prev.includes(categoryName)
        ? prev.filter((c) => c !== categoryName)
        : [...prev, categoryName];

      // Track category filter
      sendGTMEvent({
        event: "blog_category_filter",
        category: categoryName,
        action: updated.includes(categoryName) ? "selected" : "deselected",
      });

      return updated;
    });
  };

  // Filter and sort posts client-side
  const filteredPosts = useMemo(() => {
    let result = [...initialPosts];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          (post.excerpt && post.excerpt.toLowerCase().includes(query)) ||
          (post.metaDescription &&
            post.metaDescription.toLowerCase().includes(query))
      );
    }

    // Filter by selected categories (client-side additional filtering)
    if (selectedCategories.length > 0 && !categorySlug) {
      result = result.filter(
        (post) =>
          post.category && selectedCategories.includes(post.category.name)
      );
    }

    // Sort posts
    result.sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return (
            new Date(a.publishedAt).getTime() -
            new Date(b.publishedAt).getTime()
          );
        case "popular":
          return (b.views || 0) - (a.views || 0);
        case "a-z":
          return a.title.localeCompare(b.title);
        default: // newest
          return (
            new Date(b.publishedAt).getTime() -
            new Date(a.publishedAt).getTime()
          );
      }
    });

    return result;
  }, [initialPosts, searchQuery, selectedCategories, sortBy, categorySlug]);

  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:gap-8 lg:flex-row">
          {/* Sidebar */}
          <aside className="w-full shrink-0 lg:w-64">
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 md:p-5 shadow-sm lg:sticky lg:top-24 animate-slideIn">
              <h2 className="mb-4 text-base md:text-lg font-bold text-gray-900 dark:text-gray-100">
                Filter and sort
              </h2>

              {/* Sort by */}
              <div>
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex w-full items-center justify-between py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#0077B5] dark:hover:text-[#0077B5] transition-colors"
                >
                  Sort by
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      sortOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {sortOpen && (
                  <div className="mt-2 space-y-1 rounded-lg border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-2 animate-slideIn">
                    {sortOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          sendGTMEvent({
                            event: "blog_sort_change",
                            sort_option: option.value,
                            sort_label: option.label,
                          });
                          setSortBy(option.value);
                        }}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-all duration-150 ${
                          sortBy === option.value
                            ? "bg-[#0077B5]/10 dark:bg-[#0077B5]/20 text-[#0077B5] dark:text-[#0077B5] font-medium"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        }`}
                      >
                        {option.label}
                        {sortBy === option.value && (
                          <Check className="h-4 w-4" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="my-4 h-px bg-gray-200 dark:bg-gray-700" />

              {/* Category */}
              <div>
                <button
                  onClick={() => setCategoryOpen(!categoryOpen)}
                  className="flex w-full items-center justify-between py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#0077B5] dark:hover:text-[#0077B5] transition-colors"
                >
                  Category
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      categoryOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {categoryOpen && (
                  <div className="mt-2 space-y-2 animate-slideIn">
                    {categories.map((category) => (
                      <label
                        key={category._id || category.slug}
                        className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <Checkbox
                          checked={selectedCategories.includes(category.name)}
                          onCheckedChange={() => toggleCategory(category.name)}
                          className="border-gray-300 dark:border-gray-600 data-[state=checked]:border-[#0077B5] data-[state=checked]:bg-[#0077B5]"
                        />
                        <span className="flex-1">{category.name}</span>
                        <span className="text-xs text-gray-400 dark:text-gray-500">
                          {category.postCount || 0}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Clear filters */}
              {(selectedCategories.length > 0 || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategories([]);
                    setSearchQuery("");
                  }}
                  className="mt-4 w-full text-sm text-[#0077B5] dark:text-[#0077B5] hover:text-[#005582] dark:hover:text-[#005582] font-medium transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1">
            {/* Search and view toggle */}
            <div className="mb-6 flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center animate-slideIn">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => {
                    const query = e.target.value;
                    setSearchQuery(query);

                    // Track search in grid
                    if (query.length > 0) {
                      sendGTMEvent({
                        event: "blog_grid_search",
                        search_query: query,
                        results_count: filteredPosts.length,
                      });
                    }
                  }}
                  className="border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 pl-11 py-2.5 md:py-5 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:border-[#0077B5] focus:ring-2 focus:ring-[#0077B5] rounded-full text-sm md:text-base transition-all duration-200"
                />
              </div>
              <div className="flex gap-1 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-1 w-fit">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`gap-2 rounded-full text-sm transition-all duration-200 ${
                    viewMode === "grid"
                      ? "bg-[#0077B5] text-white hover:bg-[#005582]"
                      : "text-gray-500 dark:text-gray-400 hover:text-[#0077B5] dark:hover:text-[#0077B5] hover:bg-[#0077B5]/10"
                  }`}
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGrid className="h-4 w-4" />
                  <span className="hidden sm:inline">Grid</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`gap-2 rounded-full text-sm transition-all duration-200 ${
                    viewMode === "list"
                      ? "bg-[#0077B5] text-white hover:bg-[#005582]"
                      : "text-gray-500 dark:text-gray-400 hover:text-[#0077B5] dark:hover:text-[#0077B5] hover:bg-[#0077B5]/10"
                  }`}
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                  <span className="hidden sm:inline">List</span>
                </Button>
              </div>
            </div>

            {/* Results count */}
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
              Showing{" "}
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {filteredPosts.length}
              </span>{" "}
              of{" "}
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {total}
              </span>{" "}
              articles
              {categorySlug && (
                <>
                  {" "}
                  in{" "}
                  <span className="text-[#0077B5] dark:text-[#0077B5] font-medium">
                    {categorySlug}
                  </span>
                </>
              )}
            </p>

            {/* Blog posts */}
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  No posts found matching your criteria.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategories([]);
                    setSearchQuery("");
                  }}
                  className="mt-4 text-[#0077B5] dark:text-[#0077B5] hover:underline"
                >
                  Clear filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="space-y-4 md:space-y-6">
                {filteredPosts.slice(0, 6).map((post, index) => (
                  <div
                    key={post._id}
                    className="animate-fadeIn"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <GridBlogCard
                      post={post}
                      trendingThreshold={trendingThreshold}
                    />
                  </div>
                ))}

                {/* Inline Newsletter after 6 posts */}
                {filteredPosts.length > 6 && <InlineNewsletter />}

                {filteredPosts.slice(6).map((post, index) => (
                  <div
                    key={post._id}
                    className="animate-fadeIn"
                    style={{ animationDelay: `${(index + 6) * 50}ms` }}
                  >
                    <GridBlogCard
                      post={post}
                      trendingThreshold={trendingThreshold}
                    />
                  </div>
                ))}
              </div>
            ) : (
              /* List View */
              <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm animate-slideIn">
                <div className="divide-y divide-gray-100 dark:divide-gray-700">
                  {filteredPosts.map((post) => (
                    <Link
                      key={post._id}
                      href={`/blog/${post.slug}`}
                      className="block px-4 py-4 md:px-5 md:py-4 hover:bg-[#0077B5]/5 dark:hover:bg-[#0077B5]/10 transition-colors duration-150"
                    >
                      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm md:text-base hover:text-[#0077B5] dark:hover:text-[#0077B5] transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <div className="flex flex-wrap gap-2 mt-2 md:gap-3">
                            {post.category && (
                              <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-[#0077B5]/10 dark:bg-[#0077B5]/20 text-[#0077B5] dark:text-[#0077B5]">
                                {post.category.name}
                              </span>
                            )}
                            <span className="text-xs text-gray-500 dark:text-gray-400 hidden md:inline">
                              {new Date(post.publishedAt).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                }
                              )}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mt-2 md:mt-0 md:ml-4">
                          <span className="hidden lg:inline">
                            {(post.views || 0) > 1000
                              ? `${((post.views || 0) / 1000).toFixed(1)}K`
                              : post.views || 0}{" "}
                            views
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {calculateReadingTime(post.content)} min
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 md:mt-12 flex items-center justify-center gap-1 md:gap-2 animate-slideIn">
                {currentPage > 1 && (
                  <Link
                    href={`/blog?page=${currentPage - 1}${
                      categorySlug ? `&category=${categorySlug}` : ""
                    }`}
                    className="px-3 md:px-4 py-2 md:py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100 bg-white dark:bg-gray-800 transition-all duration-200 text-sm md:text-base"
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
                        (p >= currentPage - 2 && p <= currentPage + 2)
                    )
                    .map((p, i, arr) => {
                      const prev = arr[i - 1];
                      const showEllipsis = prev && p - prev > 1;

                      return (
                        <span key={p} className="flex items-center">
                          {showEllipsis && (
                            <span className="px-2 text-gray-400 dark:text-gray-500 text-sm md:text-base">
                              ...
                            </span>
                          )}
                          <Link
                            href={`/blog?page=${p}${
                              categorySlug ? `&category=${categorySlug}` : ""
                            }`}
                            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-200 text-sm md:text-base font-medium ${
                              p === currentPage
                                ? "bg-linear-to-r from-[#0077B5] to-[#005582] text-white shadow-lg shadow-[#0077B5]/25 hover:shadow-[#0077B5]/40"
                                : "border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800"
                            }`}
                          >
                            {p}
                          </Link>
                        </span>
                      );
                    })}
                </div>

                {currentPage < totalPages && (
                  <Link
                    href={`/blog?page=${currentPage + 1}${
                      categorySlug ? `&category=${categorySlug}` : ""
                    }`}
                    className="px-3 md:px-4 py-2 md:py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100 bg-white dark:bg-gray-800 transition-all duration-200 text-sm md:text-base"
                  >
                    Next →
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
