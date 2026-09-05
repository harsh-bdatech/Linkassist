"use client";

import { useState } from "react";
import NavV2 from "@/components/landingpage/NavV2";
import { FooterV2 } from "@/components/landingpage/SectionsD";
import ToolsHero from "@/components/tools/ToolsHero";
import ScoreCard from "@/components/tools/ScoreCard";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
import { Search, Loader2, ChevronDown, ChevronUp, AlertTriangle, CheckCircle, Lightbulb } from "lucide-react";
import Link from "next/link";

const goals = [
  { value: "job_seeker", label: "Looking for a new job" },
  { value: "freelancer", label: "Attracting clients (Freelancer/Consultant)" },
  { value: "thought_leader", label: "Building thought leadership" },
  { value: "entrepreneur", label: "Growing my business" },
];

export default function ProfileOptimizerPage() {
  const [formData, setFormData] = useState({
    headline: "",
    about: "",
    experience: "",
    goal: "",
    targetIndustry: "",
    targetRole: "",
  });
  const [showExperience, setShowExperience] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const analyzeProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const res = await fetch("/api/tools/optimize-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error);
        return;
      }

      setAnalysis(data.analysis);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const howItWorksSteps = [
    { step: 1, title: "Paste Your Profile", description: "Enter your headline and about section" },
    { step: 2, title: "Set Your Goal", description: "Tell us what you want to achieve" },
    { step: 3, title: "Get Insights", description: "Receive personalized optimization tips" },
  ];

  const sectionTone = (score) => {
    if (score >= 80) return "#1B7F4B";
    if (score >= 60) return "#96650B";
    if (score >= 40) return "#A8500F";
    return "#B3261E";
  };

  return (
    <>
      <NavV2 />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="AI-Powered Analysis"
          title="LinkedIn Profile Optimizer"
          description="Get a comprehensive analysis of your LinkedIn profile with actionable tips to stand out and attract your ideal audience."
        />

        <section className="max-w-4xl mx-auto px-4 py-12">
          {/* Input Form */}
          <div className="tv2-panel mb-8">
            <div className="tv2-eyebrow">Your profile</div>
            <h3 className="tv2-title mt-2">Paste what you have today</h3>

            <form onSubmit={analyzeProfile} className="space-y-6 mt-6">
              {/* Headline */}
              <div>
                <label className="tv2-label">Your current headline</label>
                <input
                  type="text"
                  name="headline"
                  value={formData.headline}
                  onChange={handleChange}
                  placeholder="e.g., Senior Product Manager | Building the future of AI"
                  className="tv2-input"
                  maxLength={220}
                  disabled={loading}
                />
                <p className="tv2-sub mt-2" style={{ fontSize: 12 }}>
                  {formData.headline.length}/220 characters
                </p>
              </div>

              {/* About Section */}
              <div>
                <label className="tv2-label">Your About section</label>
                <textarea
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  placeholder="Paste your current LinkedIn About section here..."
                  rows={6}
                  className="tv2-textarea"
                  maxLength={2600}
                  disabled={loading}
                />
                <p className="tv2-sub mt-2" style={{ fontSize: 12 }}>
                  {formData.about.length}/2600 characters
                </p>
              </div>

              {/* Experience (collapsible) */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowExperience(!showExperience)}
                  className="flex items-center gap-2"
                  style={{
                    background: "none",
                    border: 0,
                    cursor: "pointer",
                    font: "600 12.5px/1 var(--font-sans-brand), sans-serif",
                    color: "#0A66C2",
                  }}
                >
                  {showExperience ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  Add experience (optional)
                </button>
                {showExperience && (
                  <textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="Paste your most recent job experience..."
                    rows={4}
                    className="tv2-textarea mt-3"
                    disabled={loading}
                  />
                )}
              </div>

              {/* Goal Selection */}
              <div>
                <label className="tv2-label">What&apos;s your goal?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {goals.map((goal) => {
                    const active = formData.goal === goal.value;
                    return (
                      <button
                        key={goal.value}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, goal: goal.value }))}
                        disabled={loading}
                        style={{
                          textAlign: "left",
                          padding: "14px 16px",
                          borderRadius: 14,
                          cursor: "pointer",
                          background: active ? "#E5F1FB" : "#fff",
                          border: active
                            ? "1px solid rgba(10,102,194,0.45)"
                            : "1px solid rgba(15,20,26,0.10)",
                          color: active ? "#003060" : "#525B66",
                          font: "500 13.5px/1.4 var(--font-sans-brand), sans-serif",
                          transition: "background .15s, border-color .15s, color .15s",
                        }}
                      >
                        {goal.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Target Industry & Role */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="tv2-label">Target industry</label>
                  <input
                    type="text"
                    name="targetIndustry"
                    value={formData.targetIndustry}
                    onChange={handleChange}
                    placeholder="e.g., SaaS, Healthcare, FinTech"
                    className="tv2-input"
                    required
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="tv2-label">Target role (optional)</label>
                  <input
                    type="text"
                    name="targetRole"
                    value={formData.targetRole}
                    onChange={handleChange}
                    placeholder="e.g., Product Manager, CTO"
                    className="tv2-input"
                    disabled={loading}
                  />
                </div>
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
                  (!formData.headline && !formData.about) ||
                  !formData.goal ||
                  !formData.targetIndustry
                }
                className="tv2-btn tv2-btn-primary w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing profile...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    Analyze my profile
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Analysis Results */}
          {analysis && (
            <div className="space-y-6 mb-8 animate-fadeIn">
              {/* Overall Score */}
              <div className="tv2-panel">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <ScoreCard score={analysis.overallScore} label="Overall Score" size="lg" />
                  <div className="flex-1 text-center md:text-left">
                    <div className="tv2-eyebrow">Top priority</div>
                    <h3
                      className="mt-2"
                      style={{
                        font: "700 20px/1.25 var(--font-sans-brand), sans-serif",
                        color: "#0F141A",
                        letterSpacing: "-0.02em",
                        textWrap: "balance",
                      }}
                    >
                      {analysis.topPriority}
                    </h3>
                    <p className="tv2-sub mt-2">
                      This is the most important thing to improve on your profile.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section Scores */}
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(analysis.sections).map(([key, section]) => {
                  const tone = sectionTone(section.score);
                  return (
                    <div
                      key={key}
                      style={{
                        background: "#fff",
                        border: "1px solid rgba(15,20,26,0.08)",
                        borderLeft: `4px solid ${tone}`,
                        borderRadius: 16,
                        padding: "18px 20px",
                      }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h4
                          className="capitalize"
                          style={{ font: "700 15px/1.2 var(--font-sans-brand), sans-serif", color: "#0F141A" }}
                        >
                          {key}
                        </h4>
                        <span style={{ font: "800 16px/1 var(--font-sans-brand), sans-serif", color: tone }}>
                          {section.score}
                          <span style={{ font: "600 11px/1 var(--font-sans-brand), sans-serif", opacity: 0.6 }}>/100</span>
                        </span>
                      </div>

                      {section.issues?.length > 0 && (
                        <div className="mb-4">
                          <div className="tv2-label" style={{ marginBottom: 6 }}>Issues</div>
                          <ul className="space-y-2" style={{ listStyle: "none", padding: 0 }}>
                            {section.issues.map((issue, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2"
                                style={{ font: "400 13px/1.5 var(--font-sans-brand), sans-serif", color: "#0F141A" }}
                              >
                                <AlertTriangle
                                  className="w-4 h-4 shrink-0 mt-0.5"
                                  style={{ color: "#A8500F" }}
                                />
                                {issue}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {section.suggestions?.length > 0 && (
                        <div>
                          <div className="tv2-label" style={{ marginBottom: 6 }}>Suggestions</div>
                          <ul className="space-y-2" style={{ listStyle: "none", padding: 0 }}>
                            {section.suggestions.map((suggestion, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2"
                                style={{ font: "400 13px/1.5 var(--font-sans-brand), sans-serif", color: "#0F141A" }}
                              >
                                <Lightbulb
                                  className="w-4 h-4 shrink-0 mt-0.5"
                                  style={{ color: "#0A66C2" }}
                                />
                                {suggestion}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Keywords */}
              <div className="tv2-panel">
                <div className="tv2-eyebrow">Keywords</div>
                <h4 className="tv2-title mt-2">What recruiters search for</h4>
                <div className="grid md:grid-cols-3 gap-6 mt-6">
                  {[
                    { label: "Missing", list: analysis.keywords.missing, bg: "#FDECEC", fg: "#B3261E" },
                    { label: "Weak", list: analysis.keywords.weak, bg: "#FFF6E3", fg: "#96650B" },
                    { label: "Strong", list: analysis.keywords.strong, bg: "#E8F6EE", fg: "#1B7F4B" },
                  ].map((group) => (
                    <div key={group.label}>
                      <div className="tv2-label" style={{ color: group.fg }}>
                        {group.label} keywords
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.list?.map((kw, i) => (
                          <span
                            key={i}
                            className="tv2-chip"
                            style={{ background: group.bg, color: group.fg }}
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Wins */}
              <div className="tv2-panel">
                <div className="tv2-eyebrow">Do these first</div>
                <h4 className="tv2-title mt-2">Quick wins</h4>
                <ul className="space-y-3 mt-5" style={{ listStyle: "none", padding: 0 }}>
                  {analysis.quickWins?.map((win, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#1B7F4B" }} />
                      <span style={{ font: "400 14px/1.55 var(--font-sans-brand), sans-serif", color: "#0F141A" }}>
                        {win}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div
                className="text-center"
                style={{
                  background: "#0A66C2",
                  borderRadius: 20,
                  padding: "34px 28px",
                  color: "#fff",
                }}
              >
                <h4
                  style={{
                    font: "700 clamp(1.25rem,2vw,1.6rem)/1.2 var(--font-sans-brand), sans-serif",
                    letterSpacing: "-0.02em",
                    textWrap: "balance",
                  }}
                >
                  Need help rewriting your About section?
                </h4>
                <p
                  className="mt-3"
                  style={{
                    font: "400 14.5px/1.55 var(--font-sans-brand), sans-serif",
                    color: "rgba(255,255,255,0.75)",
                    maxWidth: 460,
                    margin: "12px auto 0",
                    textWrap: "pretty",
                  }}
                >
                  Use the Summary Generator to turn this analysis into a compelling About section.
                </p>
                <Link
                  href="/tools/linkedin-summary-generator"
                  className="inline-flex items-center gap-2 mt-6"
                  style={{
                    background: "#fff",
                    color: "#0A66C2",
                    padding: "12px 22px",
                    borderRadius: 9999,
                    font: "600 13.5px/1 var(--font-sans-brand), sans-serif",
                    boxShadow: "0 14px 30px -12px rgba(0,0,0,0.25)",
                  }}
                >
                  Generate new summary →
                </Link>
              </div>
            </div>
          )}

          <HowItWorks steps={howItWorksSteps} />
          <RelatedTools currentTool="linkedin-profile-optimizer" />
        </section>
      </main>

      <FooterV2 />
    </>
  );
}
