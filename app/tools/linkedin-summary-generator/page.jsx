"use client";

import { useState } from "react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
import ToolsHero from "@/components/tools/ToolsHero";
import SummaryVariations from "@/components/tools/SummaryVariations";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
import { Button } from "@/components/ui/button";
import { FileText, Loader2, Plus, X } from "lucide-react";

const tones = [
  { value: "professional", label: "Professional", description: "Formal, achievement-focused" },
  { value: "conversational", label: "Conversational", description: "Relatable, first-person" },
  { value: "bold", label: "Bold", description: "Story-driven, memorable" },
];

export default function SummaryGeneratorPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    currentRole: "",
    company: "",
    achievements: ["", "", ""],
    careerGoal: "",
    uniqueValue: "",
    targetAudience: "",
    tone: "professional",
    includeCallToAction: true,
  });
  const [variations, setVariations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAchievementChange = (index, value) => {
    setFormData((prev) => {
      const newAchievements = [...prev.achievements];
      newAchievements[index] = value;
      return { ...prev, achievements: newAchievements };
    });
  };

  const addAchievement = () => {
    if (formData.achievements.length < 5) {
      setFormData((prev) => ({
        ...prev,
        achievements: [...prev.achievements, ""],
      }));
    }
  };

  const removeAchievement = (index) => {
    if (formData.achievements.length > 1) {
      setFormData((prev) => ({
        ...prev,
        achievements: prev.achievements.filter((_, i) => i !== index),
      }));
    }
  };

  const generateSummary = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/tools/generate-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          achievements: formData.achievements.filter((a) => a.trim()),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error);
        return;
      }

      setVariations(data.variations);
      setStep(4);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const canProceedStep1 = formData.currentRole.trim() && formData.achievements.some((a) => a.trim());
  const canProceedStep2 = formData.careerGoal.trim() && formData.uniqueValue.trim();
  const canProceedStep3 = formData.tone;

  const howItWorksSteps = [
    { step: 1, title: "Share Your Background", description: "Tell us about your role and achievements" },
    { step: 2, title: "Define Your Goals", description: "Describe what makes you unique" },
    { step: 3, title: "Get 3 Variations", description: "Choose your favorite and copy" },
  ];

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-2 mb-8">
      {[1, 2, 3].map((s) => (
        <div key={s} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= s
                ? "bg-[#0066B2] text-white"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {s}
          </div>
          {s < 3 && (
            <div
              className={`w-12 h-1 mx-1 rounded ${
                step > s ? "bg-[#0066B2]" : "bg-muted"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="AI-Powered Writing"
          title="LinkedIn Summary Generator"
          description="Create a compelling About section that showcases your unique value and attracts your ideal audience."
        />

        <section className="max-w-3xl mx-auto px-4 py-12">
          {step < 4 && renderStepIndicator()}

          {/* Step 1: Background */}
          {step === 1 && (
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm animate-fadeIn">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Step 1: Your Background
              </h2>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Current Role *
                    </label>
                    <input
                      type="text"
                      name="currentRole"
                      value={formData.currentRole}
                      onChange={handleChange}
                      placeholder="e.g., Senior Product Manager"
                      className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g., Google, Startup, Freelance"
                      className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Key Achievements *
                  </label>
                  <p className="text-xs text-muted-foreground mb-3">
                    Add 1-5 achievements that showcase your impact
                  </p>
                  <div className="space-y-3">
                    {formData.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={achievement}
                          onChange={(e) => handleAchievementChange(index, e.target.value)}
                          placeholder={`Achievement ${index + 1}: e.g., Increased revenue by 40%`}
                          className="flex-1 px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                        />
                        {formData.achievements.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeAchievement(index)}
                            className="p-2 text-muted-foreground hover:text-destructive rounded-lg hover:bg-muted"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    ))}
                    {formData.achievements.length < 5 && (
                      <button
                        type="button"
                        onClick={addAchievement}
                        className="flex items-center gap-2 text-sm text-[#0066B2] hover:text-[#004D8A] font-medium"
                      >
                        <Plus className="w-4 h-4" />
                        Add another achievement
                      </button>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => setStep(2)}
                  disabled={!canProceedStep1}
                  className="w-full bg-linear-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70] text-white py-3"
                  size="lg"
                >
                  Continue to Step 2
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Goals & Value */}
          {step === 2 && (
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm animate-fadeIn">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Step 2: Your Goals & Value
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Career Goal *
                  </label>
                  <textarea
                    name="careerGoal"
                    value={formData.careerGoal}
                    onChange={handleChange}
                    placeholder="What are you working towards? e.g., Building AI products that make healthcare accessible"
                    rows={3}
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Unique Value Proposition *
                  </label>
                  <textarea
                    name="uniqueValue"
                    value={formData.uniqueValue}
                    onChange={handleChange}
                    placeholder="What makes you different? e.g., I combine engineering expertise with design thinking to ship products 2x faster"
                    rows={3}
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground resize-none"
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
                    placeholder="e.g., Startup founders, Tech recruiters, Product teams"
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="flex-1"
                    size="lg"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    disabled={!canProceedStep2}
                    className="flex-1 bg-linear-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70] text-white"
                    size="lg"
                  >
                    Continue to Step 3
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Style Preferences */}
          {step === 3 && (
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm animate-fadeIn">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Step 3: Style Preferences
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Preferred Tone
                  </label>
                  <div className="grid gap-3">
                    {tones.map((tone) => (
                      <button
                        key={tone.value}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, tone: tone.value }))}
                        className={`p-4 text-left border rounded-lg transition-all ${
                          formData.tone === tone.value
                            ? "border-[#0066B2] bg-[#0066B2]/10"
                            : "border-input hover:border-muted-foreground"
                        }`}
                      >
                        <span className="font-medium text-foreground">{tone.label}</span>
                        <span className="text-sm text-muted-foreground ml-2">
                          — {tone.description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="includeCallToAction"
                    checked={formData.includeCallToAction}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, includeCallToAction: e.target.checked }))
                    }
                    className="w-4 h-4 rounded border-input text-[#0066B2] focus:ring-[#0066B2]"
                  />
                  <label htmlFor="includeCallToAction" className="text-sm text-foreground">
                    Include a call-to-action (e.g., &quot;Let&apos;s connect!&quot;)
                  </label>
                </div>

                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    onClick={() => setStep(2)}
                    variant="outline"
                    className="flex-1"
                    size="lg"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={generateSummary}
                    disabled={!canProceedStep3 || loading}
                    className="flex-1 bg-linear-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70] text-white"
                    size="lg"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <FileText className="w-5 h-5" />
                        Generate Summaries
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Results */}
          {step === 4 && variations && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-foreground">
                  Your LinkedIn Summaries
                </h2>
                <Button
                  onClick={() => {
                    setStep(1);
                    setVariations(null);
                  }}
                  variant="outline"
                  size="sm"
                >
                  Start Over
                </Button>
              </div>

              <SummaryVariations variations={variations} />
            </div>
          )}

          {step < 4 && <HowItWorks steps={howItWorksSteps} />}
          <RelatedTools currentTool="linkedin-summary-generator" />
        </section>
      </main>

      <Footer />
    </>
  );
}
