"use client";

import { useEffect, useState } from "react";
import { BLOG_AUTHOR } from "@/lib/blogAuthor";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  Share2,
  Bookmark,
  Twitter,
  Linkedin,
  Facebook,
  Link as LinkIcon,
  Copy,
  Check,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

// Extract headings from HTML content for TOC
function extractHeadings(htmlContent) {
  if (!htmlContent) return [];

  const headings = [];
  const regex = /<h2[^>]*(?:id="([^"]*)")?[^>]*>(.*?)<\/h2>/gi;
  let match;
  let index = 0;

  while ((match = regex.exec(htmlContent)) !== null) {
    const id = match[1] || `heading-${index}`;
    const text = match[2].replace(/<[^>]*>/g, ""); // Strip nested HTML
    headings.push({ id, text });
    index++;
  }

  return headings;
}

// Add IDs to h2 tags in content
function addHeadingIds(htmlContent) {
  if (!htmlContent) return "";

  let index = 0;
  return htmlContent.replace(/<h2([^>]*)>/gi, (match, attrs) => {
    if (attrs.includes("id=")) return match;
    const id = `heading-${index++}`;
    return `<h2${attrs} id="${id}">`;
  });
}

export default function BlogPostClient({ post, relatedPosts }) {
  const [readingProgress, setReadingProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const tableOfContents = extractHeadings(post.content);
  const processedContent = addHeadingIds(post.content);

  // Track view count - non-blocking with sendBeacon
  useEffect(() => {
    // Use sendBeacon for reliable tracking without blocking page render
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      try {
        const url = `/api/posts/${post.slug}/views`;
        navigator.sendBeacon(url);
        console.log(`✅ View tracked for: ${post.slug}`);
      } catch (error) {
        console.error("Failed to track view:", error);
      }
    } else {
      // Fallback for older browsers - fire and forget with fetch
      fetch(`/api/posts/${post.slug}/views`, {
        method: "POST",
        keepalive: true, // Keep connection alive even if page unloads
      }).catch(() => {
        // Silently fail - don't block page functionality
      });
    }
  }, [post.slug]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tableOfContents]);

  const copyArticleAsMarkdown = async () => {
    let markdown = `# ${post.title}\n\n`;
    markdown += `**Author:** ${BLOG_AUTHOR}\n`;
    markdown += `**Date:** ${new Date(post.publishedAt).toLocaleDateString(
      "en-US",
      {
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    )}\n`;
    markdown += `**Category:** ${post.category?.name || "General"}\n`;
    markdown += `**Read Time:** ${post.readingTime} min\n`;
    markdown += `**Source:** ${post.postUrl}\n\n`;
    markdown += `---\n\n`;

    // Strip HTML and convert to markdown-like format
    const textContent = post.content
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, "\n## $1\n\n")
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, "\n### $1\n\n")
      .replace(/<p[^>]*>(.*?)<\/p>/gi, "$1\n\n")
      .replace(/<[^>]*>/g, "");

    markdown += textContent;

    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      {/* Reading Progress Bar - z-40 to stay below navbar */}
      <div className="fixed top-16 left-0 right-0 z-40 h-1 bg-gray-200">
        <div
          className="h-full bg-linear-to-r from-brand-blue to-brand-blue-hover transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <main className="overflow-x-hidden" style={{ overflowX: "hidden" }}>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 pt-8 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
              <Link href="/blog" className="hover:text-brand-blue transition">
                Blog
              </Link>
              <span className="text-gray-300 dark:text-gray-600">→</span>
              <span className="text-gray-700 dark:text-gray-300">
                {post.category?.name || "General"}
              </span>
            </nav>

            {/* Category Badge */}
            {post.category && (
              <Link
                href={`/blog?category=${post.category.slug}`}
                className="inline-block mb-6"
              >
                <span className="inline-flex px-4 py-1.5 rounded-full text-sm font-semibold bg-[#0066B2] text-white hover:bg-[#004D8A] transition-colors shadow-sm">
                  {post.category.name}
                </span>
              </Link>
            )}

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 sm:mb-8 leading-tight tracking-tight break-words">
              {post.title}
            </h1>

            {/* Meta Info Row */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-gray-200 dark:border-gray-700">
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10  flex items-center justify-center overflow-hidden">
                  <Image
                    src="/LinkAssistLogo/2.png"
                    alt="Team LinkAssist"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900 dark:text-gray-100">
                    {BLOG_AUTHOR}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Author
                  </div>
                </div>
              </div>

              <div className="hidden sm:block h-6 w-px bg-gray-200 dark:bg-gray-700"></div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#0066B2]" />
                <span>{formattedDate}</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0066B2]" />
                <span>{post.readingTime} min read</span>
              </div>

              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#0066B2]" />
                <span>
                  {post.views > 1000
                    ? `${(post.views / 1000).toFixed(1)}K`
                    : post.views}{" "}
                  views
                </span>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                Share:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    post.title
                  )}&url=${encodeURIComponent(post.postUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-[#0066B2] hover:border-[#0066B2] hover:text-white text-gray-600 dark:text-gray-400 transition-all duration-200"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    post.postUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-[#0066B2] hover:border-[#0066B2] hover:text-white text-gray-600 dark:text-gray-400 transition-all duration-200"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    post.postUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-[#0066B2] hover:border-[#0066B2] hover:text-white text-gray-600 dark:text-gray-400 transition-all duration-200"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(post.postUrl);
                    toast({
                      title: "Link copied!",
                      description: "Share link has been copied to clipboard.",
                    });
                  }}
                  className="p-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-[#0066B2] hover:border-[#0066B2] hover:text-white text-gray-600 dark:text-gray-400 transition-all duration-200"
                >
                  <LinkIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div>
              {/* Main Content */}
              <article className="prose prose-base sm:prose-lg max-w-none overflow-x-hidden">
                {/* Featured Image */}
                <div className="mb-6 sm:mb-8 -mx-4 sm:mx-0 relative h-48 sm:h-64 md:h-80">
                  {post.featuredImage?.url ? (
                    <Image
                      src={post.featuredImage.url}
                      alt={post.featuredImage.alt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 900px"
                      className="object-cover rounded-xl"
                    />
                  ) : (
                    <div className="relative h-full bg-[#0066B2]/10 rounded-xl overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl font-bold text-[#0066B2]/30">
                          {post.title.charAt(0)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Post Content */}
                <div
                  className="prose prose-base sm:prose-lg max-w-none overflow-x-auto 
                  prose-headings:text-gray-900 prose-headings:font-bold 
                  prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-12 sm:prose-h2:mt-16 prose-h2:mb-4 sm:prose-h2:mb-6 prose-h2:scroll-mt-24 prose-h2:pb-3 prose-h2:border-b prose-h2:border-gray-200 
                  prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:mt-8 sm:prose-h3:mt-10 prose-h3:mb-3 sm:prose-h3:mb-4 
                  prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
                  prose-a:text-brand-blue prose-a:no-underline prose-a:font-medium hover:prose-a:underline 
                  prose-strong:text-gray-900 prose-strong:font-semibold
                  prose-ul:text-gray-700 prose-ul:leading-relaxed prose-ul:my-6
                  prose-ol:text-gray-700 prose-ol:leading-relaxed prose-ol:my-6
                  prose-li:marker:text-brand-blue prose-li:mb-2
                  prose-blockquote:border-l-4 prose-blockquote:border-l-brand-blue prose-blockquote:text-gray-600 prose-blockquote:bg-gray-50 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:my-8 prose-blockquote:italic
                  prose-code:text-brand-blue prose-code:bg-gray-100 prose-code:px-1.5 sm:prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:font-mono prose-code:text-sm prose-code:font-normal prose-code:before:content-[''] prose-code:after:content-['']
                  prose-pre:bg-slate-950 prose-pre:border prose-pre:border-gray-800 prose-pre:overflow-x-auto prose-pre:text-sm prose-pre:rounded-lg prose-pre:my-8 prose-pre:p-6 prose-pre:shadow-xl
                  prose-img:rounded-xl prose-img:max-w-full prose-img:shadow-lg prose-img:my-8"
                  dangerouslySetInnerHTML={{ __html: processedContent }}
                />

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-gray-200">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </div>
          </div>
        </section>

        {/* Bottom Social Share */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-8 sm:pb-12 pt-6 sm:pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600">Enjoyed this article? Share it!</p>
            <div className="flex items-center gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  post.title
                )}&url=${encodeURIComponent(post.postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-gray-200 hover:bg-[#0066B2]/10 hover:border-[#0066B2] transition"
              >
                <Twitter className="w-4 h-4 text-gray-600" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  post.postUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-gray-200 hover:bg-[#0066B2]/10 hover:border-[#0066B2] transition"
              >
                <Linkedin className="w-4 h-4 text-gray-600" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  post.postUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-gray-200 hover:bg-[#0066B2]/10 hover:border-[#0066B2] transition"
              >
                <Facebook className="w-4 h-4 text-gray-600" />
              </a>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="bg-white border-t border-gray-200 py-10 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
                Related Articles
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost._id}
                    href={`/blog/${relatedPost.slug}`}
                    className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-[#0066B2] hover:shadow-lg hover:shadow-[#0066B2]/10 transition"
                  >
                    <div className="relative h-40 overflow-hidden">
                      {relatedPost.featuredImage?.url ? (
                        <Image
                          src={relatedPost.featuredImage.url}
                          alt={
                            relatedPost.featuredImage.alt || relatedPost.title
                          }
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#0066B2]/5 flex items-center justify-center">
                          <span className="text-4xl font-bold text-[#0066B2]/30">
                            {relatedPost.title.charAt(0)}
                          </span>
                        </div>
                      )}
                      {relatedPost.category && (
                        <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-[#0066B2] text-white">
                          {relatedPost.category.name}
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#0066B2] transition">
                        {relatedPost.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>
                          {new Date(relatedPost.publishedAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>
                        <span className="text-[#0066B2] font-semibold flex items-center gap-1">
                          Read <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
