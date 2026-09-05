"use client";

import { useState } from "react";
import NavV2 from "@/components/landingpage/NavV2";
import { FooterV2 } from "@/components/landingpage/SectionsD";
import ToolsHero from "@/components/tools/ToolsHero";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
import { AlignLeft, Loader2, Copy, Check } from "lucide-react";

export default function PostFormatterPage() {
  const [inputText, setInputText] = useState("");
  const [formattedText, setFormattedText] = useState("");
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const formatPost = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/tools/format-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error);
        return;
      }

      setFormattedText(data.formatted);
      setStats(data.stats);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(formattedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const howItWorksSteps = [
    {
      step: 1,
      title: "Paste Your Text",
      description: "Drop in your raw LinkedIn post",
    },
    {
      step: 2,
      title: "Auto-Format",
      description: "We optimize spacing and structure",
    },
    {
      step: 3,
      title: "Copy & Publish",
      description: "Ready for LinkedIn in one click",
    },
  ];

  return (
    <>
      <NavV2 />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="Free Forever"
          title="LinkedIn Post Formatter"
          description="Transform your text into perfectly formatted LinkedIn posts. Better readability means better engagement."
        />

        <section className="max-w-4xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Input */}
            <div className="tv2-panel">
              <div className="tv2-eyebrow">Before</div>
              <h3 className="tv2-title mt-2">Your raw post</h3>

              <form onSubmit={formatPost} className="h-full flex flex-col mt-5">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste your LinkedIn post here...&#10;&#10;The formatter will add proper line breaks, bullet points, and spacing for maximum readability."
                  className="tv2-textarea flex-1 min-h-[250px]"
                  required
                  minLength={10}
                  maxLength={5000}
                  disabled={loading}
                />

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
                  disabled={loading || inputText.trim().length < 10}
                  className="tv2-btn tv2-btn-primary w-full mt-4"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Formatting...
                    </>
                  ) : (
                    <>
                      <AlignLeft className="w-4 h-4" />
                      Format post
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Output */}
            <div className="tv2-panel">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="tv2-eyebrow">After</div>
                  <h3 className="tv2-title mt-2">Formatted post</h3>
                </div>
                {formattedText && (
                  <button
                    onClick={copyToClipboard}
                    className="tv2-btn tv2-btn-ghost"
                    style={{ padding: "8px 14px", font: "600 12.5px/1 var(--font-sans-brand), sans-serif" }}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </button>
                )}
              </div>

              <div
                className="min-h-[250px] mt-5"
                style={{
                  background: "#F8FBFF",
                  border: formattedText
                    ? "1px solid rgba(15,20,26,0.08)"
                    : "1px dashed rgba(15,20,26,0.18)",
                  borderRadius: 14,
                  padding: "14px 16px",
                }}
              >
                {formattedText ? (
                  <pre
                    className="whitespace-pre-wrap"
                    style={{ font: "400 14px/1.6 var(--font-sans-brand), sans-serif", color: "#0F141A" }}
                  >
                    {formattedText}
                  </pre>
                ) : (
                  <p className="tv2-sub">Your formatted post will appear here...</p>
                )}
              </div>

              {stats && (
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="tv2-stat">
                    <div className="tv2-stat-v">{stats.characters}</div>
                    <div className="tv2-stat-l">Characters</div>
                  </div>
                  <div className="tv2-stat">
                    <div className="tv2-stat-v">{stats.words}</div>
                    <div className="tv2-stat-l">Words</div>
                  </div>
                  <div className="tv2-stat">
                    <div className="tv2-stat-v">{stats.readTime}</div>
                    <div className="tv2-stat-l">Read time</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <HowItWorks steps={howItWorksSteps} />

          <RelatedTools currentTool="linkedin-post-formatter" />
        </section>
      </main>

      <FooterV2 />
    </>
  );
}
