import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";
import { ObjectId } from "mongodb";

// GET single post (public route - accepts slug, or admin route - accepts id)
export async function GET(request, { params }) {
  try {
    await dbConnect();

    const { slug } = await params;

    let post;
    // Try to find by slug first (public)
    post = await Post.findOne({ slug: slug })
      .populate("category", "name slug")
      .populate("author", "name email");

    // If not found and it looks like an ObjectId, try by id (admin/internal)
    if (!post && ObjectId.isValid(slug)) {
      post = await Post.findById(slug)
        .populate("category", "name slug")
        .populate("author", "name email");
    }

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error("Error fetching post:", error);
    return NextResponse.json(
      { error: "Failed to fetch post" },
      { status: 500 }
    );
  }
}

// PUT update post (admin only)
export async function PUT(request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { slug } = await params;
    let id = slug;

    // If slug is not a valid ObjectId, find post by slug and get its id
    if (!ObjectId.isValid(slug)) {
      const post = await Post.findOne({ slug });
      if (!post) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
      }
      id = post._id;
    }

    const data = await request.json();

    // Set publishedAt if changing to published
    if (data.status === "published") {
      const existingPost = await Post.findById(id);
      if (existingPost && existingPost.status !== "published") {
        data.publishedAt = new Date();
      }
    }

    // Sanitize array fields - ensure they are arrays, not null/undefined
    if (data.metaKeywords !== undefined) {
      if (!Array.isArray(data.metaKeywords)) {
        data.metaKeywords = data.metaKeywords ? [data.metaKeywords] : [];
      }
      data.metaKeywords = data.metaKeywords.filter(
        (k) => k && typeof k === "string"
      );
    }

    if (data.tags !== undefined) {
      if (!Array.isArray(data.tags)) {
        data.tags = data.tags ? [data.tags] : [];
      }
      data.tags = data.tags.filter((t) => t && typeof t === "string");
    }

    const post = await Post.findByIdAndUpdate(
      id,
      { ...data, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    // Revalidate paths for ISR (on-demand)
    try {
      const { revalidatePath } = await import("next/cache");
      revalidatePath("/blog");
      revalidatePath(`/blog/${post.slug}`);
      console.log(`✅ Revalidated paths for updated post: ${post.slug}`);
    } catch (e) {
      console.warn("Skipping path revalidation:", e.message);
    }

    // Purge Cloudflare cache entries related to this post and listing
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

    return NextResponse.json(post);
  } catch (error) {
    console.error("Error updating post:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update post" },
      { status: 500 }
    );
  }
}

// DELETE post (admin only)
export async function DELETE(request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { slug } = await params;
    let id = slug;

    // If slug is not a valid ObjectId, find post by slug and get its id
    if (!ObjectId.isValid(slug)) {
      const post = await Post.findOne({ slug });
      if (!post) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
      }
      id = post._id;
    }

    const post = await Post.findByIdAndDelete(id);

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    // Invalidate Redis cache
    try {
      const { invalidateBlogCache } = await import("@/lib/cache/redis");
      await invalidateBlogCache();
    } catch (e) {
      console.warn(
        "Skipping Redis cache invalidation: helper not available",
        e.message
      );
    }

    // Purge cache for the post and listing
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

    return NextResponse.json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    return NextResponse.json(
      { error: "Failed to delete post" },
      { status: 500 }
    );
  }
}
