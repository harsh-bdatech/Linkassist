import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";

// GET current featured post
export async function GET() {
  try {
    await dbConnect();

    const featuredPost = await Post.findOne({ featured: true })
      .populate("category", "name slug")
      .populate("author", "name email");

    return NextResponse.json({ featuredPost });
  } catch (error) {
    console.error("Error fetching featured post:", error);
    return NextResponse.json(
      { error: "Failed to fetch featured post" },
      { status: 500 }
    );
  }
}

// POST - Set a post as featured (unfeatures current featured post)
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { postId } = await request.json();

    if (!postId) {
      return NextResponse.json(
        { error: "Post ID is required" },
        { status: 400 }
      );
    }

    // Find the post to feature
    const postToFeature = await Post.findById(postId);

    if (!postToFeature) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    // Find currently featured post
    const currentFeatured = await Post.findOne({ featured: true });

    // If there's a currently featured post and it's different from the one we want to feature
    if (currentFeatured && currentFeatured._id.toString() !== postId) {
      // Unfeature the current one
      await Post.findByIdAndUpdate(currentFeatured._id, { featured: false });
    }

    // Feature the new post
    const updatedPost = await Post.findByIdAndUpdate(
      postId,
      { featured: true },
      { new: true }
    )
      .populate("category", "name slug")
      .populate("author", "name email");

    // Purge blog listing and featured content when featured post changes
    try {
      const { purgeCloudflareUrls } = await import("@/lib/cloudflare");
      const origin =
        process.env.NEXT_PUBLIC_SITE_URL || "https://linkassist.ai";
      const urlsToPurge = [`${origin}/blog`, `${origin}/blog?page=1`];
      if (updatedPost?.slug)
        urlsToPurge.push(`${origin}/blog/${updatedPost.slug}`);
      purgeCloudflareUrls(urlsToPurge)
        .then(() => null)
        .catch(() => null);
    } catch (e) {
      console.warn(
        "Skipping Cloudflare purge: helper not available",
        e.message
      );
    }

    return NextResponse.json({
      success: true,
      featuredPost: updatedPost,
      previousFeatured:
        currentFeatured && currentFeatured._id.toString() !== postId
          ? { _id: currentFeatured._id, title: currentFeatured.title }
          : null,
    });
  } catch (error) {
    console.error("Error setting featured post:", error);
    return NextResponse.json(
      { error: error.message || "Failed to set featured post" },
      { status: 500 }
    );
  }
}

// DELETE - Remove featured status from a post
export async function DELETE(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { searchParams } = new URL(request.url);
    const postId = searchParams.get("postId");

    if (!postId) {
      return NextResponse.json(
        { error: "Post ID is required" },
        { status: 400 }
      );
    }

    const post = await Post.findByIdAndUpdate(
      postId,
      { featured: false },
      { new: true }
    );

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    // Invalidate Redis and Cloudflare caches
    try {
      const { invalidateBlogCache } = await import("@/lib/cache/redis");
      await invalidateBlogCache();
    } catch (e) {
      console.warn(
        "Skipping Redis cache invalidation: helper not available",
        e.message
      );
    }

    try {
      const { purgeCloudflareUrls } = await import("@/lib/cloudflare");
      const origin =
        process.env.NEXT_PUBLIC_SITE_URL || "https://linkassist.ai";
      const urlsToPurge = [
        post.slug ? `${origin}/blog/${post.slug}` : null,
        `${origin}/blog`,
        `${origin}/blog?page=1`,
      ].filter(Boolean);
      purgeCloudflareUrls(urlsToPurge)
        .then(() => null)
        .catch(() => null);
    } catch (e) {
      console.warn(
        "Skipping Cloudflare purge: helper not available",
        e.message
      );
    }

    return NextResponse.json({
      success: true,
      message: "Featured status removed",
    });
  } catch (error) {
    console.error("Error removing featured status:", error);
    return NextResponse.json(
      { error: error.message || "Failed to remove featured status" },
      { status: 500 }
    );
  }
}
