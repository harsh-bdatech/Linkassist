"use client";

import { useState } from "react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
import ToolsHero from "@/components/tools/ToolsHero";
import OutputDisplay from "@/components/tools/OutputDisplay";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
import { Button } from "@/components/ui/button";
import { Type, Loader2 } from "lucide-react";

export default function HeadlineGeneratorPage() {
  const [formData, setFormData] = useState({
    jobTitle: "",
    industry: "",
    targetAudience: "",
  });
  const [headlines, setHeadlines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const generateHeadlines = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/tools/generate-headline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error);
        return;
      }

      setHeadlines(data.headlines);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const howItWorksSteps = [
    {
      step: 1,
      title: "Enter Your Details",
      description: "Share your job title and industry",
    },
    {
      step: 2,
      title: "AI Crafts Headlines",
      description: "Get 5 optimized profile headlines",
    },
    {
      step: 3,
      title: "Update Your Profile",
      description: "Copy and paste to LinkedIn",
    },
  ];

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="Free Forever"
          title="LinkedIn Headline Generator"
          description="Craft the perfect LinkedIn headline that attracts your ideal audience. Stand out from 900M+ users with an AI-optimized headline."
        />

        <section className="max-w-4xl mx-auto px-4 py-12">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-8">
            <form onSubmit={generateHeadlines} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Job Title / Role
                </label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g., Product Manager, Software Engineer, Marketing Director"
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                  required
                  minLength={2}
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Industry / Niche
                </label>
                <input
                  type="text"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  placeholder="e.g., SaaS, Healthcare, E-commerce, FinTech"
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                  required
                  minLength={2}
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Target Audience (Optional)
                </label>
                <input
                  type="text"
                  name="targetAudience"
                  value={formData.targetAudience}
                  onChange={handleChange}
                  placeholder="e.g., Startup founders, HR professionals, Tech recruiters"
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Who do you want to attract to your profile?
                </p>
              </div>

              {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={
                  loading ||
                  !formData.jobTitle.trim() ||
                  !formData.industry.trim()
                }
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
                    <Type className="w-5 h-5" />
                    Generate Headlines
                  </>
                )}
              </Button>
            </form>
          </div>

          <OutputDisplay items={headlines} title="Your LinkedIn Headlines" />

          <HowItWorks steps={howItWorksSteps} />

          <RelatedTools currentTool="linkedin-headline-generator" />
        </section>
      </main>

      <Footer />
    </>
  );
}
