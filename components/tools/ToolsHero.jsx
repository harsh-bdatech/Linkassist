"use client";

import { V2 } from "@/components/landingpage/Tokens";

export default function ToolsHero({ title, description, badge }) {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: V2.cream, paddingTop: 120, paddingBottom: 64 }}
    >
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute", top: -120, right: -80, width: 520, height: 520,
            background: "radial-gradient(closest-side, rgba(10,102,194,0.18), transparent 70%)",
            filter: "blur(8px)",
          }}
        />
        <div
          style={{
            position: "absolute", bottom: -160, left: -80, width: 420, height: 420,
            background: "radial-gradient(closest-side, rgba(10,102,194,0.12), transparent 70%)",
            filter: "blur(8px)",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        {badge && (
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 14px", borderRadius: 9999,
              background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
              font: "500 12.5px/1 var(--font-sans-brand)", color: "#525B66",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral }} />
            {badge}
          </div>
        )}

        <h1
          style={{
            marginTop: 22,
            font: "800 clamp(2.2rem, 5vw, 3.6rem)/1.05 var(--font-sans-brand)",
            color: V2.ink, letterSpacing: "-0.03em", textWrap: "balance",
          }}
        >
          {title}
        </h1>

        {description && (
          <p
            style={{
              marginTop: 16, maxWidth: 640, marginLeft: "auto", marginRight: "auto",
              font: "400 17px/1.55 var(--font-sans-brand)", color: "#525B66", textWrap: "pretty",
            }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
