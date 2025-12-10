import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import Category from "@/lib/models/Category";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Eye, ArrowRight } from "lucide-react";
import Navigation from "@/components/landingpage/Navigation";
import SearchBox from "@/components/blog/SearchBox";

export async function generateMetadata({ searchParams }) {
  const page = parseInt((await searchParams)?.page) || 1;
  const category = (await searchParams)?.category;
  
  let title = "Blog | LinkAssist - LinkedIn Growth Tips & Strategies";
  let description = "Discover expert tips, strategies, and insights to grow your LinkedIn presence. Learn how to create engaging content, build your network, and boost your personal brand.";
  
  if (page > 1) {
    title = `Blog - Page ${page} | LinkAssist`;
  }
  
  if (category) {
    title = `${category} Articles${page > 1 ? ` - Page ${page}` : ''} | LinkAssist`;
  }
  
  return {
    title,
    description,
    openGraph: {
      title: "Blog | LinkAssist",
      description: "Expert LinkedIn growth tips and strategies",
      type: "website",
      url: "https://linkassist.in/blog",
    },
  };
}

async function getPosts(page = 1, limit = 12, categorySlug = null) {
  await dbConnect();
  
  const skip = (page - 1) * limit;
  
  let query = { status: 'published' };
  
  // Filter by category if provided
  if (categorySlug) {
    const category = await Category.findOne({ slug: categorySlug });
    if (category) {
      query.category = category._id;
    }
  }
  
  const [posts, total, categories] = await Promise.all([
    Post.find(query)
      .populate("category", "name slug")
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Post.countDocuments(query),
    Category.find().sort({ name: 1 }).lean(),
  ]);
  
  return {
    posts: JSON.parse(JSON.stringify(posts)),
    total,
    totalPages: Math.ceil(total / limit),
    categories: JSON.parse(JSON.stringify(categories)),
  };
}

export default async function BlogPage({ searchParams }) {
  const page = parseInt((await searchParams)?.page) || 1;
  const categorySlug = (await searchParams)?.category || null;
  const limit = 12;
  
  const { posts, total, totalPages, categories } = await getPosts(page, limit, categorySlug);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-blue-50 to-gray-50">
        <div className="max-w-4xl mx-auto text-center relative">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            LinkAssist <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Blog</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Expert tips, strategies, and insights to supercharge your LinkedIn presence
          </p>
          
          {/* Search Box */}
          <div className="max-w-md mx-auto">
            <SearchBox />
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-6xl mx-auto px-4 mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          <Link href="/blog">
            <Badge 
              variant={!categorySlug ? "default" : "secondary"}
              className={`cursor-pointer transition-colors ${
                !categorySlug 
                  ? "bg-blue-600 text-white hover:bg-blue-700" 
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              All Posts
            </Badge>
          </Link>
          {categories.map((cat) => (
            <Link key={cat._id} href={`/blog?category=${cat.slug}`}>
              <Badge 
                variant={categorySlug === cat.slug ? "default" : "secondary"}
                className={`cursor-pointer transition-colors ${
                  categorySlug === cat.slug 
                    ? "bg-blue-600 text-white hover:bg-blue-700" 
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {cat.name}
              </Badge>
            </Link>
          ))}
        </div>
        
        {/* Results count */}
        <p className="text-center text-gray-500 mt-4 text-sm">
          Showing {posts.length} of {total} articles
          {categorySlug && (
            <> in <span className="text-gray-700 font-medium">{categorySlug}</span></>
          )}
        </p>
      </section>

      {/* Posts Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No posts found. Check back soon!</p>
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
                      {post.category && (
                        <Badge variant="secondary" className="mb-3 bg-blue-100 text-blue-700 hover:bg-blue-200">
                          {post.category.name}
                        </Badge>
                      )}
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
                    href={`/blog?page=${page - 1}${categorySlug ? `&category=${categorySlug}` : ''}`}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    ← Previous
                  </Link>
                )}
                
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(p => p === 1 || p === totalPages || (p >= page - 2 && p <= page + 2))
                    .map((p, i, arr) => {
                      const prev = arr[i - 1];
                      const showEllipsis = prev && p - prev > 1;
                      
                      return (
                        <span key={p} className="flex items-center">
                          {showEllipsis && <span className="px-2 text-gray-400">...</span>}
                          <Link
                            href={`/blog?page=${p}${categorySlug ? `&category=${categorySlug}` : ''}`}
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
                    href={`/blog?page=${page + 1}${categorySlug ? `&category=${categorySlug}` : ''}`}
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
