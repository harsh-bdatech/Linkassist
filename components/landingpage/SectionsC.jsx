// SectionsC — BeforeAfterV2 and PricingV2.
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useMotionTemplate, animate, useTransform } from 'framer-motion';
import { V2 } from './Tokens';
import { Clock, ArrowRight } from './Icons';
import { SectionHead, TypewriterWords } from './SectionsA';
import { GlassCircleButton } from './GlassCircleButton';

// Reusable hook: fires a new "replayKey" every time the observed element
// enters the viewport — including re-entering after scrolling away and back
// UP or DOWN.
function useScrollReplay(threshold = 0.3) {
  const ref = useRef(null);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let wasVisible = false;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisible) {
          wasVisible = true;
          setReplayKey((k) => k + 1);
        } else if (!entry.isIntersecting) {
          wasVisible = false;
        }
      },
      { threshold }
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, replayKey];
}

// Big Stat Counter component for 10x, 95%, 300%
function BigStatCounter({ rawVal, label }) {
  const suffix = rawVal.replace(/[0-9]/g, "");
  const targetNum = parseInt(rawVal, 10);
  const [currentNum, setCurrentNum] = useState(0);
  const containerRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        let start = 0;
        const duration = 1000;
        const stepTime = 16;
        const steps = duration / stepTime;
        const increment = targetNum / steps;
        let curr = start;

        const timer = setInterval(() => {
          curr += increment;
          if (curr >= targetNum) {
            setCurrentNum(targetNum);
            clearInterval(timer);
          } else {
            setCurrentNum(Math.floor(curr));
          }
        }, stepTime);

        return () => clearInterval(timer);
      }
    }, { threshold: 0.1 });

    observer.observe(node);
    return () => observer.disconnect();
  }, [targetNum, hasAnimated]);

  return (
    <div ref={containerRef} style={{ position: "relative", padding: "22px 4px" }}>
      {/* Animated Expanding Top Accent Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "#2240c4ff",
          transformOrigin: "left",
        }}
      />
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{
          font: "800 clamp(56px, 6vw, 84px)/0.9 var(--font-sans-brand)",
          color: V2.coral,
          letterSpacing: "-0.04em",
        }}
      >
        {currentNum}{suffix}
      </motion.div>
      <div style={{ marginTop: 8, font: "500 15px/1.4 var(--font-sans-brand)", color: V2.ink }}>{label}</div>
    </div>
  );
}

// Pure Light Blue & Deep Blue Background Gradient Animation for AFTER card
export function BackgroundGradientAnimation() {
  return (
    <div style={{
      position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0,
      background: "linear-gradient(135deg, #0B2545 0%, #003B73 50%, #081C38 100%)",
      transform: "translateZ(0)", willChange: "transform"
    }}>
      {/* Orb 1 — Luminous Light Blue */}
      <motion.div
        animate={{
          x: ["-25%", "25%", "-25%"],
          y: ["-15%", "15%", "-15%"],
          scale: [1, 1.25, 1],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "5%",
          left: "5%",
          width: 360,
          height: 360,
          borderRadius: 9999,
          background: "radial-gradient(circle, rgba(100, 195, 255, 0.55) 0%, rgba(28, 131, 211, 0.22) 45%, rgba(28, 131, 211, 0) 70%)",
          willChange: "transform",
        }}
      />

      {/* Orb 2 — Deep Midnight Navy Blue */}
      <motion.div
        animate={{
          x: ["30%", "-20%", "30%"],
          y: ["25%", "-25%", "25%"],
          scale: [1.15, 0.9, 1.15],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          bottom: "5%",
          right: "5%",
          width: 420,
          height: 420,
          borderRadius: 9999,
          background: "radial-gradient(circle, rgba(0, 102, 178, 0.55) 0%, rgba(0, 58, 112, 1) 45%, rgba(0, 58, 112, 0) 70%)",
          willChange: "transform",
        }}
      />

      {/* Orb 3 — Bright Soft Light Blue */}
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [0.95, 1.25, 0.95],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          top: "20%",
          right: "10%",
          width: 320,
          height: 320,
          borderRadius: 9999,
          background: "radial-gradient(circle, rgba(188, 229, 255, 0.6) 0%, rgba(100, 195, 255, 0.22) 45%, rgba(100, 195, 255, 0) 70%)",
          willChange: "transform",
        }}
      />

      {/* Orb 4 — Deep Ocean Blue */}
      <motion.div
        animate={{
          x: ["-15%", "30%", "-15%"],
          y: ["30%", "-10%", "30%"],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          bottom: "10%",
          left: "10%",
          width: 360,
          height: 360,
          borderRadius: 9999,
          background: "radial-gradient(circle, rgba(10, 102, 194, 0.55) 0%, rgba(0, 77, 138, 0.22) 45%, rgba(0, 77, 138, 0) 70%)",
          willChange: "transform",
        }}
      />
    </div>
  );
}

// 1) Before / After — side-by-side comparison with scroll-triggered animations.
export function BeforeAfterV2({ density }) {
  const before = [
    "Stare at the composer for 40 minutes",
    "Forget to post for 2 weeks straight",
    "Recycle the same hook everyone uses",
    "Lose your tone the moment you 'use AI'",
    "No idea which post actually worked",
  ];
  const after = [
    "Your queue refilled before Monday",
    "20+ posts published this month without thinking",
    "Hooks pulled from your own playbook",
    "AI drafts that sound, finally, like you",
    "One number: <strong>+412 followers</strong> this week",
  ];
  const padY = density === "compact" ? "pt-6 pb-2 md:py-16" : "pt-8 pb-4 md:py-24";

  return (
    <section className={padY} style={{ background: "#fff", overflow: "visible" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="Chapter 05 · The shift"
          title={<>Two months in, your <TypewriterWords text="LinkedIn life looks different." color={V2.coral} /></>}
          sub="Same hours in the day. New shape to the week. The thing you used to dread becomes a 10-minute review." />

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
              <span style={{ font: "500 12px/1 var(--font-sans-brand)", color: "#525B66", letterSpacing: ".14em", textTransform: "uppercase" }}>Before</span>
            </motion.div>
            <motion.h3
              initial={{ x: -8, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              style={{ marginTop: 14, font: "700 26px/1.15 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.018em" }}
            >
              Doing LinkedIn alone, in spare hours.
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
                  <span style={{ textDecoration: "line-through", textDecorationColor: "rgba(15,20,26,0.18)" }}>{t}</span>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ y: 6, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.25, delay: 0.12, ease: "easeOut" }}
              style={{
                marginTop: 22, padding: "12px 14px", borderRadius: 10, background: "#fff",
                border: "1px solid rgba(15,20,26,0.06)",
                font: "500 13px/1.4 var(--font-sans-brand)", color: "#525B66",
                display: "inline-flex", alignItems: "center", gap: 8
              }}
            >
              <Clock size={14} style={{ color: "#9CA3AF" }} />
              <span>≈ <strong style={{ color: V2.ink }}>10 hrs / week</strong> in spare-time scrambling</span>
            </motion.div>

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

          {/* Divider strip — desktop only */}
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
                <span style={{ font: "500 12px/1 var(--font-sans-brand)", color: "rgba(255,255,255,0.6)", letterSpacing: ".14em", textTransform: "uppercase" }}>After</span>
              </motion.div>
              <motion.h3
                initial={{ x: 8, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                style={{ marginTop: 14, font: "700 26px/1.15 var(--font-sans-brand)", color: "#fff", letterSpacing: "-0.018em" }}
              >
                Doing LinkedIn with a quiet co-pilot.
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
                    <span dangerouslySetInnerHTML={{ __html: t }} />
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ y: 6, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.25, delay: 0.15, ease: "easeOut" }}
                style={{
                  marginTop: 22, padding: "12px 14px", borderRadius: 10,
                  background: "rgba(255, 255, 255, 0.12)",
                  border: "1px solid rgba(255, 255, 255, 0.24)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  font: "500 13px/1.4 var(--font-sans-brand)", color: "rgba(255, 255, 255, 0.9)",
                  display: "inline-flex", alignItems: "center", gap: 8,
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.1)",
                }}
              >
                <Clock size={14} style={{ color: "#fff" }} />
                <span>≈ <strong style={{ color: "#fff" }}>22 min / week</strong> reviewing the queue</span>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Big coral stats below — count-up animations */}
        <div className="mt-6 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
          <BigStatCounter rawVal="10×" label="Faster content creation" />
          <BigStatCounter rawVal="95%" label="Less time on LinkedIn admin" />
          <BigStatCounter rawVal="300%" label="Average reach in 90 days" />
        </div>
      </div>
    </section>
  );
}

// AI Gradient Border component mapping LinkAssist logo colors (shades of deep and light blue)
const AIGradientBorder = ({
  children,
  className,
  style = {},
  duration = 3,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
}) => {
  const turn = useMotionValue(0);

  useEffect(() => {
    animate(turn, 1, {
      ease: "linear",
      duration,
      repeat: Infinity,
    });
  }, [duration, turn]);

  // Saturated LinkAssist blue gradient spectrum for maximum contrast on light/dark cards
  const gradient = useMotionTemplate`conic-gradient(from ${turn}turn, transparent 0%, rgba(0, 102, 178, 0) 5%, #0066b2 15%, #0a66c2 30%, #1c83d3 45%, #64c3ff 60%, rgba(100, 195, 255, 0.9) 70%, transparent 80%)`;

  return (
    <div
      className={className}
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: "relative",
        padding: "1px",
        ...style,
      }}
    >
      {/* Outer rotating gradient border */}
      <motion.div
        style={{
          backgroundImage: gradient,
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          borderRadius: "inherit",
          overflow: "hidden",
          height: "100%",
          zIndex: 1,
        }}
      >
        <div style={{ position: "relative", height: "100%" }}>{children}</div>

        {/* Ambient background glow mask (standardized ellipse gradient for cross-browser support) */}
        <motion.div
          style={{
            backgroundImage: gradient,
            WebkitMaskImage: "radial-gradient(transparent 35%, black 75%)",
            maskImage: "radial-gradient(transparent 35%, black 75%)",
            position: "absolute",
            inset: "-20%",
            zIndex: 10,
            overflow: "hidden",
            pointerEvents: "none",
            opacity: 0.4,
            filter: "blur(16px)",
          }}
        />
      </div>
    </div>
  );
};

// Pricing tier card — mouse-tilt "wobble" + scroll-triggered entrance animation + rotating gradient AI border
function PricingTierCard({ t, yearly, index }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (event) => {
    const { clientX, clientY } = event;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (clientX - (rect.left + rect.width / 2)) / 12;
    const y = (clientY - (rect.top + rect.height / 2)) / 12;
    setMousePosition({ x, y });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 38, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ height: "100%" }}
    >
      <AIGradientBorder
        duration={t.popular ? 2.5 : 4.5}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setMousePosition({ x: 0, y: 0 });
        }}
        style={{
          height: "100%",
          borderRadius: 22,
          boxShadow: isHovering
            ? (t.popular ? "0 35px 70px -20px rgba(10,102,194,0.6)" : "0 25px 50px -12px rgba(15,20,26,0.15)")
            : (t.popular ? "0 30px 60px -30px rgba(10,102,194,0.5)" : "0 10px 32px rgba(34,42,53,0.06)"),
          transform: isHovering
            ? `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0) scale3d(1.02, 1.02, 1)`
            : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
          transition: isHovering ? "transform 0.08s ease-out, box-shadow 0.2s ease" : "transform 0.3s ease-out, box-shadow 0.3s ease",
          willChange: "transform",
        }}
      >
        <div
          style={{
            position: "relative",
            height: "100%",
            background: t.popular ? V2.coral : "#fff",
            color: t.popular ? "#fff" : V2.ink,
            borderRadius: 21,
            overflow: "hidden",
          }}
        >
          {/* inner content moves opposite the outer tilt, for a parallax depth effect */}
          <div
            style={{
              padding: 28,
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              transform: isHovering
                ? `translate3d(${-mousePosition.x * 0.5}px, ${-mousePosition.y * 0.5}px, 0)`
                : "translate3d(0px, 0px, 0)",
              transition: isHovering ? "transform 0.08s ease-out" : "transform 0.3s ease-out",
            }}
          >
            <div>
              {t.popular && (
                <span style={{
                  position: "absolute", top: 22, right: 22,
                  background: "#fff", color: V2.coral,
                  padding: "5px 12px", borderRadius: 9999,
                  font: "600 10px/1 var(--font-sans-brand)", letterSpacing: ".08em",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                }}>MOST POPULAR</span>
              )}
              <div style={{
                font: "600 13px/1 var(--font-sans-brand)", letterSpacing: ".08em", textTransform: "uppercase",
                color: t.popular ? "#fff" : V2.coralPress
              }}>{t.name}</div>
              <div style={{
                marginTop: 14, font: "400 14px/1.5 var(--font-sans-brand)",
                color: t.popular ? "rgba(255,255,255,0.85)" : "#525B66",
                minHeight: 42
              }}>{t.desc}</div>
              <div style={{ marginTop: 18, display: "flex", alignItems: "baseline", gap: 6 }}>
                <span style={{ font: "800 44px/1 var(--font-sans-brand)", letterSpacing: "-0.03em" }}>{t.price}</span>
                {!t.enterprise && <span style={{ font: "500 13px/1 var(--font-sans-brand)", color: t.popular ? "rgba(255,255,255,0.6)" : "#8B95A1" }}>/ {yearly ? "year" : "month"}</span>}
              </div>
              <div style={{ font: "400 12px/1.3 var(--font-sans-brand)", color: t.popular ? "rgba(255,255,255,0.5)" : "#8B95A1", marginTop: 6 }}>{t.sub}</div>

              <motion.button
                whileHover="hover"
                whileTap={{ scale: 0.96 }}
                animate={{
                  boxShadow: t.popular
                    ? [
                      "0 8px 24px -6px rgba(0, 0, 0, 0.3)",
                      "0 14px 32px 0px rgba(255, 255, 255, 0.45)",
                      "0 8px 24px -6px rgba(0, 0, 0, 0.3)",
                    ]
                    : [
                      "0 8px 24px -6px rgba(0, 102, 178, 0.4)",
                      "0 14px 32px 0px rgba(0, 102, 178, 0.75)",
                      "0 8px 24px -6px rgba(0, 102, 178, 0.4)",
                    ],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  marginTop: 22,
                  width: "100%",
                  position: "relative",
                  overflow: "hidden",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  background: "linear-gradient(135deg, #0066B2 0%, #005291 100%)",
                  color: "#fff",
                  border: t.popular ? "2px solid #ffffff" : 0,
                  padding: "14px 24px",
                  borderRadius: 9999,
                  cursor: "pointer",
                  font: "600 15px/1 var(--font-sans-brand)",
                  letterSpacing: "-0.005em",
                }}
              >
                {/* Continuous Shimmer Light Beam */}
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
                    transform: "skewX(-20deg)",
                    pointerEvents: "none",
                  }}
                />
                <span style={{ position: "relative", zIndex: 1 }}>{t.cta}</span>
                <motion.span
                  variants={{
                    hover: { x: 4 },
                  }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: "relative",
                    zIndex: 1,
                    width: 20,
                    height: 20,
                    borderRadius: 9999,
                    background: "rgba(255,255,255,0.2)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </motion.span>
              </motion.button>

              <ul style={{ marginTop: 22, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {t.features.map((f) => (
                  <li key={f} style={{
                    display: "flex", gap: 10, alignItems: "flex-start",
                    font: "400 13.5px/1.5 var(--font-sans-brand)",
                    color: t.popular ? "rgba(255,255,255,0.85)" : "#374151"
                  }}>
                    <span style={{
                      flexShrink: 0, marginTop: 5, width: 14, height: 14, borderRadius: 9999,
                      background: t.popular ? "rgba(255,255,255,0.22)" : V2.coralTint,
                      color: t.popular ? "#fff" : V2.coralPress,
                      display: "inline-flex", alignItems: "center", justifyContent: "center"
                    }}>
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" /></svg>
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AIGradientBorder>
    </motion.div>
  );
}