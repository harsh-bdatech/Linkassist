import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import Category from "@/lib/models/Category";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Eye, ArrowRight, ArrowLeft } from "lucide-react";
import Navigation from "@/components/landingpage/Navigation";
import { notFound } from "next/navigation";

// Generate metadata for SEO
export async function generateMetadata({ params, searchParams }) {
  await dbConnect();
  
  const { slug } = await params;
  const page = parseInt((await searchParams)?.page) || 1;
  
  const category = await Category.findOne({ slug }).lean();
  
  if (!category) {
    return {
      title: "Category Not Found | LinkAssist",
    };
  }
  
  const baseTitle = `${category.name} Articles`;
  const title = page > 1 
    ? `${baseTitle} - Page ${page} | LinkAssist`
    : `${baseTitle} | LinkAssist`;
  
  return {
    title,
    description: category.description || `Browse all ${category.name} articles on LinkAssist. Expert tips and strategies for LinkedIn growth.`,
    openGraph: {
      title,
      description: category.description || `Browse all ${category.name} articles`,
      type: "website",
      url: `https://linkassist.in/blog/category/${slug}`,
    },
  };
}

// Generate static params for SSG
export async function generateStaticParams() {
  await dbConnect();
  
  const categories = await Category.find().select("slug").lean();
  
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

async function getCategoryPosts(slug, page = 1, limit = 12) {
  await dbConnect();
  
  const category = await Category.findOne({ slug }).lean();
  
  if (!category) {
    return { category: null, posts: [], total: 0 };
  }
  
  const skip = (page - 1) * limit;
  
  const [posts, total] = await Promise.all([
    Post.find({ 
      category: category._id, 
      status: 'published' 
    })
      .populate("category", "name slug")
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Post.countDocuments({ 
      category: category._id, 
      status: 'published' 
    }),
  ]);
  
  return {
    category: JSON.parse(JSON.stringify(category)),
    posts: JSON.parse(JSON.stringify(posts)),
    total,
    totalPages: Math.ceil(total / limit),
  };
}

export default async function CategoryPage({ params, searchParams }) {
  const { slug } = await params;
  const page = parseInt((await searchParams)?.page) || 1;
  const limit = 12;
  
  const { category, posts, total, totalPages } = await getCategoryPosts(slug, page, limit);
  
  if (!category) {
    notFound();
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-blue-50 to-gray-50">
        <div className="max-w-4xl mx-auto text-center relative">
          <Link 
            href="/blog"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {page > 1 ? (
              <>
                {category.name} <span className="text-gray-500">- Page {page}</span>
              </>
            ) : (
              <>
                Category: <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">{category.name}</span>
              </>
            )}
          </h1>
          {category.description && (
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {category.description}
            </p>
          )}
          <p className="text-gray-500 mt-4">
            {total} {total === 1 ? 'article' : 'articles'} published
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No posts in this category yet.</p>
            <Link href="/blog" className="text-blue-600 hover:text-blue-700 mt-4 inline-block">
              Browse all posts →
            </Link>
          </div>
        ) : (
          <>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link key={post._id} href={`/blog/${post.slug}`}>
                  <Card className="bg-white border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 h-full group overflow-hidden">
                    {post.featuredImage?.url && (
                      <div className="aspect-video overflow-hidden">
                        <img 
                          src={post.featuredImage.url} 
                          alt={post.featuredImage.alt || post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-3 bg-blue-100 text-blue-700 hover:bg-blue-200">
                        {category.name}
                      </Badge>
                      <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {post.excerpt || post.metaDescription}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(post.publishedAt).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {post.views || 0}
                          </span>
                        </div>
                        <span className="flex items-center gap-1 text-blue-600 group-hover:gap-2 transition-all">
                          Read <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                {page > 1 && (
                  <Link
                    href={`/blog/category/${slug}?page=${page - 1}`}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    ← Previous
                  </Link>
                )}
                
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(p => p === 1 || p === totalPages || (p >= page - 2 && p <= page + 2))
                    .map((p, i, arr) => {
                      // Add ellipsis
                      const prev = arr[i - 1];
                      const showEllipsis = prev && p - prev > 1;
                      
                      return (
                        <span key={p} className="flex items-center">
                          {showEllipsis && <span className="px-2 text-gray-400">...</span>}
                          <Link
                            href={`/blog/category/${slug}?page=${p}`}
                            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                              p === page 
                                ? 'bg-blue-600 text-white' 
                                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
                            }`}
                          >
                            {p}
                          </Link>
                        </span>
                      );
                    })}
                </div>
                
                {page < totalPages && (
                  <Link
                    href={`/blog/category/${slug}?page=${page + 1}`}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Next →
                  </Link>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

// Enable ISR - revalidate every hour
export const revalidate = 3600;
