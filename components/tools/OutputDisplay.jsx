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
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-foreground mb-4">{title}</h3>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-muted/50 border border-border rounded-lg p-4 group hover:border-[#0066B2]/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-foreground flex-1 whitespace-pre-wrap">{item}</p>

              <button
                onClick={() => copyToClipboard(item, index)}
                className="flex-shrink-0 p-2 hover:bg-background rounded-lg transition-colors"
                title="Copy to clipboard"
              >
                {copiedIndex === index ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground group-hover:text-[#0066B2]" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
