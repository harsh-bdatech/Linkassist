"use client";

import { useState } from "react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
import ToolsHero from "@/components/tools/ToolsHero";
import ScoreCard from "@/components/tools/ScoreCard";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
import { Button } from "@/components/ui/button";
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

  const getSectionColor = (score) => {
    if (score >= 80) return "border-green-500 bg-green-50 dark:bg-green-900/20";
    if (score >= 60) return "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20";
    if (score >= 40) return "border-orange-500 bg-orange-50 dark:bg-orange-900/20";
    return "border-red-500 bg-red-50 dark:bg-red-900/20";
  };

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="AI-Powered Analysis"
          title="LinkedIn Profile Optimizer"
          description="Get a comprehensive analysis of your LinkedIn profile with actionable tips to stand out and attract your ideal audience."
        />

        <section className="max-w-4xl mx-auto px-4 py-12">
          {/* Input Form */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-8">
            <form onSubmit={analyzeProfile} className="space-y-6">
              {/* Headline */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Current Headline
                </label>
                <input
                  type="text"
                  name="headline"
                  value={formData.headline}
                  onChange={handleChange}
                  placeholder="e.g., Senior Product Manager | Building the future of AI"
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                  maxLength={220}
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {formData.headline.length}/220 characters
                </p>
              </div>

              {/* About Section */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your About Section
                </label>
                <textarea
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  placeholder="Paste your current LinkedIn About section here..."
                  rows={6}
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground resize-none"
                  maxLength={2600}
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {formData.about.length}/2600 characters
                </p>
              </div>

              {/* Experience (collapsible) */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowExperience(!showExperience)}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  {showExperience ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  Add Experience (Optional)
                </button>
                {showExperience && (
                  <textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="Paste your most recent job experience..."
                    rows={4}
                    className="w-full mt-2 px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground resize-none"
                    disabled={loading}
                  />
                )}
              </div>

              {/* Goal Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  What&apos;s your goal?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {goals.map((goal) => (
                    <button
                      key={goal.value}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, goal: goal.value }))}
                      className={`p-3 text-left border rounded-lg transition-all ${
                        formData.goal === goal.value
                          ? "border-[#0066B2] bg-[#0066B2]/10 text-foreground"
                          : "border-input hover:border-muted-foreground text-muted-foreground"
                      }`}
                      disabled={loading}
                    >
                      <span className="text-sm font-medium">{goal.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Industry & Role */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Target Industry
                  </label>
                  <input
                    type="text"
                    name="targetIndustry"
                    value={formData.targetIndustry}
                    onChange={handleChange}
                    placeholder="e.g., SaaS, Healthcare, FinTech"
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                    required
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Target Role (Optional)
                  </label>
                  <input
                    type="text"
                    name="targetRole"
                    value={formData.targetRole}
                    onChange={handleChange}
                    placeholder="e.g., Product Manager, CTO"
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                    disabled={loading}
                  />
                </div>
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
                  (!formData.headline && !formData.about) ||
                  !formData.goal ||
                  !formData.targetIndustry
                }
                className="w-full bg-linear-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70] text-white py-3"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing Profile...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Analyze My Profile
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Analysis Results */}
          {analysis && (
            <div className="space-y-6 mb-8 animate-fadeIn">
              {/* Overall Score */}
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <ScoreCard score={analysis.overallScore} label="Overall Score" size="lg" />
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {analysis.topPriority}
                    </h3>
                    <p className="text-muted-foreground">
                      This is the most important thing to improve on your profile.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section Scores */}
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(analysis.sections).map(([key, section]) => (
                  <div
                    key={key}
                    className={`border-l-4 rounded-lg p-4 ${getSectionColor(section.score)}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-foreground capitalize">{key}</h4>
                      <span className="text-lg font-bold text-foreground">{section.score}/100</span>
                    </div>

                    {section.issues?.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-medium text-muted-foreground mb-1">Issues:</p>
                        <ul className="space-y-1">
                          {section.issues.map((issue, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                              <AlertTriangle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                              {issue}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {section.suggestions?.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-1">Suggestions:</p>
                        <ul className="space-y-1">
                          {section.suggestions.map((suggestion, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                              <Lightbulb className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                              {suggestion}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Keywords */}
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h4 className="font-semibold text-foreground mb-4">Keyword Analysis</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-red-600 mb-2">Missing Keywords</p>
                    <div className="flex flex-wrap gap-2">
                      {analysis.keywords.missing?.map((kw, i) => (
                        <span key={i} className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-yellow-600 mb-2">Weak Keywords</p>
                    <div className="flex flex-wrap gap-2">
                      {analysis.keywords.weak?.map((kw, i) => (
                        <span key={i} className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-sm">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-600 mb-2">Strong Keywords</p>
                    <div className="flex flex-wrap gap-2">
                      {analysis.keywords.strong?.map((kw, i) => (
                        <span key={i} className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Wins */}
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h4 className="font-semibold text-foreground mb-4">Quick Wins</h4>
                <ul className="space-y-2">
                  {analysis.quickWins?.map((win, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{win}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="bg-[#0066B2]/5 border border-[#0066B2]/20 rounded-xl p-6 text-center">
                <h4 className="font-semibold text-foreground mb-2">
                  Need help rewriting your About section?
                </h4>
                <p className="text-muted-foreground mb-4">
                  Use our Summary Generator to create a compelling About section based on this analysis.
                </p>
                <Link
                  href="/tools/linkedin-summary-generator"
                  className="inline-flex items-center gap-2 bg-[#0066B2] hover:bg-[#004D8A] text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Generate New Summary
                </Link>
              </div>
            </div>
          )}

          <HowItWorks steps={howItWorksSteps} />
          <RelatedTools currentTool="linkedin-profile-optimizer" />
        </section>
      </main>

      <Footer />
    </>
  );
}
