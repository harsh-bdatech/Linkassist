"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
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
} from "lucide-react"
import Link from "next/link"

// Extract headings from HTML content for TOC
function extractHeadings(htmlContent) {
  if (!htmlContent) return [];
  
  const headings = [];
  const regex = /<h2[^>]*(?:id="([^"]*)")?[^>]*>(.*?)<\/h2>/gi;
  let match;
  let index = 0;
  
  while ((match = regex.exec(htmlContent)) !== null) {
    const id = match[1] || `heading-${index}`;
    const text = match[2].replace(/<[^>]*>/g, ''); // Strip nested HTML
    headings.push({ id, text });
    index++;
  }
  
  return headings;
}

// Add IDs to h2 tags in content
function addHeadingIds(htmlContent) {
  if (!htmlContent) return '';
  
  let index = 0;
  return htmlContent.replace(/<h2([^>]*)>/gi, (match, attrs) => {
    if (attrs.includes('id=')) return match;
    const id = `heading-${index++}`;
    return `<h2${attrs} id="${id}">`;
  });
}

export default function BlogPostClient({ post, relatedPosts }) {
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [copied, setCopied] = useState(false);
  
  const tableOfContents = extractHeadings(post.content);
  const processedContent = addHeadingIds(post.content);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setReadingProgress(Math.min(progress, 100));

      // Find active section
      const sections = tableOfContents.map((item) => document.getElementById(item.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.getBoundingClientRect().top <= 150) {
          setActiveSection(tableOfContents[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tableOfContents]);

  const copyArticleAsMarkdown = async () => {
    let markdown = `# ${post.title}\n\n`;
    markdown += `**Author:** ${post.author?.name || "LinkAssist Team"}\n`;
    markdown += `**Date:** ${new Date(post.publishedAt).toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    })}\n`;
    markdown += `**Category:** ${post.category?.name || "General"}\n`;
    markdown += `**Read Time:** ${post.readingTime} min\n`;
    markdown += `**Source:** ${post.postUrl}\n\n`;
    markdown += `---\n\n`;

    // Strip HTML and convert to markdown-like format
    const textContent = post.content
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '\n## $1\n\n')
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '\n### $1\n\n')
      .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
      .replace(/<[^>]*>/g, '');
    
    markdown += textContent;

    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-200">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-gray-100 to-gray-50 py-16 pt-20">
          <div className="mx-auto max-w-4xl px-6 flex flex-col items-center text-center">
            <Link
              href="/blog"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            {/* Breadcrumb */}
            <nav className="text-sm text-gray-500 mb-4">
              <Link href="/" className="hover:text-blue-600 transition">
                Home
              </Link>
              <span className="mx-2">→</span>
              <Link href="/blog" className="hover:text-blue-600 transition">
                Blog
              </Link>
              <span className="mx-2">→</span>
              <span className="text-gray-700">{post.category?.name || "General"}</span>
            </nav>

            {/* Category Badge */}
            {post.category && (
              <Link href={`/blog/category/${post.category.slug}`}>
                <span className="inline-flex px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 mb-4 hover:from-blue-200 hover:to-cyan-200 transition">
                  {post.category.name}
                </span>
              </Link>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight text-balance max-w-3xl">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600 mb-6">
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-blue-200 bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-lg">
                  {(post.author?.name || "L").charAt(0)}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">{post.author?.name || "LinkAssist Team"}</div>
                  <div className="text-xs text-gray-500">Author</div>
                </div>
              </div>

              <div className="h-8 w-px bg-gray-300 hidden sm:block"></div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>{formattedDate}</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span>{post.readingTime} min read</span>
              </div>

              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-gray-400" />
                <span>{post.views > 1000 ? `${(post.views / 1000).toFixed(1)}K` : post.views} views</span>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center justify-center gap-3">
              <span className="text-sm font-medium text-gray-700">Share:</span>
              <a 
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(post.postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition"
              >
                <Twitter className="w-4 h-4 text-gray-600" />
              </a>
              <a 
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(post.postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition"
              >
                <Linkedin className="w-4 h-4 text-gray-600" />
              </a>
              <a 
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(post.postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition"
              >
                <Facebook className="w-4 h-4 text-gray-600" />
              </a>
              <button 
                onClick={() => navigator.clipboard.writeText(post.postUrl)}
                className="p-2 rounded-full border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition"
              >
                <LinkIcon className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </section>

        {/* Content with Sidebar */}
        <section className="py-12">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid lg:grid-cols-[1fr_280px] gap-12">
              {/* Main Content */}
              <article className="prose prose-lg max-w-none">
                {/* Featured Image */}
                <div className="mb-8 -mx-4 md:mx-0">
                  {post.featuredImage?.url ? (
                    <img 
                      src={post.featuredImage.url} 
                      alt={post.featuredImage.alt || post.title}
                      className="w-full h-64 md:h-80 object-cover rounded-xl"
                    />
                  ) : (
                    <div className="relative h-64 md:h-80 bg-gradient-to-br from-blue-100 to-cyan-50 rounded-xl overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl font-bold text-blue-200">{post.title.charAt(0)}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Post Content */}
                <div 
                  className="prose prose-lg max-w-none
                    prose-headings:text-gray-900 prose-headings:font-bold
                    prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:scroll-mt-24
                    prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                    prose-p:text-gray-700 prose-p:leading-relaxed
                    prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
                    prose-strong:text-gray-900
                    prose-ul:text-gray-700 prose-ol:text-gray-700
                    prose-li:marker:text-gray-400
                    prose-blockquote:border-l-blue-500 prose-blockquote:text-gray-600 prose-blockquote:bg-gray-50 prose-blockquote:py-1 prose-blockquote:px-4
                    prose-code:text-blue-600 prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-normal
                    prose-pre:bg-gray-900 prose-pre:border prose-pre:border-gray-200
                    prose-img:rounded-xl"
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

              {/* Sidebar */}
              <aside className="space-y-6 hidden lg:block">
                <div className="sticky top-20 space-y-6">
                  {/* Table of Contents */}
                  {tableOfContents.length > 0 && (
                    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                      <h3 className="font-bold text-gray-900 mb-4">Table of Contents</h3>
                      <nav className="space-y-1">
                        {tableOfContents.map((item) => (
                          <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={`block text-sm py-2 border-l-2 pl-3 transition
                                      ${
                                        activeSection === item.id
                                          ? "border-blue-600 text-blue-600 font-medium bg-blue-50/50"
                                          : "border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-600"
                                      }`}
                          >
                            {item.text}
                          </a>
                        ))}
                      </nav>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 border-gray-200 text-gray-700 bg-transparent"
                    >
                      <Share2 className="h-4 w-4" />
                      Share Article
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 border-gray-200 text-gray-700 bg-transparent"
                    >
                      <Bookmark className="h-4 w-4" />
                      Save for Later
                    </Button>
                    <Button
                      variant="outline"
                      onClick={copyArticleAsMarkdown}
                      className="w-full justify-start gap-2 border-gray-200 text-gray-700 bg-transparent"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-green-500" />
                          <span className="text-green-600">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy as Markdown
                        </>
                      )}
                    </Button>
                  </div>

                  {/* CTA Card */}
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl p-6 text-white">
                    <h4 className="font-bold text-xl mb-2">Try LinkAssist Free</h4>
                    <p className="text-blue-50 text-sm mb-4">Join 50,000+ professionals growing with AI</p>
                    <Button className="w-full bg-white text-blue-600 font-semibold hover:bg-gray-50">
                      Start Free Trial
                    </Button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Bottom Social Share */}
        <div className="max-w-4xl mx-auto px-6 pb-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600">Enjoyed this article? Share it!</p>
            <div className="flex items-center gap-3">
              <a 
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(post.postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition"
              >
                <Twitter className="w-4 h-4 text-gray-600" />
              </a>
              <a 
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(post.postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition"
              >
                <Linkedin className="w-4 h-4 text-gray-600" />
              </a>
              <a 
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(post.postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition"
              >
                <Facebook className="w-4 h-4 text-gray-600" />
              </a>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="bg-white border-t border-gray-200 py-16">
            <div className="mx-auto max-w-6xl px-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Articles</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost._id}
                    href={`/blog/${relatedPost.slug}`}
                    className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-blue-300 hover:shadow-lg transition"
                  >
                    <div className="relative h-40 overflow-hidden">
                      {relatedPost.featuredImage?.url ? (
                        <img 
                          src={relatedPost.featuredImage.url}
                          alt={relatedPost.featuredImage.alt || relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
                          <span className="text-4xl font-bold text-blue-200">{relatedPost.title.charAt(0)}</span>
                        </div>
                      )}
                      {relatedPost.category && (
                        <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-blue-600/90 text-white">
                          {relatedPost.category.name}
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition">
                        {relatedPost.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>
                          {new Date(relatedPost.publishedAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                        <span className="text-blue-600 font-semibold flex items-center gap-1">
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
