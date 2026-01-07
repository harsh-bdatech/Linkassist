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
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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

    // Sanitize array fields - ensure they are proper arrays
    // Using Mixed type in schema now, so we can safely pass arrays
    console.log(
      "Before sanitization - metaKeywords:",
      data.metaKeywords,
      "tags:",
      data.tags
    );

    // Handle metaKeywords
    if (!Array.isArray(data.metaKeywords)) {
      if (typeof data.metaKeywords === "string" && data.metaKeywords.trim()) {
        data.metaKeywords = [data.metaKeywords.trim()];
      } else {
        data.metaKeywords = [];
      }
    } else {
      data.metaKeywords = data.metaKeywords
        .filter((k) => k && typeof k === "string" && k.trim())
        .map((k) => k.trim());
    }

    // Handle tags
    if (!Array.isArray(data.tags)) {
      if (typeof data.tags === "string" && data.tags.trim()) {
        data.tags = [data.tags.trim()];
      } else {
        data.tags = [];
      }
    } else {
      data.tags = data.tags
        .filter((t) => t && typeof t === "string" && t.trim())
        .map((t) => t.trim());
    }

    console.log(
      "After sanitization - metaKeywords:",
      data.metaKeywords,
      "tags:",
      data.tags
    );

    // Create and save post
    const post = new Post(data);
    await post.save();

    // Revalidate paths for ISR (on-demand)
    try {
      const { revalidatePath } = await import("next/cache");
      revalidatePath("/blog");
      revalidatePath(`/blog/${post.slug}`);
      console.log(`✅ Revalidated paths for new post: ${post.slug}`);
    } catch (e) {
      console.warn("Skipping path revalidation:", e.message);
    }

    // Purge relevant Cloudflare cache entries (fire-and-forget)
    try {
      const { purgeCloudflareUrls } = await import("@/lib/cloudflare");
      const origin =
        process.env.NEXT_PUBLIC_SITE_URL || "https://linkassist.ai";
      const urlsToPurge = [
        `${origin}/blog`,
        `${origin}/blog?page=1`,
        `${origin}/blog/${post.slug}`,
      ];
      purgeCloudflareUrls(urlsToPurge)
        .then(() => null)
        .catch(() => null);
    } catch (e) {
      console.warn(
        "Skipping Cloudflare purge: helper not available",
        e.message
      );
    }

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("Error creating post:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create post" },
      { status: 500 }
    );
  }
}
