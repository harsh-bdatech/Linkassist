// SectionsA - LogoMarquee, FeaturesV2, and shared SectionHead / RevealWords / ShineButton
"use client";

import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { V2 } from './Tokens';
import LogoLoop from './LogoLoop';
import { FEATURES, TRUST_LABEL } from '@/lib/landingCopy';
import { Card, CardContent } from '@/components/base-ui/card';
import { HiBookmark } from 'react-icons/hi';

export function LogoMarquee() {
  const companyLogos = [
    { src: "/assets/clientlogos/1.png", alt: "EY" },
    { src: "/assets/clientlogos/2.png", alt: "Apple" },
    { src: "/assets/clientlogos/3.png", alt: "SEW" },
    { src: "/assets/clientlogos/4.png", alt: "GlobalLogic" },
    { src: "/assets/clientlogos/5.png", alt: "TCS" },
    { src: "/assets/clientlogos/6.png", alt: "Amazon" },
  ];

  return (
    <section className="logo-loop-section" style={{
      background: V2.creamDeep, padding: "10px 0", overflow: "hidden",
      borderTop: "1px solid rgba(15,20,26,0.04)", borderBottom: "1px solid rgba(15,20,26,0.04)"
    }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div style={{
          font: "500 12px/1 var(--font-sans-brand)", color: "#8B7355", letterSpacing: ".18em",
          textTransform: "uppercase", textAlign: "center", marginBottom: 18
        }}>
          {TRUST_LABEL}
        </div>
      </div>
      <LogoLoop
        logos={companyLogos}
        speed={40}
        direction="left"
        logoHeight={64}
        gap={64}
        pauseOnHover={false}
        fadeOut={true}
        fadeOutColor={V2.creamDeep}
        ariaLabel="Client logos marquee"
      />
      <style>{`
        .logo-loop-section .logoloop__item img {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
          opacity: 0.85;
        }
      `}</style>
    </section>
  );
}

// Words are separate text nodes with real spaces, so the heading reads correctly when indexed.
export function RevealWords({ text, words, color }) {
  const list = words || (text ? text.split(" ") : []);
  return list.map((item, i) => {
    const word = typeof item === "string" ? { text: item, color } : item;
    return (
      <React.Fragment key={i}>
        {i > 0 && " "}
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", bounce: 0, visualDuration: 0.45, delay: i * 0.08 }}
          style={{ display: "inline-block", color: word.color || color || "inherit" }}
        >
          {word.text}
        </motion.span>
      </React.Fragment>
    );
  });
}

const SHINE_SHADOWS = {
  light: {
    rest: "0 8px 24px -6px rgba(0, 102, 178, 0.4)",
    hover: "0 14px 32px 0px rgba(0, 102, 178, 0.6)",
  },
  onDark: {
    rest: "0 10px 28px -6px rgba(0, 0, 0, 0.35)",
    hover: "0 14px 32px 0px rgba(255, 255, 255, 0.35)",
  },
};

export function ShineButton({ children, onClick, disabled, tone = "light", compact = false, className = "", style }) {
  const shadow = SHINE_SHADOWS[tone];
  const dot = compact ? 19 : 20;
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover="hover"
      whileTap={{ scale: 0.96 }}
      className={`shine-btn ${className}`}
      style={{
        "--shine-shadow": shadow.rest,
        "--shine-shadow-hover": shadow.hover,
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: compact ? 8 : 10,
        background: "linear-gradient(135deg, #0066B2 0%, #005291 100%)", color: "#fff", border: 0,
        padding: compact ? "13px 22px" : "14px 24px", borderRadius: 9999, cursor: "pointer",
        font: `600 ${compact ? "14.5px" : "15px"}/1 var(--font-sans-brand)`, letterSpacing: "-0.005em",
        ...style,
      }}
    >
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
      <motion.span
        variants={{ hover: { x: 4 } }}
        transition={{ type: "spring", bounce: 0, visualDuration: 0.2 }}
        style={{
          position: "relative", zIndex: 1, width: dot, height: dot, borderRadius: 9999,
          background: "rgba(255,255,255,0.2)", flexShrink: 0,
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <svg width={dot / 2} height={dot / 2} viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
      </motion.span>
    </motion.button>
  );
}

const FEATURE_ITEMS = [
  { vignette: "dna", tag: "Captured once · Applied everywhere" },
  { vignette: "research", tag: "Fresh industry signals" },
  { vignette: "write", tag: "Your voice · Fast generation" },
  { vignette: "library", tag: "1-click library save" },
  { vignette: "engage", tag: "High-impact engagement" },
  { vignette: "grow", tag: "Repeatable authority compounding" },
];

const vd = (ms) => ({ "--d": `${ms}ms` });
const pill = (on) => ({
  display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 9px", borderRadius: 9999,
  font: "600 10.5px/1 var(--font-sans-brand)",
  background: on ? "#0A66C2" : "#fff", color: on ? "#fff" : "#374151",
  border: on ? "1px solid #0A66C2" : "1px solid rgba(15,20,26,0.08)",
});
const mini = {
  background: "#fff", border: "1px solid rgba(15,20,26,0.07)", borderRadius: 10,
  boxShadow: "0 6px 14px -10px rgba(15,20,26,0.3)",
};
const line = (w, ms, tone = "#E3EAF2") => (
  <span style={{ display: "block", height: 6, borderRadius: 99, width: "100%", background: "#F1F4F8", overflow: "hidden" }}>
    <i className="reel-bar" style={{ "--w": w, background: tone, ...vd(ms) }} />
  </span>
);

// Small product scenes; they mount when the grid scrolls into view, so each builds in once.
function FeatureVignette({ kind }) {
  if (kind === "dna") {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignContent: "center", maxWidth: 230 }}>
        {["Founder", "B2B SaaS", "Direct", "Story-led", "No jargon"].map((t, i) => (
          <span key={t} className="reel-pop" style={{ ...pill(i > 1), ...vd(100 + i * 120) }}>{t}</span>
        ))}
        <span className="reel-pop" style={{ ...pill(false), color: "#059669", ...vd(800) }}>✓ Saved to DNA</span>
      </div>
    );
  }
  if (kind === "research") {
    return (
      <div style={{ display: "grid", gap: 6, width: "100%", maxWidth: 250 }}>
        {[["Industry", 0.8], ["Competitors", 0.62], ["Trends", 0.72]].map(([src, w], i) => (
          <div key={src} className="reel-in" style={{ ...mini, display: "flex", alignItems: "center", gap: 8, padding: "7px 9px", ...vd(100 + i * 140) }}>
            <span style={{ ...pill(i === 0), padding: "3px 7px", fontSize: 9.5 }}>{src}</span>
            <span style={{ flex: 1 }}>{line(w, 300 + i * 140)}</span>
          </div>
        ))}
      </div>
    );
  }
  if (kind === "write") {
    return (
      <div style={{ position: "relative", width: "100%", maxWidth: 240 }}>
        <div className="reel-in" style={{ ...mini, padding: "10px 11px", ...vd(0) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 9 }}>
            <span style={{ width: 18, height: 18, borderRadius: 99, background: "linear-gradient(135deg,#cfe0f7,#9dc2ff)" }} />
            <span style={{ width: 70 }}>{line(1, 100, "#C9D6E4")}</span>
          </div>
          <span style={{ display: "grid", gap: 5 }}>
            {line(1, 250, "#0A66C2")}
            {line(0.86, 400)}
            {line(0.64, 550)}
          </span>
        </div>
        <span className="reel-pop" style={{ position: "absolute", right: -6, bottom: -10, ...pill(true), background: "#0F141A", borderColor: "#0F141A", ...vd(900) }}>
          Sounds like you ✓
        </span>
      </div>
    );
  }
  if (kind === "library") {
    return (
      <div style={{ position: "relative", width: 200, height: 74 }}>
        {[-8, 0, 8].map((r, i) => (
          <div key={r} className="reel-in" style={{
            ...mini, position: "absolute", left: 30 + i * 34, top: 6, width: 82, height: 62, padding: 8,
            rotate: `${r}deg`, display: "grid", gap: 5, alignContent: "start", ...vd(100 + i * 130),
          }}>
            {line(1, 300 + i * 130, "#C9D6E4")}
            {line(0.7, 380 + i * 130)}
          </div>
        ))}
        <span className="reel-pop" style={{
          position: "absolute", right: 0, top: -6, width: 26, height: 26, borderRadius: 8, background: "#0A66C2",
          color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", ...vd(750),
        }}>
          <HiBookmark size={14} />
        </span>
      </div>
    );
  }
  if (kind === "engage") {
    return (
      <div style={{ display: "grid", gap: 6, width: "100%", maxWidth: 240 }}>
        <div className="reel-in" style={{ ...mini, padding: "7px 9px", ...vd(0) }}>{line(0.9, 150, "#C9D6E4")}</div>
        <div className="reel-in" style={{
          ...mini, marginLeft: 22, padding: "7px 10px", borderColor: "rgba(10,102,194,0.3)",
          display: "flex", alignItems: "center", gap: 8, ...vd(350),
        }}>
          <span className="reel-typing" aria-hidden><i /><i /><i /></span>
          <span style={{ flex: 1 }}>{line(0.8, 900, "#0A66C2")}</span>
        </div>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 70, width: "100%", maxWidth: 220 }}>
      {[0.3, 0.42, 0.38, 0.55, 0.66, 0.78, 1].map((h, i) => (
        <i key={i} className="reel-col" style={{
          flex: 1, height: "100%", borderRadius: "5px 5px 2px 2px",
          background: i === 6 ? "linear-gradient(180deg,#1C83D3,#0066B2)" : "#D6E6F7",
          "--h": h, ...vd(100 + i * 80),
        }} />
      ))}
    </div>
  );
}

function WatermelonFeatureCard({ feature, live }) {
  return (
    <Card className="bg-[#F8FBFF] hover:bg-white border border-slate-200/80 hover:border-[#0066B2]/30 rounded-3xl ring-0 transition-all duration-300 hover:shadow-[0_14px_36px_rgba(0,102,178,0.12)] p-0 h-full flex flex-col justify-between">
      <CardContent className="p-5 md:p-6 flex flex-col justify-between h-full">
        <div>
          <div
            aria-hidden
            className="relative flex items-center justify-center rounded-2xl mb-5 overflow-hidden"
            style={{ height: 120, background: "radial-gradient(120% 90% at 80% 0%, rgba(0,102,178,0.10), transparent 60%), #EEF4FB" }}
          >
            <span className="absolute top-3 right-3 text-[11px] font-bold tracking-widest text-slate-400 font-mono">{feature.n}</span>
            {live && <FeatureVignette kind={feature.vignette} />}
          </div>

          <h3 className="text-lg md:text-[19px] font-semibold text-slate-900 leading-snug">
            {feature.t}
          </h3>
          <p className="text-slate-600 mt-2 text-sm leading-relaxed">
            {feature.d}
          </p>
        </div>

        <div className="mt-5 pt-1">
          <div className="bg-slate-200/60 inline-flex rounded-lg p-0.5">
            <div className="text-slate-600 inline-flex items-center rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-medium shadow-[inset_0_-2px_0.5px_0px_rgba(0,0,0,0.01),inset_0px_2px_0_2px_rgba(255,255,255,1),0_0px_2px_0_rgba(0,0,0,0.08),0_1px_4px_0_rgba(0,0,0,0.05)]">
              {feature.tag}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function FeaturesV2({ density }) {
  const features = FEATURES.cards.map((c, i) => ({
    ...c,
    ...FEATURE_ITEMS[i],
    n: String(i + 1).padStart(2, "0"),
  }));

  const gridRef = useRef(null);
  const live = useInView(gridRef, { once: true, amount: 0.25 });
  const padY = "py-12 md:py-[92px]";
  return (
    <section id="features" className={`scroll-mt-24 lg:scroll-mt-32 ${padY}`} style={{ background: "#fff" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow={FEATURES.eyebrow}
          title={<>{FEATURES.title} <RevealWords text={FEATURES.titleAccent} color={V2.coral} /></>}
          sub={FEATURES.sub}
        />

        <div ref={gridRef} className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {features.map((f) => (
            <WatermelonFeatureCard key={f.n} feature={f} live={live} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Shared section header
export function SectionHead({ eyebrow, title, sub, center = true }) {
  return (
    <div style={{ maxWidth: 760, margin: center ? "0 auto" : 0, textAlign: center ? "center" : "left" }}>
      <div style={{
        font: "500 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".14em",
        textTransform: "uppercase"
      }}>{eyebrow}</div>
      <h2 style={{
        marginTop: 6, font: "800 clamp(1.3rem, 3.2vw, 2.875rem)/1.08 var(--font-sans-brand)",
        color: V2.ink, letterSpacing: "-0.028em", textWrap: "balance"
      }}>
        {title}
      </h2>
      {sub && (
        <p style={{
          marginTop: 6, font: "400 clamp(12.5px, 2vw, 17px)/1.45 var(--font-sans-brand)", color: "#525B66",
          maxWidth: 600, textWrap: "pretty",
          marginLeft: center ? "auto" : 0, marginRight: center ? "auto" : 0
        }}>
          {sub}
        </p>
      )}
    </div>
  );
}
