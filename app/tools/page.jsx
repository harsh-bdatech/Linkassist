"use client";

import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
import ToolsHero from "@/components/tools/ToolsHero";
import ToolCard from "@/components/tools/ToolCard";
import CTASection from "@/components/landingpage/CTASection";
import { Sparkles, Type, AlignLeft, Search, FileText, Eye } from "lucide-react";

const tools = [
  {
    title: "LinkedIn Hook Generator",
    description:
      "Generate attention-grabbing first lines for your LinkedIn posts. AI-powered hooks that stop the scroll and boost engagement.",
    href: "/tools/linkedin-hook-generator",
    icon: Sparkles,
    badge: "Most Popular",
  },
  {
    title: "LinkedIn Profile Optimizer",
    description:
      "Get a comprehensive AI analysis of your LinkedIn profile with a score and actionable tips to stand out and attract your ideal audience.",
    href: "/tools/linkedin-profile-optimizer",
    icon: Search,
    badge: "New",
  },
  {
    title: "LinkedIn Summary Generator",
    description:
      "Create a compelling About section that showcases your unique value. Get 3 professionally written variations tailored to your goals.",
    href: "/tools/linkedin-summary-generator",
    icon: FileText,
    badge: "New",
  },
  {
    title: "LinkedIn Headline Generator",
    description:
      "Craft the perfect LinkedIn headline that attracts your ideal audience. Stand out from the crowd with a headline that converts.",
    href: "/tools/linkedin-headline-generator",
    icon: Type,
    badge: null,
  },
  {
    title: "LinkedIn Post Preview",
    description:
      "See exactly how your post will look on LinkedIn before publishing. Real-time preview with formatting feedback and optimization tips.",
    href: "/tools/linkedin-post-preview",
    icon: Eye,
    badge: "Unlimited",
  },
  {
    title: "LinkedIn Post Formatter",
    description:
      "Format your posts for maximum readability. Transform walls of text into engaging, easy-to-read content that gets more engagement.",
    href: "/tools/linkedin-post-formatter",
    icon: AlignLeft,
    badge: null,
  },
];

export default function ToolsPage() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="100% Free"
          title="Free LinkedIn Tools"
          description="AI-powered tools to help you create better LinkedIn content. Optimize your profile, generate hooks, craft headlines, and preview posts - all completely free."
        />

        <section className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <ToolCard
                key={tool.href}
                title={tool.title}
                description={tool.description}
                href={tool.href}
                icon={tool.icon}
                badge={tool.badge}
              />
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-2 bg-muted px-6 py-3 rounded-full flex-wrap justify-center">
              <span className="text-sm text-muted-foreground">
                More tools coming soon!
              </span>
              <span className="text-xs bg-[#0066B2]/10 text-[#0066B2] px-2 py-0.5 rounded-full font-medium">
                Carousel Generator
              </span>
              <span className="text-xs bg-[#0066B2]/10 text-[#0066B2] px-2 py-0.5 rounded-full font-medium">
                Content Ideas
              </span>
              <span className="text-xs bg-[#0066B2]/10 text-[#0066B2] px-2 py-0.5 rounded-full font-medium">
                Comment Generator
              </span>
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
    </>
  );
}
