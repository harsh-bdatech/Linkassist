import { NextResponse } from "next/server";
import { checkToolRateLimit, getClientIP } from "@/lib/utils/rateLimiter";
import { formatLinkedInPost } from "@/lib/utils/gemini";

export async function POST(request) {
  try {
    // Get client IP
    const ip = getClientIP(request);

    // Check rate limit
    const rateLimit = await checkToolRateLimit(ip, "post-formatter");

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error: "Rate limit reached",
          message: "Please try again later.",
          resetAt: rateLimit.resetAt,
        },
        { status: 429 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { text } = body;

    // Validate input
    if (!text || typeof text !== "string" || text.trim().length < 10) {
      return NextResponse.json(
        { error: "Please provide text to format (at least 10 characters)" },
        { status: 400 }
      );
    }

    if (text.length > 5000) {
      return NextResponse.json(
        { error: "Text is too long (max 5000 characters)" },
        { status: 400 }
      );
    }

    // Format the post
    const { formatted, stats } = formatLinkedInPost(text);

    return NextResponse.json({
      success: true,
      formatted,
      original: text,
      stats,
      remaining: rateLimit.remaining,
      resetAt: rateLimit.resetAt,
    });
  } catch (error) {
    console.error("Post formatting error:", error);
    return NextResponse.json(
      { error: "Failed to format post. Please try again." },
      { status: 500 }
    );
  }
}

// Handle preflight requests
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
