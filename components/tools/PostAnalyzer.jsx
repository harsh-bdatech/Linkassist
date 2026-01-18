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

  const getScoreColor = (s) => {
    if (s >= 80) return "text-green-600 bg-green-50";
    if (s >= 60) return "text-yellow-600 bg-yellow-50";
    if (s >= 40) return "text-orange-600 bg-orange-50";
    return "text-red-600 bg-red-50";
  };

  const getSuggestionIcon = (type) => {
    switch (type) {
      case "error":
        return <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0" />;
      case "tip":
        return <Lightbulb className="w-4 h-4 text-blue-500 flex-shrink-0" />;
      default:
        return <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />;
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-foreground mb-4">Post Analysis</h3>

      {/* Score */}
      <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
        <div className={`text-2xl font-bold px-4 py-2 rounded-lg ${getScoreColor(score)}`}>
          {score}/100
        </div>
        <div className="text-sm text-muted-foreground">
          Post optimization score based on LinkedIn best practices
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <p className="text-2xl font-semibold text-foreground">{characterCount}</p>
          <p className="text-xs text-muted-foreground">Characters</p>
          <p className="text-xs text-muted-foreground">(max 3000)</p>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <p className="text-2xl font-semibold text-foreground">{wordCount}</p>
          <p className="text-xs text-muted-foreground">Words</p>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <p className="text-2xl font-semibold text-foreground">{hashtagCount}</p>
          <p className="text-xs text-muted-foreground">Hashtags</p>
          <p className="text-xs text-muted-foreground">(ideal: 3-5)</p>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <p className="text-2xl font-semibold text-foreground">{readTime}m</p>
          <p className="text-xs text-muted-foreground">Read Time</p>
        </div>
      </div>

      {/* Quick Checks */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className={`px-3 py-1 rounded-full text-sm ${hasHook ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {hasHook ? "✓" : "✗"} Strong Hook
        </span>
        <span className={`px-3 py-1 rounded-full text-sm ${hasQuestion ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`}>
          {hasQuestion ? "✓" : "○"} Has Question
        </span>
        <span className={`px-3 py-1 rounded-full text-sm ${hasCTA ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`}>
          {hasCTA ? "✓" : "○"} Call-to-Action
        </span>
      </div>

      {/* Hashtags */}
      {hashtags.length > 0 && (
        <div className="mb-6">
          <p className="text-sm font-medium text-foreground mb-2">Detected Hashtags:</p>
          <div className="flex flex-wrap gap-2">
            {hashtags.map((tag, i) => (
              <span key={i} className="px-2 py-1 bg-[#0066B2]/10 text-[#0066B2] rounded text-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div>
          <p className="text-sm font-medium text-foreground mb-3">Suggestions:</p>
          <div className="space-y-2">
            {suggestions.map((suggestion, i) => (
              <div
                key={i}
                className="flex items-start gap-2 p-3 bg-muted/50 rounded-lg"
              >
                {getSuggestionIcon(suggestion.type)}
                <p className="text-sm text-foreground">{suggestion.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {suggestions.length === 0 && (
        <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <p className="text-sm text-green-700 dark:text-green-400">
            Your post looks great! Ready to publish.
          </p>
        </div>
      )}
    </div>
  );
}
