"use client";

import { useState } from "react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";
import ToolsHero from "@/components/tools/ToolsHero";
import HowItWorks from "@/components/tools/HowItWorks";
import RelatedTools from "@/components/tools/RelatedTools";
import { Button } from "@/components/ui/button";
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
      <Navigation />

      <main className="min-h-screen bg-background">
        <ToolsHero
          badge="Free Forever"
          title="LinkedIn Post Formatter"
          description="Transform your text into perfectly formatted LinkedIn posts. Better readability means better engagement."
        />

        <section className="max-w-4xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Input */}
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
              <form onSubmit={formatPost} className="h-full flex flex-col">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Raw Post
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste your LinkedIn post here...&#10;&#10;The formatter will add proper line breaks, bullet points, and spacing for maximum readability."
                  className="flex-1 min-h-[250px] w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-[#0066B2] focus:border-transparent text-foreground placeholder:text-muted-foreground resize-none"
                  required
                  minLength={10}
                  maxLength={5000}
                  disabled={loading}
                />

                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg text-sm mt-4">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading || inputText.trim().length < 10}
                  className="w-full bg-linear-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70] text-white py-3 mt-4"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Formatting...
                    </>
                  ) : (
                    <>
                      <AlignLeft className="w-5 h-5" />
                      Format Post
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Output */}
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-foreground">
                  Formatted Post
                </label>
                {formattedText && (
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-1 text-sm text-[#0066B2] hover:text-[#004D8A] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied!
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

              <div className="min-h-[250px] w-full px-4 py-3 bg-muted/50 border border-input rounded-lg text-foreground">
                {formattedText ? (
                  <pre className="whitespace-pre-wrap font-sans text-sm">
                    {formattedText}
                  </pre>
                ) : (
                  <p className="text-muted-foreground text-sm">
                    Your formatted post will appear here...
                  </p>
                )}
              </div>

              {stats && (
                <div className="flex gap-4 mt-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <p className="text-lg font-semibold text-foreground">
                      {stats.characters}
                    </p>
                    <p className="text-xs text-muted-foreground">Characters</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-foreground">
                      {stats.words}
                    </p>
                    <p className="text-xs text-muted-foreground">Words</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-foreground">
                      {stats.readTime}
                    </p>
                    <p className="text-xs text-muted-foreground">Read Time</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <HowItWorks steps={howItWorksSteps} />

          <RelatedTools currentTool="linkedin-post-formatter" />
        </section>
      </main>

      <Footer />
    </>
  );
}
