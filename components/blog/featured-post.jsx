"use client";

import Link from "next/link";
import Image from "next/image";
import { sendGTMEvent } from "@/lib/gtm";
import { Star, Clock, Eye, ArrowRight } from "lucide-react";

export function FeaturedPost() {
  return (
    <section className="container mx-auto px-6 -mt-16 mb-12 relative z-20">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Left: Image */}
          <div className="relative h-64 md:h-auto min-h-[300px]">
            <Image
              src={featuredPost.image || "/placeholder.svg"}
              alt={featuredPost.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

            {/* Featured Badge */}
            <div className="absolute top-4 left-4">
              <span
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 
                             text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
              >
                <Star className="w-4 h-4" /> Featured
              </span>
            </div>
          </div>

          {/* Right: Content */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            {/* Category Badge */}
            <span
              className="inline-flex w-fit items-center px-3 py-1 rounded-full text-xs font-medium
                           bg-blue-100 text-blue-700 mb-4"
            >
              {featuredPost.category}
            </span>

            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              {featuredPost.title}
            </h2>

            {/* Excerpt */}
            <p className="text-gray-600 text-lg mb-6 line-clamp-3">
              {featuredPost.excerpt}
            </p>

            {/* Meta Info */}
            <div className="flex flex-col sm:flex-row gap-3 text-[11px] sm:text-sm text-gray-500 mb-6">
              <div className="w-full sm:w-auto flex items-center gap-2 justify-start border-b sm:border-b-0 border-gray-100 pb-2 sm:pb-0">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>{featuredPost.readTime} read</span>
              </div>

              <div className="w-full sm:w-auto flex items-center gap-2 justify-start border-b sm:border-b-0 border-gray-100 pb-2 sm:pb-0">
                <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>{featuredPost.views} views</span>
              </div>

              <div className="w-full sm:w-auto flex items-center gap-2 justify-start">
                <span className="whitespace-nowrap">{featuredPost.date}</span>
              </div>
            </div>

            <Link
              href={`/blog/${featuredPost.slug}`}
              onClick={() => {
                sendGTMEvent({
                  event: "featured_post_click",
                  blog_title: featuredPost.title,
                  blog_category: featuredPost.category,
                  section: "Hero Featured Post",
                });
              }}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 
                         rounded-full font-semibold hover:bg-blue-700 transition group"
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
