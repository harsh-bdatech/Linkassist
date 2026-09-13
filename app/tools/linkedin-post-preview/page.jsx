"use client";

import { useState, useEffect } from "react";
import NavV2 from "@/components/landingpage/NavV2";
import { FooterV2 } from "@/components/landingpage/SectionsD";
import ToolsHero from "@/components/tools/ToolsHero";
import PostPreviewCard from "@/components/tools/PostPreviewCard";
import PostAnalyzer from "@/components/tools/PostAnalyzer";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
import { Monitor, Smartphone } from "lucide-react";

export default function PostPreviewPage() {
  const [postText, setPostText] = useState("");
  const [userName, setUserName] = useState("LinkAssist");
  const [userHeadline, setUserHeadline] = useState("linkassist.ai");
  const [viewMode, setViewMode] = useState("desktop");
  const [analysis, setAnalysis] = useState(null);

  // Debounced analysis
  useEffect(() => {
    if (!postText.trim()) {
      setAnalysis(null);
      return;
    }

    const timer = setTimeout(() => {
      // Client-side analysis
      const lines = postText.split("\n");
      const firstLine = lines[0] || "";
      const hashtagMatches = postText.match(/#\w+/g) || [];
      const emojiMatches = postText.match(/[\u{1F300}-\u{1F9FF}]/gu) || [];
      const words = postText.split(/\s+/).filter((w) => w.length > 0);

      const suggestions = [];
      let score = 100;

      if (postText.length < 100) {
        suggestions.push({
          type: "warning",
          message: "Post is very short. Aim for at least 150 characters for better engagement.",
        });
        score -= 15;
      } else if (postText.length > 3000) {
        suggestions.push({
          type: "error",
          message: "Post exceeds LinkedIn's 3000 character limit.",
        });
        score -= 30;
      }

      if (firstLine.length > 150) {
        suggestions.push({
          type: "warning",
          message: "First line is too long. Keep hooks under 150 characters for mobile visibility.",
        });
        score -= 10;
      } else if (firstLine.length < 20 && postText.length > 100) {
        suggestions.push({
          type: "tip",
          message: "Consider a stronger opening hook to grab attention.",
        });
        score -= 5;
      }

      if (postText.length > 200 && lines.length < 3) {
        suggestions.push({
          type: "warning",
          message: "Add line breaks to improve readability. Walls of text get skipped.",
        });
        score -= 15;
      }

      if (hashtagMatches.length === 0 && postText.length > 100) {
        suggestions.push({
          type: "tip",
          message: "Add 2-5 relevant hashtags to increase discoverability.",
        });
        score -= 5;
      } else if (hashtagMatches.length > 5) {
        suggestions.push({
          type: "warning",
          message: "Too many hashtags. Stick to 3-5 for best results.",
        });
        score -= 10;
      }

      const hasQuestion = /\?/.test(postText);
      const hasCTA = /\b(comment|share|follow|connect|dm|message|thoughts\?|repost|subscribe|check out|try|let me know|drop|tag|click|learn more|read more|discover|sign up|register|join|get started|download|book|schedule|contact|reach out|visit|save|like|help)\b/i.test(postText);

      if (!hasQuestion && !hasCTA && postText.length > 200) {
        suggestions.push({
          type: "tip",
          message: "Consider adding a question or call-to-action to boost engagement.",
        });
        score -= 5;
      }

      setAnalysis({
        characterCount: postText.length,
        wordCount: words.length,
        lineCount: lines.length,
        hashtagCount: hashtagMatches.length,
        hashtags: hashtagMatches,
        emojiCount: emojiMatches.length,
        readTime: Math.ceil(words.length / 200) || 1,
        visibleLines: lines.slice(0, 3),
        truncated: lines.length > 3 || lines.slice(0, 3).join("\n").length > 210,
        score: Math.max(0, Math.min(100, score)),
        suggestions,
        hasHook: firstLine.length >= 20 && firstLine.length <= 150,
        hasQuestion,
        hasCTA,
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [postText]);

  const howItWorksSteps = [
    { step: 1, title: "Write Your Post", description: "Type or paste your content" },
    { step: 2, title: "Preview & Analyze", description: "See exactly how it looks" },
    { step: 3, title: "Optimize & Publish", description: "Apply suggestions and post" },
  ];

  return (
    <>
      <NavV2 />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="Unlimited & Free"
          title="LinkedIn Post Preview"
          description="See exactly how your post will look on LinkedIn before publishing. Get real-time formatting feedback and optimization tips."
        />

        <section className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Input Section */}
            <div className="space-y-6">
              <div className="tv2-panel">
                <div className="tv2-eyebrow">Compose</div>
                <h3 className="tv2-title mt-2">Your post</h3>

                <textarea
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  placeholder={"Write or paste your LinkedIn post here...\n\nTips for a great post:\n• Start with a hook that grabs attention\n• Use short paragraphs and line breaks\n• Include 2-5 relevant hashtags\n• End with a question or call-to-action"}
                  rows={12}
                  className="tv2-textarea mt-5"
                  maxLength={3000}
                />

                <div className="flex items-center justify-between mt-3">
                  <span
                    style={{
                      font: "500 12.5px/1 var(--font-sans-brand), sans-serif",
                      color: postText.length > 3000 ? "#B3261E" : "#525B66",
                    }}
                  >
                    {postText.length}/3000 characters
                  </span>
                  {postText.length > 0 && (
                    <button
                      onClick={() => setPostText("")}
                      style={{
                        background: "none",
                        border: 0,
                        cursor: "pointer",
                        font: "600 12.5px/1 var(--font-sans-brand), sans-serif",
                        color: "#0A66C2",
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Profile Customization */}
              <div className="tv2-panel">
                <div className="tv2-eyebrow">Optional</div>
                <h3 className="tv2-title mt-2">Preview profile</h3>
                <div className="grid md:grid-cols-2 gap-4 mt-5">
                  <div>
                    <label className="tv2-label">Your name</label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="LinkAssist"
                      className="tv2-input"
                    />
                  </div>
                  <div>
                    <label className="tv2-label">Your headline</label>
                    <input
                      type="text"
                      value={userHeadline}
                      onChange={(e) => setUserHeadline(e.target.value)}
                      placeholder="linkassist.ai"
                      className="tv2-input"
                    />
                  </div>
                </div>
              </div>

              {/* Analysis */}
              <PostAnalyzer analysis={analysis} />
            </div>

            {/* Preview Section */}
            <div className="space-y-6">
              <div className="tv2-panel-soft">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <div className="tv2-eyebrow">Live preview</div>
                    <h3 className="tv2-title mt-2">As it lands on the feed</h3>
                  </div>
                  <div className="tv2-seg">
                    <button
                      onClick={() => setViewMode("desktop")}
                      className="tv2-seg-item"
                      data-active={viewMode === "desktop"}
                    >
                      <Monitor className="w-4 h-4" />
                      Desktop
                    </button>
                    <button
                      onClick={() => setViewMode("mobile")}
                      className="tv2-seg-item"
                      data-active={viewMode === "mobile"}
                    >
                      <Smartphone className="w-4 h-4" />
                      Mobile
                    </button>
                  </div>
                </div>

                <div className="mt-6">
                  {postText.trim() ? (
                    <PostPreviewCard
                      text={postText}
                      userName={userName}
                      userHeadline={userHeadline}
                      viewMode={viewMode}
                    />
                  ) : (
                    <div
                      className="text-center"
                      style={{
                        background: "#fff",
                        border: "1px dashed rgba(15,20,26,0.18)",
                        borderRadius: 16,
                        padding: "64px 24px",
                      }}
                    >
                      <p style={{ font: "600 15px/1.3 var(--font-sans-brand), sans-serif", color: "#0F141A" }}>
                        Start typing to see your preview
                      </p>
                      <p className="tv2-sub mt-2">Your post will appear here as you type.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Tips */}
              <div className="tv2-panel">
                <div className="tv2-eyebrow">Cheat sheet</div>
                <h3 className="tv2-title mt-2">LinkedIn post best practices</h3>
                <ul className="space-y-3 mt-5" style={{ listStyle: "none", padding: 0 }}>
                  {[
                    ["Hook in first line", "Only 3 lines show before “see more”"],
                    ["Use white space", "Short paragraphs, 1-3 lines each"],
                    ["3-5 hashtags", "Place at the end, mix popular + niche"],
                    ["End with CTA", "Ask a question to drive comments"],
                    ["Optimal length", "150-300 words for best engagement"],
                  ].map(([label, detail], i) => (
                    <li key={label} className="flex items-start gap-3">
                      <span
                        style={{
                          flexShrink: 0,
                          width: 22,
                          height: 22,
                          borderRadius: 9999,
                          background: "#E5F1FB",
                          color: "#003060",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          font: "700 11px/1 var(--font-sans-brand), sans-serif",
                        }}
                      >
                        {i + 1}
                      </span>
                      <span style={{ font: "400 13.5px/1.5 var(--font-sans-brand), sans-serif", color: "#525B66" }}>
                        <strong style={{ color: "#0F141A", fontWeight: 600 }}>{label}</strong> - {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <HowItWorks steps={howItWorksSteps} />
          <RelatedTools currentTool="linkedin-post-preview" />
        </section>
      </main>

      <FooterV2 />
    </>
  );
}
