"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle,
  ArrowRight,
  Loader2,
  Crown,
  Rocket,
  Building2,
} from "lucide-react";
import { redirectTo, redirectToApp } from "@/lib/redirect";

// Mirrors linkedin-autopilot's standalone /pricing page — same layout, same
// billing options — but data comes from /api/pricing (proxies the webapp's
// /api/pricing/plans, the real source of truth) and checkout goes through
// /api/checkout (proxies the webapp's anonymous Chargebee checkout), since
// this app can't import the webapp's lib/plans.js or reuse its NextAuth
// session directly.

const BILLING_OPTIONS = [
  { id: "monthly", label: "Monthly", tag: null },
  { id: "quarterly", label: "Quarterly", tag: "Save 10% vs monthly" },
  { id: "yearly", label: "Yearly", tag: "2 months free" },
];

const PAID_PLAN_CARDS = [
  { planId: "starter", icon: Rocket },
  { planId: "growth", icon: Crown },
];

const fmtINR = (paise) =>
  typeof paise === "number"
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 0,
      }).format(paise / 100)
    : null;

const getPlanPrice = (plan, billing) => fmtINR(plan?.pricing?.[billing]);

const getMonthlyEquivalent = (plan, billing) => {
  if (billing === "monthly") return null;
  const amt = plan?.pricing?.[billing];
  if (typeof amt !== "number") return null;
  const months = billing === "quarterly" ? 3 : 12;
  return fmtINR(Math.round(amt / months));
};

export default function PricingPage() {
  const [plans, setPlans] = useState({});
  const [loading, setLoading] = useState(true);
  const [billing, setBilling] = useState("monthly");
  const [redirecting, setRedirecting] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/pricing");
        const data = await res.json();
        if (!cancelled && data.success) {
          const byId = {};
          for (const plan of data.data.plans) byId[plan.id] = plan;
          setPlans(byId);
        } else if (!cancelled) {
          setError("Could not load pricing");
        }
      } catch {
        if (!cancelled) setError("Could not load pricing");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelectPlan = async (planId) => {
    try {
      setRedirecting(planId);
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId, billing }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setError(data.error || "Could not start checkout");
        setRedirecting(null);
        return;
      }
      redirectTo(data.url);
    } catch {
      setError("Could not start checkout");
      setRedirecting(null);
    }
  };

  const enterprise = plans.enterprise;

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
          <button
            onClick={() => redirectToApp("/consent")}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
          >
            Sign in
          </button>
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
          {error && (
            <p className="mt-4 text-sm text-red-600 dark:text-red-400">{error}</p>
          )}
        </section>

        {/* ── Billing toggle ──────────────────────────────────────── */}
        <div className="flex justify-center mb-10 px-4">
          <div className="inline-flex rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 p-1 gap-1">
            {BILLING_OPTIONS.map((option) => {
              const active = billing === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => setBilling(option.id)}
                  className={`py-2 px-4 flex items-center gap-1.5 rounded-full transition-all duration-200 ${
                    active
                      ? "bg-[#0077B5] text-white shadow-sm"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                  }`}
                >
                  <span className="text-sm font-medium whitespace-nowrap">{option.label}</span>
                  {option.tag && (
                    <span className={`text-[10px] font-bold whitespace-nowrap ${active ? "text-green-200" : "text-green-600 dark:text-green-400"}`}>
                      {option.tag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Plan cards ──────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          {loading ? (
            <div className="text-center py-16 text-slate-400">Loading plans...</div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {PAID_PLAN_CARDS.map(({ planId, icon: PlanIcon }) => {
                const plan = plans[planId];
                if (!plan) return null;
                const isPopular = plan.popular;

                return (
                  <Card
                    key={planId}
                    className={`relative flex flex-col transition-all duration-200 ${
                      isPopular
                        ? "ring-2 ring-[#0077B5] shadow-xl md:scale-[1.02]"
                        : "hover:shadow-md"
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-px left-0 right-0 h-1 bg-linear-to-r from-[#0077B5] via-blue-400 to-[#0077B5] rounded-t-xl" />
                    )}
                    {isPopular && (
                      <Badge className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0077B5] text-white text-xs px-3 py-0.5 shadow">
                        Most Popular
                      </Badge>
                    )}

                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-2.5 mb-3">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                            isPopular
                              ? "bg-[#0077B5]/10"
                              : "bg-slate-100 dark:bg-slate-800"
                          }`}
                        >
                          <PlanIcon
                            className={`h-4.5 w-4.5 ${
                              isPopular ? "text-[#0077B5]" : "text-slate-600 dark:text-slate-300"
                            }`}
                          />
                        </div>
                        <CardTitle className="text-lg">{plan.name}</CardTitle>
                      </div>

                      <CardDescription className="text-sm min-h-9 text-slate-500">
                        {plan.description}
                      </CardDescription>

                      <div className="mt-5">
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {getMonthlyEquivalent(plan, billing) ?? getPlanPrice(plan, billing)}
                          </span>
                          <span className="text-slate-400 text-sm">/mo excl. GST</span>
                        </div>

                        <p className="text-xs text-slate-400 mt-1">
                          {billing === "monthly" && "billed monthly"}
                          {billing === "quarterly" && `${getPlanPrice(plan, billing)} billed every 3 months`}
                          {billing === "yearly" && `${getPlanPrice(plan, billing)} billed yearly`}
                        </p>
                      </div>

                      <div className="mt-5">
                        <Button
                          className={`w-full font-medium ${
                            isPopular
                              ? "bg-[#0077B5] hover:bg-[#005582] text-white"
                              : "bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white"
                          }`}
                          disabled={redirecting === planId}
                          onClick={() => handleSelectPlan(planId)}
                        >
                          {redirecting === planId ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Redirecting…
                            </>
                          ) : (
                            <>
                              {plan.cta}
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </>
                          )}
                        </Button>
                        <p className="text-center text-xs text-slate-400 mt-2">
                          7-day free trial included
                        </p>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-4 border-t flex-1">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                        What&apos;s included
                      </p>
                      <ul className="space-y-2.5">
                        {plan.features.map((text, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle className="h-3.5 w-3.5 text-green-500 mt-0.5 shrink-0" />
                            <span className="text-sm text-slate-600 dark:text-slate-400">{text}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}

              {/* Enterprise card */}
              {enterprise && (
                <Card className="relative flex flex-col hover:shadow-md transition-all duration-200">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-purple-50 dark:bg-purple-900/20">
                        <Building2 className="h-4.5 w-4.5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <CardTitle className="text-lg">{enterprise.name}</CardTitle>
                    </div>
                    <CardDescription className="text-sm min-h-9 text-slate-500">
                      {enterprise.description}
                    </CardDescription>

                    <div className="mt-5">
                      <span className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                        Custom
                      </span>
                      <p className="text-xs text-slate-400 mt-1">Tailored to your team size</p>
                      <div className="mt-2 h-6" />
                      <p className="text-xs text-transparent mt-1">placeholder</p>
                    </div>

                    <div className="mt-5">
                      <Button
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium"
                        onClick={() => {
                          window.location.href = `mailto:${enterprise.contactEmail || "enterprise@linkassist.ai"}?subject=Enterprise%20Plan%20Inquiry`;
                        }}
                      >
                        Contact Sales
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                      <p className="text-center text-xs text-slate-400 mt-2">
                        Response within 24 hours
                      </p>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-4 border-t flex-1">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      Everything in Growth, plus
                    </p>
                    <ul className="space-y-2.5">
                      {enterprise.features.map((text, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle className="h-3.5 w-3.5 text-green-500 mt-0.5 shrink-0" />
                          <span className="text-sm text-slate-600 dark:text-slate-400">{text}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </section>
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
