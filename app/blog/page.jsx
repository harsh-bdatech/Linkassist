import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Eye, ArrowRight } from "lucide-react";
import Navigation from "@/components/landingpage/Navigation";

export const metadata = {
  title: "Blog | LinkAssist - LinkedIn Growth Tips & Strategies",
  description: "Discover expert tips, strategies, and insights to grow your LinkedIn presence. Learn how to create engaging content, build your network, and boost your personal brand.",
  openGraph: {
    title: "Blog | LinkAssist",
    description: "Expert LinkedIn growth tips and strategies",
    type: "website",
    url: "https://linkassist.in/blog",
  },
};

async function getPosts() {
  await dbConnect();
  
  const posts = await Post.find({ status: 'published' })
    .populate("category", "name slug")
    .sort({ publishedAt: -1 })
    .limit(20);
  
  return JSON.parse(JSON.stringify(posts));
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navigation />
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            LinkAssist <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Blog</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Expert tips, strategies, and insights to supercharge your LinkedIn presence
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-zinc-500 text-lg">No posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link key={post._id} href={`/blog/${post.slug}`}>
                <Card className="bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-all duration-300 h-full group overflow-hidden">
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
                      <Badge variant="secondary" className="mb-3 bg-blue-500/20 text-blue-400 hover:bg-blue-500/30">
                        {post.category.name}
                      </Badge>
                    )}
                    <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-zinc-400 text-sm mb-4 line-clamp-3">
                      {post.excerpt || post.metaDescription}
                    </p>
                    <div className="flex items-center justify-between text-xs text-zinc-500">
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
                      <span className="flex items-center gap-1 text-blue-400 group-hover:gap-2 transition-all">
                        Read <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// Enable ISR - revalidate every hour
export const revalidate = 3600;
