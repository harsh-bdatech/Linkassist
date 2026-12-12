// HeroV2 - centred headline, sub, CTAs and trust strip.
// On scroll the hero holds (a ScrollTrigger pin) for about one screen while the headline flips
// through HERO.story - the problem, what LinkAssist does, the outcome - then lets the page go.
// The scroll only decides WHICH line is current; the flip itself is a timed Framer Motion
// transition, so it always plays whole and smooth and two lines never sit half-flipped on top of
// each other. Everything that moves is transform or opacity (no blur, no repainted backgrounds),
// so it stays on the compositor: words rise in, the accent gets a marker swipe, a spotlight follows
// the cursor, the glows lean toward it, the badge shines, the ticks draw themselves.
"use client";

import { scrollToSection } from "@/lib/smoothScroll";
import React, { useEffect, useRef, useState } from 'react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useIntro } from "./introStore";
import { V2, Accent } from './Tokens';
import { RevealWords, ShineButton } from './SectionsA';
import { startFreeTrial } from "@/lib/landingCta";
import { HERO } from "@/lib/landingCopy";

const EASE = [0.16, 1, 0.3, 1];

// The accent's marker swipe. Background-size, so it follows the words when they wrap.
function Marker({ on, delay = 0, children }) {
  return (
    <motion.span
      initial={false}
      animate={{ backgroundSize: on ? "100% 0.3em" : "0% 0.3em" }}
      transition={{ duration: on ? 0.7 : 0.2, ease: EASE, delay: on ? delay : 0 }}
      style={{
        backgroundImage: "linear-gradient(rgba(10,102,194,0.16), rgba(10,102,194,0.16))",
        backgroundRepeat: "no-repeat", backgroundPosition: "0 90%",
        WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone",
      }}
    >
      {children}
    </motion.span>
  );
}

// One story line: the words rise out of a blur, one after another, when it becomes current.
// Each word is its own inline-block, so the space between words sits outside them.
function Words({ text, on, from = 0, color }) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <React.Fragment key={i}>
      <motion.span
        initial={false}
        animate={on
          ? { opacity: 1, y: "0em", transition: { duration: 0.6, ease: EASE, delay: 0.32 + (from + i) * 0.035 } }
          : { opacity: 0, y: "0.45em", transition: { duration: 0.25, ease: "easeIn" } }}
        style={{ display: "inline-block", color, willChange: "transform, opacity" }}
      >
        {w}
      </motion.span>
      {i < words.length - 1 ? " " : null}
    </React.Fragment>
  ));
}

export default function HeroV2({ headline, headlineAccent, typePairing, variant, density }) {
  const accent = headlineAccent || "";
  const inline = accent && headline.includes(accent);
  const before = inline
    ? headline.slice(0, headline.indexOf(accent))
    : `${headline} `;
  const after = inline
    ? headline.slice(headline.indexOf(accent) + accent.length)
    : "";
  const reduce = useReducedMotion();

  // After the first-visit intro (IntroLoader.jsx) lifts, the hero rises in line by line and the
  // accent words replay. Without the intro, initial={false} leaves it exactly as it renders.
  const hidden = useIntro() === "cover";
  const enter = (i) => ({
    initial: false,
    animate: hidden
      ? { opacity: 0, y: 28, transition: { duration: 0 } }
      : { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.1 + i * 0.08 } },
  });

  // Which headline is current: 0 is the original, 1..n the story.
  const lineFont = `800 ${density === "compact" ? "clamp(2.1rem, 5vw, 3.75rem)" : "clamp(2.15rem, 5.5vw, 4.5rem)"}/0.95 var(--font-sans-brand)`;
  const [active, setActive] = useState(0);

  // Pin the hero; the scroll position picks the current line, Framer plays the flip.
  const sec = useRef(null);
  const lineCount = HERO.story.length + 1;
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setInterval(() => setActive((a) => (a + 1) % lineCount), 3800);
      return () => clearInterval(t);
    }
    gsap.registerPlugin(ScrollTrigger);
    const el = sec.current;
    const hint = el.querySelector("[data-hint]");
    let last = 0;
    const st = ScrollTrigger.create({
      trigger: el, start: "top top", end: () => "+=" + Math.round(innerHeight * 1.25),
      pin: true, anticipatePin: 1, refreshPriority: 1, invalidateOnRefresh: true,
      onUpdate: (self) => {
        hint.style.opacity = String(Math.max(0, 1 - self.progress * 10));
        const n = Math.min(lineCount - 1, Math.floor(self.progress * lineCount));
        if (n !== last) { last = n; setActive(n); }
      },
    });
    return () => st.kill();
  }, [lineCount]);

  // where a line sits relative to the current one: above it (gone), current, or below (waiting)
  const flip = (i) => {
    const d = i - active;
    if (reduce) return { rotateX: 0, y: "0%", opacity: d === 0 ? 1 : 0, transition: { duration: 0.6 } };
    if (d === 0) return { rotateX: 0, y: "0%", opacity: 1, transition: { duration: 0.75, ease: EASE, delay: 0.3 } };
    return {
      rotateX: d < 0 ? 75 : -75, y: d < 0 ? "-45%" : "45%", opacity: 0,
      transition: { duration: 0.45, ease: [0.55, 0, 0.75, 0.2] },
    };
  };
  const lineStyle = (i) => ({
    gridArea: "1 / 1", margin: 0, font: lineFont, color: V2.ink, letterSpacing: "-0.035em", textWrap: "balance",
    transformOrigin: i < active ? "50% 100%" : "50% 0%", willChange: "transform, opacity",
    opacity: i === 0 ? 1 : 0,
  });

  // The pointer: the glows lean toward it and a soft spotlight follows it (mouse only).
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  const blobAx = useTransform(sx, (v) => v * 60), blobAy = useTransform(sy, (v) => v * 40);
  const blobBx = useTransform(sx, (v) => v * -45), blobBy = useTransform(sy, (v) => v * -30);
  const px = useMotionValue(-999), py = useMotionValue(-999);
  const spx = useSpring(px, { stiffness: 140, damping: 22 }), spy = useSpring(py, { stiffness: 140, damping: 22 });
  const spotX = useTransform(spx, (v) => v - 520), spotY = useTransform(spy, (v) => v - 520);
  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    px.set(e.clientX - r.left); py.set(e.clientY - r.top);
  };

  const pady = density === "compact" ? "pt-32 pb-8 lg:pt-40 lg:pb-16" : "pt-32 pb-10 lg:pt-40 lg:pb-20";
  const float = (d) => (reduce ? {} : { animate: { y: [0, -18, 0], scale: [1, 1.06, 1] }, transition: { duration: d, repeat: Infinity, ease: "easeInOut" } });

  return (
    <section ref={sec} data-motion="off" className={`relative overflow-hidden ${pady}`}
      onPointerMove={onMove}
      style={{ background: V2.cream, minHeight: "100svh" }}>

      {/* Decorative soft blobs: they breathe, and lean toward the pointer */}
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <motion.div style={{ position: "absolute", top: -120, right: -80, x: blobAx, y: blobAy, willChange: "transform" }}>
          <motion.div {...float(9)} style={{
            width: 520, height: 520, willChange: "transform",
            background: "radial-gradient(closest-side, rgba(10,102,194,0.20), transparent 70%)",
          }} />
        </motion.div>
        <motion.div style={{ position: "absolute", bottom: -160, left: -100, x: blobBx, y: blobBy, willChange: "transform" }}>
          <motion.div {...float(11)} style={{
            width: 480, height: 480, willChange: "transform",
            background: "radial-gradient(closest-side, rgba(10,102,194,0.18), transparent 70%)",
          }} />
        </motion.div>
        <motion.div style={{
          position: "absolute", left: 0, top: 0, width: 1040, height: 1040, x: spotX, y: spotY,
          background: "radial-gradient(closest-side, rgba(10,102,194,0.10), transparent 70%)",
          willChange: "transform",
        }} />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

        <div className="lg:col-span-12 mx-auto flex flex-col items-center text-center" style={{ maxWidth: 1400 }}>
          <motion.div {...enter(0)} style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "4px 10px 4px 4px", borderRadius: 9999,
            background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
            font: "500 13px/1 var(--font-sans-brand)", color: "#374151",
            boxShadow: "0 1px 2px rgba(15,20,26,0.04)"
          }}>
            <span style={{
              position: "relative", overflow: "hidden",
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "3px 8px", borderRadius: 9999, background: V2.coralTint,
              color: V2.coralPress, font: "600 13px/1 var(--font-sans-brand)", letterSpacing: ".02em"
            }}>
              NEW
              {(
                <motion.i aria-hidden className="rm-hide"
                  initial={{ x: "-120%" }} animate={{ x: "220%" }}
                  transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity, repeatDelay: 2.6, delay: 1.2 }}
                  style={{
                    position: "absolute", inset: 0, width: "60%",
                    background: "linear-gradient(100deg, transparent, rgba(255,255,255,0.9), transparent)",
                  }} />
              )}
            </span>
            {HERO.badge}
          </motion.div>

          <motion.div {...enter(1)} style={{ marginTop: 24, display: "grid", perspective: 900, width: "100%", justifyItems: "center", alignItems: "center" }}>
            <motion.h1 initial={false} animate={flip(0)} style={lineStyle(0)}>
              {before}
              {accent && (
                <Marker on={!hidden && active === 0} delay={0.9}>
                  {typePairing === "sans+serif" ? (
                    <Accent>
                      <RevealWords key={hidden ? "wait" : "go"} text={accent} color={V2.coral} />
                    </Accent>
                  ) : (
                    <RevealWords key={hidden ? "wait" : "go"} text={accent} color={V2.coral} />
                  )}
                </Marker>
              )}
              {after}
            </motion.h1>
            {HERO.story.map((l, i) => {
              const on = active === i + 1;
              const lead = l.text.split(" ").length;
              return (
                <motion.p key={i} initial={false} animate={flip(i + 1)} style={lineStyle(i + 1)}>
                  <Words text={l.text} on={on} />{" "}
                  <Marker on={on} delay={0.45 + (lead + l.accent.split(" ").length) * 0.035}>
                    {typePairing === "sans+serif"
                      ? <Accent><Words text={l.accent} on={on} from={lead} color={V2.coral} /></Accent>
                      : <Words text={l.accent} on={on} from={lead} color={V2.coral} />}
                  </Marker>
                </motion.p>
              );
            })}
          </motion.div>

          {HERO.subhead?.trim() && (
            <motion.p {...enter(2)} style={{
              marginTop: 20, maxWidth: 860, marginInline: "auto",
              font: "600 clamp(17px, 1.9vw, 21px)/1.4 var(--font-sans-brand)", color: "#1C2A3D",
              letterSpacing: "-0.01em", textWrap: "pretty"
            }}>
              {HERO.subhead}
            </motion.p>
          )}

          <motion.p {...enter(2)} style={{
            marginTop: 14, maxWidth: 860, marginInline: "auto",
            font: "400 17px/1.6 var(--font-sans-brand)", color: "#525B66", textWrap: "pretty"
          }}>
            {HERO.lead}
          </motion.p>

          <motion.div {...enter(3)} className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto" style={{ marginTop: 28 }}>
            <ShineButton
              onClick={() => startFreeTrial("Hero", HERO.ctaPrimary)}
              className="w-full sm:w-auto text-center flex justify-center"
            >
              {HERO.ctaPrimary}
            </ShineButton>
            <motion.a
              href="#how-it-works"
              onClick={(e) => { const el = document.getElementById("how-it-works"); if (!el) return; e.preventDefault(); scrollToSection(el); }}
              initial="rest" animate="rest" whileHover="hover" whileTap={{ scale: 0.97 }}
              variants={{ rest: { borderColor: "rgba(15,20,26,0.16)", backgroundColor: "rgba(255,255,255,0)" }, hover: { borderColor: "rgba(15,20,26,0.32)", backgroundColor: "rgba(255,255,255,1)" } }}
              style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
                color: V2.ink, padding: "13px 18px", borderRadius: 9999, cursor: "pointer",
                font: "500 15px/1 var(--font-sans-brand)", border: "1px solid rgba(15,20,26,0.16)",
              }}
              className="w-full sm:w-auto text-center flex justify-center"
            >
              <motion.span
                variants={{ rest: { scale: 1, backgroundColor: V2.ink }, hover: { scale: 1.15, backgroundColor: V2.coral } }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                style={{
                  width: 22, height: 22, borderRadius: 9999,
                  display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0
                }}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20" /></svg>
              </motion.span>
              {HERO.ctaSecondary}
            </motion.a>
          </motion.div>

          <motion.div {...enter(4)} style={{
            marginTop: 28, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20,
            font: "400 13px/1.4 var(--font-sans-brand)", color: "#525B66"
          }}>
            {HERO.reassure.map((t, i) => (
              <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={V2.coral}
                  strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  {/* the tick draws itself, one after another, once the hero is in */}
                  <motion.path d="m8 12 3 3 5-7"
                    initial={false}
                    animate={{ pathLength: hidden ? 0 : 1 }}
                    transition={{ duration: hidden || reduce ? 0 : 0.45, ease: "easeOut", delay: hidden ? 0 : 0.75 + i * 0.15 }} />
                </svg>
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* a nudge to scroll (it fades as you do), and where you are in the story, on the right edge
          so the floating dock at the bottom never covers it */}
      <div data-hint aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 14, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, font: "500 10px/1 var(--font-geist-mono)", letterSpacing: ".2em", textTransform: "uppercase", color: "#7D8796" }}>
        Scroll
        <span style={{ position: "relative", width: 1, height: 18, background: "rgba(15,20,26,0.12)", overflow: "hidden" }}>
          {(
            <motion.i className="rm-hide"
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 1.3, ease: "easeInOut", repeat: Infinity }}
              style={{ position: "absolute", inset: 0, background: V2.coral }} />
          )}
        </span>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", right: "clamp(10px, 2.2vw, 32px)", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 6 }}>
        {[0, ...HERO.story].map((_, i) => <i key={i} data-on={i === active || undefined} className="hero-dot" />)}
      </div>
    </section>
  );
}
