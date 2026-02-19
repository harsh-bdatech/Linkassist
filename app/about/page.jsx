import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  LineChart,
  ShieldCheck,
  Users,
  Target,
  Clock,
  Briefcase,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ClientLayout from "@/components/ClientLayout";

export const metadata = {
  title: "About LinkAssist - Grow your LinkedIn. Without the burnout.",
  description:
    "Learn our mission and values. LinkAssist helps professionals grow on LinkedIn with AI-powered content, scheduling, and insights.",
};

export default function AboutPage() {
  return (
    <ClientLayout>
      <main className="bg-white">
        {/* Hero: centered and gradient, consistent with / and /contact */}
        <section className="relative w-full bg-gradient-to-b from-blue-50 to-white">
          <div className="mx-auto max-w-5xl px-4 py-14 md:py-18">
            <div className="mx-auto max-w-3xl text-center">
              <Badge
                variant="outline"
                className="text-[#0066B2] border-[#0066B2]"
              >
                About Us
              </Badge>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-zinc-900 sm:text-4xl md:text-5xl">
                Grow Your LinkedIn. Without the Burnout.
              </h1>
              <p className="mt-3 text-sm font-semibold text-zinc-700">
                Effortless. Intelligent. Unstoppable.
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 md:text-lg">
                We help founders, creators, and professionals build a consistent
                LinkedIn presence with AI‑powered content, smart scheduling, and
                actionable insights.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="mx-auto max-w-5xl px-4 py-10 md:py-14">
          <div className="mx-auto grid max-w-4xl grid-cols-1 items-start gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-bold text-zinc-900">Our Mission</h2>
              <p className="mt-2 text-sm text-zinc-600">
                Make LinkedIn growth effortless, intelligent, and truly
                professional.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <p className="text-zinc-700">
                  We believe your real voice wins. LinkAssist augments it with
                  AI so you can show up consistently-without outsourcing your
                  tone or spending hours planning content.
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-3 text-sm text-zinc-700 sm:grid-cols-2">
                  <li className="flex items-start gap-2">
                    <Sparkles className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                    <span>
                      AI that adapts to your style, not generic templates
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                    <span>Save hours each week with smart scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <LineChart className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                    <span>Insights that improve performance-no guesswork</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                    <span>
                      Compliance‑minded automation that respects platform rules
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Why LinkAssist exists */}
        <section className="mx-auto max-w-5xl px-4 pb-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-zinc-900">The problem</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                <li className="flex items-start gap-2">
                  <Target className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                  Struggling to stay consistent
                </li>
                <li className="flex items-start gap-2">
                  <Target className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                  AI posts that don&apos;t feel on‑brand
                </li>
                <li className="flex items-start gap-2">
                  <Target className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                  Time lost planning and scheduling
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-zinc-900">
                With LinkAssist
              </p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                  Save 10+ hours monthly
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                  2–5x more engagement with on‑brand content
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#0A66C2]" />
                  Stay visible without being online all day
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mx-auto max-w-5xl px-4 mb-8 py-10">
          <div className="mb-6 text-center">
            <Badge
              variant="outline"
              className="text-[#0066B2] border-[#0066B2]"
            >
              Our values
            </Badge>
            <h2 className="mt-3 text-2xl font-bold text-zinc-900 md:text-3xl">
              What we stand for
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {[
              {
                title: "Authenticity",
                desc: "Your real voice, amplified by AI.",
              },
              {
                title: "Innovation",
                desc: "Built on the future of AI + LinkedIn strategy.",
              },
              {
                title: "Trust",
                desc: "Safety‑first automation, designed to protect.",
              },
              {
                title: "Growth",
                desc: "Everything we do helps you grow your business.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm"
              >
                <p className="text-sm font-semibold text-zinc-900">{v.title}</p>
                <p className="mt-1 text-sm text-zinc-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </ClientLayout>
  );
}
