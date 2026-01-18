import { NextResponse } from "next/server";
import { checkToolRateLimit, getClientIP } from "@/lib/utils/rateLimiter";
import { analyzeLinkedInProfile } from "@/lib/utils/gemini";

export async function POST(request) {
  try {
    // Get client IP
    const ip = getClientIP(request);

    // Check rate limit
    const rateLimit = await checkToolRateLimit(ip, "profile-optimizer");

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
    const { headline, about, experience, goal, targetIndustry, targetRole } = body;

    // Validate required inputs
    if (!headline && !about) {
      return NextResponse.json(
        { error: "Please provide at least a headline or about section to analyze" },
        { status: 400 }
      );
    }

    if (!goal) {
      return NextResponse.json(
        { error: "Please select your goal" },
        { status: 400 }
      );
    }

    if (!targetIndustry) {
      return NextResponse.json(
        { error: "Please specify your target industry" },
        { status: 400 }
      );
    }

    // Analyze profile
    const analysis = await analyzeLinkedInProfile({
      headline,
      about,
      experience,
      goal,
      targetIndustry,
      targetRole,
    });

    return NextResponse.json({
      success: true,
      analysis,
      remaining: rateLimit.remaining,
      resetAt: rateLimit.resetAt,
    });
  } catch (error) {
    console.error("Profile optimization error:", error);
    return NextResponse.json(
      { error: "Failed to analyze profile. Please try again." },
      { status: 500 }
    );
  }
}

// Handle preflight requests
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
