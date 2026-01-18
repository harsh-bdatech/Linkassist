"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Type, AlignLeft, Search, FileText, Eye, Edit } from "lucide-react";

const allTools = [
  {
    slug: "linkedin-hook-generator",
    title: "Hook Generator",
    description: "Create scroll-stopping LinkedIn hooks",
    icon: Sparkles,
  },
  {
    slug: "linkedin-headline-generator",
    title: "Headline Generator",
    description: "Craft the perfect LinkedIn headline",
    icon: Type,
  },
  {
    slug: "linkedin-post-formatter",
    title: "Post Formatter",
    description: "Format posts for maximum readability",
    icon: AlignLeft,
  },
  {
    slug: "linkedin-post-editor",
    title: "Post Editor",
    description: "Create formatted posts with bold, italic & emojis",
    icon: Edit,
  },
  {
    slug: "linkedin-profile-optimizer",
    title: "Profile Optimizer",
    description: "Get AI-powered profile analysis",
    icon: Search,
  },
  {
    slug: "linkedin-summary-generator",
    title: "Summary Generator",
    description: "Create compelling About sections",
    icon: FileText,
  },
  {
    slug: "linkedin-post-preview",
    title: "Post Preview",
    description: "See how your post will look",
    icon: Eye,
  },
];

export default function RelatedTools({ currentTool }) {
  const relatedTools = allTools.filter((tool) => tool.slug !== currentTool);

  return (
    <section className="mt-16 pt-12 border-t border-border">
      <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
        Try Our Other Free Tools
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {relatedTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group flex items-center gap-4 bg-card border border-border rounded-xl p-4 hover:border-[#0066B2]/50 hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 bg-[#0066B2]/10 text-[#0066B2] rounded-lg flex items-center justify-center flex-shrink-0">
              <tool.icon className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground group-hover:text-[#0066B2] transition-colors">
                {tool.title}
              </h3>
              <p className="text-sm text-muted-foreground truncate">
                {tool.description}
              </p>
            </div>

            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-[#0066B2] group-hover:translate-x-1 transition-all flex-shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  );
}
