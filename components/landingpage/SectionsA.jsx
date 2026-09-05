// SectionsA — LogoMarquee, FeaturesV2, and shared SectionHead / TypewriterWords
"use client";

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { V2 } from './Tokens';
import { Calendar, BarChart3, Bot, Users, Sparkles, Shield, Search, FileText, Star, MessageSq, TrendUp } from './Icons';
import FramerScroll from './FramerScroll';
import LogoLoop from './LogoLoop';
import { FEATURES, TRUST_LABEL } from '@/lib/landingCopy';
import { Card, CardContent } from '@/components/base-ui/card';
import { cn } from '@/lib/utils';
import {
  HiLightBulb,
  HiSearch,
  HiPencilAlt,
  HiBookmark,
  HiChatAlt2,
  HiShieldCheck,
} from 'react-icons/hi';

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

function Meteors({ number = 12, className = "" }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const meteors = React.useMemo(() => {
    return new Array(number).fill(true).map((_, idx) => ({
      id: idx,
      left: idx * (300 / number) - 150,
      delay: (idx * 0.17) % 1.2,
      duration: 2.5 + ((idx * 0.43) % 2),
    }));
  }, [number]);

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={className}
      style={{
        position: "absolute", inset: 0, overflow: "hidden",
        pointerEvents: "none", zIndex: 0
      }}
      aria-hidden
    >
      {meteors.map((m) => (
        <span
          key={m.id}
          className="lc-meteor"
          style={{
            position: "absolute",
            top: "-30px",
            left: m.left + "px",
            height: "2px",
            width: "2px",
            borderRadius: "9999px",
            transform: "rotate(45deg)",
            background: V2.coral,
            boxShadow: "0 0 0 1px rgba(255,255,255,0.1)",
            animationDelay: m.delay + "s",
            animationDuration: m.duration + "s",
          }}
        >
          <span style={{
            position: "absolute", top: "50%", height: "1px", width: "44px",
            transform: "translateY(-50%)",
            background: `linear-gradient(to right, ${V2.coral}, transparent)`
          }} />
        </span>
      ))}
      <style>{`
        @keyframes lcMeteorEffect {
          0% { transform: rotate(45deg) translateX(0); opacity: 1; }
          75% { opacity: 1; }
          100% { transform: rotate(45deg) translateX(-260px); opacity: 0; }
        }
        .lc-meteor {
          animation-name: lcMeteorEffect;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </motion.div>
  );
}

export function FeatureCard({ f }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={{
        position: "relative",
        background: "#fff",
        border: isHovered ? "1px solid rgba(0,102,178,0.35)" : "1px solid rgba(15,20,26,0.08)",
        borderRadius: 18,
        padding: "26px 26px 22px",
        overflow: "hidden",
        boxShadow: isHovered
          ? "0 24px 50px -20px rgba(0,102,178,0.22), 0 0 20px -5px rgba(0,102,178,0.12)"
          : "0 1px 3px rgba(15,20,26,0.02)",
        transition: "border-color .25s, box-shadow .25s",
      }}
    >
      <Meteors number={10} />

      {isHovered && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0,102,178,0.08), transparent 80%)`,
            zIndex: 1,
          }}
        />
      )}

      <span
        style={{
          position: "absolute",
          top: 18,
          right: 22,
          font: "600 11px/1 var(--font-sans-brand)",
          color: isHovered ? V2.blue : "#B8C2CC",
          letterSpacing: ".08em",
          transition: "color .2s ease",
          zIndex: 2,
        }}
      >
        {f.n}
      </span>

      <motion.div
        animate={isHovered ? { scale: 1.1, rotate: 6 } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{
          position: "relative",
          zIndex: 2,
          width: 44,
          height: 44,
          borderRadius: 12,
          background: isHovered ? "rgba(0,102,178,0.08)" : V2.coralTint,
          color: isHovered ? V2.blue : V2.coralPress,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background .25s, color .25s",
        }}
      >
        <f.icon size={22} />
      </motion.div>

      <h3 style={{ position: "relative", zIndex: 2, marginTop: 24, font: "600 19px/1.2 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.012em" }}>
        {f.t}
      </h3>
      <p style={{ position: "relative", zIndex: 2, marginTop: 8, font: "400 14px/1.55 var(--font-sans-brand)", color: "#525B66" }}>
        {f.d}
      </p>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, #0066B2, #64C3FF)",
          transformOrigin: "left",
          zIndex: 2,
        }}
      />
    </motion.article>
  );
}

export function TypewriterWords({ text, words, color }) {
  const list = words || (text ? text.split(" ").map(w => ({ text: w, color })) : []);
  const wordsArray = [];
  let cumulativeCount = 0;
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const obj = typeof item === 'string' ? { text: item, color } : item;
    const chars = obj.text.split("");
    const startIndex = cumulativeCount;
    cumulativeCount += chars.length;
    wordsArray.push({ ...obj, chars, startIndex });
  }

  return (
    <>
      {wordsArray.map((word, wi) => (
        <span key={wi} style={{ display: "inline-flex", marginRight: "0.28em", whiteSpace: "nowrap" }}>
          {word.chars.map((char, ci) => (
            <motion.span
              key={ci}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.18,
                delay: (word.startIndex + ci) * 0.035,
                ease: "easeOut",
              }}
              style={{ display: "inline-block", color: word.color || color || "inherit" }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </>
  );
}

const FEATURE_ITEMS = [
  {
    icon: HiLightBulb,
    iconColor: "text-blue-600",
    tag: "Captured once · Applied everywhere",
  },
  {
    icon: HiSearch,
    iconColor: "text-sky-500",
    tag: "Fresh industry signals",
  },
  {
    icon: HiPencilAlt,
    iconColor: "text-amber-500",
    tag: "Your voice · Fast generation",
  },
  {
    icon: HiBookmark,
    iconColor: "text-indigo-500",
    tag: "1-click library save",
  },
  {
    icon: HiChatAlt2,
    iconColor: "text-pink-500",
    tag: "High-impact engagement",
  },
  {
    icon: HiShieldCheck,
    iconColor: "text-emerald-500",
    tag: "Repeatable authority compounding",
    metrics: [
      { label: "System Workflow", value: "Automated", color: "text-slate-800" },
      { label: "Voice Retention", value: "100% On-Brand", color: "text-emerald-600" },
      { label: "Weekly Cadence", value: "Compounding", color: "text-[#0066B2]" },
    ],
  },
];

function WatermelonFeatureCard({ feature, index }) {
  const Icon = feature.icon;

  return (
    <Card className="bg-[#F8FBFF] hover:bg-white border border-slate-200/80 hover:border-[#0066B2]/30 rounded-3xl ring-0 transition-all duration-300 hover:shadow-[0_14px_36px_rgba(0,102,178,0.12)] p-0 h-full flex flex-col justify-between">
      <CardContent className="p-6 md:p-7 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="bg-slate-200/60 dark:bg-slate-800/40 size-fit rounded-xl p-0.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/90 shadow-[inset_0_-2px_0.5px_0px_rgba(0,0,0,0.02),inset_0px_2px_0_2px_rgba(255,255,255,1),0_0px_6px_0_rgba(0,0,0,0.07),0_2px_4px_0_rgba(0,0,0,0.05)]">
                <Icon className={cn("h-5 w-5", feature.iconColor)} />
              </div>
            </div>
            <span className="text-[11px] font-bold tracking-widest text-slate-400 font-mono">
              {feature.n}
            </span>
          </div>

          <h3 className="text-lg md:text-[19px] font-semibold text-slate-900 leading-snug">
            {feature.t}
          </h3>
          <p className="text-slate-600 mt-2 text-sm leading-relaxed">
            {feature.d}
          </p>

          {feature.metrics && (
            <div className="space-y-2 mt-4 pt-3 border-t border-slate-200/70">
              {feature.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between rounded-lg bg-white/80 px-3 py-2 text-xs border border-slate-200/50"
                >
                  <span className="text-slate-500">{m.label}</span>
                  <span className={cn("font-semibold", m.color || "text-slate-800")}>
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          )}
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

  const padY = "py-12 md:py-[92px]";
  return (
    <section id="features" className={`scroll-mt-24 lg:scroll-mt-32 ${padY}`} style={{ background: "#fff" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow={FEATURES.eyebrow}
          title={<>{FEATURES.title} <TypewriterWords text={FEATURES.titleAccent} color={V2.coral} /></>}
          sub={FEATURES.sub}
        />

        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {features.map((f, idx) => (
            <FramerScroll key={f.n} delay={idx * 0.08} animation="fade-up">
              <WatermelonFeatureCard feature={f} index={idx} />
            </FramerScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

// Shared section header
export function SectionHead({ eyebrow, title, sub, center = false }) {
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
