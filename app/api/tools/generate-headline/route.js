import { NextResponse } from "next/server";
import { checkToolRateLimit, getClientIP } from "@/lib/utils/rateLimiter";
import { generateLinkedInHeadlines } from "@/lib/utils/gemini";

export async function POST(request) {
  try {
    // Get client IP
    const ip = getClientIP(request);

    // Check rate limit
    const rateLimit = await checkToolRateLimit(ip, "headline-generator");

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
    const { jobTitle, industry, targetAudience } = body;

    // Validate required inputs
    if (!jobTitle || typeof jobTitle !== "string" || jobTitle.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid job title" },
        { status: 400 }
      );
    }

    if (!industry || typeof industry !== "string" || industry.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid industry" },
        { status: 400 }
      );
    }

    // Generate headlines
    const headlines = await generateLinkedInHeadlines(
      jobTitle.trim(),
      industry.trim(),
      targetAudience?.trim() || "professionals"
    );

    return NextResponse.json({
      success: true,
      headlines,
      remaining: rateLimit.remaining,
      resetAt: rateLimit.resetAt,
    });
  } catch (error) {
    console.error("Headline generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate headlines. Please try again." },
      { status: 500 }
    );
  }
}

// Handle preflight requests
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
