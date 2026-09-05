// SectionsE — the narrative spine from the approved copy: Problem cost,
// diagnosis loop, alternatives, product, comparison, outcomes, audience.
// Source-backed components & patterns adapted from Watermelon MCP.
"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { V2 } from "./Tokens";
import {
  AlertCircle, Bot, Building2, Check, CheckCircle, ChevDown, ChevRight,
  Clock, Eye, FileText, Globe, MessageSq, Repeat2, Shield, Sparkles,
  TrendDown, TrendUp, Type, Users, X, Zap,
} from "./Icons";
import FramerScroll from "./FramerScroll";
import { SectionHead, TypewriterWords } from "./SectionsA";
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
  HiArrowRight,
  HiArrowDown,
  HiSpeakerphone,
  HiCode,
  HiBriefcase,
  HiUserGroup,
  HiLightningBolt,
  HiCurrencyDollar,
  HiScale,
  HiCube,
  HiServer,
  HiGlobe,
} from "react-icons/hi";

const COST_ICONS = [Eye, Users, Repeat2, TrendDown, AlertCircle, MessageSq];
const ALT_ICONS = [Clock, Bot, Type, Building2, FileText, AlertCircle];

const HAIRLINE = "rgba(15,20,26,0.08)";

// Shared shell so every new section bands and pads identically across the page.
function Band({ children, background = "#fff", id, className = "" }) {
  return (
    <section id={id} className={`py-12 md:py-[92px] scroll-mt-24 lg:scroll-mt-32 ${className}`} style={{ background }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">{children}</div>
    </section>
  );
}

function Head({ copy, center = false }) {
  return (
    <SectionHead
      center={center}
      eyebrow={copy.eyebrow}
      title={<>{copy.title} <TypewriterWords text={copy.titleAccent} color={V2.coral} /></>}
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
// Source pattern: Watermelon animated card grid (revealing-cards / card-cue)
// Dedicated consequence card treatment with loss-prevention indices and subtle risk accents.
// ============================================================================

function CostCard({ item, index, Icon }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      style={{
        position: "relative",
        background: "#fff",
        borderRadius: 20,
        padding: "26px 24px 24px",
        border: hovered ? "1px solid rgba(0,102,178,0.35)" : `1px solid ${HAIRLINE}`,
        boxShadow: hovered
          ? "0 20px 40px -16px rgba(0,102,178,0.14), 0 4px 12px rgba(15,20,26,0.04)"
          : "0 2px 6px rgba(15,20,26,0.02)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        overflow: "hidden",
        transition: "border-color .22s ease, box-shadow .22s ease",
      }}
    >
      {/* Top subtle hairline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: hovered
            ? "linear-gradient(90deg, #0066B2, #64C3FF)"
            : "rgba(15,20,26,0.06)",
          transition: "background .22s ease",
        }}
      />

      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: hovered ? V2.coralTint : "rgba(15,20,26,0.04)",
              color: hovered ? V2.blue : "#4B5563",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background .22s ease, color .22s ease",
            }}
          >
            <Icon size={20} />
          </div>
          <span
            style={{
              font: "600 11px/1 var(--font-sans-brand)",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: hovered ? V2.blue : "#9CA3AF",
              transition: "color .22s ease",
            }}
          >
            Cost 0{index + 1}
          </span>
        </div>

        <h3
          style={{
            marginTop: 20,
            font: "600 18.5px/1.25 var(--font-sans-brand)",
            color: V2.ink,
            letterSpacing: "-0.015em",
          }}
        >
          {item.t}
        </h3>

        <p
          style={{
            marginTop: 10,
            font: "400 14.5px/1.6 var(--font-sans-brand)",
            color: "#525B66",
            textWrap: "pretty",
          }}
        >
          {item.d}
        </p>
      </div>

      <div
        style={{
          marginTop: 18,
          paddingTop: 14,
          borderTop: `1px solid ${HAIRLINE}`,
          display: "flex",
          alignItems: "center",
          gap: 6,
          font: "500 12px/1 var(--font-sans-brand)",
          color: hovered ? V2.blue : "#9CA3AF",
          transition: "color .22s ease",
        }}
      >
        <AlertCircle size={13} />
        <span>Compounding impact</span>
      </div>
    </motion.article>
  );
}

export function CostV2() {
  return (
    <Band background={V2.cream} id="cost">
      <Head copy={COST} center />
      <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {COST.cards.map((c, i) => (
          <FramerScroll key={c.t} delay={i * 0.07} animation="fade-up">
            <CostCard item={c} index={i} Icon={COST_ICONS[i]} />
          </FramerScroll>
        ))}
      </div>
      {COST.footnote && <Footnote>{COST.footnote}</Footnote>}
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

function WorkflowLoopTrack({ steps, end }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div className="max-w-[1060px] mx-auto mt-10 md:mt-14">
      {/* Visual loop wrapper with rich depth */}
      <div className="rounded-3xl border border-slate-200/90 bg-[#F8FBFF] p-6 sm:p-8 md:p-10 shadow-[0_24px_54px_-20px_rgba(0,102,178,0.08)] relative overflow-hidden">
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
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/70 text-rose-700 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              The Inconsistent Founder Loop
            </span>
            <span className="hidden sm:inline text-xs text-slate-400">·</span>
            <span className="hidden sm:inline text-xs font-medium text-slate-500">
              8 friction steps without a system
            </span>
          </div>

          <div className="inline-flex items-center gap-3 text-xs font-medium text-slate-600 bg-white/85 border border-slate-200/60 rounded-xl px-3.5 py-1.5 shadow-sm">
            <span>Average time lost: <strong className="text-slate-900 font-semibold">45 min/day</strong></span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span>Output: <strong className="text-rose-600 font-semibold">0 Posts</strong></span>
          </div>
        </div>

        {/* 8 Connected Step Cards in a 4-col responsive grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((title, idx) => {
            const detail = LOOP_STEP_DETAILS[idx] || {};
            const Icon = detail.icon || HiQuestionMarkCircle;
            const isHovered = hoveredIdx === idx;

            return (
              <motion.div
                key={title}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl p-5 transition-all duration-200",
                  "bg-white border shadow-sm",
                  isHovered
                    ? "border-[#0066B2]/40 shadow-[0_12px_30px_rgba(0,102,178,0.12)] -translate-y-0.5"
                    : "border-slate-200/80 hover:border-slate-300"
                )}
              >
                <div>
                  {/* Top card row: Squircle Icon + Mono Number + Direction Indicator */}
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="size-fit rounded-xl bg-slate-100/90 p-0.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-[inset_0_-2px_0.5px_0px_rgba(0,0,0,0.02),inset_0px_2px_0_2px_rgba(255,255,255,1),0_0px_6px_0_rgba(0,0,0,0.07),0_2px_4px_0_rgba(0,0,0,0.05)]">
                        <Icon className={cn("h-5 w-5", detail.iconColor || "text-[#0066B2]")} />
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold font-mono tracking-wider text-slate-400">
                        0{idx + 1}
                      </span>
                      {idx < 7 && idx !== 3 && (
                        <HiArrowRight className="hidden lg:block text-slate-300 w-3.5 h-3.5 -mr-1" />
                      )}
                      {idx === 3 && (
                        <HiArrowDown className="hidden lg:block text-slate-300 w-3.5 h-3.5 -mr-1" />
                      )}
                    </div>
                  </div>

                  {/* Step Title */}
                  <h4 className="text-[15px] font-semibold text-slate-900 leading-snug tracking-tight">
                    {title}
                  </h4>

                  {/* Micro Description */}
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    {detail.desc}
                  </p>
                </div>

                {/* Bottom Inset Tag Badge */}
                <div className="mt-4 pt-2 border-t border-slate-100">
                  <div className="inline-flex rounded-lg bg-slate-100/80 p-0.5">
                    <span className="text-[10.5px] font-medium text-slate-600 rounded-md bg-white/90 px-2 py-0.5 shadow-[inset_0_-1px_0px_rgba(0,0,0,0.02),inset_0px_1px_0px_rgba(255,255,255,1),0_1px_2px_rgba(0,0,0,0.04)]">
                      {detail.tag}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* The Terminal Bottleneck Drop-Off Card */}
        <div className="relative z-10 mt-6 rounded-2xl border-2 border-dashed border-rose-200/90 bg-gradient-to-r from-rose-50/50 via-white to-rose-50/30 p-6 md:p-7 shadow-sm">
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
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-rose-100/80 text-rose-700 text-[11px] font-semibold">
                    The Daily Bottleneck
                  </span>
                </div>
                <p className="mt-1 text-sm sm:text-[14.5px] text-slate-600 leading-normal">
                  Another day slips by without building pipeline or compounding credibility.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-slate-200/90 shadow-sm text-xs sm:text-sm font-semibold text-[#0066B2] shrink-0 self-start lg:self-center">
              <Repeat2 size={16} className="text-[#0066B2] shrink-0" />
              <span>Tomorrow, the exact same loop starts again</span>
            </div>
          </div>

          {/* 3 Diagnosis Takeaway Chips */}
          <div className="mt-5 pt-4 border-t border-rose-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-600">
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
        </div>
      </div>
    </div>
  );
}

export function DiagnosisV2() {
  return (
    <Band background="#fff" id="problem">
      <Head copy={DIAGNOSIS} center />
      <WorkflowLoopTrack steps={DIAGNOSIS.loop} end={DIAGNOSIS.loopEnd} />
      <Footnote>{DIAGNOSIS.footnote}</Footnote>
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
          borderColor: isOpen ? "rgba(0,102,178,0.28)" : HAIRLINE,
          borderTopWidth: isFirst || isAfterOpen || isOpen ? 1 : 0,
          borderBottomWidth: isLast || isBeforeOpen || isOpen ? 1 : 0,
          borderLeftWidth: 1,
          borderRightWidth: 1,
          boxShadow: isOpen ? "0 18px 36px -18px rgba(0,102,178,0.24)" : "none",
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
            style={{ flexShrink: 0, color: isOpen ? V2.coral : "#8B95A1", display: "inline-flex" }}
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
        {/* Top system status bar — LinkAssist brand blue gradient */}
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
              font: "600 11px/1 var(--font-sans-brand)",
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
                  background: isSelected ? "rgba(0,102,178,0.04)" : "transparent",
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
                      font: "500 11.5px/1 var(--font-sans-brand)",
                      color: isSelected ? V2.blue : "#9CA3AF",
                      padding: "4px 8px",
                      borderRadius: 6,
                      background: isSelected ? "rgba(0,102,178,0.08)" : "rgba(15,20,26,0.04)",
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
            font: "600 12px/1 var(--font-sans-brand)",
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
              background: r.win ? "rgba(0,102,178,0.05)" : "transparent",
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
                {r.opt}
              </span>
              {r.win && (
                <span
                  style={{
                    background: V2.coral,
                    color: "#fff",
                    borderRadius: 6,
                    padding: "3px 8px",
                    font: "600 10px/1 var(--font-sans-brand)",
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
                    background: "rgba(0,102,178,0.12)",
                    color: V2.blue,
                    font: "600 12px/1 var(--font-sans-brand)",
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
                    color: "#9CA3AF",
                    font: "500 12px/1 var(--font-sans-brand)",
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

      {/* Differentiators split grid */}
      <div style={{ maxWidth: 860, margin: "64px auto 0" }}>
        <h3
          style={{
            textAlign: "center",
            font: "700 clamp(20px, 2.6vw, 26px)/1.25 var(--font-sans-brand)",
            color: V2.ink,
            letterSpacing: "-0.02em",
            textWrap: "balance",
          }}
        >
          {COMPARE.diffHeading}
        </h3>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {COMPARE.diffs.map((d, i) => (
            <motion.div
              key={d.us}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.28, delay: i * 0.06, ease: "easeOut" }}
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: "20px 22px",
                border: `1px solid ${HAIRLINE}`,
                boxShadow: "0 2px 8px rgba(15,20,26,0.03)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  font: "400 14px/1.4 var(--font-sans-brand)",
                  color: "#9CA3AF",
                }}
              >
                <X size={14} className="text-gray-400" />
                <span>{d.most}</span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  font: "600 16px/1.4 var(--font-sans-brand)",
                  color: V2.ink,
                }}
              >
                <Check size={16} strokeWidth={2.8} style={{ color: V2.coral }} />
                <span>{d.us}</span>
              </div>
            </motion.div>
          ))}
        </div>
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
            background: `linear-gradient(to bottom, #0066B2, ${V2.coral})`,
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
                  font: "600 11px/1 var(--font-sans-brand)",
                  color: "#9CA3AF",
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

const FEATURED_CATCHALL = {
  name: "Any B2B service business",
  icon: HiGlobe,
  tag: "Universal Growth Engine",
  desc: "If your deals close through trust, expertise, and senior relationships, LinkAssist manages your entire growth workflow in one place — strategy, research, drafting, swipe file, and daily engagement.",
};

export function ChipRowV2({ chips, end }) {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-3" style={{ maxWidth: 860, margin: "40px auto 0" }}>
      {chips.map((c, i) => (
        <motion.span
          key={c}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          whileHover={{ y: -3, borderColor: "rgba(0,102,178,0.4)" }}
          transition={{ duration: 0.24, delay: i * 0.03, ease: "easeOut" }}
          style={{
            background: "#fff",
            border: `1px solid ${HAIRLINE}`,
            borderRadius: 9999,
            padding: "10px 18px",
            font: "500 14px/1.2 var(--font-sans-brand)",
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
            boxShadow: "0 4px 12px rgba(0,102,178,0.22)",
          }}
        >
          {end}
        </motion.span>
      )}
    </div>
  );
}

export function AudienceV2() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredIndustries = selectedFilter === "All"
    ? INDUSTRY_DETAILS
    : INDUSTRY_DETAILS.filter((ind) => ind.name === selectedFilter);

  return (
    <Band background={V2.cream} id="audience">
      <Head copy={AUDIENCE} center />

      {/* Interactive Quick Filter Ticker */}
      <div className="mt-8 md:mt-10 flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
        <button
          type="button"
          onClick={() => setSelectedFilter("All")}
          className={cn(
            "px-3.5 py-1.5 rounded-full text-xs transition-all duration-200 cursor-pointer",
            selectedFilter === "All"
              ? "bg-[#0066B2] text-white shadow-sm font-semibold"
              : "bg-white text-slate-600 border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 font-medium"
          )}
        >
          All Sectors (10)
        </button>
        {AUDIENCE.chips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setSelectedFilter(chip === selectedFilter ? "All" : chip)}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs transition-all duration-200 cursor-pointer",
              selectedFilter === chip
                ? "bg-[#0066B2] text-white shadow-sm font-semibold"
                : "bg-white text-slate-600 border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 font-medium"
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* 3-Column Responsive Industry Grid */}
      <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredIndustries.map((ind, i) => {
          const Icon = ind.icon;
          return (
            <FramerScroll key={ind.name} delay={i * 0.04} animation="fade-up">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="bg-white hover:bg-[#F8FBFF] border border-slate-200/80 hover:border-[#0066B2]/40 rounded-3xl p-6 shadow-sm hover:shadow-[0_14px_34px_rgba(0,102,178,0.10)] transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="size-fit rounded-xl bg-slate-100/90 p-0.5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white shadow-[inset_0_-2px_0.5px_0px_rgba(0,0,0,0.02),inset_0px_2px_0_2px_rgba(255,255,255,1),0_0px_6px_0_rgba(0,0,0,0.07),0_2px_4px_0_rgba(0,0,0,0.05)]">
                        <Icon className={cn("h-5 w-5", ind.iconColor)} />
                      </div>
                    </div>

                    <div className="bg-slate-100/80 inline-flex rounded-lg p-0.5">
                      <span className="text-[11px] font-medium text-slate-600 bg-white/90 px-2.5 py-0.5 rounded-md shadow-[inset_0_-1px_0px_rgba(0,0,0,0.02),inset_0px_1px_0px_rgba(255,255,255,1),0_1px_2px_rgba(0,0,0,0.04)]">
                        {ind.tag}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mt-3.5 leading-snug">
                    {ind.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {ind.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Growth Vector</span>
                  <span className="font-semibold text-[#0066B2] inline-flex items-center gap-1">
                    Inbound Pipeline <CheckCircle size={13} />
                  </span>
                </div>
              </motion.div>
            </FramerScroll>
          );
        })}
      </div>

      {/* Featured Catch-All Card for "Any B2B service business" */}
      {(selectedFilter === "All" || selectedFilter === "Any B2B service business") && (
        <FramerScroll delay={0.15} animation="fade-up">
          <div className="mt-6 rounded-3xl border border-[#0066B2]/20 bg-gradient-to-r from-blue-50/60 via-white to-sky-50/40 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4.5 max-w-2xl">
                <div className="size-fit rounded-2xl bg-blue-100/70 p-1 shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm text-[#0066B2]">
                    <HiGlobe className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      {FEATURED_CATCHALL.name}
                    </h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#0066B2]/10 text-[#0066B2] text-[11px] font-semibold">
                      {FEATURED_CATCHALL.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm sm:text-[14.5px] text-slate-600 leading-relaxed">
                    {FEATURED_CATCHALL.desc}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0 self-start lg:self-center">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 bg-white/90 border border-slate-200/80 rounded-xl px-3.5 py-2 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Learns your business once</span>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 bg-white/90 border border-slate-200/80 rounded-xl px-3.5 py-2 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>100% on-brand voice</span>
                </div>
              </div>
            </div>
          </div>
        </FramerScroll>
      )}
    </Band>
  );
}
