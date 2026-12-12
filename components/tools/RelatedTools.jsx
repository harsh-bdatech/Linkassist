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
    <section className="mt-16 pt-14" style={{ borderTop: "1px solid rgba(15,20,26,0.08)" }}>
      <div className="text-center">
        <div className="tv2-eyebrow">More free tools</div>
        <h2
          className="mt-3"
          style={{
            font: "700 clamp(1.4rem,2.2vw,1.85rem)/1.15 var(--font-sans-brand), sans-serif",
            color: "#0F141A",
            letterSpacing: "-0.02em",
          }}
        >
          Every tool a tiny lever.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10 [&>*]:min-w-0">
        {relatedTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group flex items-center gap-4"
            style={{
              background: "#fff",
              border: "1px solid rgba(15,20,26,0.08)",
              borderRadius: 16,
              padding: "16px 18px",
              transition: "border-color .2s, box-shadow .2s, transform .2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(10,102,194,0.32)";
              e.currentTarget.style.boxShadow = "0 20px 44px -30px rgba(10,102,194,0.45)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(15,20,26,0.08)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "none";
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: "#E5F1FB",
                color: "#003060",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <tool.icon className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <h3
                style={{
                  font: "700 14.5px/1.3 var(--font-sans-brand), sans-serif",
                  color: "#0F141A",
                  letterSpacing: "-0.01em",
                }}
              >
                {tool.title}
              </h3>
              <p
                className="truncate"
                style={{ font: "400 13px/1.45 var(--font-sans-brand), sans-serif", color: "#525B66", marginTop: 3 }}
              >
                {tool.description}
              </p>
            </div>

            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1"
              style={{ color: "#0A66C2" }}
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
