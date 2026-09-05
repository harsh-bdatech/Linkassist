"use client";

import { CheckCircle, AlertTriangle, Lightbulb, XCircle } from "lucide-react";

export default function PostAnalyzer({ analysis }) {
  if (!analysis) return null;

  const {
    characterCount,
    wordCount,
    hashtagCount,
    hashtags,
    readTime,
    score,
    suggestions,
    hasHook,
    hasQuestion,
    hasCTA,
  } = analysis;

  const scoreTone = (s) => {
    if (s >= 80) return { bg: "#E8F6EE", fg: "#1B7F4B" };
    if (s >= 60) return { bg: "#FFF6E3", fg: "#96650B" };
    if (s >= 40) return { bg: "#FFEFE4", fg: "#A8500F" };
    return { bg: "#FDECEC", fg: "#B3261E" };
  };

  const getSuggestionIcon = (type) => {
    switch (type) {
      case "error":
        return <XCircle className="w-4 h-4 shrink-0" style={{ color: "#B3261E" }} />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: "#96650B" }} />;
      case "tip":
        return <Lightbulb className="w-4 h-4 shrink-0" style={{ color: "#0A66C2" }} />;
      default:
        return <CheckCircle className="w-4 h-4 shrink-0" style={{ color: "#1B7F4B" }} />;
    }
  };

  const check = (ok, label, neutral = false) => (
    <span
      className="tv2-chip"
      style={
        ok
          ? { background: "#E8F6EE", color: "#1B7F4B" }
          : neutral
            ? { background: "#EDF6FF", color: "#525B66" }
            : { background: "#FDECEC", color: "#B3261E" }
      }
    >
      {ok ? "✓" : neutral ? "○" : "✗"} {label}
    </span>
  );

  const tone = scoreTone(score);

  return (
    <div className="tv2-panel">
      <div className="tv2-eyebrow">Analysis</div>
      <h3 className="tv2-title mt-2">Post score</h3>

      <div
        className="flex items-center gap-4 mt-5 pb-6"
        style={{ borderBottom: "1px solid rgba(15,20,26,0.08)" }}
      >
        <div
          style={{
            background: tone.bg,
            color: tone.fg,
            borderRadius: 16,
            padding: "12px 18px",
            font: "800 24px/1 var(--font-sans-brand), sans-serif",
            letterSpacing: "-0.02em",
          }}
        >
          {score}
          <span style={{ font: "600 13px/1 var(--font-sans-brand), sans-serif", opacity: 0.7 }}>/100</span>
        </div>
        <p className="tv2-sub flex-1">
          Optimization score, measured against LinkedIn best practices.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        <div className="tv2-stat">
          <div className="tv2-stat-v">{characterCount}</div>
          <div className="tv2-stat-l">Characters<br />(max 3000)</div>
        </div>
        <div className="tv2-stat">
          <div className="tv2-stat-v">{wordCount}</div>
          <div className="tv2-stat-l">Words</div>
        </div>
        <div className="tv2-stat">
          <div className="tv2-stat-v">{hashtagCount}</div>
          <div className="tv2-stat-l">Hashtags<br />(ideal: 3-5)</div>
        </div>
        <div className="tv2-stat">
          <div className="tv2-stat-v">{readTime}m</div>
          <div className="tv2-stat-l">Read time</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        {check(hasHook, "Strong hook")}
        {check(hasQuestion, "Has question", !hasQuestion)}
        {check(hasCTA, "Call-to-action", !hasCTA)}
      </div>

      {hashtags.length > 0 && (
        <div className="mt-6">
          <div className="tv2-label">Detected hashtags</div>
          <div className="flex flex-wrap gap-2">
            {hashtags.map((tag, i) => (
              <span key={i} className="tv2-chip">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="mt-6">
          <div className="tv2-label">Suggestions</div>
          <div className="space-y-2">
            {suggestions.map((suggestion, i) => (
              <div
                key={i}
                className="flex items-start gap-3"
                style={{
                  background: "#F8FBFF",
                  border: "1px solid rgba(15,20,26,0.06)",
                  borderRadius: 14,
                  padding: "12px 14px",
                }}
              >
                {getSuggestionIcon(suggestion.type)}
                <p style={{ font: "400 13.5px/1.5 var(--font-sans-brand), sans-serif", color: "#0F141A" }}>
                  {suggestion.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {suggestions.length === 0 && (
        <div
          className="flex items-center gap-3 mt-6"
          style={{ background: "#E8F6EE", borderRadius: 14, padding: "12px 14px" }}
        >
          <CheckCircle className="w-5 h-5" style={{ color: "#1B7F4B" }} />
          <p style={{ font: "500 13.5px/1.5 var(--font-sans-brand), sans-serif", color: "#1B7F4B" }}>
            Your post looks great. Ready to publish.
          </p>
        </div>
      )}
    </div>
  );
}
