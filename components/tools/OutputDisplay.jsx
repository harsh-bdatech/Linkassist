"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function OutputDisplay({ items, title = "Results" }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = async (text, index) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="tv2-panel">
      <div className="tv2-eyebrow">{items.length} option{items.length === 1 ? "" : "s"}</div>
      <h3 className="tv2-title mt-2">{title}</h3>

      <div className="space-y-3 mt-5">
        {items.map((item, index) => (
          <div
            key={index}
            className="group"
            style={{
              background: "#F8FBFF",
              border: "1px solid rgba(15,20,26,0.08)",
              borderRadius: 14,
              padding: "14px 16px",
              transition: "border-color .2s, background .2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(10,102,194,0.32)";
              e.currentTarget.style.background = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(15,20,26,0.08)";
              e.currentTarget.style.background = "#F8FBFF";
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <p
                className="flex-1 whitespace-pre-wrap"
                style={{ font: "400 14.5px/1.6 var(--font-sans-brand), sans-serif", color: "#0F141A", textWrap: "pretty" }}
              >
                {item}
              </p>

              <button
                onClick={() => copyToClipboard(item, index)}
                title="Copy to clipboard"
                style={{
                  flexShrink: 0,
                  width: 32,
                  height: 32,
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
                  <Check className="w-4 h-4" style={{ color: "#0A66C2" }} />
                ) : (
                  <Copy className="w-4 h-4" style={{ color: "#525B66" }} />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
