"use client";

import { AlertCircle, Sparkles } from "lucide-react";
import Link from "next/link";

export default function UsageLimitBanner({ remaining, resetAt, toolName }) {
  if (remaining === 0) {
    const resetTime = resetAt ? new Date(resetAt).toLocaleTimeString() : "midnight";

    return (
      <div className="bg-[#0A66C2]/5 border border-[#0A66C2]/20 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#0A66C2] mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              Daily Limit Reached
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              You&apos;ve used all 3 free generations today. Resets at {resetTime}.
            </p>
            <Link
              href="https://app.linkassist.in"
              className="inline-flex items-center gap-2 bg-linear-to-r from-[#0A66C2] to-[#1C83D3] hover:from-[#1C83D3] hover:to-[#003060] text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Get Unlimited Access
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-muted border border-border rounded-lg p-3 mb-6">
      <p className="text-sm text-muted-foreground text-center">
        <span className="font-semibold text-foreground">{remaining}</span> free
        {toolName ? ` ${toolName} ` : " "}generations remaining today
      </p>
    </div>
  );
}
