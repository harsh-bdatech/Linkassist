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

  const active = variations[activeTab];

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid rgba(15,20,26,0.08)",
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "0 18px 50px -36px rgba(10,102,194,0.35)",
      }}
    >
      {/* Tabs */}
      <div className="flex" style={{ borderBottom: "1px solid rgba(15,20,26,0.08)" }}>
        {variations.map((variation, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className="flex-1"
            style={{
              padding: "16px 12px",
              border: 0,
              cursor: "pointer",
              background: activeTab === index ? "#F8FBFF" : "#fff",
              color: activeTab === index ? "#0A66C2" : "#525B66",
              borderBottom: activeTab === index ? "2px solid #0A66C2" : "2px solid transparent",
              font: "600 13px/1 var(--font-sans-brand), sans-serif",
              transition: "background .15s, color .15s",
            }}
          >
            {variation.style}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: 26 }}>
        <div className="flex items-center justify-between gap-4">
          <span style={{ font: "500 12.5px/1 var(--font-sans-brand), sans-serif", color: "#525B66" }}>
            {active.characterCount || active.text.length} characters
          </span>
          <button
            onClick={() => copyToClipboard(active.text, activeTab)}
            className="tv2-btn tv2-btn-primary"
            style={{ padding: "9px 16px", font: "600 12.5px/1 var(--font-sans-brand), sans-serif" }}
          >
            {copiedIndex === activeTab ? (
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
        </div>

        <div
          className="mt-4"
          style={{
            background: "#F8FBFF",
            border: "1px solid rgba(15,20,26,0.08)",
            borderRadius: 14,
            padding: "16px 18px",
          }}
        >
          <p
            className="whitespace-pre-wrap"
            style={{ font: "400 14.5px/1.65 var(--font-sans-brand), sans-serif", color: "#0F141A", textWrap: "pretty" }}
          >
            {active.text}
          </p>
        </div>

        <div className="flex items-center gap-2 mt-4">
          <span style={{ font: "600 12.5px/1 var(--font-sans-brand), sans-serif", color: "#0F141A" }}>Best for:</span>
          <span style={{ font: "400 12.5px/1.4 var(--font-sans-brand), sans-serif", color: "#525B66" }}>
            {active.bestFor}
          </span>
        </div>
      </div>

      {/* All Variations Grid (collapsed by default) */}
      <details style={{ borderTop: "1px solid rgba(15,20,26,0.08)" }}>
        <summary
          style={{
            padding: "14px 26px",
            cursor: "pointer",
            font: "600 12.5px/1 var(--font-sans-brand), sans-serif",
            color: "#0A66C2",
          }}
        >
          View all variations side by side
        </summary>
        <div className="grid md:grid-cols-3 gap-4" style={{ padding: "0 26px 26px" }}>
          {variations.map((variation, index) => (
            <div
              key={index}
              style={{
                background: "#F8FBFF",
                border: "1px solid rgba(15,20,26,0.08)",
                borderRadius: 14,
                padding: "16px 18px",
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 style={{ font: "700 13.5px/1.2 var(--font-sans-brand), sans-serif", color: "#0F141A" }}>
                  {variation.style}
                </h4>
                <button
                  onClick={() => copyToClipboard(variation.text, index)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 9999,
                    border: "1px solid rgba(15,20,26,0.10)",
                    background: "#fff",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {copiedIndex === index ? (
                    <Check className="w-3.5 h-3.5" style={{ color: "#0A66C2" }} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" style={{ color: "#525B66" }} />
                  )}
                </button>
              </div>
              <p
                className="line-clamp-6 whitespace-pre-wrap"
                style={{ font: "400 12.5px/1.55 var(--font-sans-brand), sans-serif", color: "#525B66" }}
              >
                {variation.text}
              </p>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
