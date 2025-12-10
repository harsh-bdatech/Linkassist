import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";

// GET - Search posts
export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") || "";
    const limit = parseInt(searchParams.get("limit")) || 10;
    
    if (!query || query.length < 2) {
      return NextResponse.json({ 
        results: [],
        message: "Query must be at least 2 characters" 
      });
    }
    
    // Search in title, excerpt, content, and tags
    const posts = await Post.find({
      status: 'published',
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { excerpt: { $regex: query, $options: 'i' } },
        { content: { $regex: query, $options: 'i' } },
        { metaDescription: { $regex: query, $options: 'i' } },
        { tags: { $in: [new RegExp(query, 'i')] } },
      ]
    })
      .populate("category", "name slug")
      .select('title slug excerpt featuredImage publishedAt views category')
      .sort({ publishedAt: -1 })
      .limit(limit);
    
    return NextResponse.json({ 
      results: posts,
      count: posts.length,
      query 
    });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Failed to search posts" },
      { status: 500 }
    );
  }
}
