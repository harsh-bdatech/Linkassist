"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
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
      <Navigation />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="Unlimited & Free"
          title="LinkedIn Post Preview"
          description="See exactly how your post will look on LinkedIn before publishing. Get real-time formatting feedback and optimization tips."
        />

        <section className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Your Post
                </h3>

                <textarea
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  placeholder={"Write or paste your LinkedIn post here...\n\nTips for a great post:\n• Start with a hook that grabs attention\n• Use short paragraphs and line breaks\n• Include 2-5 relevant hashtags\n• End with a question or call-to-action"}
                  rows={12}
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground resize-none"
                  maxLength={3000}
                />

                <div className="flex items-center justify-between mt-2 text-sm">
                  <span className={`${postText.length > 3000 ? "text-destructive" : "text-muted-foreground"}`}>
                    {postText.length}/3000 characters
                  </span>
                  {postText.length > 0 && (
                    <button
                      onClick={() => setPostText("")}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Profile Customization */}
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Preview Profile (Optional)
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="LinkAssist"
                      className="w-full px-3 py-2 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Your Headline
                    </label>
                    <input
                      type="text"
                      value={userHeadline}
                      onChange={(e) => setUserHeadline(e.target.value)}
                      placeholder="linkassist.ai"
                      className="w-full px-3 py-2 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground"
                    />
                  </div>
                </div>
              </div>

              {/* Analysis */}
              <PostAnalyzer analysis={analysis} />
            </div>

            {/* Preview Section */}
            <div className="space-y-6">
              <div className="bg-muted/30 border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-foreground">
                    Live Preview
                  </h3>
                  <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("desktop")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === "desktop"
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      <Monitor className="w-4 h-4" />
                      Desktop
                    </button>
                    <button
                      onClick={() => setViewMode("mobile")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === "mobile"
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      <Smartphone className="w-4 h-4" />
                      Mobile
                    </button>
                  </div>
                </div>

                {postText.trim() ? (
                  <PostPreviewCard
                    text={postText}
                    userName={userName}
                    userHeadline={userHeadline}
                    viewMode={viewMode}
                  />
                ) : (
                  <div className="text-center py-16 text-muted-foreground">
                    <p className="text-lg mb-2">Start typing to see your preview</p>
                    <p className="text-sm">Your post will appear here as you type</p>
                  </div>
                )}
              </div>

              {/* Quick Tips */}
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  LinkedIn Post Best Practices
                </h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0066B2] font-bold">1.</span>
                    <span><strong className="text-foreground">Hook in first line</strong> — Only 3 lines show before &quot;see more&quot;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0066B2] font-bold">2.</span>
                    <span><strong className="text-foreground">Use white space</strong> — Short paragraphs, 1-3 lines each</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0066B2] font-bold">3.</span>
                    <span><strong className="text-foreground">3-5 hashtags</strong> — Place at the end, mix popular + niche</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0066B2] font-bold">4.</span>
                    <span><strong className="text-foreground">End with CTA</strong> — Ask a question to drive comments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0066B2] font-bold">5.</span>
                    <span><strong className="text-foreground">Optimal length</strong> — 150-300 words for best engagement</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <HowItWorks steps={howItWorksSteps} />
          <RelatedTools currentTool="linkedin-post-preview" />
        </section>
      </main>

      <Footer />
    </>
  );
}
