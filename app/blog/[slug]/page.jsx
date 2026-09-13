import { notFound } from "next/navigation";
import MarketingShell from "@/components/landingpage/MarketingShell";
import { getPost, getPosts, getRelated } from "@/lib/blog";
import BlogPostClient from "./BlogPostClient";

export const revalidate = 300;
export const dynamicParams = true;

// SEO fields come from the CMS verbatim; it is the source of truth for every site it serves.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post Not Found | LinkAssist" };

  const og = post.ogTags || {};
  const tw = post.twitterCards || {};
  return {
    title: post.metaTitle || post.title,
    description: post.description,
    alternates: { canonical: post.canonicalUrl },
    robots: post.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: og.title,
      description: og.description,
      url: og.url,
      siteName: og.siteName,
      type: "article",
      locale: og.locale,
      images: og.image ? [og.image] : [],
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
    twitter: {
      card: tw.card,
      title: tw.title,
      description: tw.description,
      images: tw.image ? [tw.image] : [],
    },
  };
}

export async function generateStaticParams() {
  const data = await getPosts({ limit: 100 });
  return (data?.posts || []).map((p) => ({ slug: p.slug }));
}

// Escape "<" so post text containing "</script>" cannot break out of the JSON-LD tag.
function serializeJsonLd(jsonLd) {
  return JSON.stringify(jsonLd).replace(/</g, "\\u003c");
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const [post, related] = await Promise.all([getPost(slug), getRelated(slug)]);
  if (!post) notFound();

  return (
    <>
      {post.jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(post.jsonLd) }}
        />
      )}
      <MarketingShell label="LinkAssist · Blog post">
        <div style={{ paddingTop: 24 }}>
          <BlogPostClient post={post} relatedPosts={related.slice(0, 3)} />
        </div>
      </MarketingShell>
    </>
  );
}
