"use client";

import { useState } from "react";
import NavV2 from "@/components/landingpage/NavV2";
import { FooterV2 } from "@/components/landingpage/SectionsD";
import ToolsHero from "@/components/tools/ToolsHero";
import OutputDisplay from "@/components/tools/OutputDisplay";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
import { Sparkles, Loader2 } from "lucide-react";

export default function HookGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [hooks, setHooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateHooks = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/tools/generate-hook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, count: 5 }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error);
        return;
      }

      setHooks(data.hooks);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const howItWorksSteps = [
    {
      step: 1,
      title: "Enter Your Topic",
      description: "Tell us what your LinkedIn post is about",
    },
    {
      step: 2,
      title: "AI Generates Hooks",
      description: "Get 5 scroll-stopping opening lines",
    },
    {
      step: 3,
      title: "Copy & Post",
      description: "Use your favorite hook on LinkedIn",
    },
  ];

  return (
    <>
      <NavV2 />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="Free Forever"
          title="LinkedIn Hook Generator"
          description="Generate attention-grabbing LinkedIn post hooks in seconds. AI-powered, LinkedIn-optimized, and proven to increase engagement."
        />

        <section className="max-w-4xl mx-auto px-4 py-12">
          <div className="tv2-panel mb-8">
            <div className="tv2-eyebrow">Your topic</div>
            <h3 className="tv2-title mt-2">What is the post about?</h3>

            <form onSubmit={generateHooks} className="mt-5">
              <div>
                <label className="tv2-label">Topic</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., AI in product management, Remote work productivity, Career growth tips"
                  className="tv2-input"
                  required
                  minLength={3}
                  maxLength={500}
                  disabled={loading}
                />
                <p className="tv2-sub mt-2" style={{ fontSize: 12.5 }}>
                  Be specific for better results. Example: &quot;Why most startups fail in their first year&quot;
                </p>
              </div>

              {error && (
                <div
                  className="mt-4"
                  style={{
                    background: "#FDECEC",
                    border: "1px solid rgba(179,38,30,0.18)",
                    color: "#B3261E",
                    borderRadius: 14,
                    padding: "12px 14px",
                    font: "500 13px/1.5 var(--font-sans-brand), sans-serif",
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !topic.trim()}
                className="tv2-btn tv2-btn-primary w-full mt-5"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate hooks
                  </>
                )}
              </button>
            </form>
          </div>

          <OutputDisplay items={hooks} title="Your LinkedIn Hooks" />

          <HowItWorks steps={howItWorksSteps} />

          <RelatedTools currentTool="linkedin-hook-generator" />
        </section>
      </main>

      <FooterV2 />
    </>
  );
}
