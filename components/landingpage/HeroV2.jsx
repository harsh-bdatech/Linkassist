// HeroV2 — two-column. Left: huge editorial headline + sub + CTAs +
// trust strip. Right: one of 4 product visualisations (controlled by Tweaks).
//
// Visualisations:
//   "post-stack" — 3 floating LinkedIn post cards with a type-on animation
//   "dashboard"  — tilted analytics dashboard mock
//   "calendar"   — week grid with scheduled post chips
//   "numbers"    — 10x / 95% / 300% poster tiles
"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { V2, Accent } from './Tokens';
import MiniPost from './MiniPost';
import { TypewriterWords } from './SectionsA';
import { startFreeTrial } from "@/lib/landingCta";
import { HERO } from "@/lib/landingCopy";

export default function HeroV2({ headline, headlineAccent, typePairing, variant, density }) {
  const accent = headlineAccent || "";
  const before = accent && headline.includes(accent)
    ? headline.slice(0, headline.indexOf(accent))
    : headline;
  const after = accent && headline.includes(accent)
    ? headline.slice(headline.indexOf(accent) + accent.length)
    : "";

  const pady = density === "compact" ? "pt-28 pb-8 lg:pt-36 lg:pb-16" : "pt-32 pb-12 lg:pt-40 lg:pb-28";

  return (
    <section className={`relative overflow-hidden ${pady}`}
      style={{ background: V2.cream }}>

      {/* Decorative soft blobs */}
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", top: -120, right: -80, width: 520, height: 520,
          background: "radial-gradient(closest-side, rgba(0,102,178,0.20), transparent 70%)",
          filter: "blur(8px)"
        }} />
        <div style={{
          position: "absolute", bottom: -160, left: -100, width: 480, height: 480,
          background: "radial-gradient(closest-side, rgba(10,102,194,0.18), transparent 70%)",
          filter: "blur(8px)"
        }} />
      </div>

      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

        {/* LEFT — copy column */}
        <div className="lg:col-span-6 xl:col-span-7">
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "4px 10px 4px 4px", borderRadius: 9999,
            background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
            font: "500 11px/1 var(--font-sans-brand)", color: "#374151",
            boxShadow: "0 1px 2px rgba(15,20,26,0.04)"
          }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "3px 8px", borderRadius: 9999, background: V2.coralTint,
              color: V2.coralPress, font: "600 9px/1 var(--font-sans-brand)", letterSpacing: ".02em"
            }}>
              NEW
            </span>
            {HERO.badge}
          </div>

          <h1 style={{
            marginTop: 24,
            font: `800 ${density === "compact" ? "clamp(2.25rem, 5vw, 3.75rem)" : "clamp(2.5rem, 5.5vw, 4.5rem)"}/0.95 var(--font-sans-brand)`,
            color: V2.ink,
            letterSpacing: "-0.035em",
            textWrap: "balance",
          }}>
            {before}
            {accent && (typePairing === "sans+serif" ? (
              <Accent>
                <TypewriterWords text={accent} color={V2.coral} />
              </Accent>
            ) : (
              <TypewriterWords text={accent} color={V2.coral} />
            ))}
            {after}
          </h1>

          <p style={{
            marginTop: 20, maxWidth: 560,
            font: "600 clamp(17px, 1.9vw, 21px)/1.4 var(--font-sans-brand)", color: "#1C2A3D",
            letterSpacing: "-0.01em", textWrap: "pretty"
          }}>
            {HERO.subhead}
          </p>

          <p style={{
            marginTop: 14, maxWidth: 560,
            font: "400 17px/1.6 var(--font-sans-brand)", color: "#525B66", textWrap: "pretty"
          }}>
            {HERO.lead}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto" style={{ marginTop: 28 }}>
            <motion.button
              type="button"
              onClick={() => startFreeTrial("Hero", HERO.ctaPrimary)}
              whileHover="hover"
              whileTap={{ scale: 0.96 }}
              animate={{
                boxShadow: [
                  "0 8px 24px -6px rgba(0, 102, 178, 0.4)",
                  "0 14px 32px 0px rgba(0, 102, 178, 0.75)",
                  "0 8px 24px -6px rgba(0, 102, 178, 0.4)",
                ]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "relative",
                overflow: "hidden",
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10,
                background: "linear-gradient(135deg, #0066B2 0%, #005291 100%)", color: "#fff", border: 0,
                padding: "14px 24px", borderRadius: 9999, cursor: "pointer",
                font: "600 15px/1 var(--font-sans-brand)", letterSpacing: "-0.005em",
              }}
              className="w-full sm:w-auto text-center flex justify-center"
            >
              {/* Continuous Shimmer Light Beam */}
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
                  transform: "skewX(-20deg)",
                  pointerEvents: "none",
                }}
              />
              <span style={{ position: "relative", zIndex: 1 }}>{HERO.ctaPrimary}</span>
              <motion.span
                variants={{
                  hover: { x: 4 }
                }}
                transition={{ duration: 0.2 }}
                style={{
                  position: "relative", zIndex: 1,
                  width: 20, height: 20, borderRadius: 9999, background: "rgba(255,255,255,0.2)",
                  display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </motion.span>
            </motion.button>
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
            marginTop: 28, display: "flex", flexWrap: "wrap", gap: 20,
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

        {/* RIGHT — visualisation */}
        <div className="lg:col-span-6 xl:col-span-5" style={{ position: "relative", minHeight: 460 }}>
          {variant === "post-stack" && <HeroPostStack />}
          {variant === "dashboard" && <HeroDashboard />}
          {variant === "calendar" && <HeroCalendar />}
          {variant === "numbers" && <HeroNumbers />}
        </div>
      </div>
    </section>
  );
}

// --- Variant 1: animated stack of post cards ---
export function HeroPostStack() {
  const fullA = "I quit posting on LinkedIn for 6 months. Here's what nobody warned me about ↓";
  const fullB = "After 3 years of consulting, I've seen one pattern in every founder who scaled past $1M ARR.";
  const fullC = "We just shipped the messiest launch of our lives. It worked anyway. The 4 lessons:";

  const [typed, setTyped] = useState("");
  useEffect(() => {
    let cancelled = false;
    let timerId;
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      timerId = setTimeout(() => {
        if (!cancelled) setTyped(fullA);
      }, 0);
      return () => {
        cancelled = true;
        if (timerId) clearTimeout(timerId);
      };
    }
    let i = 0;
    const tick = () => {
      if (cancelled) return;
      i = (i + 1) % (fullA.length + 30); // hold then loop
      setTyped(fullA.slice(0, Math.min(i, fullA.length)));
      const delay = i >= fullA.length ? 1800 : 24 + ((i * 17) % 30);
      timerId = setTimeout(tick, delay);
    };
    timerId = setTimeout(tick, 24);
    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  return (
    <>
      {/* Desktop view — original absolute card stack with floating bob */}
      <div className="hidden lg:flex lg:justify-end relative" style={{ width: "100%", height: 520 }}>
        <div className="lg:scale-65 xl:scale-100 origin-right shrink-0 lg:-mr-16 xl:-mr-20" style={{ width: 550, height: 520, position: "relative" }}>
          {/* Back/under card (Aanya) */}
          <div
            className="lc-card lc-float-a"
            style={{ position: "absolute", top: 15, left: -30, zIndex: 1, "--r": "-3deg" }}
          >
            <MiniPost name="Aanya Mehta" role="Solopreneur · 47k followers"
              avatar="/assets/testimonials/prashum-lucky.png"
              time="3h" body={fullB} likes="3.4K" comments="212" width={280} />
          </div>
          {/* Middle/over card (Marc) */}
          <div
            className="lc-card lc-float-b"
            style={{ position: "absolute", top: 60, left: 270, opacity: 0.95, zIndex: 2, "--r": "4deg" }}
          >
            <MiniPost name="Marc Bowen" role="Partner, Atlas Ventures"
              avatar="/assets/testimonials/pranav-prathi.png"
              time="Tomorrow · 9:00 AM" pinned body={fullC} likes="—" comments="—" width={280} />
          </div>
          {/* Front card — animated typing (Composer) */}
          <div
            className="lc-card lc-float-c"
            style={{
              position: "absolute", top: 270, left: 60, zIndex: 3, "--r": "1deg",
              filter: "drop-shadow(0 24px 40px rgba(15,20,26,0.18))"
            }}
          >
            <div style={{ position: "relative" }}>
              <MiniPost name="LinkAssist Composer" role="Drafting · style: 'Aanya M.'"
                avatar="/assets/logo-icon.png"
                time="Just now" pinned width={280}
                body={
                  <>
                    {typed}
                    <span style={{
                      display: "inline-block", width: 2, height: 16, marginLeft: 2,
                      background: V2.ink, verticalAlign: "text-bottom",
                      animation: "lcBlink 1s steps(2,start) infinite"
                    }} />
                  </>
                }
                likes="—" comments="—" />
              {/* Floating "AI is writing" chip */}
              <div style={{
                position: "absolute", top: -14, right: -14, padding: "6px 12px",
                borderRadius: 9999, background: V2.coral, color: "#fff",
                font: "600 11px/1 var(--font-sans-brand)", letterSpacing: ".02em",
                boxShadow: "0 10px 24px -8px rgba(10,102,194,0.5)",
                display: "inline-flex", alignItems: "center", gap: 6
              }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2 14 10 22 12 14 14 12 22 10 14 2 12 10 10 z" /></svg>
                AI is writing
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet view — stacked cards with subtle tilt */}
      <div className="lg:hidden flex flex-col gap-8 items-center w-full py-6">
        {/* Card 1 (Aanya) */}
        <div className="lc-card lc-float-a w-full max-w-[320px] filter drop-shadow-sm" style={{ "--r": "-1.5deg" }}>
          <MiniPost name="Aanya Mehta" role="Solopreneur · 47k followers"
            avatar="/assets/testimonials/prashum-lucky.png"
            time="3h" body={fullB} likes="3.4K" comments="212" width="100%" />
        </div>
        {/* Card 2 (Marc) */}
        <div className="lc-card lc-float-b w-full max-w-[320px] filter drop-shadow-sm" style={{ "--r": "1.5deg" }}>
          <MiniPost name="Marc Bowen" role="Partner, Atlas Ventures"
            avatar="/assets/testimonials/pranav-prathi.png"
            time="Tomorrow · 9:00 AM" pinned body={fullC} likes="—" comments="—" width="100%" />
        </div>
        {/* Card 3 (Composer) */}
        <div className="lc-card lc-float-c w-full max-w-[320px] relative filter drop-shadow-md" style={{ "--r": "-1deg" }}>
          <div style={{ position: "relative" }}>
            <MiniPost name="LinkAssist Composer" role="Drafting · style: 'Aanya M.'"
              avatar="/assets/logo-icon.png"
              time="Just now" pinned width="100%"
              body={
                <>
                  {typed}
                  <span style={{
                    display: "inline-block", width: 2, height: 16, marginLeft: 2,
                    background: V2.ink, verticalAlign: "text-bottom",
                    animation: "lcBlink 1s steps(2,start) infinite"
                  }} />
                </>
              }
              likes="—" comments="—" />
            {/* Floating "AI is writing" chip */}
            <div style={{
              position: "absolute", top: -14, right: -10, padding: "6px 12px",
              borderRadius: 9999, background: V2.coral, color: "#fff",
              font: "600 11px/1 var(--font-sans-brand)", letterSpacing: ".02em",
              boxShadow: "0 10px 24px -8px rgba(10,102,194,0.5)",
              display: "inline-flex", alignItems: "center", gap: 6
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2 14 10 22 12 14 14 12 22 10 14 2 12 10 10 z" /></svg>
              AI is writing
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes lcBlink { 50% { opacity: 0 } }

        /* Idle float — gentle continuous bob around each card's own tilt */
        @keyframes lcFloat {
          0%, 100% { transform: rotate(var(--r, 0deg)) translateY(0); }
          50%      { transform: rotate(var(--r, 0deg)) translateY(-8px); }
        }

        .lc-card {
          transform: rotate(var(--r, 0deg));
          animation: lcFloat 4.5s ease-in-out infinite;
          transition: box-shadow .3s ease;
          will-change: transform;
        }

        .lc-float-a { animation-delay: 0s; }
        .lc-float-b { animation-delay: 1.4s; }
        .lc-float-c { animation-delay: 0.7s; }
      `}</style>
    </>
  );
}

// --- Variant 2: tilted dashboard
export function HeroDashboard() {
  return (
    <div style={{
      perspective: "1600px", width: "100%", height: 520,
      display: "flex", alignItems: "center", justifyContent: "center",
    }} className="overflow-hidden">
      <div className="scale-75 min-[400px]:scale-85 sm:scale-100 lg:scale-75 xl:scale-100 origin-center flex-shrink-0"
        style={{
          width: 460,
          transform: "rotateY(-12deg) rotateX(6deg) rotate(1deg)",
          boxShadow: "0 40px 80px -30px rgba(15,20,26,0.35)",
          borderRadius: 18, overflow: "hidden", border: "1px solid rgba(15,20,26,0.08)",
          background: "#fff",
        }}>
        <div style={{
          padding: "10px 12px", display: "flex", alignItems: "center", gap: 8,
          background: V2.cream, borderBottom: "1px solid rgba(15,20,26,0.06)"
        }}>
          <span style={{ width: 8, height: 8, borderRadius: 9999, background: "#FF5F57" }} />
          <span style={{ width: 8, height: 8, borderRadius: 9999, background: "#FEBC2E" }} />
          <span style={{ width: 8, height: 8, borderRadius: 9999, background: "#28C840" }} />
          <span style={{ font: "500 11px/1 var(--font-sans-brand)", color: "#525B66", marginLeft: 10 }}>linkassist.ai / dashboard</span>
        </div>
        <div style={{ padding: 18 }}>
          <div style={{ font: "600 13px/1.2 var(--font-sans-brand)", color: V2.ink }}>This week</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginTop: 10 }}>
            {[
              { k: "Impressions", v: "184.2k", d: "+22%" },
              { k: "Engagements", v: "11.3k", d: "+38%" },
              { k: "New followers", v: "+412", d: "+9%" },
            ].map((s) => (
              <div key={s.k} style={{
                background: V2.cream, border: "1px solid rgba(15,20,26,0.06)",
                borderRadius: 12, padding: "10px 12px"
              }}>
                <div style={{ font: "500 10px/1 var(--font-sans-brand)", color: "#8B95A1", textTransform: "uppercase", letterSpacing: ".04em" }}>{s.k}</div>
                <div style={{ font: "700 18px/1 var(--font-sans-brand)", color: V2.ink, marginTop: 8 }}>{s.v}</div>
                <div style={{ font: "500 10px/1 var(--font-sans-brand)", color: V2.coral, marginTop: 6 }}>{s.d}</div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 14, padding: 12, borderRadius: 12,
            background: "#fff", border: "1px solid rgba(15,20,26,0.06)"
          }}>
            <svg viewBox="0 0 400 110" width="100%" height="110">
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={V2.blue} stopOpacity="0.32" />
                  <stop offset="100%" stopColor={V2.blue} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 80 C 30 70, 60 88, 95 70 S 160 30, 200 45 S 280 80, 320 35 S 380 18, 400 22 L 400 110 L 0 110 Z"
                fill="url(#g1)" />
              <path d="M0 80 C 30 70, 60 88, 95 70 S 160 30, 200 45 S 280 80, 320 35 S 380 18, 400 22"
                fill="none" stroke={V2.blue} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="320" cy="35" r="5" fill={V2.coral} stroke="#fff" strokeWidth="2" />
            </svg>
          </div>

          <div style={{ marginTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <img src="/assets/logo-icon.png" width={24} height={24} decoding="async" style={{ width: 24, height: 24, borderRadius: 6 }} alt="" />
              <span style={{ font: "500 12px/1.3 var(--font-sans-brand)", color: "#525B66" }}>Top post · &ldquo;I quit posting&hellip;&rdquo;</span>
            </div>
            <span style={{ font: "600 12px/1 var(--font-sans-brand)", color: V2.coral }}>+3.4K likes</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Variant 3: calendar with post chips
export function HeroCalendar() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const slots = [
    { d: 0, h: "9:00", t: "Founder story", c: V2.blue },
    { d: 1, h: "14:30", t: "Carousel · ROI", c: V2.coral },
    { d: 2, h: "11:00", t: "Quick take", c: V2.blue },
    { d: 3, h: "8:30", t: "Customer quote", c: "#16A34A" },
    { d: 4, h: "17:00", t: "Long-form", c: V2.coral },
    { d: 6, h: "10:00", t: "Carousel · Hiring", c: V2.blue },
  ];
  return (
    <div style={{ width: "100%", height: 520, display: "flex", alignItems: "center", justifyContent: "center" }} className="overflow-hidden">
      <div style={{
        width: "100%", maxWidth: 480, margin: "0 auto",
        background: "#fff", borderRadius: 18,
        border: "1px solid rgba(15,20,26,0.08)",
        boxShadow: "0 30px 60px -25px rgba(15,20,26,0.18)",
        overflow: "hidden"
      }} className="lg:scale-75 xl:scale-100 origin-center flex-shrink-0">
        <div style={{
          padding: 16, display: "flex", alignItems: "center", justifyContent: "space-between",
          borderBottom: "1px solid rgba(15,20,26,0.06)"
        }}>
          <div style={{ font: "600 14px/1.2 var(--font-sans-brand)", color: V2.ink }}>Week of May 13</div>
          <div style={{ display: "flex", gap: 6 }}>
            <button style={chevBtn}>‹</button>
            <button style={chevBtn}>›</button>
          </div>
        </div>
        <div style={{ padding: "0 12px 14px" }}>
          <div className="overflow-x-auto pb-2 -mx-2 px-2">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6, marginTop: 12 }} className="min-w-[440px] lg:min-w-0">
              {days.map((d, i) => (
                <div key={d}>
                  <div style={{ font: "500 11px/1 var(--font-sans-brand)", color: "#8B95A1", textAlign: "center", padding: "4px 0" }}>{d}</div>
                  <div style={{
                    height: 180, background: V2.cream, borderRadius: 10,
                    border: "1px dashed rgba(15,20,26,0.08)", padding: 6,
                    display: "flex", flexDirection: "column", gap: 5
                  }}>
                    {slots.filter((s) => s.d === i).map((s) => (
                      <div key={s.h} style={{
                        background: "#fff", borderLeft: `3px solid ${s.c}`,
                        padding: "6px 8px", borderRadius: 6,
                        boxShadow: "0 1px 2px rgba(15,20,26,0.06)"
                      }}>
                        <div style={{ font: "600 9.5px/1 var(--font-sans-brand)", color: V2.ink }}>{s.h}</div>
                        <div style={{ font: "500 10px/1.2 var(--font-sans-brand)", color: "#525B66", marginTop: 2 }}>{s.t}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
const chevBtn = {
  width: 28, height: 28, borderRadius: 8, background: "#F4F6F8",
  border: 0, cursor: "pointer", color: "#374151", font: "500 14px/1 var(--font-sans-brand)",
};

// --- Variant 4: poster numbers
export function HeroNumbers() {
  const stats = [
    { n: "10×", l: "Faster content", c: V2.blue },
    { n: "95%", l: "Time saved weekly", c: V2.coral },
    { n: "300%", l: "Growth in 90 days", c: V2.ink },
  ];
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}
      className="h-auto py-6 md:h-[520px] lg:scale-75 xl:scale-100 origin-center flex-shrink-0">
      {stats.map((s, i) => (
        <div key={s.n} style={{
          background: "#fff",
          border: "1px solid rgba(15,20,26,0.08)",
          borderRadius: 18,
          padding: "22px 28px",
          display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 18,
          transform: `rotate(${i % 2 === 0 ? "-0.8" : "0.8"}deg)`,
          boxShadow: "0 12px 32px -22px rgba(15,20,26,0.25)",
        }}>
          <span style={{
            font: "800 clamp(56px, 8vw, 84px)/0.9 var(--font-sans-brand)",
            letterSpacing: "-0.04em", color: s.c
          }}>{s.n}</span>
          <span style={{ font: "500 16px/1.3 var(--font-sans-brand)", color: "#374151", textAlign: "right" }}>{s.l}</span>
        </div>
      ))}
    </div>
  );
}
