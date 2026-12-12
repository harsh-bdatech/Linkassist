// SectionsE - the narrative spine from the approved copy: Problem cost,
// diagnosis loop, alternatives, product, comparison, outcomes, audience.
// Source-backed components & patterns adapted from Watermelon MCP.
"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { V2 } from "./Tokens";
import {
  AlertCircle, Bot, Building2, Check, ChevDown, ChevRight,
  Clock, FileText, Globe, Repeat2, Shield, Sparkles,
  TrendUp, Type, X, Zap,
} from "./Icons";
import FramerScroll from "./FramerScroll";
import { SectionHead, RevealWords } from "./SectionsA";
import {
  ALTERNATIVES, AUDIENCE, COMPARE, COST, DIAGNOSIS, OUTCOMES, PRODUCT,
} from "@/lib/landingCopy";
import { cn } from "@/lib/utils";
import {
  HiQuestionMarkCircle,
  HiSearch,
  HiUsers,
  HiChip,
  HiAdjustments,
  HiPencilAlt,
  HiBackspace,
  HiRefresh,
  HiXCircle,
  HiSpeakerphone,
  HiCode,
  HiBriefcase,
  HiUserGroup,
  HiLightningBolt,
  HiCurrencyDollar,
  HiScale,
  HiCube,
  HiServer,
} from "react-icons/hi";

const ALT_ICONS = [Clock, Bot, Type, Building2, FileText, AlertCircle];

const HAIRLINE = "rgba(15,20,26,0.08)";

// Shared shell so every new section bands and pads identically across the page.
function Band({ children, background = "#fff", id, className = "" }) {
  return (
    <section id={id} className={`la-sec scroll-mt-24 lg:scroll-mt-32 ${className}`} style={{ background }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">{children}</div>
    </section>
  );
}

function Head({ copy, center = false }) {
  return (
    <SectionHead
      center={center}
      eyebrow={copy.eyebrow}
      title={<>{copy.title} <RevealWords text={copy.titleAccent} color={V2.coral} /></>}
      sub={copy.sub}
    />
  );
}

function Footnote({ children }) {
  return (
    <div style={{
      marginTop: 48, maxWidth: 780, marginLeft: "auto", marginRight: "auto",
      padding: "20px 28px", borderRadius: 16,
      background: "rgba(255,255,255,0.7)", border: `1px solid ${HAIRLINE}`,
      boxShadow: "0 2px 8px rgba(15,20,26,0.03)", textAlign: "center",
    }}>
      <p style={{
        margin: 0, font: "400 clamp(14.5px, 1.8vw, 16px)/1.65 var(--font-sans-brand)",
        color: "#4B5563", textWrap: "pretty",
      }}>
        {children}
      </p>
    </div>
  );
}

// ============================================================================
// Chapter 02 · The Cost
// The six costs as a receipt printing out of a slot; the footnote is its footer.
// ============================================================================

const MONO = "var(--font-geist-mono), ui-monospace, Menlo, monospace";
const PRINT_S = 2.4;
const PRINT_DWELL_MS = 500;

function CostReceipt() {
  const ref = useRef(null);
  // In view once its top is in the upper 60% of the screen; it is taller than a phone screen.
  const inView = useInView(ref, { margin: "0px 0px -40% 0px" });
  const [printed, setPrinted] = useState(false);
  const r = COST.receipt;

  // Print once the reader settles on it; touch readers scroll past, so print at once for them.
  useEffect(() => {
    if (printed || !inView) return;
    const touch = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
    const t = setTimeout(() => setPrinted(true), touch ? 0 : PRINT_DWELL_MS);
    return () => clearTimeout(t);
  }, [inView, printed]);
  const rule = <div style={{ margin: "18px 0", borderTop: "1.5px dashed #CBD2D9" }} />;

  return (
    <div ref={ref} className="mx-auto" style={{ width: "min(460px, 100%)" }}>
      <div aria-hidden style={{
        position: "relative", zIndex: 2, height: 14, margin: "0 -14px", borderRadius: 9999,
        background: "linear-gradient(180deg, #2A3747, #0F141A)", boxShadow: "0 8px 18px -8px rgba(15,20,26,0.6)",
      }} />
      {/* The paper is clipped at the slot so it reads as printing out of it. */}
      <div style={{ overflow: "hidden", margin: "-7px -32px 0", padding: "7px 32px 56px" }}>
        <div style={{ filter: "drop-shadow(0 22px 26px rgba(15,20,26,0.16))" }}>
          <motion.div
            className="cost-receipt"
            initial={{ y: "-101%" }}
            animate={printed ? { y: "0%" } : undefined}
            transition={{ duration: PRINT_S, ease: [0.45, 0, 0.25, 1] }}
            style={{ position: "relative", background: "#fff", padding: "30px 26px 44px" }}
          >
            <div style={{ textAlign: "center", font: `700 14px/1.3 ${MONO}`, letterSpacing: ".3em", color: V2.ink }}>RECEIPT</div>
            <div style={{ marginTop: 6, textAlign: "center", font: `400 13px/1.4 ${MONO}`, color: "#5C6670" }}>{r.period}</div>
            {rule}
            <div style={{ display: "grid", gap: 14 }}>
              {COST.cards.map((c, i) => (
                <div key={c.t} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "3px 16px" }}>
                  <span style={{ font: `600 13.5px/1.35 ${MONO}`, color: V2.ink }}>{c.t}</span>
                  <span style={{ font: `700 13.5px/1.35 ${MONO}`, color: "#DC2626", textAlign: "right" }}>&minus;{r.charges[i]}</span>
                  <span style={{ gridColumn: "1 / -1", font: `400 13px/1.5 ${MONO}`, color: "#5C6670" }}>{c.d}</span>
                </div>
              ))}
            </div>
            {rule}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, font: `800 15px/1.3 ${MONO}`, color: V2.ink }}>
              <span>TOTAL</span>
              <span style={{ textAlign: "right" }}>{r.total}</span>
            </div>
            {rule}
            <p style={{ margin: 0, textAlign: "center", font: `400 13px/1.6 ${MONO}`, color: "#5C6670", textWrap: "pretty" }}>{COST.footnote}</p>
            <p style={{ margin: "12px 0 0", textAlign: "center", font: `700 13px/1.4 ${MONO}`, color: "#DC2626" }}>{r.renews}</p>
            <div aria-hidden className="cost-barcode" />

            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 1.8, rotate: -20 }}
              animate={printed ? { opacity: 1, scale: 1, rotate: -12 } : undefined}
              transition={{ delay: PRINT_S + 0.2, type: "spring", bounce: 0.4, visualDuration: 0.35 }}
              style={{
                position: "absolute", top: 22, right: 18, padding: "6px 10px", borderRadius: 6,
                border: "2.5px solid #DC2626", color: "#DC2626", textTransform: "uppercase",
                font: `800 13px/1 ${MONO}`, letterSpacing: ".14em", mixBlendMode: "multiply",
              }}
            >
              {r.stamp}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function CostV2() {
  return (
    <Band background={V2.cream} id="cost">
      <Head copy={COST} center />
      <div className="mt-10 md:mt-14">
        <CostReceipt />
      </div>
    </Band>
  );
}

// Backward-compatible alias for any tweak references
export const CardGridV2 = CostV2;

// ============================================================================
// Chapter 03 · The Real Problem
// Source pattern: Watermelon workflow stepper & progressive loop visual
// Represents the 8-step cycle of frustration that traps founders without a system.
// ============================================================================

// Boxes of every [data-node] inside ref, grouped by name and relative to it, so connectors can be
// drawn between whatever the responsive layout actually rendered.
function useNodeBoxes(ref) {
  const [boxes, setBoxes] = useState(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const c = el.getBoundingClientRect();
      const of = {};
      el.querySelectorAll("[data-node]").forEach((n) => {
        const r = n.getBoundingClientRect();
        const l = r.left - c.left, t = r.top - c.top;
        (of[n.dataset.node] ||= []).push({ l, t, r: l + r.width, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2 });
      });
      setBoxes({ w: c.width, h: c.height, of });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [ref]);
  return boxes;
}

function elbow(x1, y1, x2, y2) {
  const my = (y1 + y2) / 2;
  if (Math.abs(x2 - x1) < 1) return `M${x1} ${y1}V${y2}`;
  const dir = x2 > x1 ? 1 : -1;
  const r = Math.min(14, Math.abs(x2 - x1) / 2, (y2 - y1) / 4);
  return `M${x1} ${y1}V${my - r}Q${x1} ${my} ${x1 + dir * r} ${my}H${x2 - dir * r}Q${x2} ${my} ${x2} ${my + r}V${y2}`;
}

function spine(x, y1, x2, y2) {
  const r = Math.min(10, Math.max(0, (y2 - y1) / 2));
  return `M${x} ${y1}V${y2 - r}Q${x} ${y2} ${x + r} ${y2}H${x2}`;
}

const LOOP_STEP_DETAILS = [
  {
    icon: HiQuestionMarkCircle,
    iconColor: "text-amber-500",
    tag: "Blank Screen",
    desc: "Starting cold every morning with zero pre-approved angles or direction.",
  },
  {
    icon: HiSearch,
    iconColor: "text-sky-500",
    tag: "Aimless Browsing",
    desc: "Scrolling LinkedIn feeds hoping random inspiration strikes.",
  },
  {
    icon: HiUsers,
    iconColor: "text-indigo-500",
    tag: "Comparison Trap",
    desc: "Seeing others post consistently while you feel behind.",
  },
  {
    icon: HiChip,
    iconColor: "text-purple-500",
    tag: "Generic Output",
    desc: "Pasting a prompt and getting robotic AI copy that lacks authority.",
  },
  {
    icon: HiAdjustments,
    iconColor: "text-blue-500",
    tag: "Prompt Tweaking",
    desc: "Wasting 20 minutes tweaking instructions to sound more natural.",
  },
  {
    icon: HiPencilAlt,
    iconColor: "text-emerald-500",
    tag: "Manual Struggle",
    desc: "Drafting from scratch while answering Slack messages and calls.",
  },
  {
    icon: HiBackspace,
    iconColor: "text-rose-500",
    tag: "Second-Guessing",
    desc: "Feeling the post isn't quite right, then hitting select-all delete.",
  },
  {
    icon: HiRefresh,
    iconColor: "text-orange-500",
    tag: "Energy Depleted",
    desc: "Starting over until meetings start and creative energy runs out.",
  },
];

// Alternate rows run right to left so the chain reads as one unbroken snake: 2 columns on
// tablets (1-2, 4-3, ...) and 4 on desktop (1-4, 8-5).
const SNAKE_ORDER = [
  "md:order-1 lg:order-1", "md:order-2 lg:order-2", "md:order-4 lg:order-3", "md:order-3 lg:order-4",
  "md:order-5 lg:order-8", "md:order-6 lg:order-7", "md:order-8 lg:order-6", "md:order-7 lg:order-5",
];
const CHAIN_HOLD_MS = { step: 1000, end: 1700, back: 1500 };

function chainPaths({ of }) {
  const steps = of.step, end = of["loop-end"][0];
  const link = (a, b) => {
    if (Math.abs(a.t - b.t) < 4) return b.cx > a.cx ? `M${a.r} ${a.cy}H${b.l}` : `M${a.l} ${a.cy}H${b.r}`;
    return elbow(a.cx, a.b, b.cx, b.t);
  };
  const first = steps[0], last = steps[steps.length - 1];
  const x = Math.min(end.l, ...steps.map((st) => st.l)) - 16;
  return {
    links: steps.slice(1).map((b, i) => link(steps[i], b)),
    toEnd: elbow(last.cx, last.b, last.cx, end.t),
    back: `M${end.l} ${end.cy}H${x + 12}Q${x} ${end.cy} ${x} ${end.cy - 12}V${first.cy + 12}Q${x} ${first.cy} ${x + 12} ${first.cy}H${first.l}`,
  };
}

function WorkflowLoopTrack({ steps, end }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const chainRef = useRef(null);
  const geo = useNodeBoxes(chainRef);
  const inView = useInView(chainRef, { amount: 0.3 });
  const reduce = useReducedMotion();
  // -1 idle, 0-7 the steps in order, 8 nothing gets posted, 9 back to step one.
  const [flow, setFlow] = useState(-1);
  const running = inView && hoveredIdx === null && !reduce;
  const paths = geo?.of["loop-end"] && chainPaths(geo);

  useEffect(() => {
    if (!running) return;
    const ms = flow === 8 ? CHAIN_HOLD_MS.end : flow === 9 ? CHAIN_HOLD_MS.back : CHAIN_HOLD_MS.step;
    const t = setTimeout(() => setFlow((f) => (f + 1) % 10), flow === -1 ? 400 : ms);
    return () => clearTimeout(t);
  }, [flow, running]);

  const trace = paths && (
    flow >= 1 && flow <= 7 ? { d: paths.links[flow - 1], color: "#0A66C2", dur: 0.4 }
      : flow === 8 ? { d: paths.toEnd, color: "#F43F5E", dur: 0.4 }
        : flow === 9 ? { d: paths.back, color: "#F43F5E", dur: 1.1 } : null
  );

  return (
    <div className="max-w-[1060px] mx-auto mt-10 md:mt-14">
      {/* Visual loop wrapper with rich depth */}
      <div className="rounded-3xl border border-slate-200/90 bg-[#F8FBFF] p-6 sm:p-8 md:p-10 shadow-[0_24px_54px_-20px_rgba(10,102,194,0.08)] relative overflow-hidden">
        {/* Ambient background glow accents */}
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-blue-100/40 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-rose-100/30 blur-3xl pointer-events-none"
        />

        {/* Top Status Bar */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/70">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/70 text-rose-700 text-[13px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              The Inconsistent Founder Loop
            </span>
            <span className="hidden sm:inline text-[13px] text-slate-400">·</span>
            <span className="hidden sm:inline text-[13px] font-medium text-slate-500">
              8 friction steps without a system
            </span>
          </div>

          <div className="inline-flex items-center gap-3 text-[13px] font-medium text-slate-600 bg-white/85 border border-slate-200/60 rounded-xl px-3.5 py-1.5 shadow-sm">
            <span>Output: <strong className="text-rose-700 font-semibold">0 Posts</strong></span>
          </div>
        </div>

        <div ref={chainRef} className="relative">
        {paths && (
          <svg aria-hidden className="absolute inset-0 pointer-events-none" width={geo.w} height={geo.h} style={{ overflow: "visible" }}>
            <defs>
              <marker id="chain-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 0L8 4L0 8z" fill="#94A3B8" />
              </marker>
              <marker id="chain-back" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0 0L8 4L0 8z" fill="#FB7185" />
              </marker>
            </defs>
            {paths.links.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="#CBD5E1" strokeWidth={1.75} markerEnd="url(#chain-arrow)" />
            ))}
            <path d={paths.toEnd} fill="none" stroke="#FDA4AF" strokeWidth={1.75} markerEnd="url(#chain-back)" />
            <path d={paths.back} fill="none" stroke="#FDA4AF" strokeWidth={1.75} strokeDasharray="5 6" markerEnd="url(#chain-back)" />
            {trace && (
              <motion.path key={flow} d={trace.d} fill="none" stroke={trace.color} strokeWidth={2.75} strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: trace.dur, ease: "easeInOut" }} />
            )}
          </svg>
        )}

        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-x-7 md:gap-y-10">
          {steps.map((title, idx) => {
            const detail = LOOP_STEP_DETAILS[idx] || {};
            const Icon = detail.icon || HiQuestionMarkCircle;
            const isHovered = hoveredIdx === null ? flow === idx : hoveredIdx === idx;
            const passed = hoveredIdx === null && flow > idx;

            return (
              <motion.div
                key={title}
                data-node="step"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={cn(
                  SNAKE_ORDER[idx],
                  "relative flex flex-col justify-between rounded-2xl p-5 transition-all duration-300",
                  "bg-white border shadow-sm",
                  isHovered
                    ? "border-[#0A66C2]/40 shadow-[0_12px_30px_rgba(10,102,194,0.12)] -translate-y-0.5"
                    : "border-slate-200/80 hover:border-slate-300"
                )}
              >
                <div>
                  {/* Top card row: Squircle Icon + Mono Number + Direction Indicator */}
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="size-fit rounded-xl bg-slate-100/90 p-0.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-[inset_0_-2px_0.5px_0px_rgba(0,0,0,0.02),inset_0px_2px_0_2px_rgba(255,255,255,1),0_0px_6px_0_rgba(0,0,0,0.07),0_2px_4px_0_rgba(0,0,0,0.05)]">
                        <Icon className={cn("h-5 w-5", detail.iconColor || "text-[#0A66C2]")} />
                      </div>
                    </div>

                    <span className={cn(
                      "text-[13px] font-bold font-mono tracking-wider transition-colors duration-300",
                      isHovered ? "text-[#0A66C2]" : passed ? "text-[#0A66C2]/45" : "text-slate-400",
                    )}>
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h4 className="text-[15px] font-semibold text-slate-900 leading-snug tracking-tight">
                    {title}
                  </h4>

                  {/* Micro Description */}
                  <p className="mt-1.5 text-[13px] text-slate-500 leading-relaxed">
                    {detail.desc}
                  </p>
                </div>

                {/* Bottom Inset Tag Badge */}
                <div className="mt-4 pt-2 border-t border-slate-100">
                  <div className="inline-flex rounded-lg bg-slate-100/80 p-0.5">
                    <span className="text-[13px] font-medium text-slate-600 rounded-md bg-white/90 px-2 py-0.5 shadow-[inset_0_-1px_0px_rgba(0,0,0,0.02),inset_0px_1px_0px_rgba(255,255,255,1),0_1px_2px_rgba(0,0,0,0.04)]">
                      {detail.tag}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* The Terminal Bottleneck Drop-Off Card */}
        <motion.div
          data-node="loop-end"
          animate={flow === 8 ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={cn(
            "relative z-10 mt-10 rounded-2xl border-2 border-dashed bg-gradient-to-r from-rose-50/50 via-white to-rose-50/30 p-6 md:p-7 shadow-sm transition-colors duration-300",
            flow === 8 ? "border-rose-400" : "border-rose-200/90",
          )}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 shadow-inner shrink-0">
                <HiXCircle className="h-7 w-7" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    {end}
                  </h3>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-rose-100/80 text-rose-700 text-[13px] font-semibold">
                    The Daily Bottleneck
                  </span>
                </div>
                <p className="mt-1 text-[15px] sm:text-[14.5px] text-slate-600 leading-normal">
                  Another day slips by without building pipeline or compounding credibility.
                </p>
              </div>
            </div>

            <div className={cn(
              "inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border shadow-sm text-[13px] sm:text-[15px] font-semibold shrink-0 self-start lg:self-center transition-colors duration-300",
              flow === 9 ? "bg-[#0A66C2] border-[#0A66C2] text-white" : "bg-white border-slate-200/90 text-[#0A66C2]",
            )}>
              <Repeat2 size={16} className="shrink-0" />
              <span>Tomorrow, the exact same loop starts again</span>
            </div>
          </div>

          {/* 3 Diagnosis Takeaway Chips */}
          <div className="mt-5 pt-4 border-t border-rose-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[13px] text-slate-600">
            <div className="flex items-center gap-2 bg-white/75 rounded-lg px-3 py-1.5 border border-slate-200/50">
              <span className="text-rose-500 font-bold">✕</span>
              <span>Relying on motivation instead of process</span>
            </div>
            <div className="flex items-center gap-2 bg-white/75 rounded-lg px-3 py-1.5 border border-slate-200/50">
              <span className="text-rose-500 font-bold">✕</span>
              <span>Starting from a blank prompt every morning</span>
            </div>
            <div className="flex items-center gap-2 bg-white/75 rounded-lg px-3 py-1.5 border border-slate-200/50">
              <span className="text-rose-500 font-bold">✕</span>
              <span>Zero reusable voice DNA or swipe library</span>
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </div>
  );
}

// The loop as a ring: the eight steps sit on one circle, a blue arc keeps sweeping round them, and the
// middle never changes - nothing gets posted. Each time the dot passes the last step and comes
// back to the first, the middle pulses. Words only, no cards: the old 8-card grid (WorkflowLoopTrack,
// kept below as the fallback) said the same thing with five times the ink.
const RING_STEP_MS = 850;

function LoopRing({ steps, end }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0); // steps taken; keeps counting so the dot never spins backwards
  const N = steps.length;

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setN((v) => v + 1), RING_STEP_MS);
    return () => clearTimeout(t);
  }, [n, inView, reduce]);

  const cur = n % N;
  const laps = Math.floor(n / N);

  return (
    <div ref={ref} className="loop-ring" style={{ "--n": N }}>
      {/* the track */}
      <svg aria-hidden viewBox="0 0 100 100" className="loop-ring-track">
        <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(15,20,26,0.10)" strokeWidth="0.35" strokeDasharray="0.9 1.3" className="loop-ring-outer" />
      </svg>

      {/* the dot, carried round by rotating the whole layer */}
      {(
        <motion.div aria-hidden className="loop-ring-orbit rm-hide"
          initial={false} animate={{ rotate: n * (360 / N) }}
          transition={{ type: "spring", stiffness: 70, damping: 16 }}>
          {/* a blue arc on the track, from the last step up to the current one */}
          <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", rotate: "-90deg", overflow: "visible" }}>
            <circle cx="50" cy="50" r="40" pathLength="100" fill="none" stroke="#0A66C2" strokeWidth="0.9"
              strokeLinecap="round" strokeDasharray={`${100 / N} ${100 - 100 / N}`} strokeDashoffset={100 / N}
              className="loop-ring-outer" style={{ filter: "drop-shadow(0 0 1.5px rgba(10,102,194,0.6))" }} />
          </svg>
        </motion.div>
      )}

      {/* the steps, on the circle, starting at the top */}
      <ol className="loop-ring-steps">
        {steps.map((t, i) => {
          const a = (i / N) * Math.PI * 2 - Math.PI / 2;
          const on = !reduce && i === cur;
          return (
            <motion.li key={t}
              initial={false}
              animate={{ color: on ? "#0F141A" : "#7D8796", scale: on ? 1.08 : 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ "--cx": Math.cos(a).toFixed(4), "--cy": Math.sin(a).toFixed(4) }}
              data-on={on || undefined}>
              {t}
            </motion.li>
          );
        })}
      </ol>

      {/* the middle: where every lap ends */}
      <div className="loop-ring-core">
        <motion.svg key={`i${laps}`} viewBox="0 0 24 24" aria-hidden width="26" height="26"
          initial={reduce ? false : { rotate: -180, opacity: 0.4 }} animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 0 1 15.3-6.4L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.3 6.4L3 16M3 21v-5h5" />
        </motion.svg>
        <motion.p key={`e${laps}`}
          initial={reduce || laps === 0 ? false : { scale: 1.12, color: "#DC2626" }}
          animate={{ scale: 1, color: "#0F141A" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          {end}
        </motion.p>
      </div>
    </div>
  );
}

export function DiagnosisV2() {
  return (
    <Band background="#fff" id="problem">
      <Head copy={DIAGNOSIS} center />
      <LoopRing steps={DIAGNOSIS.loop} end={DIAGNOSIS.loopEnd} />
    </Band>
  );
}

// ============================================================================
// Chapter 04 · “I’ll figure it out myself.”
// Source pattern: Watermelon card-split-accordian (with spring physics)
// Detached active card treatment that focuses attention on one broken option at a time.
// ============================================================================

const SPRING_ACCORDION = { type: "spring", stiffness: 600, damping: 50, mass: 1 };
const ACCORDION_RADIUS = 18;

export function AlternativeRow({ item, index, openIndex, onToggle, Icon }) {
  const isOpen = index === openIndex;
  const isFirst = index === 0;
  const isLast = index === ALTERNATIVES.cards.length - 1;
  const isBeforeOpen = index === openIndex - 1;
  const isAfterOpen = index === openIndex + 1;
  const isAlone = (isAfterOpen && isLast) || (isBeforeOpen && isFirst);

  let topLeft = 0, topRight = 0, bottomLeft = 0, bottomRight = 0;
  if (isOpen || isAlone) {
    topLeft = topRight = bottomLeft = bottomRight = ACCORDION_RADIUS;
  } else if (isBeforeOpen) {
    bottomLeft = bottomRight = ACCORDION_RADIUS;
  } else if (isAfterOpen) {
    topLeft = topRight = ACCORDION_RADIUS;
  } else if (isFirst) {
    topLeft = topRight = ACCORDION_RADIUS;
  } else if (isLast) {
    bottomLeft = bottomRight = ACCORDION_RADIUS;
  }

  return (
    <motion.li layout style={{ listStyle: "none" }}>
      <motion.div
        layout
        transition={SPRING_ACCORDION}
        animate={{
          borderTopLeftRadius: topLeft,
          borderTopRightRadius: topRight,
          borderBottomLeftRadius: bottomLeft,
          borderBottomRightRadius: bottomRight,
          marginBlock: isOpen ? 10 : 0,
        }}
        style={{
          overflow: "hidden",
          background: isOpen ? "#fff" : "rgba(255,255,255,0.76)",
          borderStyle: "solid",
          borderColor: isOpen ? "rgba(10,102,194,0.28)" : HAIRLINE,
          borderTopWidth: isFirst || isAfterOpen || isOpen ? 1 : 0,
          borderBottomWidth: isLast || isBeforeOpen || isOpen ? 1 : 0,
          borderLeftWidth: 1,
          borderRightWidth: 1,
          boxShadow: isOpen ? "0 18px 36px -18px rgba(10,102,194,0.24)" : "none",
          transition: "border-color .22s ease, box-shadow .22s ease",
        }}
      >
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`alt-desc-${index}`}
          style={{
            display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between",
            gap: 16, padding: "18px 22px", background: "transparent", border: 0,
            cursor: "pointer", textAlign: "left",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
            <span style={{
              flexShrink: 0, width: 34, height: 34, borderRadius: 10,
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              background: isOpen ? V2.coral : V2.coralTint,
              color: isOpen ? "#fff" : V2.coral,
              transition: "background .22s, color .22s",
            }}>
              <Icon width={17} height={17} />
            </span>
            <span style={{
              font: "600 clamp(15px, 2vw, 17px)/1.35 var(--font-sans-brand)",
              color: isOpen ? V2.coral : V2.ink, letterSpacing: "-0.01em",
            }}>
              {item.t}
            </span>
          </span>
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={SPRING_ACCORDION}
            style={{ flexShrink: 0, color: isOpen ? V2.coral : "#5C6670", display: "inline-flex" }}
          >
            <ChevDown width={18} height={18} />
          </motion.span>
        </button>

        <motion.div
          id={`alt-desc-${index}`}
          initial={false}
          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
          transition={SPRING_ACCORDION}
          style={{ overflow: "hidden" }}
        >
          <p style={{
            margin: 0, padding: "0 22px 20px 70px",
            font: "400 clamp(14.5px, 1.8vw, 16px)/1.6 var(--font-sans-brand)",
            color: "#525B66", textWrap: "pretty",
          }}>
            {item.d}
          </p>
        </motion.div>
      </motion.div>
    </motion.li>
  );
}

export function AlternativesV2() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Band background={V2.cream} id="alternatives">
      <Head copy={ALTERNATIVES} center />
      <motion.ul layout style={{ maxWidth: 860, margin: "44px auto 0", padding: 0 }}>
        {ALTERNATIVES.cards.map((item, i) => (
          <AlternativeRow
            key={item.t}
            item={item}
            index={i}
            openIndex={openIndex}
            Icon={ALT_ICONS[i]}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </motion.ul>
    </Band>
  );
}

// ============================================================================
// Chapter 05 · Meet LinkAssist
// Source pattern: Watermelon onboarding-checklist / interactive bento stack
// Folds in "There is a better way" and showcases the 5 ready engines inside one software.
// ============================================================================

const ENGINE_METAS = [
  { label: "Ideation", badge: "Daily Ideas" },
  { label: "Strategy", badge: "Quarterly Grid" },
  { label: "Voice DNA", badge: "Matched" },
  { label: "Swipe Vault", badge: "Curated" },
  { label: "Engagement", badge: "Scheduled" },
];

export function ProductV2() {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <Band background={V2.creamDeep} id="product">
      <Head copy={PRODUCT} center />

      {/* Main product showcase card */}
      <div
        style={{
          maxWidth: 680,
          margin: "44px auto 0",
          borderRadius: 24,
          background: "#fff",
          border: `1px solid ${HAIRLINE}`,
          boxShadow: "0 22px 50px -24px rgba(15,20,26,0.18)",
          overflow: "hidden",
        }}
      >
        {/* Top system status bar - LinkAssist brand blue gradient */}
        <div
          style={{
            padding: "16px 24px",
            background: V2.blueGrad,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 9999,
                background: "#10B981",
                boxShadow: "0 0 0 4px rgba(16,185,129,0.25)",
              }}
            />
            <span style={{ font: "600 13px/1 var(--font-sans-brand)", letterSpacing: ".02em" }}>
              LinkAssist Intelligence Core · 5 Engines
            </span>
          </div>
          <span
            style={{
              padding: "4px 10px",
              borderRadius: 9999,
              background: "rgba(255,255,255,0.12)",
              font: "600 13px/1 var(--font-sans-brand)",
              color: "#8ED0FF",
              letterSpacing: ".04em",
            }}
          >
            Ready to Deploy
          </span>
        </div>

        {/* 5 lines interactive stack */}
        <div style={{ padding: "8px 0" }}>
          {PRODUCT.lines.map((line, i) => {
            const isSelected = activeItem === i;
            const meta = ENGINE_METAS[i] || { label: "Engine", badge: "Active" };

            return (
              <motion.div
                key={line}
                onClick={() => setActiveItem(i)}
                onMouseEnter={() => setActiveItem(i)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 14,
                  padding: "15px 24px",
                  cursor: "pointer",
                  background: isSelected ? "rgba(10,102,194,0.04)" : "transparent",
                  borderLeft: isSelected ? `3px solid ${V2.coral}` : "3px solid transparent",
                  borderBottom: i === PRODUCT.lines.length - 1 ? 0 : `1px solid ${HAIRLINE}`,
                  transition: "background .2s ease, border-color .2s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
                  <span
                    style={{
                      flexShrink: 0,
                      width: 24,
                      height: 24,
                      borderRadius: 9999,
                      background: isSelected ? V2.coral : V2.coralTint,
                      color: isSelected ? "#fff" : V2.coral,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background .2s, color .2s",
                    }}
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span
                    style={{
                      font: `${isSelected ? 600 : 500} 16px/1.4 var(--font-sans-brand)`,
                      color: isSelected ? V2.ink : "#374151",
                    }}
                  >
                    {line}
                  </span>
                </div>

                <div className="hidden sm:flex items-center gap-2">
                  <span
                    style={{
                      font: "500 13px/1 var(--font-sans-brand)",
                      color: isSelected ? V2.blue : "#4B5563",
                      padding: "4px 8px",
                      borderRadius: 6,
                      background: isSelected ? "rgba(10,102,194,0.08)" : "rgba(15,20,26,0.04)",
                      transition: "background .2s, color .2s",
                    }}
                  >
                    {meta.badge}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Punch callout */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}
        style={{
          maxWidth: 680,
          margin: "32px auto 0",
          textAlign: "center",
          padding: "16px 24px",
          borderRadius: 16,
          background: "#fff",
          border: `1px solid ${HAIRLINE}`,
        }}
      >
        <p
          style={{
            margin: 0,
            font: "700 clamp(16px, 2.2vw, 19px)/1.5 var(--font-sans-brand)",
            color: V2.ink,
            letterSpacing: "-0.015em",
            textWrap: "pretty",
          }}
        >
          {PRODUCT.punch}
        </p>
      </motion.div>

      {/* Two body paragraphs */}
      <div style={{ maxWidth: 780, margin: "28px auto 0", textAlign: "center" }}>
        {PRODUCT.body.map((p) => (
          <p
            key={p}
            style={{
              marginTop: 14,
              font: "400 clamp(15px, 2vw, 17px)/1.65 var(--font-sans-brand)",
              color: "#525B66",
              textWrap: "pretty",
            }}
          >
            {p}
          </p>
        ))}
      </div>
    </Band>
  );
}

// ============================================================================
// Chapter 07 · Compare Your Options
// Source pattern: Watermelon table-10 & comparison matrix layout
// Clear tabular comparison with highlighted LinkAssist winner tier and side-by-side differentiators.
// ============================================================================

export function CompareRowsV2() {
  return (
    <Band background={V2.cream} id="compare">
      <Head copy={COMPARE} center />

      {/* Structured Comparison Table */}
      <div
        style={{
          marginTop: 48,
          borderRadius: 22,
          overflow: "hidden",
          background: "#fff",
          border: `1px solid ${HAIRLINE}`,
          boxShadow: "0 12px 36px -16px rgba(15,20,26,0.08)",
          maxWidth: 1000,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        {/* Table header */}
        <div
          className="hidden md:grid md:grid-cols-[1.2fr_2fr_1fr]"
          style={{
            padding: "16px 26px",
            background: "rgba(15,20,26,0.03)",
            borderBottom: `1px solid ${HAIRLINE}`,
            font: "600 13px/1 var(--font-sans-brand)",
            color: "#6B7280",
            letterSpacing: ".08em",
            textTransform: "uppercase",
          }}
        >
          <div>Option</div>
          <div>What Actually Happens</div>
          <div className="text-right">Verdict</div>
        </div>

        {/* Rows */}
        {COMPARE.rows.map((r, i) => (
          <motion.div
            key={r.opt}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.28, delay: i * 0.05, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-[1.2fr_2fr_1fr] items-center"
            style={{
              borderTop: i === 0 ? 0 : `1px solid ${HAIRLINE}`,
              background: r.win ? "rgba(10,102,194,0.05)" : "transparent",
              padding: "20px 24px",
            }}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                style={{
                  font: "600 16px/1.3 var(--font-sans-brand)",
                  color: r.win ? V2.blue : V2.ink,
                }}
              >
                {r.href ? <Link href={r.href} className="hover:underline">{r.opt}</Link> : r.opt}
              </span>
              {r.win && (
                <span
                  style={{
                    background: V2.coral,
                    color: "#fff",
                    borderRadius: 6,
                    padding: "3px 8px",
                    font: "600 13px/1 var(--font-sans-brand)",
                    letterSpacing: ".05em",
                    textTransform: "uppercase",
                  }}
                >
                  Recommended
                </span>
              )}
            </div>

            <div
              style={{
                marginTop: 6,
                font: `${r.win ? 500 : 400} 14.5px/1.55 var(--font-sans-brand)`,
                color: r.win ? "#1F2937" : "#525B66",
              }}
              className="md:mt-0"
            >
              {r.desc}
            </div>

            <div className="mt-2 md:mt-0 flex md:justify-end">
              {r.win ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "4px 10px",
                    borderRadius: 9999,
                    background: "rgba(10,102,194,0.12)",
                    color: V2.blue,
                    font: "600 13px/1 var(--font-sans-brand)",
                  }}
                >
                  <Check size={12} strokeWidth={3} />
                  Scalable & Repeatable
                </span>
              ) : (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "4px 10px",
                    borderRadius: 9999,
                    background: "rgba(15,20,26,0.05)",
                    color: "#4B5563",
                    font: "500 13px/1 var(--font-sans-brand)",
                  }}
                >
                  <X size={12} strokeWidth={2} />
                  Fails Over Time
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

    </Band>
  );
}

// ============================================================================
// What Consistency Does (Outcomes)
// Compounding authority rail with scroll-driven reveal and milestone progression.
// ============================================================================

const OUTCOME_MILESTONES = [
  "Week 1", "Week 2", "Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6+",
];

export function OutcomesV2() {
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.85", "end 0.55"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <Band background="#fff" id="outcomes">
      <Head copy={OUTCOMES} center />

      <div ref={railRef} style={{ position: "relative", maxWidth: 680, margin: "48px auto 0", paddingLeft: 42 }}>
        {/* Background track line */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            left: 12,
            top: 10,
            bottom: 10,
            width: 2,
            background: "rgba(15,20,26,0.08)",
            borderRadius: 2,
          }}
        />

        {/* Scroll-driven progress line */}
        <motion.div
          aria-hidden
          style={{
            position: "absolute",
            left: 12,
            top: 10,
            bottom: 10,
            width: 2,
            background: `linear-gradient(to bottom, #0A66C2, ${V2.coral})`,
            borderRadius: 2,
            transformOrigin: "top",
            scaleY: fill,
          }}
        />

        <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {OUTCOMES.items.map((t, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.32, delay: i * 0.05, ease: "easeOut" }}
              style={{
                position: "relative",
                padding: "16px 0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              {/* Checkpoint node on the rail */}
              <motion.span
                initial={{ scale: 0.3, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ type: "spring", stiffness: 420, damping: 18, delay: i * 0.05 + 0.1 }}
                style={{
                  position: "absolute",
                  left: -42,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 26,
                  height: 26,
                  borderRadius: 9999,
                  background: "#fff",
                  border: `2px solid ${V2.coral}`,
                  boxShadow: "0 2px 6px rgba(10,102,194,0.2)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: 9999, background: V2.coral }} />
              </motion.span>

              <span
                style={{
                  font: "500 clamp(15px, 2vw, 17px)/1.4 var(--font-sans-brand)",
                  color: V2.ink,
                }}
              >
                {t}
              </span>

              <span
                style={{
                  flexShrink: 0,
                  font: "600 13px/1 var(--font-sans-brand)",
                  color: "#4B5563",
                  letterSpacing: ".05em",
                  padding: "4px 8px",
                  borderRadius: 6,
                  background: "rgba(15,20,26,0.04)",
                }}
              >
                {OUTCOME_MILESTONES[i] || `Stage ${i + 1}`}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      <Footnote>{OUTCOMES.footnote}</Footnote>
    </Band>
  );
}

// ============================================================================
// Who It’s For (Audience)
// Source pattern: Watermelon industry bento & interactive vertical showcase
// Presents all 10 approved sectors with embossed squircle badges, value props, and tags.
// ============================================================================

const INDUSTRY_DETAILS = [
  {
    name: "Marketing agencies",
    icon: HiSpeakerphone,
    iconColor: "text-rose-500",
    tag: "Retainer Acquisition",
    desc: "Position your agency as the strategic growth authority that high-growth brands seek out.",
  },
  {
    name: "Software companies",
    icon: HiCode,
    iconColor: "text-blue-500",
    tag: "Founder-Led Growth",
    desc: "Build in public, announce features, and turn personal credibility into software pipeline.",
  },
  {
    name: "Consulting firms",
    icon: HiBriefcase,
    iconColor: "text-indigo-500",
    tag: "High-Ticket Advisory",
    desc: "Showcase proprietary frameworks, strategic commentary, and enterprise transformation wins.",
  },
  {
    name: "Recruitment agencies",
    icon: HiUserGroup,
    iconColor: "text-emerald-500",
    tag: "Executive Search",
    desc: "Stay front-of-mind with both hiring leaders and top-tier talent looking for their next move.",
  },
  {
    name: "Business coaches",
    icon: HiLightningBolt,
    iconColor: "text-amber-500",
    tag: "Client Booking",
    desc: "Share client breakthroughs, methodology insights, and convert engagement into discovery calls.",
  },
  {
    name: "Financial consultancies",
    icon: HiCurrencyDollar,
    iconColor: "text-teal-600",
    tag: "Wealth & Advisory",
    desc: "De-risk financial decisions and establish steady trust with high-net-worth individuals and CFOs.",
  },
  {
    name: "Legal consultancies",
    icon: HiScale,
    iconColor: "text-sky-600",
    tag: "Regulatory Authority",
    desc: "Translate compliance shifts and legal complexity into actionable business risk advisory.",
  },
  {
    name: "Architecture firms",
    icon: HiCube,
    iconColor: "text-violet-500",
    tag: "Design Showcase",
    desc: "Tell the story behind major commercial and residential builds to win competitive bids.",
  },
  {
    name: "IT services companies",
    icon: HiServer,
    iconColor: "text-cyan-600",
    tag: "Tech Modernization",
    desc: "Build credibility around cloud, security, and digital infrastructure with enterprise decision-makers.",
  },
];

export function ChipRowV2({ chips, end }) {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-3" style={{ maxWidth: 860, margin: "40px auto 0" }}>
      {chips.map((c, i) => (
        <motion.span
          key={c}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          whileHover={{ y: -3, borderColor: "rgba(10,102,194,0.4)" }}
          transition={{ duration: 0.24, delay: i * 0.03, ease: "easeOut" }}
          style={{
            background: "#fff",
            border: `1px solid ${HAIRLINE}`,
            borderRadius: 9999,
            padding: "10px 18px",
            font: "500 15px/1.2 var(--font-sans-brand)",
            color: "#374151",
            boxShadow: "0 2px 6px rgba(15,20,26,0.03)",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            cursor: "default",
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral }} />
          {c}
        </motion.span>
      ))}
      {end && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.28, delay: chips.length * 0.03, ease: "easeOut" }}
          style={{
            background: V2.blue,
            color: "#fff",
            border: `1px solid ${V2.blue}`,
            borderRadius: 9999,
            padding: "10px 20px",
            font: "600 14px/1.2 var(--font-sans-brand)",
            boxShadow: "0 4px 12px rgba(10,102,194,0.22)",
          }}
        >
          {end}
        </motion.span>
      )}
    </div>
  );
}

const INDUSTRY_BY_NAME = Object.fromEntries(INDUSTRY_DETAILS.map((ind) => [ind.name, ind]));
const LEAVES = AUDIENCE.groups.flatMap((g, gi) =>
  g.industries.map((name) => ({ ...INDUSTRY_BY_NAME[name], group: gi })),
);
// Explore across groups (one leaf from each in turn) so consecutive pulses take different branches.
const EXPLORE = AUDIENCE.groups[0].industries.flatMap((_, row) =>
  AUDIENCE.groups.map((g, gi) => LEAVES.findIndex((l) => l.group === gi && l.name === g.industries[row])),
);
const GROUP_ICONS = [HiUsers, HiAdjustments, HiChip];
const EXPLORE_MS = 3400;
const GROW_MS = 1500;

function treePaths({ of }) {
  const root = of.root[0], extra = of.extra[0], groups = of.group, leaves = of.leaf;
  const wide = groups.length > 1 && Math.abs(groups[0].t - groups[1].t) < 4;
  const toGroup = groups.map((g) => (wide ? elbow(root.cx, root.b, g.cx, g.t) : spine(root.l + 22, root.b, g.l, g.cy)));
  const toLeaf = LEAVES.map((leaf, i) => spine(groups[leaf.group].l + 22, groups[leaf.group].b, leaves[i].l, leaves[i].cy));
  const toExtra = wide ? `M${root.r} ${root.cy}H${extra.l}` : spine(root.l + 22, root.b, extra.l, extra.cy);
  // The explorer's route crosses its group node so the pulse visibly enters one branch and exits into the next.
  const route = LEAVES.map((leaf, i) => {
    const g = groups[leaf.group];
    const exit = `L${g.l + 22} ${g.b}`;
    return `${toGroup[leaf.group]}${exit}${toLeaf[i].replace(/^M[^V]+/, "")}`;
  });
  return { toGroup, toLeaf, toExtra, route };
}

export function AudienceV2() {
  const treeRef = useRef(null);
  const geo = useNodeBoxes(treeRef);
  const grown = useInView(treeRef, { once: true, amount: 0.3 });
  const inView = useInView(treeRef, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const [settled, setSettled] = useState(false);
  const active = EXPLORE[step];
  const leaf = LEAVES[active];
  const exploring = settled && !reduce;
  const paths = geo && treePaths(geo);

  useEffect(() => {
    if (!grown) return;
    const t = setTimeout(() => setSettled(true), GROW_MS);
    return () => clearTimeout(t);
  }, [grown]);

  useEffect(() => {
    if (!exploring || !inView || held) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % EXPLORE.length), EXPLORE_MS);
    return () => clearTimeout(t);
  }, [step, exploring, inView, held]);

  const pick = (i) => setStep(EXPLORE.indexOf(i));
  const grow = (delay) => ({
    initial: reduce ? false : { opacity: 0, scale: 0.9 },
    animate: grown || reduce ? { opacity: 1, scale: 1 } : undefined,
    transition: { type: "spring", bounce: 0.25, visualDuration: 0.45, delay },
  });
  const draw = (delay) => ({
    initial: reduce ? false : { pathLength: 0 },
    animate: grown || reduce ? { pathLength: 1 } : undefined,
    transition: { duration: 0.5, ease: "easeOut", delay },
  });

  return (
    <Band background={V2.cream} id="audience">
      <Head copy={AUDIENCE} center />

      <div
        ref={treeRef}
        className="relative mt-10 md:mt-14"
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        {paths && (
          <svg aria-hidden className="absolute inset-0 pointer-events-none" width={geo.w} height={geo.h} style={{ overflow: "visible" }}>
            {paths.toGroup.map((d, i) => (
              <motion.path key={`g${i}`} d={d} fill="none" stroke="rgba(10,102,194,0.22)" strokeWidth={1.5} {...draw(0.25 + i * 0.08)} />
            ))}
            {paths.toLeaf.map((d, i) => (
              <motion.path key={`l${i}`} d={d} fill="none" stroke="rgba(10,102,194,0.18)" strokeWidth={1.5} {...draw(0.75 + i * 0.05)} />
            ))}
            <motion.path d={paths.toExtra} fill="none" stroke="rgba(10,102,194,0.35)" strokeWidth={1.5} strokeDasharray="4 5" {...draw(0.5)} />
            {exploring && (
              <motion.path
                key={`hl${active}`}
                d={paths.route[active]}
                fill="none"
                stroke="#0A66C2"
                strokeWidth={2.25}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />
            )}
          </svg>
        )}
        {paths && exploring && (
          <motion.span
            key={`dot${active}`}
            aria-hidden
            className="audience-explorer"
            style={{ offsetPath: `path("${paths.route[active]}")` }}
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 items-center">
          <div className="hidden lg:block" />
          <motion.div data-node="root" {...grow(0)} className="relative z-10 lg:justify-self-center rounded-2xl px-5 py-4 text-white" style={{ background: V2.blueGrad, boxShadow: "0 18px 36px -18px rgba(10,102,194,0.6)" }}>
            <div style={{ font: "700 16px/1.25 var(--font-sans-brand)" }}>{AUDIENCE.root}</div>
            <div style={{ marginTop: 4, font: "400 13px/1.3 var(--font-sans-brand)", opacity: 0.8 }}>{AUDIENCE.rootSub}</div>
          </motion.div>
          <motion.div data-node="extra" {...grow(0.55)} className="relative z-10 ml-10 lg:ml-0 lg:justify-self-start w-fit rounded-full border border-dashed border-[#0A66C2]/40 bg-white px-4 py-2 text-[13px] font-semibold text-[#0A66C2]">
            + {AUDIENCE.catchAll}
          </motion.div>
        </div>

        <div className="mt-6 lg:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {AUDIENCE.groups.map((g, gi) => {
            const Icon = GROUP_ICONS[gi];
            const groupOn = leaf.group === gi;
            return (
              <div key={g.name} className="ml-10 lg:ml-0">
                <motion.div
                  data-node="group"
                  {...grow(0.4 + gi * 0.08)}
                  className="relative z-10 flex items-center gap-3 rounded-2xl border bg-white px-4 py-3 transition-colors duration-300"
                  style={{ borderColor: groupOn ? "rgba(10,102,194,0.45)" : "rgba(15,20,26,0.08)", boxShadow: "0 10px 24px -18px rgba(15,20,26,0.35)" }}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: V2.coralTint, color: V2.coralPress }}>
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-semibold text-slate-900" style={{ fontSize: 15 }}>{g.name}</span>
                  <span className="ml-auto text-[13px] font-medium text-slate-400">{g.industries.length}</span>
                </motion.div>
                <div className="mt-3 ml-12 grid gap-2.5">
                  {LEAVES.map((l, i) => l.group === gi && (
                    <motion.div
                      key={l.name}
                      data-node="leaf"
                      onPointerEnter={() => pick(i)}
                      {...grow(0.85 + i * 0.05)}
                      className={cn(
                        "relative z-10 flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors duration-300",
                        i === active ? "border-[#0A66C2]/50 bg-white" : "border-transparent bg-white/60 hover:bg-white",
                      )}
                    >
                      {i === active && exploring && <span key={step} className="audience-land" aria-hidden />}
                      <l.icon className={cn("h-4 w-4 shrink-0", l.iconColor)} />
                      <span>
                        <span className="block text-[13.5px] font-semibold leading-tight text-slate-900">{l.name}</span>
                        <span className="block text-[13px] leading-tight text-slate-500 mt-0.5">{l.tag}</span>
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </Band>
  );
}
