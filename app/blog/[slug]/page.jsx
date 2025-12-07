import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import Settings from "@/lib/models/Settings";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Calendar, Eye, ArrowLeft, User } from "lucide-react";

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  await dbConnect();
  
  const { slug } = await params;
  const post = await Post.findOne({ slug, status: 'published' });
  
  if (!post) {
    return {
      title: "Post Not Found | LinkAssist",
    };
  }

  const settings = await Settings.findOne();
  const separator = settings?.titleSeparator || '|';
  const siteName = settings?.siteName || 'LinkAssist';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://linkassist.in';
  
  return {
    title: `${post.metaTitle || post.title} ${separator} ${siteName}`,
    description: post.metaDescription || post.excerpt,
    keywords: post.metaKeywords?.join(', '),
    alternates: {
      canonical: post.canonicalUrl || `${siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.ogTags?.title || post.title,
      description: post.ogTags?.description || post.excerpt,
      images: post.ogTags?.image || post.featuredImage?.url ? [
        {
          url: post.ogTags?.image || post.featuredImage?.url,
          alt: post.featuredImage?.alt || post.title,
        }
      ] : [],
      type: post.ogTags?.type || 'article',
      url: `${siteUrl}/blog/${post.slug}`,
      siteName: post.ogTags?.siteName || siteName,
      locale: post.ogTags?.locale || post.language || 'en_US',
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt?.toISOString(),
    },
    twitter: {
      card: post.twitterCards?.card || 'summary_large_image',
      title: post.twitterCards?.title || post.title,
      description: post.twitterCards?.description || post.excerpt,
      images: post.twitterCards?.image || post.featuredImage?.url ? [
        post.twitterCards?.image || post.featuredImage?.url
      ] : [],
      site: post.twitterCards?.site,
      creator: post.twitterCards?.creator,
    },
    robots: {
      index: true,
      follow: !post.nofollow,
    },
  };
}

// Generate static params for SSG
export async function generateStaticParams() {
  await dbConnect();
  
  const posts = await Post.find({ status: 'published' }).select('slug');
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

async function getPost(slug) {
  await dbConnect();
  
  const post = await Post.findOne({ slug, status: 'published' })
    .populate("category", "name slug")
    .populate("author", "name");
  
  if (!post) return null;
  
  // Increment views
  await Post.findByIdAndUpdate(post._id, { $inc: { views: 1 } });
  
  return JSON.parse(JSON.stringify(post));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  
  if (!post) {
    notFound();
  }

  // Generate JSON-LD Schema
  const schema = post.schema || {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt || post.metaDescription,
    "image": post.featuredImage?.url,
    "datePublished": post.publishedAt,
    "dateModified": post.updatedAt,
    "author": {
      "@type": "Person",
      "name": post.author?.name || "LinkAssist Team"
    },
    "publisher": {
      "@type": "Organization",
      "name": "LinkAssist",
      "logo": {
        "@type": "ImageObject",
        "url": "https://linkassist.in/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://linkassist.in/blog/${post.slug}`
    }
  };

  return (
    <>
      {/* JSON-LD Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      
      <article className="min-h-screen bg-zinc-950">
        {/* Back Link */}
        <div className="max-w-4xl mx-auto px-4 pt-8">
          <Link 
            href="/blog"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </div>

        {/* Header */}
        <header className="max-w-4xl mx-auto px-4 py-12">
          {post.category && (
            <Link href={`/blog/category/${post.category.slug}`}>
              <Badge className="mb-4 bg-blue-500/20 text-blue-400 hover:bg-blue-500/30">
                {post.category.name}
              </Badge>
            </Link>
          )}
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          
          {post.excerpt && (
            <p className="text-xl text-zinc-400 mb-6">
              {post.excerpt}
            </p>
          )}
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500">
            {post.author?.name && (
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {post.author.name}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(post.publishedAt).toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {post.views || 0} views
            </span>
          </div>
        </header>

        {/* Featured Image */}
        {post.featuredImage?.url && (
          <div className="max-w-5xl mx-auto px-4 mb-12">
            <figure>
              <img
                src={post.featuredImage.url}
                alt={post.featuredImage.alt || post.title}
                title={post.featuredImage.title}
                className="w-full rounded-2xl shadow-2xl"
              />
              {post.featuredImage.caption && (
                <figcaption className="text-center text-sm text-zinc-500 mt-4">
                  {post.featuredImage.caption}
                </figcaption>
              )}
            </figure>
          </div>
        )}

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 pb-20">
          <div 
            className="prose prose-lg prose-invert max-w-none
              prose-headings:text-white prose-headings:font-bold
              prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
              prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
              prose-p:text-zinc-300 prose-p:leading-relaxed
              prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-white
              prose-ul:text-zinc-300 prose-ol:text-zinc-300
              prose-li:marker:text-zinc-500
              prose-blockquote:border-l-blue-500 prose-blockquote:text-zinc-400
              prose-code:text-cyan-400 prose-code:bg-zinc-800 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
              prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800
              prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="max-w-4xl mx-auto px-4 pb-12">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-zinc-800 text-zinc-400 text-sm rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}

// Enable ISR - revalidate every hour
export const revalidate = 3600;
