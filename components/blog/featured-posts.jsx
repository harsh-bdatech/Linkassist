"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Default posts if no dynamic posts provided
const defaultPosts = [
  {
    slug: "enterprises-building-ai-agents-2026",
    title: "How enterprises are building AI agents in 2026",
    date: "December 2025",
    category: "Enterprise AI",
  },
  {
    slug: "building-skills-automation",
    title:
      "Building Skills for Automation: Automating your procedural knowledge",
    date: "December 2025",
    category: "Coding",
  },
  {
    slug: "improving-frontend-design",
    title: "Improving frontend design through Skills",
    date: "December 2025",
    category: "Design",
  },
  {
    slug: "ai-agents-financial-workflows",
    title: "Building AI agents for financial workflows",
    date: "December 2025",
    category: "Enterprise AI",
  },
  {
    slug: "linkassist-slack-integration",
    title: "LinkAssist and Slack Integration",
    date: "December 2025",
    category: "Product",
  },
  {
    slug: "structured-outputs-platform",
    title: "Structured outputs on the Developer Platform",
    date: "November 2025",
    category: "Announcements",
  },
];

function formatDate(dateString) {
  if (!dateString) return "December 2025";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function FeaturedPosts({ posts = [] }) {
  // Use provided posts or fallback to default
  const displayPosts =
    posts.length > 0
      ? posts.map((post) => ({
          slug: post.slug,
          title: post.title,
          date: formatDate(post.publishedAt),
          category: post.category?.name || "General",
        }))
      : defaultPosts;

  const duplicatedPosts = [...displayPosts, ...displayPosts];

  return (
    <section className="relative overflow-hidden border-b border-gray-100 dark:border-gray-800 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-8 md:py-12">
      {/* Gradient overlays for fade effect */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-gray-50 dark:from-gray-900 to-transparent md:w-32" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-white dark:from-gray-950 to-transparent md:w-32" />

      {/* Section header */}
      <div className="mx-auto mb-6 max-w-7xl px-6 md:mb-8">
        <div className="flex items-center gap-3">
          <div className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
          <span className="text-xs md:text-sm font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Latest Articles
          </span>
        </div>
      </div>

      {/* Infinite scrolling container */}
      <div className="group relative flex">
        <div className="animate-marquee flex gap-4 md:gap-6 hover:[animation-play-state:paused]">
          {duplicatedPosts.map((post, index) => (
            <Link
              key={`${post.slug}-${index}`}
              href={`/blog/${post.slug}`}
              className="group/card relative flex min-w-[280px] max-w-[280px] md:min-w-[340px] md:max-w-[340px] flex-col justify-between rounded-xl md:rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 md:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-600 hover:shadow-lg hover:shadow-blue-100/50 dark:hover:shadow-blue-900/20"
            >
              {/* Category pill */}
              <div className="mb-3 md:mb-4">
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 px-2.5 md:px-3 py-1 text-xs font-medium text-blue-700 dark:text-blue-300">
                  {post.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="mb-3 md:mb-4 line-clamp-2 text-base md:text-lg font-semibold leading-snug text-gray-900 dark:text-gray-100 transition-colors group-hover/card:text-blue-600 dark:group-hover/card:text-blue-400">
                {post.title}
              </h3>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-xs md:text-sm text-gray-400 dark:text-gray-500">
                  {post.date}
                </span>
                <span className="flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 transition-all group-hover/card:bg-blue-600 group-hover/card:text-white">
                  <ArrowUpRight className="h-3 w-3 md:h-4 md:w-4" />
                </span>
              </div>

              {/* Decorative gradient line at top */}
              <div className="absolute left-0 top-0 h-1 w-full overflow-hidden rounded-t-xl md:rounded-t-2xl">
                <div className="h-full w-0 bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300 group-hover/card:w-full" />
              </div>
            </Link>
          ))}
        </div>

        {/* Second copy for seamless loop */}
        <div
          className="animate-marquee flex gap-4 md:gap-6 hover:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {duplicatedPosts.map((post, index) => (
            <Link
              key={`${post.slug}-copy-${index}`}
              href={`/blog/${post.slug}`}
              className="group/card relative flex min-w-[280px] max-w-[280px] md:min-w-[340px] md:max-w-[340px] flex-col justify-between rounded-xl md:rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 md:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-600 hover:shadow-lg hover:shadow-blue-100/50 dark:hover:shadow-blue-900/20"
            >
              <div className="mb-3 md:mb-4">
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 px-2.5 md:px-3 py-1 text-xs font-medium text-blue-700 dark:text-blue-300">
                  {post.category}
                </span>
              </div>
              <h3 className="mb-3 md:mb-4 line-clamp-2 text-base md:text-lg font-semibold leading-snug text-gray-900 dark:text-gray-100 transition-colors group-hover/card:text-blue-600 dark:group-hover/card:text-blue-400">
                {post.title}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-xs md:text-sm text-gray-400 dark:text-gray-500">
                  {post.date}
                </span>
                <span className="flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 transition-all group-hover/card:bg-blue-600 group-hover/card:text-white">
                  <ArrowUpRight className="h-3 w-3 md:h-4 md:w-4" />
                </span>
              </div>
              <div className="absolute left-0 top-0 h-1 w-full overflow-hidden rounded-t-xl md:rounded-t-2xl">
                <div className="h-full w-0 bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300 group-hover/card:w-full" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
