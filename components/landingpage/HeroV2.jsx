// HeroV2 - centred headline, sub, CTAs and trust strip.
"use client";

import React from 'react';
import { V2, Accent } from './Tokens';
import { RevealWords, ShineButton } from './SectionsA';
import { startFreeTrial } from "@/lib/landingCta";
import { HERO } from "@/lib/landingCopy";

export default function HeroV2({ headline, headlineAccent, typePairing, variant, density }) {
  const accent = headlineAccent || "";
  const inline = accent && headline.includes(accent);
  const before = inline
    ? headline.slice(0, headline.indexOf(accent))
    : `${headline} `;
  const after = inline
    ? headline.slice(headline.indexOf(accent) + accent.length)
    : "";

  const pady = density === "compact" ? "pt-32 pb-8 lg:pt-40 lg:pb-16" : "pt-32 pb-10 lg:pt-40 lg:pb-20";

  return (
    <section className={`relative overflow-hidden ${pady}`}
      style={{ background: V2.cream }}>

      {/* Decorative soft blobs */}
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", top: -120, right: -80, width: 520, height: 520,
          background: "radial-gradient(closest-side, rgba(0,102,178,0.20), transparent 70%)",
        }} />
        <div style={{
          position: "absolute", bottom: -160, left: -100, width: 480, height: 480,
          background: "radial-gradient(closest-side, rgba(10,102,194,0.18), transparent 70%)",
        }} />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

        <div className="lg:col-span-12 mx-auto flex flex-col items-center text-center" style={{ maxWidth: 1400 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "4px 10px 4px 4px", borderRadius: 9999,
            background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
            font: "500 13px/1 var(--font-sans-brand)", color: "#374151",
            boxShadow: "0 1px 2px rgba(15,20,26,0.04)"
          }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "3px 8px", borderRadius: 9999, background: V2.coralTint,
              color: V2.coralPress, font: "600 13px/1 var(--font-sans-brand)", letterSpacing: ".02em"
            }}>
              NEW
            </span>
            {HERO.badge}
          </div>

          <h1 style={{
            marginTop: 24,
            font: `800 ${density === "compact" ? "clamp(2.1rem, 5vw, 3.75rem)" : "clamp(2.15rem, 5.5vw, 4.5rem)"}/0.95 var(--font-sans-brand)`,
            color: V2.ink,
            letterSpacing: "-0.035em",
            textWrap: "balance",
          }}>
            {before}
            {accent && (typePairing === "sans+serif" ? (
              <Accent>
                <RevealWords text={accent} color={V2.coral} />
              </Accent>
            ) : (
              <RevealWords text={accent} color={V2.coral} />
            ))}
            {after}
          </h1>

          {HERO.subhead?.trim() && (
            <p style={{
              marginTop: 20, maxWidth: 860, marginInline: "auto",
              font: "600 clamp(17px, 1.9vw, 21px)/1.4 var(--font-sans-brand)", color: "#1C2A3D",
              letterSpacing: "-0.01em", textWrap: "pretty"
            }}>
              {HERO.subhead}
            </p>
          )}

          <p style={{
            marginTop: 14, maxWidth: 860, marginInline: "auto",
            font: "400 17px/1.6 var(--font-sans-brand)", color: "#525B66", textWrap: "pretty"
          }}>
            {HERO.lead}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto" style={{ marginTop: 28 }}>
            <ShineButton
              onClick={() => startFreeTrial("Hero", HERO.ctaPrimary)}
              className="w-full sm:w-auto text-center flex justify-center"
            >
              {HERO.ctaPrimary}
            </ShineButton>
            <a
              href="#how-it-works"
              style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
              background: "transparent", color: V2.ink,
              padding: "13px 18px", borderRadius: 9999, cursor: "pointer",
              font: "500 15px/1 var(--font-sans-brand)", border: "1px solid rgba(15,20,26,0.16)",
            }}
              className="w-full sm:w-auto text-center flex justify-center"
            >
              <span style={{
                width: 22, height: 22, borderRadius: 9999, background: V2.ink,
                display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0
              }}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20" /></svg>
              </span>
              {HERO.ctaSecondary}
            </a>
          </div>

          <div style={{
            marginTop: 28, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20,
            font: "400 13px/1.4 var(--font-sans-brand)", color: "#525B66"
          }}>
            {HERO.reassure.map((t) => (
              <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={V2.coral}
                  strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-7" /></svg>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
