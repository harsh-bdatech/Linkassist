import { Badge } from "@/components/ui/badge";
import ClientLayout from "@/components/ClientLayout";
import Script from "next/script";

export const metadata = {
  title: "Book a Demo - LinkAssist | Schedule Your Personal Walkthrough",
  description:
    "Book a personalized demo with our team. Discover how LinkAssist can help you grow your LinkedIn presence effortlessly.",
};

export default function BookDemoPage() {
  return (
    <ClientLayout>
      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative w-full bg-gradient-to-b from-blue-50 to-white">
          <div className="mx-auto max-w-5xl px-4 pt-28 pb-14 md:pt-32 md:pb-18">
            <div className="mx-auto max-w-3xl text-center">
              <Badge
                variant="outline"
                className="text-[#0066B2] border-[#0066B2]"
              >
                Book a Demo
              </Badge>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-zinc-900 sm:text-4xl md:text-5xl">
                See LinkAssist in Action
              </h1>
              <p className="mt-3 text-sm font-semibold text-zinc-700">
                Schedule a personalized walkthrough with our team
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 md:text-lg">
                Discover how LinkAssist can help you grow your LinkedIn presence
                with AI-powered content, smart scheduling, and actionable
                insights. Book a time that works for you.
              </p>
            </div>
          </div>
        </section>

        {/* Booking Form Section */}
        <section className="mx-auto max-w-4xl px-4 py-10 md:py-14">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-zinc-900">
                Choose Your Slot
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Pick a convenient time for your personalized demo
              </p>
            </div>

            {/* Booking Widget */}
            <div className="w-full">
              <iframe
                src="https://link.bdatechnologies.com/widget/booking/80wPLJB5MIo5fktKX161"
                style={{
                  width: "100%",
                  border: "none",
                  overflow: "hidden",
                  minHeight: "600px",
                }}
                scrolling="no"
                id="b7gtCDVK4LdbbJlA4hyE_1766840814898"
                title="Book a Demo with LinkAssist"
              />
            </div>
          </div>
        </section>

        {/* What to Expect Section */}
        <section className="mx-auto max-w-5xl px-4 pb-16">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-zinc-900 md:text-3xl">
              What to Expect
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-zinc-600">
              Here&apos;s what we&apos;ll cover in your demo
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A66C2]/10">
                <svg
                  className="h-6 w-6 text-[#0A66C2]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">
                Platform Overview
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                We&apos;ll walk you through LinkAssist&apos;s key features and
                show you how to get started quickly.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A66C2]/10">
                <svg
                  className="h-6 w-6 text-[#0A66C2]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">
                AI Content Creation
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                See how our AI generates engaging LinkedIn content that matches
                your voice and style.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A66C2]/10">
                <svg
                  className="h-6 w-6 text-[#0A66C2]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">
                Q&A Session
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                Ask us anything about pricing, features, integrations, and how
                LinkAssist fits your needs.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Load the booking widget script */}
      <Script
        src="https://link.bdatechnologies.com/js/form_embed.js"
        strategy="lazyOnload"
      />
    </ClientLayout>
  );
}
