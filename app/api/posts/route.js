import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import { generateSlug } from "@/lib/utils/generateSlug";

// GET all posts
export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const limit = parseInt(searchParams.get("limit")) || 20;
    const page = parseInt(searchParams.get("page")) || 1;
    const skip = (page - 1) * limit;

    const query = {};
    if (status) query.status = status;
    if (category) query.category = category;

    const posts = await Post.find(query)
      .populate("category", "name slug")
      .populate("author", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments(query);

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}

// POST create new post
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();
    
    const data = await request.json();
    
    // Generate slug from title if not provided
    if (!data.slug && data.title) {
      data.slug = generateSlug(data.title);
    }
    
    // Check for duplicate slug
    const existingPost = await Post.findOne({ slug: data.slug });
    if (existingPost) {
      // Append timestamp to make unique
      data.slug = `${data.slug}-${Date.now()}`;
    }
    
    // Set author from session
    data.author = session.user.id;
    
    // Set publishedAt if status is published
    if (data.status === "published" && !data.publishedAt) {
      data.publishedAt = new Date();
    }

    // Sanitize array fields - ensure they are arrays, not null/undefined
    if (!Array.isArray(data.metaKeywords)) {
      data.metaKeywords = data.metaKeywords ? [data.metaKeywords] : [];
    }
    data.metaKeywords = data.metaKeywords.filter(k => k && typeof k === 'string');
    
    if (!Array.isArray(data.tags)) {
      data.tags = data.tags ? [data.tags] : [];
    }
    data.tags = data.tags.filter(t => t && typeof t === 'string');

    const post = await Post.create(data);
    
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("Error creating post:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create post" },
      { status: 500 }
    );
  }
}
