"use client";

import { useState } from "react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
import ToolsHero from "@/components/tools/ToolsHero";
import OutputDisplay from "@/components/tools/OutputDisplay";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
import { Button } from "@/components/ui/button";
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
      <Navigation />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="Free Forever"
          title="LinkedIn Hook Generator"
          description="Generate attention-grabbing LinkedIn post hooks in seconds. AI-powered, LinkedIn-optimized, and proven to increase engagement."
        />

        <section className="max-w-4xl mx-auto px-4 py-12">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-8">
            <form onSubmit={generateHooks} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  What&apos;s your post topic?
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., AI in product management, Remote work productivity, Career growth tips"
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                  required
                  minLength={3}
                  maxLength={500}
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Be specific for better results. Example: &quot;Why most startups fail in their first year&quot;
                </p>
              </div>

              {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading || !topic.trim()}
                className="w-full bg-linear-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70] text-white py-3"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Hooks
                  </>
                )}
              </Button>
            </form>
          </div>

          <OutputDisplay items={hooks} title="Your LinkedIn Hooks" />

          <HowItWorks steps={howItWorksSteps} />

          <RelatedTools currentTool="linkedin-hook-generator" />
        </section>
      </main>

      <Footer />
    </>
  );
}
