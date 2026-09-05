"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { V2 } from "./Tokens";
import { ArrowRight, Bot, MessageSq, Search, Star, TrendUp, Users } from "./Icons";
import MiniPost from "./MiniPost";
import { SectionHead, TypewriterWords } from "./SectionsA";
import { startFreeTrial } from "@/lib/landingCta";
import { HOW } from "@/lib/landingCopy";

// Copy is approved and lives in lib/landingCopy; only the visuals belong here.
const STEP_VISUALS = [
  { meta: "2 min setup", icon: Users, kind: "shot", image: "/assets/illustrations/launch-campaign.png", caption: "Voice, topics, and goals — captured once." },
  { meta: "Daily", icon: Search, kind: "ideas" },
  { meta: "Minutes", icon: Bot, kind: "write" },
  { meta: "Yours forever", icon: Star, kind: "library" },
  { meta: "Every day", icon: MessageSq, kind: "engage" },
  { meta: "Every week", icon: TrendUp, kind: "shot", image: "/assets/illustrations/monthly-analytics.png", caption: "Watch the flywheel in your analytics." },
];

const STEPS = HOW.steps.map((s, i) => ({
  ...s,
  ...STEP_VISUALS[i],
  n: String(i + 1).padStart(2, "0"),
}));

export function HowItWorksV2() {
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(0);
  const pinRef = useRef(null);
  const ticking = useRef(false);
  const step = STEPS[active];

  useEffect(() => {
    const update = () => {
      ticking.current = false;
      const el = pinRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      const p = scrolled / total;
      const raw = p * STEPS.length;
      const idx = Math.min(STEPS.length - 1, Math.max(0, Math.floor(raw)));
      setActive((prev) => (prev === idx ? prev : idx));
      setFill(Math.min(1, Math.max(0, raw - idx)));
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const select = (i) => {
    const el = pinRef.current;
    if (!el) {
      setActive(i);
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    const y = top + ((i + 0.2) / STEPS.length) * total;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 lg:scroll-mt-32"
      style={{ background: V2.creamDeep, position: "relative" }}
    >
      {/* Pin height must track STEPS.length — the scroll maths divides by it. */}
      <div
        ref={pinRef}
        className="relative"
        style={{ height: `calc(${STEPS.length} * 100svh)` }}
      >
        <div
        className="sticky top-0 flex items-center h-svh overflow-hidden"
        style={{ padding: "80px 0 24px" }}
        >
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
            <SectionHead
              center
              eyebrow={HOW.eyebrow}
              title={
                <>
                  {HOW.title}{" "}
                  <TypewriterWords text={HOW.titleAccent} color={V2.coral} />
                </>
              }
              sub={HOW.sub}
            />

            <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-5">
                <div
                  className="flex lg:hidden gap-2 overflow-x-auto pb-3 -mx-1 px-1"
                  role="tablist"
                  aria-label="How LinkAssist works"
                  style={{ scrollbarWidth: "none" }}
                >
                  {STEPS.map((s, i) => (
                    <button
                      key={s.n}
                      type="button"
                      role="tab"
                      aria-selected={active === i}
                      onClick={() => select(i)}
                      style={{
                        flexShrink: 0,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "10px 14px",
                        borderRadius: 9999,
                        border: active === i ? "1px solid rgba(0,102,178,0.35)" : "1px solid rgba(15,20,26,0.10)",
                        background: active === i ? "#fff" : "transparent",
                        color: active === i ? V2.blue : "#5C6670",
                        font: "600 13px/1 var(--font-sans-brand)",
                        cursor: "pointer",
                        boxShadow: active === i ? "0 8px 20px -12px rgba(0,102,178,0.35)" : "none",
                      }}
                    >
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: 9999,
                          background: active === i ? V2.blue : "rgba(15,20,26,0.08)",
                          color: active === i ? "#fff" : "#5C6670",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          font: "700 10px/1 var(--font-sans-brand)",
                        }}
                      >
                        {s.n}
                      </span>
                      {s.title}
                    </button>
                  ))}
                </div>

                <div className="hidden lg:block" role="tablist" aria-label="How LinkAssist works" style={{ position: "relative" }}>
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
                              <span
                                style={{
                                  display: "block",
                                  height: "100%",
                                  width: `${Math.max(8, fill * 100)}%`,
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
                      {step.n} / 05
                    </span>
                  </div>

                  <div
                    className="h-[220px] sm:h-[280px] lg:h-[min(380px,42svh)]"
                    style={{
                      position: "relative",
                      background:
                        "radial-gradient(120% 80% at 80% 0%, rgba(0,102,178,0.08), transparent 55%), linear-gradient(180deg, #F8FBFF 0%, #EEF5FC 100%)",
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={step.n}
                        initial={{ opacity: 0, y: 16, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.99 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        style={{ position: "absolute", inset: 0 }}
                      >
                        <StepVisual step={step} />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="lg:hidden" style={{ padding: "18px 20px 20px" }}>
                    <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.blue, letterSpacing: ".12em" }}>
                      STEP {step.n} · {step.meta}
                    </div>
                    <h3 style={{ marginTop: 8, font: "700 20px/1.25 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.02em" }}>
                      {step.title}
                    </h3>
                    <p style={{ marginTop: 8, font: "400 14px/1.55 var(--font-sans-brand)", color: "#525B66" }}>{step.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-10 pb-16 md:pb-24 flex flex-col sm:flex-row items-center justify-center gap-4">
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
          No credit card · First post in under 10 minutes
        </span>
      </div>
    </section>
  );
}

function StepVisual({ step }) {
  if (step.kind === "shot") {
    return (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "18px 18px 16px" }}>
        <div
          style={{
            flex: 1,
            borderRadius: 16,
            overflow: "hidden",
            background: "#fff",
            border: "1px solid rgba(15,20,26,0.08)",
            boxShadow: "0 18px 40px -24px rgba(15,20,26,0.28)",
          }}
        >
          <img
            src={step.image}
            alt={step.title}
            style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "top center", display: "block" }}
          />
        </div>
        {step.caption && (
          <div style={{ marginTop: 12, font: "500 12px/1.4 var(--font-sans-brand)", color: "#5C6670", textAlign: "center" }}>
            {step.caption}
          </div>
        )}
      </div>
    );
  }

  if (step.kind === "ideas") {
    const ideas = [
      { tag: "Hook", t: "I stopped posting daily. My reach went up.", tone: "Contrarian" },
      { tag: "Story", t: "The email I almost didn’t send — and the inbound it created.", tone: "Founder" },
      { tag: "Playbook", t: "A 20-minute Friday system for a full LinkedIn week.", tone: "Tactical" },
    ];
    return (
      <div style={{ height: "100%", padding: "28px 24px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.blue, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 14 }}>
          Today’s ideas
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {ideas.map((idea, i) => (
            <motion.div
              key={idea.t}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 * i, duration: 0.35 }}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                background: "#fff",
                border: "1px solid rgba(15,20,26,0.08)",
                borderRadius: 16,
                padding: "14px 16px",
                boxShadow: "0 10px 24px -18px rgba(15,20,26,0.35)",
              }}
            >
              <span
                style={{
                  font: "700 11px/1 var(--font-sans-brand)",
                  color: V2.blue,
                  background: V2.coralTint,
                  padding: "6px 8px",
                  borderRadius: 8,
                  letterSpacing: ".04em",
                  flexShrink: 0,
                }}
              >
                {idea.tag}
              </span>
              <span style={{ flex: 1 }}>
                <span style={{ display: "block", font: "600 14px/1.4 var(--font-sans-brand)", color: V2.ink }}>{idea.t}</span>
                <span style={{ display: "block", marginTop: 4, font: "400 12px/1 var(--font-sans-brand)", color: "#8B95A1" }}>{idea.tone}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (step.kind === "write") {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <div style={{ position: "relative", transform: "rotate(-1.5deg)" }}>
          <MiniPost
            width={320}
            time="Draft"
            pinned
            body={"Most founders treat LinkedIn like a billboard.\n\nThe ones who win treat it like a conversation they can keep — without living in the app."}
          />
          <div
            style={{
              position: "absolute",
              right: -12,
              bottom: -12,
              background: V2.ink,
              color: "#fff",
              font: "600 11px/1 var(--font-sans-brand)",
              padding: "8px 12px",
              borderRadius: 9999,
              boxShadow: "0 10px 20px -10px rgba(15,20,26,0.5)",
            }}
          >
            Sounds like you ✓
          </div>
        </div>
      </div>
    );
  }

  if (step.kind === "engage") {
    const replies = [
      { tone: "Agree + add", t: "The hiring bar point lands. We saw the same thing when we stopped over-indexing on years of experience." },
      { tone: "Ask", t: "Curious how you handle this with a team that's already remote-first?" },
      { tone: "Story", t: "We tried exactly this last quarter. The first month was ugly, the third changed everything." },
    ];
    return (
      <div style={{ height: "100%", padding: "24px 20px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{
          background: "#fff", border: "1px solid rgba(15,20,26,0.08)", borderRadius: 14,
          padding: "12px 14px", marginBottom: 12,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 30, height: 30, borderRadius: 9999, background: "linear-gradient(135deg,#cfe0f7,#9dc2ff)", flexShrink: 0 }} />
            <span>
              <span style={{ display: "block", font: "600 12.5px/1.2 var(--font-sans-brand)", color: V2.ink }}>Marc Bowen</span>
              <span style={{ display: "block", font: "400 11px/1.2 var(--font-sans-brand)", color: "#8B95A1" }}>Partner · posted 2h ago</span>
            </span>
          </div>
          <p style={{ margin: "10px 0 0", font: "400 12.5px/1.5 var(--font-sans-brand)", color: "#374151" }}>
            Most hiring problems are actually positioning problems in disguise.
          </p>
        </div>

        <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: "#8B95A1", letterSpacing: ".1em", textTransform: "uppercase", margin: "0 4px 10px" }}>
          Suggested replies
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          {replies.map((r, i) => (
            <motion.div
              key={r.tone}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.07 * i }}
              style={{
                background: "#fff", border: `1px solid ${i === 0 ? "rgba(10,102,194,0.35)" : "rgba(15,20,26,0.08)"}`,
                borderRadius: 14, padding: "11px 13px",
              }}
            >
              <span style={{
                font: "600 10px/1 var(--font-sans-brand)", color: V2.blue, background: V2.coralTint,
                padding: "4px 8px", borderRadius: 9999,
              }}>
                {r.tone}
              </span>
              <p style={{ margin: "9px 0 0", font: "400 12.5px/1.45 var(--font-sans-brand)", color: "#374151" }}>{r.t}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  const saved = [
    { name: "Atul Gupta", body: "The 3-line hook that doubled my comments last week.", likes: "2.1K" },
    { name: "Shweta", body: "Stop writing for the algorithm. Write for one person in your ICP.", likes: "980" },
    { name: "Raj Shekhar", body: "A simple Friday recap format I reuse every month.", likes: "640" },
  ];

  return (
    <div style={{ height: "100%", padding: "24px 20px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14, padding: "0 4px" }}>
        <span style={{ font: "700 14px/1 var(--font-sans-brand)", color: V2.ink }}>Swipe library</span>
        <span style={{ font: "500 12px/1 var(--font-sans-brand)", color: "#8B95A1" }}>24 saved</span>
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        {saved.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i }}
            style={{
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
              background: "#fff",
              border: "1px solid rgba(15,20,26,0.08)",
              borderRadius: 14,
              padding: "12px 14px",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                marginTop: 6,
                borderRadius: 99,
                background: i === 0 ? V2.blue : "#C5D3E0",
                flexShrink: 0,
              }}
            />
            <span style={{ flex: 1 }}>
              <span style={{ display: "block", font: "600 13px/1.4 var(--font-sans-brand)", color: V2.ink }}>{p.body}</span>
              <span style={{ display: "block", marginTop: 4, font: "400 11px/1 var(--font-sans-brand)", color: "#8B95A1" }}>
                {p.name} · {p.likes} reactions
              </span>
            </span>
            <span
              style={{
                font: "600 10px/1 var(--font-sans-brand)",
                color: V2.blue,
                background: V2.coralTint,
                padding: "5px 8px",
                borderRadius: 9999,
                flexShrink: 0,
              }}
            >
              Saved
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default HowItWorksV2;
