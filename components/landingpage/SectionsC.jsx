// SectionsC - BeforeAfterV2 and its background.
"use client";

import React from 'react';
import { motion } from 'motion/react';
import { V2 } from './Tokens';
import { ArrowRight } from './Icons';
import { SectionHead, RevealWords } from './SectionsA';
import { GlassCircleButton } from './GlassCircleButton';
import { PROBLEM } from '@/lib/landingCopy';

// Drifting orbs behind the AFTER card; keyframes live in globals.css (.ba-orb).
const ORBS = [
  { top: "5%", left: "5%", size: 360, duration: 9, bg: "rgba(100, 195, 255, 0.55) 0%, rgba(28, 131, 211, 0.22) 45%, rgba(28, 131, 211, 0) 70%" },
  { bottom: "5%", right: "5%", size: 420, duration: 11, bg: "rgba(0, 102, 178, 0.55) 0%, rgba(0, 58, 112, 1) 45%, rgba(0, 58, 112, 0) 70%" },
  { top: "20%", right: "10%", size: 320, duration: 13, bg: "rgba(188, 229, 255, 0.6) 0%, rgba(100, 195, 255, 0.22) 45%, rgba(100, 195, 255, 0) 70%" },
  { bottom: "10%", left: "10%", size: 360, duration: 10, bg: "rgba(10, 102, 194, 0.55) 0%, rgba(0, 77, 138, 0.22) 45%, rgba(0, 77, 138, 0) 70%" },
];

export function BackgroundGradientAnimation() {
  return (
    <div aria-hidden style={{
      position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0,
      background: "linear-gradient(135deg, #0B2545 0%, #003B73 50%, #081C38 100%)",
    }}>
      {ORBS.map(({ size, duration, bg, ...pos }, i) => (
        <div
          key={i}
          className="ba-orb"
          style={{
            ...pos, width: size, height: size,
            background: `radial-gradient(circle, ${bg})`,
            animationName: `ba-orb-${i + 1}`,
            animationDuration: `${duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export function BeforeAfterV2({ density }) {
  const before = PROBLEM.stuck;
  const after = PROBLEM.winning;
  const padY = density === "compact" ? "pt-6 pb-2 md:py-16" : "pt-8 pb-4 md:py-16";

  return (
    <section className={padY} style={{ background: "#fff", overflow: "visible" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <SectionHead eyebrow={PROBLEM.eyebrow}
          title={<>{PROBLEM.title} <RevealWords text={PROBLEM.titleAccent} color={V2.coral} /></>}
          sub={PROBLEM.sub} />

        <div className="mt-6 md:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-0" style={{ position: "relative" }}>

          {/* BEFORE */}
          <motion.div
            initial={{ x: -24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              background: V2.cream,
              padding: "30px 30px 30px",
              position: "relative",
              zIndex: 2,
              willChange: "transform, opacity",
              boxShadow: "0 16px 36px -12px rgba(15, 20, 26, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.04)",
            }}
            className="border border-[#0f141a]/[0.06] rounded-t-[22px] rounded-b-none lg:rounded-l-[22px] lg:rounded-r-none lg:border-r-0"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.18 }}
              style={{ display: "flex", alignItems: "center", gap: 10 }}
            >
              <span style={{ width: 10, height: 10, borderRadius: 9999, background: "#9CA3AF" }} />
              <span style={{ font: "500 13px/1 var(--font-sans-brand)", color: "#525B66", letterSpacing: ".14em", textTransform: "uppercase" }}>Most founders</span>
            </motion.div>
            <motion.h3
              initial={{ x: -8, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              style={{ marginTop: 14, font: "700 26px/1.15 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.018em" }}
            >
              {PROBLEM.stuckHeading}
            </motion.h3>
            <ul style={{ marginTop: 22, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {before.map((t, i) => (
                <motion.li
                  key={`b-${i}`}
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.22, delay: i * 0.035, ease: "easeOut" }}
                  style={{
                    display: "flex", alignItems: "flex-start", gap: 12,
                    font: "400 15px/1.5 var(--font-sans-brand)", color: "#525B66"
                  }}
                >
                  <span style={{ flexShrink: 0, marginTop: 6, width: 10, height: 2, background: "#B8C2CC", borderRadius: 2 }} />
                  <span>{t}</span>
                </motion.li>
              ))}
            </ul>
            {/* Mobile glass arrow */}
            <div className="lg:hidden flex"
              style={{
                position: "absolute",
                bottom: -22,
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
              }}
            >
              <GlassCircleButton
                size={44}
                icon={
                  <motion.div
                    initial={{ scale: 0, rotate: 45 }}
                    whileInView={{ scale: 1, rotate: 90 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    <ArrowRight size={20} style={{ color: "#000" }} />
                  </motion.div>
                }
              />
            </div>
          </motion.div>

          {/* Divider strip - desktop only */}
          <div aria-hidden className="hidden lg:flex"
            style={{
              position: "absolute", top: 0, bottom: 0, left: "calc(50% - 22px)",
              width: 44, alignItems: "center", justifyContent: "center", zIndex: 2
            }}>
            <GlassCircleButton
              size={44}
              icon={
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3, ease: "backOut" }}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  <ArrowRight size={20} style={{ color: "#000" }} />
                </motion.div>
              }
            />
          </div>

          {/* AFTER */}
          <motion.div
            initial={{ x: 24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            style={{
              background: V2.coral, color: "#fff",
              padding: "30px 30px 30px",
              position: "relative",
              overflow: "hidden",
              zIndex: 1,
              willChange: "transform, opacity",
              boxShadow: "0 22px 48px -12px rgba(0, 50, 120, 0.35), 0 8px 22px -4px rgba(0, 0, 0, 0.16)",
            }}
            className="rounded-b-[22px] rounded-t-none lg:rounded-r-[22px] lg:rounded-l-none"
          >
            <BackgroundGradientAnimation />
            <div style={{ position: "relative", zIndex: 1 }}>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.18 }}
                style={{ display: "flex", alignItems: "center", gap: 10 }}
              >
                <span style={{
                  width: 10, height: 10, borderRadius: 9999, background: "#fff",
                  boxShadow: `0 0 0 4px rgba(255,255,255,0.25)`
                }} />
                <span style={{ font: "500 13px/1 var(--font-sans-brand)", color: "rgba(255,255,255,0.6)", letterSpacing: ".14em", textTransform: "uppercase" }}>The ones winning</span>
              </motion.div>
              <motion.h3
                initial={{ x: 8, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                style={{ marginTop: 14, font: "700 26px/1.15 var(--font-sans-brand)", color: "#fff", letterSpacing: "-0.018em" }}
              >
                {PROBLEM.winningHeading}
              </motion.h3>
              <ul style={{ marginTop: 22, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {after.map((t, i) => (
                  <motion.li
                    key={`a-${i}`}
                    initial={{ x: 10, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.22, delay: i * 0.035, ease: "easeOut" }}
                    style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      font: "400 15px/1.5 var(--font-sans-brand)", color: "rgba(255,255,255,0.85)"
                    }}
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: [0, 1.25, 1] }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.18, delay: 0.04 + i * 0.035 }}
                      style={{
                        flexShrink: 0, marginTop: 3, width: 18, height: 18, borderRadius: 9999,
                        background: "rgba(255,255,255,0.22)", color: "#fff",
                        display: "inline-flex", alignItems: "center", justifyContent: "center"
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </motion.span>
                    <span>{t}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
