"use client";

import { useState } from "react";
import NavV2 from "@/components/landingpage/NavV2";
import { FooterV2 } from "@/components/landingpage/SectionsD";
import ToolsHero from "@/components/tools/ToolsHero";
import OutputDisplay from "@/components/tools/OutputDisplay";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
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
      <NavV2 />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="Free Forever"
          title="LinkedIn Headline Generator"
          description="Craft the perfect LinkedIn headline that attracts your ideal audience. Stand out from 900M+ users with an AI-optimized headline."
        />

        <section className="max-w-4xl mx-auto px-4 py-12">
          <div className="tv2-panel mb-8">
            <div className="tv2-eyebrow">Your profile</div>
            <h3 className="tv2-title mt-2">Who are you writing for?</h3>

            <form onSubmit={generateHeadlines} className="space-y-4 mt-5">
              <div>
                <label className="tv2-label">Your job title / role</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g., Product Manager, Software Engineer, Marketing Director"
                  className="tv2-input"
                  required
                  minLength={2}
                  disabled={loading}
                />
              </div>

              <div>
                <label className="tv2-label">Your industry / niche</label>
                <input
                  type="text"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  placeholder="e.g., SaaS, Healthcare, E-commerce, FinTech"
                  className="tv2-input"
                  required
                  minLength={2}
                  disabled={loading}
                />
              </div>

              <div>
                <label className="tv2-label">Target audience (optional)</label>
                <input
                  type="text"
                  name="targetAudience"
                  value={formData.targetAudience}
                  onChange={handleChange}
                  placeholder="e.g., Startup founders, HR professionals, Tech recruiters"
                  className="tv2-input"
                  disabled={loading}
                />
                <p className="tv2-sub mt-2" style={{ fontSize: 12.5 }}>
                  Who do you want to attract to your profile?
                </p>
              </div>

              {error && (
                <div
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
                disabled={
                  loading ||
                  !formData.jobTitle.trim() ||
                  !formData.industry.trim()
                }
                className="tv2-btn tv2-btn-primary w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Type className="w-4 h-4" />
                    Generate headlines
                  </>
                )}
              </button>
            </form>
          </div>

          <OutputDisplay items={headlines} title="Your LinkedIn Headlines" />

          <HowItWorks steps={howItWorksSteps} />

          <RelatedTools currentTool="linkedin-headline-generator" />
        </section>
      </main>

      <FooterV2 />
    </>
  );
}
