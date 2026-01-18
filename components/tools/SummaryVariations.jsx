"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function SummaryVariations({ variations }) {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  const copyToClipboard = async (text, index) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (!variations || variations.length === 0) return null;

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-border">
        {variations.map((variation, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === index
                ? "text-[#0066B2] border-b-2 border-[#0066B2] bg-[#0066B2]/5"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            {variation.style}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {variations[activeTab].characterCount || variations[activeTab].text.length} characters
          </span>
          <button
            onClick={() => copyToClipboard(variations[activeTab].text, activeTab)}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#0066B2] hover:bg-[#004D8A] text-white rounded-lg text-sm font-medium transition-colors"
          >
            {copiedIndex === activeTab ? (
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
        </div>

        <div className="bg-muted/50 border border-border rounded-lg p-4 mb-4">
          <p className="whitespace-pre-wrap text-foreground leading-relaxed">
            {variations[activeTab].text}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-foreground">Best for:</span>
          <span className="text-muted-foreground">{variations[activeTab].bestFor}</span>
        </div>
      </div>

      {/* All Variations Grid (collapsed by default) */}
      <details className="border-t border-border">
        <summary className="px-6 py-3 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer hover:bg-muted/50">
          View all variations side by side
        </summary>
        <div className="p-6 pt-0 grid md:grid-cols-3 gap-4">
          {variations.map((variation, index) => (
            <div
              key={index}
              className="bg-muted/30 border border-border rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-foreground">{variation.style}</h4>
                <button
                  onClick={() => copyToClipboard(variation.text, index)}
                  className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                >
                  {copiedIndex === index ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-6 whitespace-pre-wrap">
                {variation.text}
              </p>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
