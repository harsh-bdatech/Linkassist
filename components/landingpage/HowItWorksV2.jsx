"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { V2 } from "./Tokens";
import { ArrowRight, Bot, MessageSq, Search, Star, TrendUp, Users } from "./Icons";
import { SectionHead, RevealWords } from "./SectionsA";
import { startFreeTrial } from "@/lib/landingCta";
import { HOW } from "@/lib/landingCopy";

// Copy is approved and lives in lib/landingCopy; only the visuals belong here.
const STEP_VISUALS = [
  { meta: "2 min setup", icon: Users, kind: "dna" },
  { meta: "Daily", icon: Search, kind: "ideas" },
  { meta: "Minutes", icon: Bot, kind: "write" },
  { meta: "Yours forever", icon: Star, kind: "library" },
  { meta: "Every day", icon: MessageSq, kind: "engage" },
  { meta: "Every week", icon: TrendUp, kind: "compound" },
];

const STEPS = HOW.steps.map((s, i) => ({
  ...s,
  ...STEP_VISUALS[i],
  n: String(i + 1).padStart(2, "0"),
}));

export function HowItWorksV2() {
  const [active, setActive] = useState(0);
  const pinRef = useRef(null);
  const step = STEPS[active];

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const stepAt = (p) => Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length)));
  const fill = useTransform(() => {
    const p = scrollYProgress.get();
    return Math.min(1, Math.max(0.04, p * STEPS.length - stepAt(p)));
  });
  // A click selects at once; the smooth scroll it starts must not walk the highlight through every step on the way.
  const clickedRef = useRef(null);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (clickedRef.current !== null) {
      if (stepAt(p) === clickedRef.current) clickedRef.current = null;
      return;
    }
    setActive(stepAt(p));
  });

  const select = (i) => {
    setActive(i);
    const el = pinRef.current;
    if (!el) return;
    clickedRef.current = i;
    setTimeout(() => { clickedRef.current = null; }, 1500);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + ((i + 0.3) / STEPS.length) * total, behavior: "smooth" });
  };

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 lg:scroll-mt-32"
      style={{ background: V2.creamDeep, position: "relative" }}
    >
      <div className="hidden lg:block relative max-w-[1240px] mx-auto px-10" style={{ paddingTop: 64 }}>
        <SectionHead
          center
          eyebrow={HOW.eyebrow}
          title={
            <>
              {HOW.title}{" "}
              <RevealWords text={HOW.titleAccent} color={V2.coral} />
            </>
          }
          sub={HOW.sub}
        />
      </div>

      {/* Each step owns 60svh of scroll while the stage stays pinned; the heading above scrolls away. */}
      <div ref={pinRef} className="relative hidden lg:block" style={{ height: `calc(${STEPS.length} * 60svh + 100svh)` }}>
        <div className="sticky top-0 flex items-center h-svh overflow-hidden" style={{ padding: "80px 0 24px" }}>
          <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
            <div
              style={{
                position: "absolute",
                top: -80,
                right: -60,
                width: 420,
                height: 420,
                background: "radial-gradient(closest-side, rgba(0,102,178,0.14), transparent 72%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -120,
                left: -80,
                width: 380,
                height: 380,
                background: "radial-gradient(closest-side, rgba(10,102,194,0.10), transparent 70%)",
              }}
            />
          </div>

          <div className="relative w-full max-w-[1240px] mx-auto px-6 lg:px-10">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-5">
                <div role="tablist" aria-label="How LinkAssist works" style={{ position: "relative" }}>
                  <div
                    aria-hidden
                    style={{
                      position: "absolute",
                      left: 23,
                      top: 28,
                      bottom: 28,
                      width: 2,
                      background: "linear-gradient(180deg, rgba(0,102,178,0.28), rgba(15,20,26,0.08))",
                      borderRadius: 99,
                    }}
                  />
                  {STEPS.map((s, i) => {
                    const Icon = s.icon;
                    const on = active === i;
                    return (
                      <button
                        key={s.n}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        aria-controls="hiw-panel"
                        onClick={() => select(i)}
                        className="hiw-step"
                        style={{
                          position: "relative",
                          width: "100%",
                          display: "grid",
                          gridTemplateColumns: "48px 1fr",
                          gap: 16,
                          textAlign: "left",
                          padding: "10px 18px 10px 0",
                          background: "transparent",
                          border: 0,
                          cursor: "pointer",
                        }}
                      >
                        <span
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: 16,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: on ? V2.blue : "#fff",
                            color: on ? "#fff" : V2.blue,
                            border: on ? "1px solid transparent" : "1px solid rgba(15,20,26,0.10)",
                            boxShadow: on
                              ? "0 12px 24px -12px rgba(0,102,178,0.55)"
                              : "0 1px 2px rgba(15,20,26,0.04)",
                            transition: "background .2s, color .2s, box-shadow .2s",
                            zIndex: 1,
                          }}
                        >
                          <Icon size={20} />
                        </span>
                        <span
                          style={{
                            display: "block",
                            padding: "12px 16px 14px",
                            borderRadius: 16,
                            background: on ? "#fff" : "transparent",
                            border: on ? "1px solid rgba(0,102,178,0.16)" : "1px solid transparent",
                            boxShadow: on ? "0 16px 40px -28px rgba(0,102,178,0.45)" : "none",
                            transition: "background .2s, border-color .2s, box-shadow .2s",
                            overflow: "hidden",
                          }}
                        >
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: 10,
                            }}
                          >
                            <span style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.blue, letterSpacing: ".12em" }}>
                              STEP {s.n}
                            </span>
                            <span style={{ font: "500 11px/1 var(--font-sans-brand)", color: "#8B95A1" }}>{s.meta}</span>
                          </span>
                          <span
                            style={{
                              display: "block",
                              marginTop: 6,
                              font: "700 18px/1.25 var(--font-sans-brand)",
                              color: V2.ink,
                              letterSpacing: "-0.02em",
                            }}
                          >
                            {s.title}
                          </span>
                          <AnimatePresence initial={false}>
                            {on && (
                              <motion.span
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: "easeOut" }}
                                style={{ display: "block", overflow: "hidden" }}
                              >
                                <span
                                  style={{
                                    display: "block",
                                    marginTop: 8,
                                    font: "400 14px/1.55 var(--font-sans-brand)",
                                    color: "#525B66",
                                  }}
                                >
                                  {s.desc}
                                </span>
                              </motion.span>
                            )}
                          </AnimatePresence>
                          {on && (
                            <span
                              aria-hidden
                              style={{
                                display: "block",
                                height: 3,
                                marginTop: 14,
                                borderRadius: 99,
                                background: "rgba(0,102,178,0.12)",
                                overflow: "hidden",
                              }}
                            >
                              <motion.span
                                style={{
                                  display: "block",
                                  height: "100%",
                                  scaleX: fill,
                                  transformOrigin: "0% 50%",
                                  background: "linear-gradient(90deg, #0066B2, #1C83D3)",
                                  borderRadius: 99,
                                }}
                              />
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div
                  id="hiw-panel"
                  role="tabpanel"
                  style={{
                    background: "#fff",
                    border: "1px solid rgba(15,20,26,0.08)",
                    borderRadius: 28,
                    boxShadow: "0 1px 2px rgba(15,20,26,0.04), 0 28px 60px -36px rgba(0,102,178,0.45)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "12px 16px",
                      borderBottom: "1px solid rgba(15,20,26,0.06)",
                      background: V2.cream,
                    }}
                  >
                    <span style={{ display: "flex", gap: 6 }}>
                      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                        <span key={c} style={{ width: 10, height: 10, borderRadius: 99, background: c }} />
                      ))}
                    </span>
                    <span
                      style={{
                        marginLeft: 8,
                        flex: 1,
                        height: 28,
                        borderRadius: 8,
                        background: "#fff",
                        border: "1px solid rgba(15,20,26,0.08)",
                        display: "flex",
                        alignItems: "center",
                        padding: "0 12px",
                        font: "500 12px/1 var(--font-sans-brand)",
                        color: "#8B95A1",
                      }}
                    >
                      app.linkassist.ai · {step.title}
                    </span>
                    <span style={{ font: "600 12px/1 var(--font-sans-brand)", color: V2.blue, paddingRight: 4 }}>
                      {step.n} / {String(STEPS.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div
                    className="h-[280px] sm:h-[320px] lg:h-[min(400px,46svh)]"
                    style={{
                      position: "relative",
                      background:
                        "radial-gradient(120% 80% at 80% 0%, rgba(0,102,178,0.08), transparent 55%), linear-gradient(180deg, #F8FBFF 0%, #EEF5FC 100%)",
                    }}
                  >
                    <div key={step.n} style={{ position: "absolute", inset: 0 }}>
                      <StepVisual step={step} />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phones and tablets get every step stacked; pinning a full-height stage there feels stuck. */}
      <div className="lg:hidden relative max-w-[960px] mx-auto px-5 sm:px-8" style={{ paddingTop: 48, paddingBottom: 40 }}>
        <SectionHead
          center
          eyebrow={HOW.eyebrow}
          title={<>{HOW.title} <RevealWords text={HOW.titleAccent} color={V2.coral} /></>}
          sub={HOW.sub}
        />
        <ol className="mt-8 grid gap-5 md:grid-cols-2" style={{ listStyle: "none", padding: 0 }}>
          {STEPS.map((s) => <StackedStep key={s.n} step={s} />)}
        </ol>
      </div>

      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-10 pb-10 md:pb-16 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => startFreeTrial("HowItWorks")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: V2.blueGrad,
            color: "#fff",
            border: 0,
            padding: "13px 22px",
            borderRadius: 9999,
            cursor: "pointer",
            font: "600 15px/1 var(--font-sans-brand)",
            boxShadow: "0 10px 24px -10px rgba(0,102,178,0.55)",
          }}
        >
          Start free for 7 days
          <ArrowRight size={16} />
        </button>
        <span style={{ font: "400 13px/1.4 var(--font-sans-brand)", color: "#5C6670" }}>
          First post in under 2 minutes
        </span>
      </div>
    </section>
  );
}

const card = {
  background: "#fff",
  border: "1px solid rgba(15,20,26,0.08)",
  borderRadius: 14,
  boxShadow: "0 10px 24px -18px rgba(15,20,26,0.35)",
};

const label = {
  font: "600 10.5px/1 var(--font-sans-brand)",
  color: "#8B95A1",
  letterSpacing: ".1em",
  textTransform: "uppercase",
};

const chip = (on) => ({
  display: "inline-flex",
  padding: "5px 10px",
  borderRadius: 9999,
  font: "500 11.5px/1 var(--font-sans-brand)",
  background: on ? V2.coralTint : "#F3F6FA",
  color: on ? V2.coralPress : "#374151",
});

// Each element builds in on mount; --d staggers it. The scene remounts per step, so it replays.
const d = (ms) => ({ "--d": `${ms}ms` });

const SCENE_PAD = { height: "100%", padding: "22px 22px", display: "flex", flexDirection: "column", justifyContent: "center" };

function DnaScene() {
  const rows = [
    { k: "Positioning", v: ["B2B growth advisor"] },
    { k: "Audience", v: ["SaaS founders", "Series A"] },
    { k: "Voice", v: ["Direct", "Story-led", "No jargon"] },
  ];
  return (
    <div style={SCENE_PAD}>
      <div className="reel-in" style={{ ...card, padding: 16, ...d(0) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 34, height: 34, borderRadius: 9999, background: "linear-gradient(135deg,#cfe0f7,#9dc2ff)", flexShrink: 0 }} />
          <span style={{ flex: 1 }}>
            <span style={{ display: "block", font: "700 14px/1.2 var(--font-sans-brand)", color: V2.ink }}>Your User DNA</span>
            <span style={{ display: "block", marginTop: 3, font: "400 11.5px/1.2 var(--font-sans-brand)", color: "#8B95A1" }}>Captured once, used in every post</span>
          </span>
          <span className="reel-in" style={{ ...chip(true), ...d(900) }}>Saved ✓</span>
        </div>
        <div style={{ marginTop: 14, display: "grid", gap: 12 }}>
          {rows.map((r, i) => (
            <div key={r.k} className="reel-in" style={{ display: "grid", gridTemplateColumns: "92px 1fr", alignItems: "center", gap: 10, ...d(150 + i * 140) }}>
              <span style={label}>{r.k}</span>
              <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {r.v.map((v) => <span key={v} style={chip(i === 2)}>{v}</span>)}
              </span>
            </div>
          ))}
        </div>
        <div className="reel-in" style={{ marginTop: 16, ...d(600) }}>
          <div style={{ display: "flex", justifyContent: "space-between", font: "500 11.5px/1 var(--font-sans-brand)", color: "#5C6670" }}>
            <span>Profile depth</span><span style={{ color: V2.blue }}>Strong</span>
          </div>
          <div style={{ marginTop: 7, height: 5, borderRadius: 99, background: "rgba(0,102,178,0.1)", overflow: "hidden" }}>
            <i className="reel-bar" style={{ "--w": 0.86, ...d(700) }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function IdeasScene() {
  const ideas = [
    { tag: "Hook", t: "I stopped posting daily. My reach went up.", tone: "Contrarian" },
    { tag: "Story", t: "The email I almost didn't send, and the inbound it created.", tone: "Founder" },
    { tag: "Playbook", t: "A 20-minute Friday system for a full LinkedIn week.", tone: "Tactical" },
  ];
  return (
    <div style={SCENE_PAD}>
      <div className="reel-in" style={{ ...label, color: V2.blue, marginBottom: 14, ...d(0) }}>Today&rsquo;s ideas</div>
      <div style={{ display: "grid", gap: 10 }}>
        {ideas.map((idea, i) => (
          <div key={idea.t} className="reel-in" style={{ ...card, display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 15px", ...d(120 + i * 150) }}>
            <span style={{ ...chip(true), borderRadius: 8, fontWeight: 700, flexShrink: 0 }}>{idea.tag}</span>
            <span style={{ flex: 1 }}>
              <span style={{ display: "block", font: "600 14px/1.4 var(--font-sans-brand)", color: V2.ink }}>{idea.t}</span>
              <span style={{ display: "block", marginTop: 4, font: "400 12px/1 var(--font-sans-brand)", color: "#8B95A1" }}>{idea.tone}</span>
            </span>
            {i === 0 && <span className="reel-in" style={{ ...chip(false), background: V2.blue, color: "#fff", ...d(800) }}>Write it</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function WriteScene() {
  const lines = [
    "Most founders treat LinkedIn like a billboard.",
    "The ones who win treat it like a conversation they can keep, without living in the app.",
  ];
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: 22 }}>
      <div style={{ position: "relative", width: "min(360px, 100%)" }}>
        <div className="reel-in" style={{ ...card, padding: "14px 16px", ...d(0) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 34, height: 34, borderRadius: 9999, background: "linear-gradient(135deg,#cfe0f7,#9dc2ff)" }} />
            <span>
              <span style={{ display: "block", font: "600 13px/1.2 var(--font-sans-brand)", color: V2.ink }}>You</span>
              <span style={{ display: "block", marginTop: 2, font: "400 11px/1.2 var(--font-sans-brand)", color: "#8B95A1" }}>Draft · written in your voice</span>
            </span>
          </div>
          {lines.map((l, i) => (
            <p key={l} className="reel-in" style={{ margin: "12px 0 0", font: "400 13.5px/1.55 var(--font-sans-brand)", color: V2.ink, ...d(250 + i * 380) }}>{l}</p>
          ))}
          <div style={{ marginTop: 14, display: "grid", gap: 6 }}>
            {[0.92, 0.7].map((w, i) => (
              <span key={w} style={{ height: 7, borderRadius: 99, background: "#EEF2F7", overflow: "hidden" }}>
                <i className="reel-bar" style={{ "--w": w, background: "#DCE5EF", ...d(1000 + i * 160) }} />
              </span>
            ))}
          </div>
        </div>
        <span className="reel-pop" style={{
          position: "absolute", right: -10, bottom: -12, background: V2.ink, color: "#fff",
          font: "600 11px/1 var(--font-sans-brand)", padding: "8px 12px", borderRadius: 9999,
          boxShadow: "0 10px 20px -10px rgba(15,20,26,0.5)", ...d(1500),
        }}>
          Sounds like you ✓
        </span>
      </div>
    </div>
  );
}

function LibraryScene() {
  const saved = [
    { name: "Atul Gupta", body: "The 3-line hook that doubled my comments last week.", likes: "2.1K" },
    { name: "Shweta", body: "Stop writing for the algorithm. Write for one person in your ICP.", likes: "980" },
    { name: "Raj Shekhar", body: "A simple Friday recap format I reuse every month.", likes: "640" },
  ];
  return (
    <div style={SCENE_PAD}>
      <div className="reel-in" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14, padding: "0 4px", ...d(0) }}>
        <span style={{ font: "700 14px/1 var(--font-sans-brand)", color: V2.ink }}>Swipe library</span>
        <span style={{ font: "500 12px/1 var(--font-sans-brand)", color: "#8B95A1" }}>24 saved</span>
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        {saved.map((p, i) => (
          <div key={p.name} className="reel-in" style={{ ...card, display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 14px", ...d(120 + i * 140) }}>
            <span style={{ width: 8, height: 8, marginTop: 6, borderRadius: 99, background: i === 0 ? V2.blue : "#C5D3E0", flexShrink: 0 }} />
            <span style={{ flex: 1 }}>
              <span style={{ display: "block", font: "600 13px/1.4 var(--font-sans-brand)", color: V2.ink }}>{p.body}</span>
              <span style={{ display: "block", marginTop: 4, font: "400 11px/1 var(--font-sans-brand)", color: "#8B95A1" }}>{p.name} · {p.likes} reactions</span>
            </span>
            <span className="reel-pop" style={{ ...chip(true), fontWeight: 600, fontSize: 10, flexShrink: 0, ...d(700 + i * 160) }}>Saved</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EngageScene() {
  const replies = [
    { tone: "Ask", t: "Curious how you handle this with a team that's already remote-first?" },
    { tone: "Story", t: "We tried exactly this last quarter. The first month was ugly, the third changed everything." },
  ];
  return (
    <div style={SCENE_PAD}>
      <div className="reel-in" style={{ ...card, padding: "12px 14px", marginBottom: 12, ...d(0) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 30, height: 30, borderRadius: 9999, background: "linear-gradient(135deg,#cfe0f7,#9dc2ff)", flexShrink: 0 }} />
          <span>
            <span style={{ display: "block", font: "600 12.5px/1.2 var(--font-sans-brand)", color: V2.ink }}>Ambesh Tiwari</span>
            <span style={{ display: "block", font: "400 11px/1.2 var(--font-sans-brand)", color: "#8B95A1" }}>Partner · posted 2h ago</span>
          </span>
        </div>
        <p style={{ margin: "10px 0 0", font: "400 12.5px/1.5 var(--font-sans-brand)", color: "#374151" }}>
          Most hiring problems are actually positioning problems in disguise.
        </p>
      </div>
      <div className="reel-in" style={{ ...label, margin: "0 4px 10px", display: "flex", alignItems: "center", gap: 8, ...d(250) }}>
        Suggested replies
        <span className="reel-typing" aria-hidden><i /><i /><i /></span>
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        {replies.map((r, i) => (
          <div key={r.tone} className="reel-in" style={{
            ...card, boxShadow: "none", padding: "11px 13px",
            border: `1px solid ${i === 0 ? "rgba(10,102,194,0.35)" : "rgba(15,20,26,0.08)"}`, ...d(900 + i * 220),
          }}>
            <span style={{ ...chip(true), fontWeight: 600, fontSize: 10, padding: "4px 8px" }}>{r.tone}</span>
            <p style={{ margin: "9px 0 0", font: "400 12.5px/1.45 var(--font-sans-brand)", color: "#374151" }}>{r.t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CompoundScene() {
  const weeks = [0.28, 0.36, 0.33, 0.47, 0.55, 0.62, 0.74, 0.9];
  return (
    <div style={SCENE_PAD}>
      <div className="reel-in" style={{ ...card, padding: 16, ...d(0) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span>
            <span style={{ display: "block", font: "700 14px/1.2 var(--font-sans-brand)", color: V2.ink }}>Profile reach</span>
            <span style={{ display: "block", marginTop: 3, font: "400 11.5px/1.2 var(--font-sans-brand)", color: "#8B95A1" }}>Last 8 weeks · sample</span>
          </span>
          <span className="reel-pop" style={{ ...chip(true), fontWeight: 600, ...d(1100) }}>Every week, posted</span>
        </div>
        <div style={{ marginTop: 16, height: 120, display: "flex", alignItems: "flex-end", gap: 8 }}>
          {weeks.map((h, i) => (
            <i key={i} className="reel-col" style={{
              flex: 1, height: "100%", borderRadius: "6px 6px 2px 2px",
              background: i === weeks.length - 1 ? "linear-gradient(180deg,#1C83D3,#0066B2)" : "#D6E6F7",
              "--h": h, ...d(150 + i * 80),
            }} />
          ))}
        </div>
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {[["Posts", "24"], ["Comments", "86"], ["Inbound DMs", "7"]].map(([k, v], i) => (
            <div key={k} className="reel-in" style={{ background: "#F6F9FC", borderRadius: 10, padding: "9px 10px", ...d(800 + i * 110) }}>
              <span style={{ display: "block", ...label, fontSize: 9.5 }}>{k}</span>
              <span style={{ display: "block", marginTop: 6, font: "700 16px/1 var(--font-sans-brand)", color: V2.ink }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StackedStep({ step }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const Icon = step.icon;
  return (
    <li
      ref={ref}
      style={{
        background: "#fff",
        border: "1px solid rgba(15,20,26,0.08)",
        borderRadius: 22,
        overflow: "hidden",
        boxShadow: "0 1px 2px rgba(15,20,26,0.04), 0 22px 44px -32px rgba(0,102,178,0.45)",
      }}
    >
      <div style={{ display: "flex", gap: 14, padding: "18px 18px 16px" }}>
        <span style={{ width: 40, height: 40, borderRadius: 13, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: V2.blue, color: "#fff" }}>
          <Icon size={18} />
        </span>
        <span>
          <span style={{ display: "block", font: "600 11px/1 var(--font-sans-brand)", color: V2.blue, letterSpacing: ".12em" }}>
            STEP {step.n} · {step.meta}
          </span>
          <span style={{ display: "block", marginTop: 7, font: "700 17px/1.25 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.02em" }}>
            {step.title}
          </span>
          <span style={{ display: "block", marginTop: 6, font: "400 14px/1.55 var(--font-sans-brand)", color: "#525B66" }}>
            {step.desc}
          </span>
        </span>
      </div>
      <div
        style={{
          position: "relative",
          height: 320,
          borderTop: "1px solid rgba(15,20,26,0.06)",
          background: "radial-gradient(120% 80% at 80% 0%, rgba(0,102,178,0.08), transparent 55%), linear-gradient(180deg, #F8FBFF 0%, #EEF5FC 100%)",
        }}
      >
        {seen && (
          <div style={{ position: "absolute", inset: 0 }}>
            <StepVisual step={step} />
          </div>
        )}
      </div>
    </li>
  );
}

const SCENES = {
  dna: DnaScene,
  ideas: IdeasScene,
  write: WriteScene,
  library: LibraryScene,
  engage: EngageScene,
  compound: CompoundScene,
};

function StepVisual({ step }) {
  const Scene = SCENES[step.kind];
  return <Scene />;
}

export default HowItWorksV2;
