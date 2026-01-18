import { NextResponse } from "next/server";
import { checkToolRateLimit, getClientIP } from "@/lib/utils/rateLimiter";
import { generateLinkedInSummary } from "@/lib/utils/gemini";

export async function POST(request) {
  try {
    // Get client IP
    const ip = getClientIP(request);

    // Check rate limit
    const rateLimit = await checkToolRateLimit(ip, "summary-generator");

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
    const {
      currentRole,
      company,
      achievements,
      careerGoal,
      uniqueValue,
      targetAudience,
      tone,
      includeCallToAction,
    } = body;

    // Validate required inputs
    if (!currentRole || typeof currentRole !== "string" || currentRole.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide your current role" },
        { status: 400 }
      );
    }

    if (!achievements || !Array.isArray(achievements) || achievements.length < 1) {
      return NextResponse.json(
        { error: "Please provide at least one achievement" },
        { status: 400 }
      );
    }

    if (!careerGoal || typeof careerGoal !== "string" || careerGoal.trim().length < 5) {
      return NextResponse.json(
        { error: "Please describe your career goal" },
        { status: 400 }
      );
    }

    if (!uniqueValue || typeof uniqueValue !== "string" || uniqueValue.trim().length < 5) {
      return NextResponse.json(
        { error: "Please describe your unique value" },
        { status: 400 }
      );
    }

    // Generate summaries
    const result = await generateLinkedInSummary({
      currentRole: currentRole.trim(),
      company: company?.trim() || "",
      achievements: achievements.filter((a) => a.trim()).map((a) => a.trim()),
      careerGoal: careerGoal.trim(),
      uniqueValue: uniqueValue.trim(),
      targetAudience: targetAudience?.trim() || "professionals in my field",
      tone: tone || "professional",
      includeCallToAction: includeCallToAction ?? true,
    });

    return NextResponse.json({
      success: true,
      ...result,
      remaining: rateLimit.remaining,
      resetAt: rateLimit.resetAt,
    });
  } catch (error) {
    console.error("Summary generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate summaries. Please try again." },
      { status: 500 }
    );
  }
}

// Handle preflight requests
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
