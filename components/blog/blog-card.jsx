"use client";

import Link from "next/link";
import Image from "next/image";
import { sendGTMEvent } from "@/lib/gtm";
import { Clock, Eye, TrendingUp, ArrowRight } from "lucide-react";

const categoryColorMap = {
  blue: "bg-[#0066B2]/10 text-[#0066B2] dark:bg-[#0066B2]/20 dark:text-[#0066B2]",
  teal: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300",
  coral:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300",
  green:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
  amber: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
};

const colorGradientMap = {
  blue: "from-[#0066B2] to-[#004D8A]",
  teal: "from-cyan-400 to-cyan-600",
  coral: "from-orange-400 to-orange-600",
  green: "from-emerald-400 to-emerald-600",
  amber: "from-amber-400 to-amber-600",
};

export function BlogCard({
  slug,
  title,
  excerpt,
  date,
  category,
  color = "blue",
  readTime = "5",
  views = 0,
  image,
  trendingThreshold = 500,
}) {
  const author = {
    name: "Team LinkAssist",
    avatar:
      "https://pub-75976be09db24c83a91f58a1a2da0acb.r2.dev/uploads/1765604384417-2.png",
  };
  const isTrending = views > trendingThreshold;

  return (
    <Link
      href={`/blog/${slug}`}
      onClick={() => {
        sendGTMEvent({
          event: "blog_card_click",
          blog_title: title,
          blog_category: category,
          blog_views: views,
          is_trending: isTrending,
        });
      }}
      className="group flex flex-col lg:flex-row gap-6 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm transition-all duration-300 hover:border-[#0066B2] dark:hover:border-[#0066B2] hover:shadow-lg hover:shadow-[#0066B2]/10 animate-fadeIn"
    >
      <div className="relative h-48 sm:h-56 w-full shrink-0 overflow-hidden lg:w-[40%] lg:h-72">
        {image ? (
          <image
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className={`h-full w-full bg-gradient-to-br ${
              colorGradientMap[color] || colorGradientMap.blue
            }`}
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
            {date}
          </time>
          <span
            className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
              categoryColorMap[color] || categoryColorMap.blue
            }`}
          >
            {category}
          </span>
        </div>

        {/* Title */}
        <h3 className="mb-3 text-lg sm:text-xl lg:text-xl font-bold leading-snug text-gray-900 dark:text-gray-100 group-hover:text-[#0066B2] dark:group-hover:text-[#0066B2] transition line-clamp-2">
          {title}
        </h3>

        {/* Excerpt */}
        {excerpt && (
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed flex-grow">
            {excerpt}
          </p>
        )}

        {/* Metadata footer */}
        <div className="flex items-center justify-between gap-2 pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1 whitespace-nowrap">
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 dark:text-gray-500" />
              {readTime} min
            </span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 dark:text-gray-500" />
              {views > 1000 ? `${(views / 1000).toFixed(1)}K` : views}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Image
              src="https://pub-75976be09db24c83a91f58a1a2da0acb.r2.dev/uploads/1765604384417-2.png"
              alt="Team LinkAssist"
              width={28}
              height={28}
              className="w-7 h-7 rounded-full border border-gray-200 dark:border-gray-600 object-cover"
            />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300 hidden sm:inline truncate">
              Team LinkAssist
            </span>
            <ArrowRight className="h-4 w-4 text-[#0066B2] dark:text-[#0066B2] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>
    </Link>
  );
}
