import Image from "next/image";
import { redirectToApp } from "@/lib/redirect";
import PricingClient from "@/components/pricing/PricingClient";

// Mirrors linkedin-autopilot's standalone /pricing page — same layout, same
// billing options — but data comes from the webapp's /api/pricing/plans (the
// real source of truth) and checkout goes through /api/checkout (proxies the
// webapp's anonymous Chargebee checkout), since this app can't import the
// webapp's lib/plans.js or reuse its NextAuth session directly.
//
// This is a Server Component specifically so the fetched plan data lands in
// the initial HTML response — a "use client" page that fetches on mount only
// renders an empty shell for anything that doesn't execute JavaScript
// (most AI crawlers/agents included), so the real prices would never be
// visible to them.

export const revalidate = 300; // keep pace with the webapp's own catalog cache

const APP_ORIGIN = process.env.APP_ORIGIN || "https://app.linkassist.ai";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.linkassist.ai";

export const metadata = {
  title: "Pricing — LinkAssist",
  description:
    "Simple, transparent LinkedIn automation pricing. Starter and Growth plans with a 7-day free trial, billed monthly, quarterly, or yearly.",
};

async function getPlans() {
  try {
    const res = await fetch(`${APP_ORIGIN}/api/pricing/plans`, {
      next: { revalidate: 300 },
    });
    const data = await res.json();
    if (!res.ok || !data.success) return {};
    const byId = {};
    for (const plan of data.data.plans) byId[plan.id] = plan;
    return byId;
  } catch {
    return {};
  }
}

export default async function PricingPage() {
  const plans = await getPlans();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col">

      {/* ── Header ──────────────────────────────────────────────── */}
      <header className="border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" aria-label="LinkAssist home" className="flex items-center h-12 overflow-hidden">
            <Image
              src="/LinkAssistLogo/1.png"
              alt="LinkAssist"
              width={500}
              height={500}
              priority
              className="h-32 w-auto object-contain dark:brightness-[0] dark:invert"
            />
          </a>
          <a
            href={`${APP_URL}/consent`}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
          >
            Sign in
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* ── Hero ────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Grow your LinkedIn presence on autopilot. Pay monthly, quarterly, or
            save more with a yearly plan — cancel anytime.
          </p>
        </section>

        <PricingClient plans={plans} />
      </main>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Image
              src="/LinkAssistLogo/1.png"
              alt="LinkAssist"
              width={500}
              height={500}
              priority
              className="h-32 w-auto object-contain dark:brightness-[0] dark:invert"
            />
            <div className="flex items-center gap-6 text-xs text-slate-400">
              <a href="/privacy" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-slate-600 transition-colors">Terms of Service</a>
              <a href="mailto:support@linkassist.ai" className="hover:text-slate-600 transition-colors">Support</a>
            </div>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} LinkAssist. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
