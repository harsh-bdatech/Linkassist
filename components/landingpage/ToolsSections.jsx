// ToolsSections - v2 free tools index: editorial hero, featured tool, six
// numbered tool cards, coming-soon strip.
"use client";

import React from 'react';
import { V2, Accent } from './Tokens';
import { PageSectionHead } from './PageNav';
import { Sparkles, Eye, Search, FileText, Type, AlignLeft, RefreshCw, ArrowRight } from './Icons';
import { useRouter } from "next/navigation";

const TOOLS = [
  { n: "01", icon: Sparkles, title: "LinkedIn hook generator",
    desc: "Five scroll-stopping first lines for any topic. Pick one. Preview as a real post.",
    cta: "Generate hooks", badge: "Most popular", featured: true,
    href: "/tools/linkedin-hook-generator" },
  { n: "02", icon: Eye, title: "LinkedIn post preview",
    desc: "See exactly how your post will look on LinkedIn before publishing. Edit live, copy, schedule.",
    cta: "Preview a post", badge: "Unlimited",
    href: "/tools/linkedin-post-preview" },
  { n: "03", icon: Search, title: "Profile optimizer",
    desc: "AI scan of your profile with a score and three concrete fixes that move conversion.",
    cta: "Score my profile", badge: "New",
    href: "/tools/linkedin-profile-optimizer" },
  { n: "04", icon: FileText, title: "About section writer",
    desc: "Three versions of your About section, tuned to a goal - leads, hiring, or thought leadership.",
    cta: "Write my About",
    href: "/tools/linkedin-summary-generator" },
  { n: "05", icon: Type, title: "Headline generator",
    desc: "Craft the headline your ideal customer searches for. Ten variations, ranked.",
    cta: "Generate headlines",
    href: "/tools/linkedin-headline-generator" },
  { n: "06", icon: AlignLeft, title: "Post formatter",
    desc: "Turn a wall of text into a scannable LinkedIn post - short lines, breath, hooks.",
    cta: "Reformat a post",
    href: "/tools/linkedin-post-formatter" },
];

const COMING_SOON = [
  "Carousel generator",
  "Comment generator",
  "Hashtag picker",
  "Connection-note writer",
  "Newsletter brief",
];

export function ToolsHeroV2() {
  return (
    <section className="relative overflow-hidden"
             style={{ background: V2.cream, paddingTop: 96, paddingBottom: 72 }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: -120, right: -80, width: 520, height: 520,
                      background: "radial-gradient(closest-side, rgba(10,102,194,0.18), transparent 70%)",
                      filter: "blur(8px)" }} />
        <div style={{ position: "absolute", bottom: -180, left: -120, width: 460, height: 460,
                      background: "radial-gradient(closest-side, rgba(10,102,194,0.18), transparent 70%)",
                      filter: "blur(8px)" }} />
      </div>

      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7">
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 14px", borderRadius: 9999, background: "#fff",
            border: "1px solid rgba(15,20,26,0.08)",
            font: "500 12.5px/1 var(--font-sans-brand)", color: "#525B66",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral }} />
            Six free tools · No login · No credit card
          </div>

          <h1 style={{
            marginTop: 22,
            font: "800 clamp(2.5rem, 5.8vw, 4.4rem)/0.97 var(--font-sans-brand)",
            color: V2.ink, letterSpacing: "-0.035em",
            textWrap: "balance", maxWidth: 880,
          }}>
            Six tiny levers. One <Accent>bigger</Accent> account.
          </h1>

          <p style={{ marginTop: 22, maxWidth: 580,
                       font: "400 19px/1.55 var(--font-sans-brand)", color: "#374151", textWrap: "pretty" }}>
            Free, unlimited, no-signup utilities. Use them once or daily - they&apos;re
            the same engines that write posts inside LinkAssist.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div style={{
            display: "flex", flexWrap: "wrap", gap: 10,
          }}>
            {[
              { v: "Free",  l: "Every tool, forever" },
              { v: "No signup", l: "No email, no card" },
              { v: "Unlimited", l: "Use them daily" },
            ].map((s) => (
              <div key={s.l} style={{
                flex: "1 1 130px",
                background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
                borderRadius: 16, padding: "16px 18px",
              }}>
                <div style={{ font: "800 22px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: "-0.02em" }}>
                  {s.v}
                </div>
                <div style={{ marginTop: 6, font: "400 12.5px/1.3 var(--font-sans-brand)", color: "#525B66" }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Featured tool - big two-column card. Left: title + bullet + CTA.
// Right: a mock "hook" stack to make the value visual.
export function FeaturedTool() {
  const router = useRouter();
  const hooks = [
    "I closed ₹40L of pipeline from a single Wednesday post.",
    "Founders who post 3x/week beat founders who post daily. Here's why.",
    "The line I write at 9:47am that out-performs my own thread starters.",
    "If you're not posting on LinkedIn, you're not B2B. Hot take, with math.",
    "I deleted my drafts folder. My reach went up 40%. A breakdown.",
  ];

  return (
    <section style={{ background: "#fff", padding: "32px 0 24px" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <article className="blog-card blog-card--featured grid lg:grid-cols-[1.05fr_1fr]">
          <div className="blog-featured-pane" style={{ position: "relative", background: V2.coral, color: "#fff" }}>
            <div aria-hidden style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              background: "radial-gradient(800px 320px at -10% 110%, rgba(255,255,255,0.14), transparent 60%), radial-gradient(700px 320px at 110% -10%, rgba(255,255,255,0.1), transparent 60%)",
            }}/>
            <div style={{ position: "relative" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
                              background: "rgba(255,255,255,0.12)",
                              border: "1px solid rgba(255,255,255,0.22)",
                              padding: "6px 12px", borderRadius: 9999,
                              font: "500 11.5px/1 var(--font-sans-brand)", letterSpacing: ".06em",
                              textTransform: "uppercase" }}>
                <span style={{ width: 6, height: 6, borderRadius: 9999, background: "#fff" }} />
                Featured · most popular
              </div>
              <h2 style={{
                marginTop: 22,
                font: "800 clamp(2rem,3.6vw,2.8rem)/1.05 var(--font-sans-brand)",
                letterSpacing: "-0.03em", textWrap: "balance",
              }}>
                The hook generator your <Accent color="#8ED0FF">scroll-stoppers</Accent> came from.
              </h2>
              <p style={{ marginTop: 16, font: "400 16px/1.55 var(--font-sans-brand)",
                            color: "rgba(255,255,255,0.7)", maxWidth: 480, textWrap: "pretty" }}>
                Drop a topic. Get five first lines that sound like a human who
                already shipped 200 of them. Pick one, preview as a real post.
              </p>
              <ul style={{ marginTop: 22, padding: 0, listStyle: "none", display: "flex",
                              flexDirection: "column", gap: 10 }}>
                {[
                  "Five variations in under three seconds",
                  "Pattern-tagged: question, contrarian, story, list, stat",
                  "One-click preview as a real LinkedIn post",
                ].map((b) => (
                  <li key={b} style={{ display: "flex", gap: 10, alignItems: "flex-start",
                                          font: "400 14.5px/1.5 var(--font-sans-brand)",
                                          color: "rgba(255,255,255,0.85)" }}>
                    <span style={{ marginTop: 5, width: 6, height: 6, borderRadius: 9999,
                                    background: "#fff", flexShrink: 0 }} />{b}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => router.push("/tools/linkedin-hook-generator")}
                  style={{
                  background: "#fff", color: V2.coral, border: 0,
                  padding: "13px 22px", borderRadius: 9999, cursor: "pointer",
                  font: "600 14.5px/1 var(--font-sans-brand)", letterSpacing: "-0.005em",
                  boxShadow: "0 14px 30px -10px rgba(0,0,0,0.2)",
                }}>Try the hook generator →</button>
                <button
                  type="button"
                  onClick={() => router.push("/tools/linkedin-hook-generator")}
                  style={{
                  background: "rgba(255,255,255,0.08)", color: "#fff",
                  border: "1px solid rgba(255,255,255,0.2)",
                  padding: "12px 18px", borderRadius: 9999, cursor: "pointer",
                  font: "500 14px/1 var(--font-sans-brand)",
                }}>See an example</button>
              </div>
            </div>
          </div>

          {/* Paper pane: the same hook stack the blog's featured card shows. */}
          <div className="blog-featured-pane" style={{ position: "relative", background: V2.cream,
                          display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".18em",
                            textTransform: "uppercase" }}>Five hooks · one topic</div>
            <p style={{ marginTop: 16, font: "500 22px/1.45 var(--font-sans-brand)", color: V2.ink,
                          letterSpacing: "-0.012em", textWrap: "pretty" }}>
              &ldquo;{hooks[0]}&rdquo;
            </p>
            <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 6 }}>
              {hooks.slice(1).map((h, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10,
                                        font: "400 13.5px/1.45 var(--font-sans-brand)", color: "#8B95A1" }}>
                  <span style={{ marginTop: 5, width: 6, height: 6, borderRadius: 9999,
                                  background: "rgba(15,20,26,0.18)", flexShrink: 0 }} />
                  {h}
                </div>
              ))}
            </div>
            <a href="/tools/linkedin-hook-generator" style={{ marginTop: 28, display: "inline-flex", alignItems: "center", gap: 8,
                            font: "600 13.5px/1 var(--font-sans-brand)", color: V2.coral, alignSelf: "flex-start", textDecoration: "none" }}>
              Generate five for your topic <ArrowRight size={16}/>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

// Tools grid - six numbered editorial cards. Match the FeaturesV2 motion.
export function ToolsGrid() {
  return (
    <section style={{ background: "#fff", padding: "64px 0 96px" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <PageSectionHead
          eyebrow="The toolbox"
          title={<>Every tool a <span style={{ color: V2.coral }}>tiny lever.</span></>}
          sub="Each one solves a specific moment in your week - the blank composer, the long About section, the post that didn't render right."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOLS.map((tool, i) => (
            <a key={tool.n} href={tool.href} style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}>
            <article className={`blog-card${tool.featured || i % 4 === 3 ? " blog-card--tinted" : ""}`}
              style={{ padding: "26px 24px 22px", height: "100%", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: "#fff", color: V2.ink, border: "1.5px solid #0F141A",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <tool.icon size={22} />
                </div>
                <span style={{ font: "600 11.5px/1 var(--font-sans-brand)", color: "#5C6670", letterSpacing: ".08em" }}>
                  {tool.n}
                </span>
              </div>

              <h3 style={{ marginTop: 22, font: "700 19px/1.22 var(--font-sans-brand)",
                              color: V2.ink, letterSpacing: "-0.015em" }}>
                {tool.title}
              </h3>
              <p style={{ marginTop: 8, font: "400 14px/1.55 var(--font-sans-brand)", color: "#3F4A56",
                            textWrap: "pretty", flex: 1 }}>
                {tool.desc}
              </p>

              <div style={{ marginTop: 22, display: "flex", alignItems: "center",
                              justifyContent: "space-between", gap: 8 }}>
                {tool.badge ? (
                  <span style={{
                    padding: "5px 11px", borderRadius: 9999, border: "1.5px solid #0F141A",
                    background: tool.featured || i % 4 === 3 ? "#fff" : "#E5F1FB", color: V2.ink,
                    font: "600 11px/1 var(--font-sans-brand)", letterSpacing: ".02em",
                  }}>{tool.badge}</span>
                ) : <span />}
                <span style={{
                  font: "600 13.5px/1 var(--font-sans-brand)", color: V2.ink,
                  display: "inline-flex", alignItems: "center", gap: 6,
                }}>
                  {tool.cta} <ArrowRight size={14}/>
                </span>
              </div>
            </article>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// "Coming soon" - five chips, plus a "request a tool" affordance.
export function ComingSoon() {
  const router = useRouter();
  return (
    <section style={{ background: V2.cream, padding: "72px 0" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div style={{ display: "grid", gap: 12,
                        gridTemplateColumns: "1fr",
                        alignItems: "center" }}
             className="grid lg:grid-cols-[1fr_auto]">
          <div>
            <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".18em",
                            textTransform: "uppercase" }}>Shipping next quarter</div>
            <h3 style={{ marginTop: 12, font: "700 clamp(1.5rem,2.4vw,2rem)/1.15 var(--font-sans-brand)",
                            color: V2.ink, letterSpacing: "-0.02em", textWrap: "balance" }}>
              Five more tools in the queue.
            </h3>
            <p style={{ marginTop: 8, font: "400 14.5px/1.55 var(--font-sans-brand)", color: "#525B66",
                          maxWidth: 540, textWrap: "pretty" }}>
              The next batch - voted on by the people already using them.
              Got one you wish existed? Tell us, we&apos;ll ship it.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push("/contact")}
            style={{
            background: V2.coral, color: "#fff", border: 0,
            padding: "8px 14px", borderRadius: 9999, cursor: "pointer",
            font: "600 12px/1 var(--font-sans-brand)", letterSpacing: "-0.005em",
            whiteSpace: "nowrap", width: "fit-content",
            transition: "background .15s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = V2.coralHover; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = V2.coral; }}>
            Request a tool →
          </button>
        </div>

        <div style={{ marginTop: 26, display: "flex", flexWrap: "wrap", gap: 10 }}>
          {COMING_SOON.map((t, i) => (
            <span key={t} style={{
              padding: "10px 16px", borderRadius: 9999,
              background: "#fff", border: "1.5px solid #0F141A",
              font: "500 13px/1 var(--font-sans-brand)", color: V2.ink,
              display: "inline-flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral,
                              opacity: 0.5 + (i * 0.1) }} />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
