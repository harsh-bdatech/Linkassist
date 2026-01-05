import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Post from "@/lib/models/Post";

/**
 * Track blog post views - Non-blocking, fire and forget
 * Uses POST request, responds immediately
 */
export async function POST(request, { params }) {
  try {
    const { slug } = await params;

    if (!slug) {
      return NextResponse.json(
        { success: false, error: "Missing slug" },
        { status: 400 }
      );
    }

    await dbConnect();

    // Non-blocking increment - don't await, let it run in background
    // Using .catch() to prevent unhandled rejection
    Post.findOneAndUpdate(
      { slug, status: "published" },
      { $inc: { views: 1 } },
      { new: false } // Don't wait for updated document
    ).catch((err) => {
      console.error(
        `[VIEW_TRACKING] Error tracking views for slug: ${slug}`,
        err
      );
    });

    // Return response immediately - don't wait for DB update
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("[VIEW_TRACKING] Error:", error);
    // Still return 200 - view tracking shouldn't break the page
    return NextResponse.json({ success: false }, { status: 200 });
  }
}

/**
 * Optional: GET to check if tracking is working (for debugging)
 */
export async function GET(request, { params }) {
  const { slug } = await params;

  if (!slug) {
    return NextResponse.json(
      { status: "error", message: "Missing slug" },
      { status: 400 }
    );
  }

  try {
    await dbConnect();
    const post = await Post.findOne({ slug, status: "published" }).select(
      "views slug"
    );

    if (!post) {
      return NextResponse.json(
        { status: "error", message: "Post not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: "success",
      slug: post.slug,
      views: post.views,
    });
  } catch (error) {
    console.error("[VIEW_TRACKING] GET Error:", error);
    return NextResponse.json(
      { status: "error", message: "Internal server error" },
      { status: 500 }
    );
  }
}
