// AboutPage - story, principles, team, timeline for the v2 redesign.
// Uses the same warm cream + coral + ink language as the landing.
"use client";

import React from 'react';
import { V2, Accent } from './Tokens';
import { PageSectionHead } from './PageNav';
import LogoLoop from './LogoLoop';

export function AboutHero() {
  return (
    <section className="relative overflow-hidden"
             style={{ background: V2.cream, paddingTop: 96, paddingBottom: 80 }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: -120, right: -80, width: 520, height: 520,
                      background: "radial-gradient(closest-side, rgba(0,102,178,0.18), transparent 70%)",
                      filter: "blur(8px)" }} />
        <div style={{ position: "absolute", bottom: -180, left: -120, width: 520, height: 520,
                      background: "radial-gradient(closest-side, rgba(10,102,194,0.18), transparent 70%)",
                      filter: "blur(8px)" }} />
      </div>

      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-10">
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "6px 14px", borderRadius: 9999,
          background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
          font: "500 12.5px/1 var(--font-sans-brand)", color: "#525B66",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral }} />
          About LinkAssist · Est. 2024
        </div>

        <h1 style={{
          marginTop: 22,
          font: "800 clamp(2.5rem, 6vw, 4.6rem)/0.97 var(--font-sans-brand)",
          color: V2.ink, letterSpacing: "-0.035em",
          textWrap: "balance", maxWidth: 1040,
        }}>
          Built by founders who got <Accent>tired of opening LinkedIn</Accent>.
        </h1>

        <p style={{ marginTop: 22, maxWidth: 660,
                     font: "400 19px/1.55 var(--font-sans-brand)", color: "#374151", textWrap: "pretty" }}>
          We started LinkAssist after the third year of half-finished drafts and
          "I'll post Monday" calendar blocks. One quiet assistant that plans, writes,
          and ships your week - built so daily showup stops being a job.
        </p>

        {/* Three-word stack badge - matches the brand's signature rhythm */}
        <div style={{ marginTop: 36, display: "flex", flexWrap: "wrap", gap: 10 }}>
          {[
            { w: "Effortless",   c: V2.ink },
            { w: "Intelligent",  c: V2.coral },
            { w: "Unstoppable",  c: V2.ink },
          ].map(({ w, c }) => (
            <span key={w} style={{
              padding: "8px 16px", borderRadius: 9999,
              background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
              font: "600 13.5px/1 var(--font-sans-brand)", color: c, letterSpacing: "-0.01em",
            }}>{w}.</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// Manifesto: a large editorial paragraph quoted, with an attribution.
export function Manifesto() {
  return (
    <section style={{ background: "#fff", padding: "96px 0" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <PageSectionHead
          eyebrow="The why"
          title={<>The most valuable real estate in B2B is a feed you <span style={{ color: V2.coral }}>actually show up on.</span></>}
          sub="Everyone tells you to post on LinkedIn. Nobody tells you how to keep doing it for 200 days in a row. That gap - between intent and shipping - is the whole product."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p style={{ font: "500 22px/1.45 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.012em",
                          textWrap: "pretty" }}>
              We don't want to be a "marketing tool." We want to be the quiet line
              between Sunday-night intent and Monday-morning shipped - for
              twelve thousand founders, leaders, and creators who are too good
              at their craft to spend Tuesday afternoon staring at a composer.
            </p>
            {/* <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9999, background: V2.coral }} />
              <div>
                <div style={{ font: "600 14px/1.2 var(--font-sans-brand)", color: V2.ink }}>Aanya Verma & Rohan Mehta</div>
                <div style={{ font: "400 13px/1.3 var(--font-sans-brand)", color: "#8B95A1" }}>Co-founders, LinkAssist</div>
              </div>
            </div> */}
          </div>

          <div className="lg:col-span-5">
            <div style={{
              background: V2.cream, borderRadius: 20, padding: 28,
              border: "1px solid rgba(15,20,26,0.06)",
            }}>
              <div style={{ font: "600 11px/1 var(--font-sans-brand)", letterSpacing: ".16em",
                              textTransform: "uppercase", color: V2.coral }}>The mission</div>
              <h3 style={{ marginTop: 12, font: "700 22px/1.2 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.02em" }}>
                Make daily showup the cheapest thing you do.
              </h3>
              <ul style={{ marginTop: 18, padding: 0, listStyle: "none", display: "flex",
                            flexDirection: "column", gap: 12 }}>
                {[
                  "Plan a week in 12 minutes, not 4 hours.",
                  "Sound like you, not like an AI on a Tuesday.",
                  "Stay 100% inside LinkedIn's rules. Always.",
                ].map((p) => (
                  <li key={p} style={{ display: "flex", gap: 10, alignItems: "flex-start",
                                          font: "400 14.5px/1.55 var(--font-sans-brand)", color: "#374151" }}>
                    <span style={{ marginTop: 5, width: 6, height: 6, borderRadius: 9999,
                                    background: V2.coral, flexShrink: 0 }} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Numbers strip - bare, large, coral pop on each value.
export function NumbersStrip() {
  const stats = [
    { v: "12,000+", l: "Founders & creators shipping their week" },
    { v: "4.1M",    l: "Posts scheduled & delivered" },
    { v: "1.2B",    l: "Impressions tracked across customer feeds" },
    { v: "96%",     l: "Of yearly customers renew" },
  ];
  return (
    <section style={{ background: V2.creamDeep, padding: "60px 0",
                       borderTop: "1px solid rgba(15,20,26,0.04)",
                       borderBottom: "1px solid rgba(15,20,26,0.04)" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {stats.map((s, i) => (
          <div key={s.l}>
            <div style={{ font: "800 clamp(2.2rem,3.2vw,3rem)/1 var(--font-sans-brand)",
                            letterSpacing: "-0.03em",
                            color: i % 2 === 0 ? V2.ink : V2.coral }}>{s.v}</div>
            <div style={{ marginTop: 10, font: "400 13.5px/1.45 var(--font-sans-brand)", color: "#525B66",
                            maxWidth: 200 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Story - chronological pillars on a horizontal rail with a coral connector.
export function StoryTimeline() {
  const events = [
    { y: "2023", t: "The Sunday-night habit",
      d: "Two co-founders, three failed posting habits, one shared frustration - a writing tool that ignored everything that came after the draft." },
    { y: "2024", t: "First quiet customers",
      // d: "Built the first calm queue for 40 founders in Bengaluru & Dubai. Most stopped opening LinkedIn after week two." },
      d: "Built the first calm queue for a small group of early founders. Most stopped opening LinkedIn after week two." },
    { y: "2025", t: "Style-matched AI ships",
      d: "Trained on the user's actual past posts - not 'industry-best' templates. The first version that doesn't sound like the rest of the internet." },
    // { y: "2026", t: "Twelve thousand consistent feeds",
    //   d: "Today: 12,000+ accounts, 4.1M posts shipped, and a single product promise - you show up daily, without ever opening the app." },
    { y: "2026", t: "Consistent feeds, every day",
      d: "Today: a single product promise - you show up daily, without ever opening the app." },
  ];
  return (
    <section style={{ background: V2.cream, padding: "96px 0" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <PageSectionHead
          eyebrow="The story"
          title={<>Four years of quiet, daily, <span style={{ color: V2.coral }}>compounded showup.</span></>}
        />

        <div style={{ marginTop: 56, position: "relative" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 22, height: 0,
                          borderTop: "2px dashed rgba(10,102,194,0.45)" }} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {events.map((e, i) => (
              <div key={e.y} style={{ position: "relative" }}>
                <div style={{
                  position: "relative", zIndex: 1,
                  width: 44, height: 44, borderRadius: 9999, background: "#fff",
                  border: `2px solid ${V2.coral}`, color: V2.coral,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  font: "700 13px/1 var(--font-sans-brand)", letterSpacing: "-0.01em",
                  boxShadow: "0 0 0 6px " + V2.cream,
                }}>{e.y.slice(-2)}</div>
                <div style={{ marginTop: 24, font: "600 12px/1 var(--font-sans-brand)", color: V2.coral,
                                letterSpacing: ".14em", textTransform: "uppercase" }}>{e.y}</div>
                <h3 style={{ marginTop: 8, font: "700 19px/1.25 var(--font-sans-brand)", color: V2.ink,
                                letterSpacing: "-0.015em" }}>{e.t}</h3>
                <p style={{ marginTop: 10, font: "400 14px/1.55 var(--font-sans-brand)", color: "#525B66",
                              textWrap: "pretty" }}>{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Principles - four numbered editorial cards (same pattern as Features V2).
export function Principles() {
  const ps = [
    { n: "01", t: "Outcomes, not features",
      d: "We don't ship 'AI-powered.' We ship 'one post live by Tuesday.' Every release is judged on the user's calendar, not our changelog." },
    { n: "02", t: "Quiet over clever",
      d: "No popups, no streaks, no gamification. The product should feel like a calm assistant - never a notifications app." },
    { n: "03", t: "Inside LinkedIn's rules",
      d: "Official auth. Human-like delays. No browser automation, ever. Your account stays clean - that's a hard rule, not a marketing line." },
    { n: "04", t: "INR-first, globally fair",
      // d: "We price for India first because we ship for India first. ₹1,800/mo, ₹15,000/yr — same flat number whether you're in Bengaluru or Berlin." },
      d: "We price for India first because we ship for India first - the same flat price whether you're in Bengaluru or Berlin." },
  ];
  return (
    <section style={{ background: "#fff", padding: "96px 0" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <PageSectionHead
          eyebrow="The principles"
          title={<>Four rules we won't <span style={{ color: V2.coral }}>break for growth.</span></>}
          sub="The shortest list we could agree on. Every product decision passes through it before it ships."
        />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
          {ps.map((p) => (
            <article key={p.n}
              style={{
                position: "relative", background: V2.cream,
                border: "1px solid rgba(15,20,26,0.06)", borderRadius: 18,
                padding: "30px 28px 26px",
                transition: "transform .25s, box-shadow .25s, border-color .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px) rotate(-0.3deg)";
                e.currentTarget.style.boxShadow = "0 24px 50px -28px rgba(10,102,194,0.35)";
                e.currentTarget.style.borderColor = "rgba(10,102,194,0.22)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "rgba(15,20,26,0.06)";
              }}>
              <div style={{
                font: "700 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".14em",
              }}>RULE {p.n}</div>
              <h3 style={{ marginTop: 16, font: "700 22px/1.25 var(--font-sans-brand)", color: V2.ink,
                              letterSpacing: "-0.02em" }}>{p.t}</h3>
              <p style={{ marginTop: 10, font: "400 15px/1.6 var(--font-sans-brand)", color: "#525B66",
                            textWrap: "pretty" }}>{p.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team() {
  const team = [
    { name: "Aanya Verma", role: "Co-founder & CEO", loc: "Bengaluru", avatar: "/assets/testimonials/shweta.png", bio: "Sets the product promise. Previously ran content for two B2B SaaS teams who posted like it was a second job." },
    { name: "Rohan Mehta", role: "Co-founder & CTO", loc: "Dubai", avatar: "/assets/testimonials/raj-shekhar.png", bio: "Builds the queue and LinkedIn auth. Obsessed with staying inside the rules - no scraping, ever." },
    { name: "Pranav Prathi", role: "Head of Product", loc: "Bengaluru", avatar: "/assets/testimonials/pranav-prathi.png", bio: "Turns “I’ll post Monday” into a week that actually ships. Calendar first, features second." },
    { name: "Atul Kumar", role: "Engineering Lead", loc: "Remote", avatar: "/assets/testimonials/atul-gupta.png", bio: "Keeps drafts fast and the queue calm. If it adds a notification, it doesn’t ship." },
    { name: "Debasisa Pattanaik", role: "Design Lead", loc: "Remote", avatar: "/assets/testimonials/debasisa-pattanaik.png", bio: "Owns the surface you just scrolled. Quiet type, loud about spacing." },
    { name: "Durgesh Tiwary", role: "Customer Success", loc: "Bengaluru", avatar: "/assets/testimonials/durgesh-tiwary.png", bio: "The reason onboarding feels like a conversation, not a checklist." },
    { name: "Prashum Lucky", role: "Growth & Partnerships", loc: "Remote", avatar: "/assets/testimonials/prashum-lucky.png", bio: "Helps agencies and affiliates run more accounts without hiring another writer." },
  ];

  return (
    <section style={{ background: "#fff", padding: "96px 0" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <PageSectionHead
          eyebrow="The people"
          title={<>A small, opinionated team - and <span style={{ color: V2.coral }}>twelve thousand teachers.</span></>}
          sub="Seven people in three cities. Every release is tested with power users before it ships. If you want in, we’re hiring."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((m, i) => (
            <article
              key={m.name}
              style={{
                background: V2.cream,
                border: "1px solid rgba(15,20,26,0.07)",
                borderRadius: 22,
                padding: 16,
                display: "flex",
                flexDirection: "column",
                transition: "transform .22s ease, box-shadow .22s ease, border-color .22s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 22px 44px -28px rgba(0,102,178,0.45)";
                e.currentTarget.style.borderColor = "rgba(0,102,178,0.22)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "rgba(15,20,26,0.07)";
              }}
            >
              <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", aspectRatio: "1 / 1", background: V2.coralTint }}>
                <img src={m.avatar} alt={m.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{
                  position: "absolute", top: 12, left: 12,
                  background: "rgba(255,255,255,0.92)", color: V2.ink,
                  font: "700 10px/1 var(--font-sans-brand)", letterSpacing: ".08em",
                  padding: "6px 8px", borderRadius: 9999,
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div style={{ padding: "16px 6px 8px", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ font: "700 17px/1.2 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.02em" }}>{m.name}</div>
                <div style={{ marginTop: 4, font: "600 13px/1.3 var(--font-sans-brand)", color: V2.coral }}>{m.role}</div>
                <div style={{ marginTop: 4, font: "400 12px/1 var(--font-sans-brand)", color: "#8B95A1" }}>{m.loc}</div>
                <p style={{ marginTop: 12, font: "400 13.5px/1.5 var(--font-sans-brand)", color: "#525B66", textWrap: "pretty", flex: 1 }}>{m.bio}</p>
              </div>
            </article>
          ))}

          <a href="/careers" style={{ textDecoration: "none", display: "flex" }}>
            <div
              style={{
                flex: 1,
                background: V2.blueGrad,
                color: "#fff",
                borderRadius: 22,
                padding: 22,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: 320,
                boxShadow: "0 20px 40px -24px rgba(0,102,178,0.55)",
                transition: "transform .22s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; }}
            >
              <div>
                <div style={{
                  display: "inline-flex", padding: "6px 10px", borderRadius: 9999,
                  background: "rgba(255,255,255,0.16)", font: "600 11px/1 var(--font-sans-brand)", letterSpacing: ".12em",
                  textTransform: "uppercase",
                }}>We’re hiring</div>
                <h3 style={{ marginTop: 18, font: "800 26px/1.15 var(--font-sans-brand)", letterSpacing: "-0.03em" }}>
                  Founding designer
                </h3>
                <p style={{ marginTop: 10, font: "400 14.5px/1.55 var(--font-sans-brand)", color: "rgba(255,255,255,0.82)" }}>
                  Bengaluru or remote. You own marketing, the app, and the quiet in-between.
                </p>
              </div>
              <div style={{ font: "600 14px/1 var(--font-sans-brand)", display: "inline-flex", alignItems: "center", gap: 8 }}>
                See open roles
                <span aria-hidden>→</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Press() {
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
      background: V2.creamDeep, padding: "28px 0 16px", overflow: "hidden",
      borderTop: "1px solid rgba(15,20,26,0.04)", borderBottom: "1px solid rgba(15,20,26,0.04)",
    }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div style={{
          font: "500 12px/1 var(--font-sans-brand)", color: "#8B7355", letterSpacing: ".18em",
          textTransform: "uppercase", textAlign: "center", marginBottom: 18,
        }}>
          As featured in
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
        ariaLabel="As featured in"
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
