"use client";

import NavV2 from "./NavV2";
import { FooterV2 } from "./SectionsD";
import { V2 } from "./Tokens";

export default function MarketingShell({ children, label }) {
  return (
    <div
      data-screen-label={label}
      style={{ minHeight: "100vh", background: V2.cream, color: V2.ink }}
    >
      <NavV2 />
      {children}
      <FooterV2 />
    </div>
  );
}

export function PageHero({ eyebrow, title, accent, sub }) {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: V2.cream, paddingTop: 120, paddingBottom: 64 }}
    >
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 520,
            height: 520,
            background: "radial-gradient(closest-side, rgba(0,102,178,0.18), transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -160,
            left: -80,
            width: 420,
            height: 420,
            background: "radial-gradient(closest-side, rgba(10,102,194,0.12), transparent 70%)",
          }}
        />
      </div>
      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-10">
        {eyebrow && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 9999,
              background: "#fff",
              border: "1px solid rgba(15,20,26,0.08)",
              font: "500 12.5px/1 Geist",
              color: "#525B66",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral }} />
            {eyebrow}
          </div>
        )}
        <h1
          style={{
            marginTop: 22,
            font: "800 clamp(2.4rem, 5.5vw, 4.2rem)/0.98 Geist",
            maxWidth: 920,
            color: V2.ink,
            letterSpacing: "-0.035em",
            textWrap: "balance",
          }}
        >
          {title}
          {accent && (
            <>
              {" "}
              <span
                style={{
                  color: V2.coral,
                  fontFamily: '"Instrument Serif", Georgia, serif',
                  fontStyle: "italic",
                  fontWeight: 400,
                }}
              >
                {accent}
              </span>
            </>
          )}
        </h1>
        {sub && (
          <p
            style={{
              marginTop: 16,
              font: "400 17px/1.55 Geist",
              color: "#525B66",
              textWrap: "pretty",
              maxWidth: 640,
            }}
          >
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}

export function ContentCard({ children, wide = false }) {
  return (
    <section style={{ padding: "0 0 96px" }}>
      <div
        className={wide ? "max-w-[1100px]" : "max-w-[860px]"}
        style={{
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            background: "#fff",
            border: "1px solid rgba(15,20,26,0.08)",
            borderRadius: 24,
            padding: "32px 28px",
            boxShadow: "0 18px 50px -36px rgba(0,102,178,0.35)",
          }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
