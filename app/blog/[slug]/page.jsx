import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import Settings from "@/lib/models/Settings";
import { notFound } from "next/navigation";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
import BlogPostClient from "./BlogPostClient";

// Calculate reading time
function calculateReadingTime(content) {
  if (!content) return 1;
  const text = content.replace(/<[^>]*>/g, "");
  const wordCount = text.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);
  return readingTime < 1 ? 1 : readingTime;
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  await dbConnect();

  const { slug } = await params;
  const post = await Post.findOne({ slug, status: "published" })
    .select(
      "title slug excerpt metaTitle metaDescription metaKeywords canonicalUrl ogTags twitterCards language publishedAt updatedAt featuredImage"
    )
    .lean();

  if (!post) {
    return {
      title: "Post Not Found | LinkAssist",
    };
  }

  const settings = await Settings.findOne();
  const separator = settings?.titleSeparator || "|";
  const siteName = settings?.siteName || "LinkAssist";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://linkassist.ai";

  return {
    title: `${post.metaTitle || post.title} ${separator} ${siteName}`,
    description: post.metaDescription || post.excerpt,
    keywords: post.metaKeywords?.join(", "),
    alternates: {
      canonical: post.canonicalUrl || `${siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.ogTags?.title || post.title,
      description: post.ogTags?.description || post.excerpt,
      images:
        post.ogTags?.image || post.featuredImage?.url
          ? [
              {
                url: post.ogTags?.image || post.featuredImage?.url,
                alt: post.featuredImage?.alt || post.title,
              },
            ]
          : [],
      type: post.ogTags?.type || "article",
      url: `${siteUrl}/blog/${post.slug}`,
      siteName: post.ogTags?.siteName || siteName,
      locale: post.ogTags?.locale || post.language || "en_US",
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt?.toISOString(),
    },
    twitter: {
      card: post.twitterCards?.card || "summary_large_image",
      title: post.twitterCards?.title || post.title,
      description: post.twitterCards?.description || post.excerpt,
      images:
        post.twitterCards?.image || post.featuredImage?.url
          ? [post.twitterCards?.image || post.featuredImage?.url]
          : [],
    },
    robots: {
      index: true,
      follow: !post.nofollow,
    },
  };
}

// Generate static params for SSG - generate for all published posts
export async function generateStaticParams() {
  try {
    await dbConnect();

    // Generate static pages for ALL published posts
    const posts = await Post.find({ status: "published" })
      .select("slug")
      .lean();

    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error("Error generating static params:", error);
    // Fallback: return empty array so ISR takes over for all routes
    return [];
  }
}

// Enable ISR with fallback blocking for on-demand page generation
export const revalidate = 180; // Revalidate every 3 minutes
export const dynamicParams = true; // Allow ISR for paths not in generateStaticParams

async function getPost(slug) {
  await dbConnect();

  const post = await Post.findOne({ slug, status: "published" })
    .populate("category", "name slug")
    .populate("author", "name")
    .lean();

  if (!post) return null;

  // Increment views
  await Post.findByIdAndUpdate(post._id, { $inc: { views: 1 } });

  return JSON.parse(JSON.stringify(post));
}

async function getRelatedPosts(post) {
  await dbConnect();

  // Use aggregation for better performance
  const categoryId = post.category?._id || post.category;
  const tags = post.tags || [];

  let relatedPosts;

  if (categoryId || tags.length > 0) {
    const matchConditions = [
      { _id: { $ne: post._id } },
      { status: "published" },
    ];

    const orConditions = [];
    if (categoryId) orConditions.push({ category: categoryId });
    if (tags.length > 0) orConditions.push({ tags: { $in: tags } });

    if (orConditions.length > 0) {
      matchConditions.push({ $or: orConditions });
    }

    relatedPosts = await Post.aggregate([
      { $match: { $and: matchConditions } },
      {
        $addFields: {
          relevanceScore: {
            $add: [
              { $cond: [{ $eq: ["$category", categoryId] }, 2, 0] },
              { $size: { $setIntersection: ["$tags", tags] } },
            ],
          },
        },
      },
      { $sort: { relevanceScore: -1, publishedAt: -1 } },
      { $limit: 3 },
      {
        $project: {
          title: 1,
          slug: 1,
          excerpt: 1,
          featuredImage: 1,
          publishedAt: 1,
          views: 1,
          category: 1,
        },
      },
    ]);

    // Populate category after aggregation
    await Post.populate(relatedPosts, {
      path: "category",
      select: "name slug",
    });
  } else {
    // Fallback to recent posts if no category or tags
    relatedPosts = await Post.find({
      _id: { $ne: post._id },
      status: "published",
    })
      .populate("category", "name slug")
      .select("title slug excerpt featuredImage publishedAt views category")
      .sort({ publishedAt: -1 })
      .limit(3)
      .lean();
  }

  return JSON.parse(JSON.stringify(relatedPosts));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    console.warn(`📝 Post not found with slug: ${slug}`);
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post);
  const readingTime = calculateReadingTime(post.content);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://linkassist.ai";
  const postUrl = `${siteUrl}/blog/${post.slug}`;

  // Generate JSON-LD Schema
  const schema = post.schema || {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || post.metaDescription,
    image: post.featuredImage?.url,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author?.name || "LinkAssist Team",
    },
    publisher: {
      "@type": "Organization",
      name: "LinkAssist",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    wordCount:
      post.content
        ?.replace(/<[^>]*>/g, "")
        .trim()
        .split(/\s+/).length || 0,
    timeRequired: `PT${readingTime}M`,
  };

  // Prepare post data for client component
  const postData = {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    category: post.category,
    author: post.author || { name: "LinkAssist Team" },
    publishedAt: post.publishedAt,
    views: post.views || 0,
    featuredImage: post.featuredImage,
    tags: post.tags || [],
    readingTime,
    postUrl,
  };

  return (
    <>
      {/* JSON-LD Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="min-h-screen bg-gray-50 text-gray-900 overflow-x-hidden">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b">
          <Navigation />
        </div>
        <div className="pt-16">
          <BlogPostClient post={postData} relatedPosts={relatedPosts} />
        </div>
        <Footer />
      </div>
    </>
  );
}
