import { notFound } from "next/navigation";
import MarketingShell from "@/components/landingpage/MarketingShell";
import { getPost, getPosts, getRelated } from "@/lib/blog";
import BlogPostClient from "./BlogPostClient";
import { BLOG_AUTHOR } from "@/lib/blogAuthor";
import { SITE_URL } from "@/lib/redirect";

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

// The one CMS field we override: every post is published as the LinkAssist team, so the
// structured author must match the visible byline. Escapes "<" so text can't close the tag.
function serializeJsonLd(jsonLd) {
  const team = { "@type": "Organization", name: BLOG_AUTHOR, url: SITE_URL };
  return JSON.stringify(jsonLd, (key, value) => (key === "author" ? team : value)).replace(/</g, "\\u003c");
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const [post, related] = await Promise.all([getPost(slug), getRelated(slug)]);
  if (!post) notFound();
  // The client bundle gets no CMS author record (it carries a personal email) and no raw JSON-LD.
  const { author, jsonLd, ...clientPost } = post;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      )}
      <MarketingShell label="LinkAssist · Blog post">
        <div style={{ paddingTop: 24 }}>
          <BlogPostClient post={clientPost} relatedPosts={related.slice(0, 3).map(({ author, ...r }) => r)} />
        </div>
      </MarketingShell>
    </>
  );
}
