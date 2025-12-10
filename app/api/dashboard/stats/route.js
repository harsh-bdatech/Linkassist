import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import Media from "@/lib/models/Media";
import User from "@/lib/models/User";
import Category from "@/lib/models/Category";

// GET dashboard statistics
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();
    
    const [
      totalPosts,
      publishedPosts,
      draftPosts,
      viewsResult,
      totalMedia,
      totalUsers,
      totalCategories,
      recentPosts,
    ] = await Promise.all([
      Post.countDocuments(),
      Post.countDocuments({ status: 'published' }),
      Post.countDocuments({ status: 'draft' }),
      Post.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]),
      Media.countDocuments(),
      User.countDocuments(),
      Category.countDocuments(),
      Post.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title slug status createdAt views')
        .lean(),
    ]);
    
    // Get top posts by views
    const topPosts = await Post.find({ status: 'published' })
      .sort({ views: -1 })
      .limit(5)
      .select('title slug views')
      .lean();

    return NextResponse.json({
      stats: {
        totalPosts,
        publishedPosts,
        draftPosts,
        totalViews: viewsResult[0]?.total || 0,
        totalMedia,
        totalUsers,
        totalCategories,
      },
      recentPosts,
      topPosts,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
