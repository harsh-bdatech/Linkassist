"use client";

import { useState } from "react";
import NavV2 from "@/components/landingpage/NavV2";
import { FooterV2 } from "@/components/landingpage/SectionsD";
import ToolsHero from "@/components/tools/ToolsHero";
import SummaryVariations from "@/components/tools/SummaryVariations";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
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
            className="flex items-center justify-center"
            style={{
              width: 34,
              height: 34,
              borderRadius: 9999,
              background: step >= s ? "#0A66C2" : "#EDF6FF",
              color: step >= s ? "#fff" : "#525B66",
              font: "700 13px/1 var(--font-sans-brand), sans-serif",
              transition: "background .2s, color .2s",
            }}
          >
            {s}
          </div>
          {s < 3 && (
            <div
              style={{
                width: 48,
                height: 3,
                margin: "0 6px",
                borderRadius: 9999,
                background: step > s ? "#0A66C2" : "#EDF6FF",
                transition: "background .2s",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <>
      <NavV2 />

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
            <div className="tv2-panel animate-fadeIn">
              <div className="tv2-eyebrow">Step 1 of 3</div>
              <h2 className="tv2-title mt-2">Your background</h2>

              <div className="space-y-6 mt-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="tv2-label">Current role *</label>
                    <input
                      type="text"
                      name="currentRole"
                      value={formData.currentRole}
                      onChange={handleChange}
                      placeholder="e.g., Senior Product Manager"
                      className="tv2-input"
                    />
                  </div>
                  <div>
                    <label className="tv2-label">Company (optional)</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g., Google, Startup, Freelance"
                      className="tv2-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="tv2-label" style={{ marginBottom: 4 }}>Key achievements *</label>
                  <p className="tv2-sub mb-3" style={{ fontSize: 12.5 }}>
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
                          className="tv2-input flex-1"
                        />
                        {formData.achievements.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeAchievement(index)}
                            style={{
                              flexShrink: 0,
                              width: 38,
                              height: 38,
                              borderRadius: 9999,
                              border: "1px solid rgba(15,20,26,0.10)",
                              background: "#fff",
                              color: "#525B66",
                              cursor: "pointer",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                    {formData.achievements.length < 5 && (
                      <button
                        type="button"
                        onClick={addAchievement}
                        className="flex items-center gap-2"
                        style={{
                          background: "none",
                          border: 0,
                          cursor: "pointer",
                          font: "600 12.5px/1 var(--font-sans-brand), sans-serif",
                          color: "#0A66C2",
                        }}
                      >
                        <Plus className="w-4 h-4" />
                        Add another achievement
                      </button>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!canProceedStep1}
                  className="tv2-btn tv2-btn-primary w-full"
                >
                  Continue to step 2 →
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Goals & Value */}
          {step === 2 && (
            <div className="tv2-panel animate-fadeIn">
              <div className="tv2-eyebrow">Step 2 of 3</div>
              <h2 className="tv2-title mt-2">Your goals & value</h2>

              <div className="space-y-6 mt-6">
                <div>
                  <label className="tv2-label">Career goal *</label>
                  <textarea
                    name="careerGoal"
                    value={formData.careerGoal}
                    onChange={handleChange}
                    placeholder="What are you working towards? e.g., Building AI products that make healthcare accessible"
                    rows={3}
                    className="tv2-textarea"
                  />
                </div>

                <div>
                  <label className="tv2-label">Unique value proposition *</label>
                  <textarea
                    name="uniqueValue"
                    value={formData.uniqueValue}
                    onChange={handleChange}
                    placeholder="What makes you different? e.g., I combine engineering expertise with design thinking to ship products 2x faster"
                    rows={3}
                    className="tv2-textarea"
                  />
                </div>

                <div>
                  <label className="tv2-label">Target audience (optional)</label>
                  <input
                    type="text"
                    name="targetAudience"
                    value={formData.targetAudience}
                    onChange={handleChange}
                    placeholder="e.g., Startup founders, Tech recruiters, Product teams"
                    className="tv2-input"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="tv2-btn tv2-btn-ghost flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!canProceedStep2}
                    className="tv2-btn tv2-btn-primary flex-1"
                  >
                    Continue to step 3 →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Style Preferences */}
          {step === 3 && (
            <div className="tv2-panel animate-fadeIn">
              <div className="tv2-eyebrow">Step 3 of 3</div>
              <h2 className="tv2-title mt-2">Style preferences</h2>

              <div className="space-y-6 mt-6">
                <div>
                  <label className="tv2-label">Preferred tone</label>
                  <div className="grid gap-3">
                    {tones.map((tone) => {
                      const active = formData.tone === tone.value;
                      return (
                        <button
                          key={tone.value}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, tone: tone.value }))}
                          style={{
                            textAlign: "left",
                            padding: "16px 18px",
                            borderRadius: 14,
                            cursor: "pointer",
                            background: active ? "#E5F1FB" : "#fff",
                            border: active
                              ? "1px solid rgba(10,102,194,0.45)"
                              : "1px solid rgba(15,20,26,0.10)",
                            transition: "background .15s, border-color .15s",
                          }}
                        >
                          <span
                            style={{
                              font: "600 14px/1.3 var(--font-sans-brand), sans-serif",
                              color: active ? "#003060" : "#0F141A",
                            }}
                          >
                            {tone.label}
                          </span>
                          <span
                            style={{
                              font: "400 13px/1.4 var(--font-sans-brand), sans-serif",
                              color: "#525B66",
                              marginLeft: 8,
                            }}
                          >
                            — {tone.description}
                          </span>
                        </button>
                      );
                    })}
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
                    style={{ width: 16, height: 16, accentColor: "#0A66C2" }}
                  />
                  <label
                    htmlFor="includeCallToAction"
                    style={{ font: "400 13.5px/1.4 var(--font-sans-brand), sans-serif", color: "#0F141A" }}
                  >
                    Include a call-to-action (e.g., &quot;Let&apos;s connect!&quot;)
                  </label>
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

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="tv2-btn tv2-btn-ghost flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={generateSummary}
                    disabled={!canProceedStep3 || loading}
                    className="tv2-btn tv2-btn-primary flex-1"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <FileText className="w-4 h-4" />
                        Generate summaries
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Results */}
          {step === 4 && variations && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <div className="tv2-eyebrow">Ready</div>
                  <h2 className="tv2-title mt-2">Your LinkedIn summaries</h2>
                </div>
                <button
                  onClick={() => {
                    setStep(1);
                    setVariations(null);
                  }}
                  className="tv2-btn tv2-btn-ghost"
                  style={{ padding: "9px 16px", font: "600 12.5px/1 var(--font-sans-brand), sans-serif" }}
                >
                  Start over
                </button>
              </div>

              <SummaryVariations variations={variations} />
            </div>
          )}

          {step < 4 && <HowItWorks steps={howItWorksSteps} />}
          <RelatedTools currentTool="linkedin-summary-generator" />
        </section>
      </main>

      <FooterV2 />
    </>
  );
}
