// SectionsD - TestimonialsV2 (two-row counter-scrolling marquee),
// FAQV2 (flat accordion), CTAV2 (warm gradient + tape), FooterV2 (cream).
"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import Link from 'next/link';
import { V2, Accent } from './Tokens';
import { Linkedin, Mail } from './Icons';
import { SectionHead, RevealWords, ShineButton } from './SectionsA';
import FramerScroll from './FramerScroll';
import { ShootingStars } from './ShootingStars';
import { StarsBackground } from './StarsBackground';
import { startFreeTrial } from "@/lib/landingCta";
import { LINKEDIN_URL } from "@/lib/seo";
import { SiAnthropic, SiGooglegemini, SiPerplexity } from 'react-icons/si';
import { RiOpenaiFill } from 'react-icons/ri';
import { ASK_AI, FAQ, FAQ_SECTION, FINAL_CTA, FOOTER_TAGLINE, TESTIMONIALS } from "@/lib/landingCopy";


const TESTI = TESTIMONIALS.quotes;

export function TestimonialsV2({ density }) {
  const padY = "la-sec";

  // Two split rows for the counter-scrolling effect
  const rowA = [...TESTI, ...TESTI];
  const rowB = [...TESTI.slice().reverse(), ...TESTI.slice().reverse()];

  return (
    <section className={padY} style={{ position: "relative", background: "#fcfcfd", overflow: "hidden" }}>
      {/* Decorative glassmorphic background blobs */}
      <div style={{
        position: "absolute",
        top: "20%",
        left: "10%",
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(10,102,194, 0.12) 0%, transparent 70%)",
        filter: "blur(40px)",
        pointerEvents: "none",
        zIndex: 0
      }} />
      <div style={{
        position: "absolute",
        bottom: "10%",
        right: "15%",
        width: 350,
        height: 350,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(10, 102, 194, 0.1) 0%, transparent 70%)",
        filter: "blur(50px)",
        pointerEvents: "none",
        zIndex: 0
      }} />
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: 400,
        height: 400,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(28, 131, 211, 0.08) 0%, transparent 70%)",
        filter: "blur(60px)",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 0
      }} />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 lg:px-10">
        <SectionHead eyebrow={TESTIMONIALS.eyebrow}
          title={<>{TESTIMONIALS.title} <RevealWords text={TESTIMONIALS.titleAccent} color={V2.coral} /></>}
          sub={TESTIMONIALS.sub} />

        <div style={{ marginTop: 38 }}>
          <Row items={rowA} direction="forward" />
          <Row items={rowB} direction="reverse" offset />
        </div>
      </div>
    </section>
  );
}

function Row({ items, direction, offset = false }) {
  return (
    <div style={{
      position: "relative", padding: "10px 0",
      WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
      maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
      marginLeft: offset ? -60 : 0,
    }}>
      <div style={{
        display: "flex", gap: 18, width: "max-content",
        animation: `${direction === "forward" ? "lcTestiF" : "lcTestiB"} 50s linear infinite`,
        willChange: "transform",
      }}>
        {items.map((t, i) => (
          <Card key={i} t={t} i={i} />
        ))}
      </div>
      <style>{`
        @keyframes lcTestiF { to { transform: translateX(-50%); } }
        @keyframes lcTestiB { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      `}</style>
    </div>
  );
}

function Card({ t, i }) {
  const rot = (i % 4 === 0) ? -1.2 : (i % 3 === 0 ? 0.8 : 0);
  const isBlue = i % 5 === 2;
  return (
    <div style={{
      flexShrink: 0, width: 360,
      background: isBlue
        ? "rgba(0, 101, 178, 1)"
        : "rgba(255, 255, 255, 0.95)",
      color: isBlue ? "#fff" : V2.ink,
      border: isBlue
        ? "1px solid rgba(255, 255, 255, 0.25)"
        : "1px solid rgba(15, 20, 26, 0.06)",
      borderRadius: 18, padding: "22px 22px 20px",
      transform: `rotate(${rot}deg)`,
      boxShadow: isBlue
        ? "0 8px 32px 0 rgba(10,102,194, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.2)"
        : "0 8px 32px 0 rgba(15, 20, 26, 0.05), inset 0 1px 1.5px rgba(255, 255, 255, 0.6)",
    }}>
      <div style={{ display: "flex", gap: 1 }}>
        {Array.from({ length: 5 }).map((_, k) => (
          <svg key={k} width="14" height="14" viewBox="0 0 24 24" fill={isBlue ? "#fff" : V2.coral}>
            <polygon points="12 2 15 9 22 9 16.5 13.5 18.5 21 12 17 5.5 21 7.5 13.5 2 9 9 9" />
          </svg>
        ))}
      </div>
      <p style={{
        marginTop: 12, font: "500 15.5px/1.5 var(--font-sans-brand)",
        color: isBlue ? "rgba(255,255,255,0.95)" : V2.ink,
        textWrap: "pretty"
      }}>
        “{t.text}”
      </p>
      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 10 }}>
        <img
          src={t.avatar}
          width={36}
          height={36}
          decoding="async"
          loading="lazy"
          alt=""
          style={{ width: 36, height: 36, borderRadius: 9999, objectFit: "cover", border: "2px solid rgba(255,255,255,0.18)" }}
        />
        <div>
          <div style={{ font: "600 13.5px/1.2 var(--font-sans-brand)" }}>{t.name}</div>
          <div style={{
            font: "400 13px/1.3 var(--font-sans-brand)",
            color: isBlue ? "rgba(255,255,255,0.6)" : "#8B95A1"
          }}>{t.role}</div>
        </div>
      </div>
    </div>
  );
}



// FAQ - the heading and a way to talk to a person on the left (it stays put on desktop), one
// column of questions on the right, separated by hairlines rather than boxed. One answer open at a
// time. Every answer stays in the DOM, collapsed to zero height when closed: the page's FAQPage
// schema lists all of them, and schema with no matching visible text is a manual-action risk.
function FaqItem({ it, i, on, onToggle }) {
  return (
    <li style={{ borderTop: "1px solid rgba(15,20,26,0.09)" }}>
      <h3 style={{ margin: 0 }}>
        <button type="button" onClick={onToggle}
          id={`faq-q-${i}`} aria-expanded={on} aria-controls={`faq-a-${i}`}
          className="faq-q"
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20,
            padding: "24px 0", border: 0, background: "transparent", cursor: "pointer", textAlign: "left",
            font: "600 clamp(16px, 1.5vw, 19px)/1.35 var(--font-sans-brand)", letterSpacing: "-0.01em",
            color: on ? V2.coral : V2.ink, transition: "color .25s",
          }}>
          <span>{it.q}</span>
          <motion.span aria-hidden
            initial={false}
            animate={{ rotate: on ? 45 : 0, backgroundColor: on ? V2.coral : "rgba(15,20,26,0.05)", color: on ? "#fff" : V2.ink }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            style={{ flexShrink: 0, width: 32, height: 32, borderRadius: 9999, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </motion.span>
        </button>
      </h3>
      <motion.div
        id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}
        initial={false}
        animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
        transition={{ height: { type: "spring", stiffness: 260, damping: 32 }, opacity: { duration: on ? 0.35 : 0.15, delay: on ? 0.08 : 0 } }}
        style={{ overflow: "hidden" }}
        inert={!on}
      >
        <p style={{ margin: 0, padding: "0 56px 26px 0", font: "400 16px/1.65 var(--font-sans-brand)", color: "#525B66", textWrap: "pretty", maxWidth: 640 }}>
          {it.a}
        </p>
      </motion.div>
    </li>
  );
}

export function FAQV2() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="la-sec scroll-mt-24" style={{ background: V2.cream }}>
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-x-16 gap-y-4">
        <div className="lg:col-span-5">
          <div className="lg:sticky" style={{ top: 120 }}>
            <SectionHead eyebrow={FAQ_SECTION.eyebrow}
              title={<>{FAQ_SECTION.title} <RevealWords text={FAQ_SECTION.titleAccent} color={V2.coral} /></>}
              sub={FAQ_SECTION.sub}
              center={false} />
            <div className="hidden lg:block" style={{ font: "400 15px/1.6 var(--font-sans-brand)", color: "#525B66" }}>
              <div style={{ font: "600 15px/1.4 var(--font-sans-brand)", color: V2.ink }}>{FAQ_SECTION.more}</div>
              <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Link href="/book-a-demo" className="faq-link">{FAQ_SECTION.demo} <span aria-hidden>→</span></Link>
                <a href="mailto:support@linkassist.ai" className="faq-link">{FAQ_SECTION.email} <span aria-hidden>→</span></a>
              </div>
            </div>
          </div>
        </div>

        <ul className="lg:col-span-7" style={{ listStyle: "none", margin: 0, padding: 0, borderBottom: "1px solid rgba(15,20,26,0.09)" }}>
          {FAQ.map((it, i) => (
            <FaqItem key={it.q} it={it} i={i} on={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </ul>

        {/* on phones the way to a person comes after the questions */}
        <div className="lg:hidden" style={{ marginTop: 28 }}>
          <div style={{ font: "600 15px/1.4 var(--font-sans-brand)", color: V2.ink }}>{FAQ_SECTION.more}</div>
          <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/book-a-demo" className="faq-link">{FAQ_SECTION.demo} <span aria-hidden>→</span></Link>
            <a href="mailto:support@linkassist.ai" className="faq-link">{FAQ_SECTION.email} <span aria-hidden>→</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

const ASK_AI_ICONS = { Claude: SiAnthropic, ChatGPT: RiOpenaiFill, Gemini: SiGooglegemini, Perplexity: SiPerplexity };

export function AskAIV2() {
  return (
    <section style={{ background: V2.cream }} className="px-4 sm:px-6 lg:px-10 pb-10 md:pb-16">
      <div className="max-w-[1240px] mx-auto text-center" style={{
        position: "relative", overflow: "hidden", borderRadius: 22, color: "#fff",
        padding: "clamp(40px, 7vw, 72px) 24px",
        background: `radial-gradient(70% 90% at 50% 120%, rgba(100,195,255,0.45), transparent 70%), ${V2.ink}`,
      }}>
        <h2 style={{
          font: "800 clamp(1.75rem, 4.5vw, 3.25rem)/1.05 var(--font-sans-brand)",
          letterSpacing: "-0.035em", textWrap: "balance",
        }}>
          {ASK_AI.title} <Accent color="#8ED0FF">{ASK_AI.titleAccent}</Accent>
        </h2>
        <p style={{
          margin: "18px auto 0", maxWidth: 560,
          font: "400 16.5px/1.6 var(--font-sans-brand)", color: "rgba(255,255,255,0.75)",
        }}>
          {ASK_AI.lead}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {ASK_AI.providers.map(({ name, href }) => {
            const Icon = ASK_AI_ICONS[name];
            return (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer"
                className="demo-ghost-btn"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10, color: "#fff",
                  padding: "14px 22px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.22)",
                  background: "rgba(255,255,255,0.08)", font: "500 15px/1 var(--font-sans-brand)",
                }}>
                <Icon size={20} aria-hidden />
                Ask {name}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// CTA - warm blue→coral gradient + scrolling tape underneath
export function CTAV2({ copy }) {
  const c = { ...FINAL_CTA, ...copy };
  return (
    <section id="cta" className="la-sec" style={{ position: "relative" }}>
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10">
      <div style={{ position: "relative", overflow: "hidden", background: V2.coral, color: "#fff", borderRadius: "clamp(24px, 3vw, 36px)" }}>
      <StarsBackground starDensity={0.0002} />
      <ShootingStars />
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(900px 400px at 80% 110%, rgba(255,255,255,0.16), transparent 60%), radial-gradient(700px 400px at 10% -20%, rgba(255,255,255,0.12), transparent 60%)`,
        pointerEvents: "none"
      }} />
      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-10 py-16 lg:py-28 text-center">
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)",
          padding: "6px 14px", borderRadius: 9999, font: "500 13px/1 var(--font-sans-brand)"
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: 9999, background: "#fff",
            boxShadow: `0 0 0 4px rgba(255,255,255,0.3)`
          }} />
          {c.eyebrow}
        </div>

        <h2 style={{
          marginTop: 22, font: "800 clamp(1.85rem, 5vw, 3.75rem)/1 var(--font-sans-brand)",
          letterSpacing: "-0.035em", textWrap: "balance"
        }}>
          {c.title}{c.titleAccent && <><br />
          <span style={{ color: "#8ED0FF" }}>{c.titleAccent}</span></>}
        </h2>
        {c.lead && (
          <p style={{
            marginTop: 18, maxWidth: 640, marginLeft: "auto", marginRight: "auto",
            font: "400 16.5px/1.6 var(--font-sans-brand)", color: "rgba(255,255,255,0.75)"
          }}>
            {c.lead}
          </p>
        )}

        <div className="mt-7 flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 max-w-xl mx-auto">
          <ShineButton
            tone="onDark"
            onClick={() => startFreeTrial("CTA Section", c.cta)}
            className="w-full sm:w-auto text-center flex justify-center"
            style={{ border: "1px solid rgba(255, 255, 255, 0.4)" }}
          >
            {c.cta}
          </ShineButton>
          <Link
            href="/book-a-demo"
            className="demo-ghost-btn"
            style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
              color: "#fff",
              padding: "14px 24px", borderRadius: 9999,
              font: "500 15px/1 var(--font-sans-brand)",
            }}
          >
            Book a 20-min demo
          </Link>
        </div>

        <div style={{
          marginTop: 26, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20,
          font: "400 13px/1.4 var(--font-sans-brand)", color: "rgba(255,255,255,0.72)"
        }}>
          {c.reassure.map((t) => (
            <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8ED0FF"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-7" /></svg>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Marquee tape */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.16)",
        borderBottom: "1px solid rgba(255,255,255,0.16)",
        overflow: "hidden", position: "relative"
      }}>
        <div style={{
          display: "flex", gap: 0, width: "max-content",
          animation: "lcTape 32s linear infinite",
          willChange: "transform",
        }}>
          {Array.from({ length: 16 }).map((_, i) => {
            const words = ["Effortless", "Intelligent", "Unstoppable"];
            const w = words[i % 3];
            return (
              <span key={i} style={{
                display: "inline-flex", alignItems: "center", gap: 18,
                padding: "16px 26px", font: "700 22px/1 var(--font-sans-brand)", letterSpacing: "-0.02em",
                color: i % 3 === 1 ? "#8ED0FF" : "#fff",
              }}>
                {w}
                <span style={{ width: 8, height: 8, borderRadius: 9999, background: "#8ED0FF" }} />
              </span>
            );
          })}
        </div>
        <style>{`@keyframes lcTape { to { transform: translateX(-50%); } }`}</style>
      </div>
      </div>
      </div>
    </section>
  );
}

// Footer - room to breathe: brand and links on one quiet row, then the LinkAssist wordmark set
// huge and faint across the bottom, rising in letter by letter when it scrolls into view. (The
// skyline and tree it replaced were hotlinked from a third-party CDN.)
// "Still not sure LinkAssist is right for you?" - the footer's centrepiece. A chat box types the
// question a visitor would ask; each button opens that AI with the full research prompt. Typing
// starts when it scrolls in; with reduced motion the question is simply there.
function AskYourAI() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const q = ASK_AI.ask;
  const [n, setN] = useState(0);
  const [hover, setHover] = useState(null);
  useEffect(() => {
    if (!inView) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const t = setTimeout(() => setN(q.length), 0); return () => clearTimeout(t); }
    let i = 0;
    const t = setInterval(() => { i += 1; setN(i); if (i >= q.length) clearInterval(t); }, 38);
    return () => clearInterval(t);
  }, [inView, q]);
  const done = n >= q.length;

  return (
    <div ref={ref} style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
      <div style={{ font: "600 12px/1 var(--font-sans-brand)", letterSpacing: ".16em", textTransform: "uppercase", color: V2.coral }}>{ASK_AI.eyebrow}</div>
      <h2 style={{ margin: "18px auto 0", maxWidth: 760, font: "800 clamp(1.75rem, 3.6vw, 3.125rem)/1.05 var(--font-sans-brand)", letterSpacing: "-0.035em", color: V2.ink, textWrap: "balance" }}>
        {ASK_AI.title} <Accent color={V2.coral}>{ASK_AI.titleAccent}</Accent>
      </h2>
      <p style={{ margin: "18px auto 0", maxWidth: 520, font: "400 clamp(15px, 1.4vw, 17px)/1.6 var(--font-sans-brand)", color: "#525B66", textWrap: "pretty" }}>
        {ASK_AI.lead}
      </p>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="ask-box"
        style={{
          margin: "clamp(32px, 4vw, 48px) auto 0", maxWidth: 680, textAlign: "left",
          background: "rgba(255,255,255,0.86)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(15,20,26,0.08)", borderRadius: 22, padding: "20px 20px 16px",
          boxShadow: "0 30px 60px -30px rgba(10,102,194,0.35), 0 2px 6px rgba(15,20,26,0.04)",
        }}>
        <div aria-hidden style={{ minHeight: "3.1em", font: "500 clamp(16px, 1.6vw, 19px)/1.55 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.01em" }}>
          {q.slice(0, n)}
          <span className={done ? "ask-caret ask-caret-idle" : "ask-caret"} />
        </div>
        <span className="sr-only">{q}</span>
        <div className="ask-row" style={{ marginTop: 14, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          {ASK_AI.providers.map(({ name, href }, i) => {
            const Icon = ASK_AI_ICONS[name];
            return (
              <motion.a key={name} href={href} target="_blank" rel="noopener noreferrer"
                onMouseEnter={() => setHover(name)} onMouseLeave={() => setHover(null)}
                initial={{ opacity: 0, y: 8 }} animate={done ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
                whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
                className="ask-btn">
                <Icon size={16} aria-hidden /> Ask {name}
              </motion.a>
            );
          })}
          <span aria-hidden className="ask-hint" style={{ marginLeft: "auto", font: "400 12.5px/1 var(--font-sans-brand)", color: "#7D8796" }}>
            {hover ? `Opens ${hover} in a new tab` : ASK_AI.hint}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export function FooterV2() {
  const sections = [
    {
      title: "Product", links: [
        { l: "Features", h: "/#features" },
        { l: "Pricing", h: "/pricing" },
        { l: "Integrations", h: "/integrations" },
        { l: "AI post writer", h: "/ai-linkedin-post-writer" },
        { l: "ChatGPT & Claude (MCP)", h: "/mcp" },
        { l: "Enterprise", h: "/enterprise" },
        { l: "Changelog", h: "/changelog" },
      ]
    },
    {
      title: "Compare", links: [
        { l: "Taplio alternative", h: "/taplio-alternative" },
        { l: "Compare LinkedIn tools", h: "/compare" },
        { l: "Ghostwriter cost in India", h: "/linkedin-ghostwriter-cost-india" },
        { l: "Is LinkedIn AI safe?", h: "/safe-linkedin-ai" },
      ]
    },
    {
      title: "Resources", links: [
        { l: "Free tools", h: "/tools" },
        { l: "Guides", h: "https://help.linkassist.ai/docs" },
        { l: "Blog", h: "/blog" },
        { l: "Brand kit", h: "/brand" },
      ]
    },
    {
      title: "Company", links: [
        { l: "About", h: "/about" },
        { l: "Contact", h: "/contact" },
        { l: "Partners", h: "/partners" },
        { l: "Careers", h: "/careers" },
      ]
    },
    {
      title: "Legal", links: [
        { l: "Privacy", h: "/privacy" },
        { l: "Terms", h: "/terms" },
        { l: "Refund policy", h: "/refund" },
        { l: "DPA", h: "/dpa" },
      ]
    },
  ];

  const ease = [0.16, 1, 0.3, 1];

  return (
    <footer style={{ background: "var(--page-bg)", color: V2.ink, position: "relative", overflow: "hidden", borderTop: "1px solid rgba(15,20,26,0.06)" }}>
      {/* the question, with the wordmark rising behind it: one band where there used to be two */}
      <div style={{ position: "relative", paddingTop: "clamp(72px, 9vw, 128px)" }}>
        <div aria-hidden style={{ position: "absolute", left: "50%", top: "8%", width: 900, maxWidth: "100%", height: 520, translate: "-50% 0", background: "radial-gradient(closest-side, rgba(10,102,194,0.10), transparent)", pointerEvents: "none" }} />
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <AskYourAI />
        </div>
        <motion.div
          aria-hidden="true"
          initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          style={{
            marginTop: "clamp(-40px, -3vw, -16px)", display: "flex", justifyContent: "center",
            font: "800 clamp(64px, 16.5vw, 250px)/1 var(--font-sans-brand)", letterSpacing: "-0.065em",
            whiteSpace: "nowrap", userSelect: "none", marginBottom: "-0.12em", position: "relative", zIndex: 0,
          }}>
          {"LinkAssist".split("").map((ch, i) => (
            <motion.span key={i}
              variants={{
                hide: { y: "55%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 1, ease, delay: i * 0.045 } },
              }}
              style={{
                display: "inline-block", paddingTop: "0.06em",
                backgroundImage: "linear-gradient(180deg, rgba(10,102,194,0.20) 15%, rgba(10,102,194,0.02) 92%)",
                WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
              }}>
              {ch}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <div style={{ borderTop: "1px solid rgba(15,20,26,0.07)", position: "relative", background: "var(--page-bg)" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-12" style={{ paddingBlock: "clamp(48px, 6vw, 80px)" }}>
          <div className="lg:col-span-4">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src="/assets/logo-icon.png" width={28} height={28} decoding="async" loading="lazy"
                style={{ width: 28, height: 28, borderRadius: 7 }} alt="" />
              <span style={{ font: "700 18px/1 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.015em" }}>LinkAssist</span>
            </div>
            <p style={{ marginTop: 16, font: "400 14.5px/1.6 var(--font-sans-brand)", color: "#525B66", maxWidth: 300, textWrap: "pretty" }}>
              {FOOTER_TAGLINE}
            </p>
            <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkAssist on LinkedIn" style={socialBtn} className="social-icon-hover"><Linkedin size={17} /></a>
              <a href="mailto:support@linkassist.ai" aria-label="Email LinkAssist" style={socialBtn} className="social-icon-hover"><Mail size={17} /></a>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-8 gap-y-10">
            {sections.map((s) => (
              <div key={s.title}>
                <div style={{ font: "500 12px/1 var(--font-sans-brand)", color: "#7D8796", letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 18 }}>{s.title}</div>
                <ul style={{ padding: 0, margin: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 4 }}>
                  {s.links.map((l) => (
                    <li key={l.l}>
                      <Link
                        href={l.h}
                        {...(l.h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="ft-link"
                        style={{ font: "400 14.5px/1.4 var(--font-sans-brand)", display: "inline-block", paddingBlock: 6 }}>
                        {l.l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div style={{ borderTop: "1px solid rgba(15,20,26,0.07)" }}>
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10 flex flex-wrap gap-x-6 gap-y-2 items-center justify-between"
            style={{ paddingBlock: "22px 26px", font: "400 13px/1.5 var(--font-sans-brand)", color: "#7D8796" }}>
            <span>© 2026 LinkAssist, operated by BDA Technologies Private Limited.</span>
            <span>Not endorsed by or affiliated with the LinkedIn Corporation.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

const socialBtn = {
  width: 40,
  height: 40,
  borderRadius: 9999,
  background: "#fff",
  color: "#3E4A59",
  border: "1px solid rgba(15,20,26,0.10)",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
};
