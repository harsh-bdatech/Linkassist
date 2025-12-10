import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { FileText, Eye, TrendingUp, Clock } from "lucide-react";

async function getStats() {
  await dbConnect();
  
  const [total, published, drafts, viewsResult] = await Promise.all([
    Post.countDocuments(),
    Post.countDocuments({ status: 'published' }),
    Post.countDocuments({ status: 'draft' }),
    Post.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]),
  ]);
  
  const recentPosts = await Post.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .select('title slug status createdAt views');
  
  return {
    total,
    published,
    drafts,
    totalViews: viewsResult[0]?.total || 0,
    recentPosts: JSON.parse(JSON.stringify(recentPosts)),
  };
}

export default async function DashboardPage() {
  const stats = await getStats();

  const statCards = [
    { title: "Total Posts", value: stats.total, icon: FileText, color: "from-blue-600 to-cyan-500" },
    { title: "Published", value: stats.published, icon: TrendingUp, color: "from-green-600 to-emerald-500" },
    { title: "Drafts", value: stats.drafts, icon: Clock, color: "from-yellow-600 to-orange-500" },
    { title: "Total Views", value: stats.totalViews.toLocaleString(), icon: Eye, color: "from-purple-600 to-pink-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome to LinkAssist Admin</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Posts */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Posts</h2>
            <Link href="/admin/posts" className="text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300">
              View all →
            </Link>
          </div>
          
          {stats.recentPosts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-10 w-10 mx-auto mb-2 opacity-50" />
              <p>No posts yet</p>
              <Link 
                href="/admin/posts/new" 
                className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 text-sm mt-2 inline-block"
              >
                Create your first post →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.recentPosts.map((post) => (
                <Link 
                  key={post._id}
                  href={`/admin/posts/edit/${post._id}`}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{post.title || "Untitled"}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Eye className="h-3 w-3" />
                      {post.views || 0}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      post.status === 'published' 
                        ? 'bg-green-500/20 text-green-600 dark:text-green-400'
                        : 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400'
                    }`}>
                      {post.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
