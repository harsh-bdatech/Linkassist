import { NextResponse } from "next/server";
import { checkToolRateLimit, getClientIP } from "@/lib/utils/rateLimiter";
import { generateLinkedInHooks } from "@/lib/utils/gemini";

export async function POST(request) {
  try {
    // Get client IP
    const ip = getClientIP(request);

    // Check rate limit
    const rateLimit = await checkToolRateLimit(ip, "hook-generator");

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
    const { topic, count = 5 } = body;

    // Validate input
    if (!topic || typeof topic !== "string" || topic.trim().length < 3) {
      return NextResponse.json(
        { error: "Please provide a valid topic (at least 3 characters)" },
        { status: 400 }
      );
    }

    if (topic.length > 500) {
      return NextResponse.json(
        { error: "Topic is too long (max 500 characters)" },
        { status: 400 }
      );
    }

    // Generate hooks
    const hooks = await generateLinkedInHooks(topic.trim(), Math.min(count, 10));

    return NextResponse.json({
      success: true,
      hooks,
      remaining: rateLimit.remaining,
      resetAt: rateLimit.resetAt,
    });
  } catch (error) {
    console.error("Hook generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate hooks. Please try again." },
      { status: 500 }
    );
  }
}

// Handle preflight requests
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
