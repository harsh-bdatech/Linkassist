// BlogSections — v2 blog index: hero, featured post, category pills, grid, newsletter.
// Same warm cream/coral/ink vocabulary as the landing.
"use client";

import React, { useState } from 'react';
import { V2, Accent } from './Tokens';
import { Search, ArrowRight, CheckCircle } from './Icons';

export const BLOG_POSTS = [
  { slug: "linkedin-hooks-2026",
    title: "The 7 LinkedIn hooks that got me 2M impressions last month",
    excerpt: "Forget clever — go specific. The patterns that consistently stop the scroll, with real examples and word-by-word breakdowns.",
    date: "May 12, 2026", category: "Hooks", read: "6 min", views: "12.4k",
    author: { name: "Aanya Verma", avatar: "/assets/testimonials/shweta.png" },
    featured: true },
  { slug: "scheduling-windows",
    title: "When should you actually post on LinkedIn in 2026?",
    excerpt: "A data look at 50,000 posts across industries. The peak times most guides get wrong — and what works in India vs. the US.",
    date: "May 08, 2026", category: "Strategy", read: "8 min", views: "6.2k",
    author: { name: "Rohan Mehta", avatar: "/assets/testimonials/raj-shekhar.png" }},
  { slug: "founders-comment-engine",
    title: "Why founders should comment before they post",
    excerpt: "The 20-minute morning routine that quietly compounds your reach for months. Try it for a week and see what happens.",
    date: "May 02, 2026", category: "Playbook", read: "5 min", views: "0.9k",
    author: { name: "Pranav Prathi", avatar: "/assets/testimonials/pranav-prathi.png" }},
  { slug: "ai-content-honesty",
    title: "AI content without the slop: a framework",
    excerpt: "Three rules we use internally so AI-assisted posts still sound like you. With do's and don'ts pulled from 4M shipped posts.",
    date: "Apr 26, 2026", category: "AI", read: "7 min", views: "0.5k",
    author: { name: "Atul Kumar", avatar: "/assets/testimonials/atul-gupta.png" }},
  { slug: "carousel-pdf-trick",
    title: "The carousel PDF trick that boosted engagement 4x",
    excerpt: "LinkedIn rewards multi-page posts. Here's the simplest way to ship one a week without a designer.",
    date: "Apr 19, 2026", category: "Tactics", read: "4 min", views: "2.1k",
    author: { name: "Debasisa Pattanaik", avatar: "/assets/testimonials/debasisa-pattanaik.png" }},
  { slug: "dm-templates",
    title: "The 3 DM openers that don't make you sound like a bot",
    excerpt: "Lift these word-for-word. Plus the one mistake that gets your messages flagged within the first 48 hours.",
    date: "Apr 14, 2026", category: "Outreach", read: "3 min", views: "1.4k",
    author: { name: "Durgesh Tiwary", avatar: "/assets/testimonials/durgesh-tiwary.png" }},
  { slug: "weekly-cadence",
    title: "Why a 3-post week beats a 5-post week (almost always)",
    excerpt: "Less, repeated. The math behind a calm posting cadence — and why most founders quit at week three of a five-a-week sprint.",
    date: "Apr 08, 2026", category: "Strategy", read: "6 min", views: "3.3k",
    author: { name: "Prashum Lucky", avatar: "/assets/testimonials/prashum-lucky.png" }},
];

export function BlogHeroV2({ query, setQuery }) {
  return (
    <section className="relative overflow-hidden"
             style={{ background: V2.cream, paddingTop: 96, paddingBottom: 56 }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: -120, right: -120, width: 480, height: 480,
                      background: "radial-gradient(closest-side, rgba(10,102,194,0.16), transparent 70%)",
                      filter: "blur(8px)" }} />
      </div>

      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-10">
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "6px 14px", borderRadius: 9999, background: "#fff",
          border: "1px solid rgba(15,20,26,0.08)",
          font: "500 12.5px/1 var(--font-sans-brand)", color: "#525B66",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral }} />
          From the team · Updated weekly
        </div>

        <h1 style={{
          marginTop: 22,
          font: "800 clamp(2.5rem, 6vw, 4.6rem)/0.97 var(--font-sans-brand)",
          color: V2.ink, letterSpacing: "-0.035em",
          textWrap: "balance", maxWidth: 980,
        }}>
          Field notes from twelve thousand <Accent>consistent feeds.</Accent>
        </h1>

        <p style={{ marginTop: 22, maxWidth: 620,
                     font: "400 19px/1.55 var(--font-sans-brand)", color: "#374151", textWrap: "pretty" }}>
          Playbooks, scroll-stopping hooks, scheduling timings, and the things
          we learned shipping 4.1M posts. Short reads, no fluff, no list-bait.
        </p>

        <div style={{ marginTop: 32, maxWidth: 520, position: "relative" }}>
          <span style={{ position: "absolute", left: 18, top: "50%",
                          transform: "translateY(-50%)", color: "#8B95A1",
                          pointerEvents: "none" }}>
            <Search size={18}/>
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hooks, scheduling, AI, outreach…"
            style={{
              width: "100%", padding: "14px 18px 14px 46px",
              borderRadius: 9999, border: "1px solid rgba(15,20,26,0.1)",
              background: "#fff", font: "400 14.5px/1 var(--font-sans-brand)",
              color: V2.ink, outline: "none",
              boxShadow: "0 1px 2px rgba(15,20,26,0.04)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

export function CategoryRail({ cats, active, onSelect }) {
  return (
    <section style={{ background: V2.cream, paddingTop: 4, paddingBottom: 36 }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 flex flex-wrap items-center gap-2">
        {cats.map((c) => {
          const on = c === active;
          return (
            <button key={c} onClick={() => onSelect(c)}
              style={{
                padding: "8px 16px", borderRadius: 9999, cursor: "pointer",
                border: on ? "1px solid transparent" : "1px solid rgba(15,20,26,0.1)",
                background: on ? V2.coral : "#fff",
                color: on ? "#fff" : V2.ink,
                font: "500 13px/1 var(--font-sans-brand)", letterSpacing: "-0.005em",
                transition: "background .15s, color .15s, transform .15s",
              }}
              onMouseEnter={(e) => { if (!on) { e.currentTarget.style.background = V2.coralTint; e.currentTarget.style.color = V2.coralPress; } }}
              onMouseLeave={(e) => { if (!on) { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = V2.ink; } }}>
              {c}
            </button>
          );
        })}
        <span style={{ marginLeft: "auto", font: "400 12.5px/1 var(--font-sans-brand)", color: "#8B95A1" }}>
          Sort: <span style={{ color: V2.ink, fontWeight: 500 }}>Latest</span>
        </span>
      </div>
    </section>
  );
}

export function FeaturedPost({ post }) {
  return (
    <section style={{ background: "#fff", padding: "32px 0 64px" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <a href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
          <article style={{
            display: "grid", gridTemplateColumns: "1fr", gap: 0,
            borderRadius: 22, overflow: "hidden",
            border: "1px solid rgba(15,20,26,0.08)",
            background: "#fff",
            transition: "transform .25s, box-shadow .25s, border-color .25s",
          }}
          className="grid lg:grid-cols-[1.05fr_1fr]"
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
            e.currentTarget.style.boxShadow = "0 32px 60px -32px rgba(10,102,194,0.35)";
            e.currentTarget.style.borderColor = "rgba(10,102,194,0.22)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "none";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.borderColor = "rgba(15,20,26,0.08)";
          }}>
            {/* Editorial visual — the cover photo when there is one, coral slab when there isn't */}
            <div style={{
              position: "relative",
              background: V2.coral, color: "#fff",
              padding: "44px 40px",
              minHeight: 360,
              display: "flex", flexDirection: "column", justifyContent: "space-between",
            }}>
              {post.image && (
                <img src={post.image} alt={post.imageAlt || ""} aria-hidden
                     style={{
                       position: "absolute", inset: 0, width: "100%", height: "100%",
                       objectFit: "cover", opacity: 0.28,
                     }} />
              )}
              <div aria-hidden style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                background: post.image
                  ? "linear-gradient(180deg, rgba(10,102,194,0.45) 0%, rgba(10,102,194,0.88) 100%)"
                  : "radial-gradient(800px 320px at 110% -10%, rgba(255,255,255,0.16), transparent 60%)",
              }}/>
              <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 8,
                              background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)",
                              padding: "6px 12px", borderRadius: 9999, alignSelf: "flex-start",
                              font: "500 11.5px/1 var(--font-sans-brand)", letterSpacing: ".06em", textTransform: "uppercase" }}>
                <span style={{ width: 6, height: 6, borderRadius: 9999, background: "#fff" }} />
                Featured post
              </div>
              <div style={{ position: "relative", marginTop: 24 }}>
                <div style={{ font: "500 12px/1 var(--font-sans-brand)", color: "rgba(255,255,255,0.85)", letterSpacing: ".14em",
                                textTransform: "uppercase" }}>{post.category} · {post.date}</div>
                <h2 style={{
                  marginTop: 14, color: "#fff",
                  font: "800 clamp(1.9rem,3.4vw,2.6rem)/1.05 var(--font-sans-brand)",
                  letterSpacing: "-0.025em", textWrap: "balance",
                }}>{post.title}</h2>
                <p style={{
                  marginTop: 14, font: "400 15.5px/1.55 var(--font-sans-brand)",
                  color: "rgba(255,255,255,0.7)", textWrap: "pretty", maxWidth: 480,
                }}>{post.excerpt}</p>
                <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 10 }}>
                  <img src={post.author.avatar} alt=""
                       style={{ width: 36, height: 36, borderRadius: 9999, objectFit: "cover",
                                  border: "2px solid rgba(255,255,255,0.18)" }}/>
                  <div>
                    <div style={{ font: "600 13.5px/1.2 var(--font-sans-brand)", color: "#fff" }}>{post.author.name}</div>
                    <div style={{ font: "400 12.5px/1.3 var(--font-sans-brand)", color: "rgba(255,255,255,0.55)" }}>
                      {post.read} · {post.views} reads
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column — typographic "page" preview, paper-feel */}
            <div style={{ position: "relative", background: V2.cream, padding: "44px 40px",
                            display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".18em",
                              textTransform: "uppercase" }}>Hook example #4</div>
              <p style={{ marginTop: 16, font: "500 22px/1.45 var(--font-sans-brand)", color: V2.ink,
                            letterSpacing: "-0.012em", textWrap: "pretty" }}>
                "I closed ₹40L of pipeline from a single Wednesday post.
                Here's the line that did the work — and the three I tried before it."
              </p>
              <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 6 }}>
                {[
                  { ok: false, t: "How I think about LinkedIn growth" },
                  { ok: false, t: "5 lessons from running a B2B SaaS" },
                  { ok: true,  t: "I closed ₹40L of pipeline from a single Wednesday post." },
                ].map((line, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10,
                                          font: "400 13.5px/1.45 var(--font-sans-brand)",
                                          color: line.ok ? V2.ink : "#8B95A1",
                                          textDecoration: line.ok ? "none" : "line-through" }}>
                    <span style={{
                      marginTop: 5, width: 6, height: 6, borderRadius: 9999,
                      background: line.ok ? V2.coral : "rgba(15,20,26,0.18)",
                      flexShrink: 0,
                    }} />
                    {line.t}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 28, display: "inline-flex", alignItems: "center", gap: 8,
                              font: "600 13.5px/1 var(--font-sans-brand)", color: V2.coral, alignSelf: "flex-start" }}>
                Read the full breakdown <ArrowRight size={16}/>
              </div>
            </div>
          </article>
        </a>
      </div>
    </section>
  );
}

export function PostCard({ post, i }) {
  // Slight rotation for the paper-feel grid; every 4th flips to dark ink.
  const dark = i % 4 === 3;
  const rot = i % 3 === 0 ? -0.4 : i % 3 === 1 ? 0.3 : 0;
  return (
    <a href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
      <article style={{
        background: dark ? V2.coral : "#fff",
        color: dark ? "#fff" : V2.ink,
        border: dark ? "1px solid transparent" : "1px solid rgba(15,20,26,0.08)",
        borderRadius: 18, padding: "26px 24px 22px",
        transform: `rotate(${rot}deg)`,
        transition: "transform .25s, box-shadow .25s, border-color .25s",
        height: "100%",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px) rotate(0deg)";
        e.currentTarget.style.boxShadow = "0 22px 44px -28px rgba(10,102,194,0.35)";
        if (!dark) e.currentTarget.style.borderColor = "rgba(10,102,194,0.22)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = `rotate(${rot}deg)`;
        e.currentTarget.style.boxShadow = "none";
        if (!dark) e.currentTarget.style.borderColor = "rgba(15,20,26,0.08)";
      }}>
        {post.image && (
          <div style={{
            margin: "-26px -24px 20px",
            aspectRatio: "16 / 9",
            overflow: "hidden",
            background: dark ? "rgba(255,255,255,0.08)" : V2.creamDeep,
          }}>
            <img src={post.image} alt={post.imageAlt || ""} loading="lazy"
                 style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{
            padding: "5px 10px", borderRadius: 9999,
            background: dark ? "rgba(255,255,255,0.2)" : V2.coralTint,
            color: dark ? "#fff" : V2.coralPress,
            font: "600 11px/1 var(--font-sans-brand)", letterSpacing: ".04em",
          }}>{post.category}</span>
          <span style={{
            font: "400 11.5px/1 var(--font-sans-brand)",
            color: dark ? "rgba(255,255,255,0.5)" : "#8B95A1",
          }}>{post.date}</span>
        </div>

        <h3 style={{
          marginTop: 16,
          font: "700 19px/1.25 var(--font-sans-brand)",
          color: dark ? "#fff" : V2.ink, letterSpacing: "-0.015em",
          textWrap: "balance",
        }}>{post.title}</h3>

        <p style={{
          marginTop: 10, font: "400 14px/1.55 var(--font-sans-brand)",
          color: dark ? "rgba(255,255,255,0.7)" : "#525B66",
          textWrap: "pretty",
        }}>{post.excerpt}</p>

        <div style={{ marginTop: 22, display: "flex", alignItems: "center", justifycontent: "space-between" }}
             className="flex justify-between items-center w-full">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={post.author.avatar} alt=""
                 style={{ width: 26, height: 26, borderRadius: 9999, objectFit: "cover",
                            border: dark ? "1px solid rgba(255,255,255,0.18)" : "1px solid rgba(15,20,26,0.08)" }}/>
            <span style={{ font: "500 12.5px/1 var(--font-sans-brand)",
                              color: dark ? "rgba(255,255,255,0.8)" : V2.ink }}>{post.author.name}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10,
                          font: "400 11.5px/1 var(--font-sans-brand)",
                          color: dark ? "rgba(255,255,255,0.45)" : "#8B95A1" }}>
            <span>{post.read}</span>
            <span style={{ width: 3, height: 3, borderRadius: 9999,
                              background: dark ? "rgba(255,255,255,0.3)" : "#D1D5DB" }} />
            <span>{post.views}</span>
          </div>
        </div>
      </article>
    </a>
  );
}

export function BlogGrid({ posts }) {
  return (
    <section style={{ background: "#fff", padding: "8px 0 64px" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p, i) => <PostCard key={p.slug} post={p} i={i} />)}
        </div>
        {posts.length === 0 && (
          <div style={{ padding: "64px 0", textAlign: "center",
                          font: "500 16px/1.4 var(--font-sans-brand)", color: "#8B95A1" }}>
            No posts in this category yet — try a different one.
          </div>
        )}

        <div style={{ marginTop: 56, display: "flex", justifyContent: "center" }}>
          <button style={{
            background: V2.coral, color: "#fff", border: 0,
            padding: "13px 22px", borderRadius: 9999, cursor: "pointer",
            font: "600 14px/1 var(--font-sans-brand)", letterSpacing: "-0.005em",
            transition: "background .15s, transform .15s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = V2.coralHover; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = V2.coral; }}>
            Load older posts →
          </button>
        </div>
      </div>
    </section>
  );
}

// Newsletter — warm coral-tint card with a coral pill input. Sits before CTA.
export function NewsletterCard() {
  return (
    <section style={{ background: V2.cream, padding: "88px 0" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div style={{
          position: "relative",
          background: "#fff",
          borderRadius: 24, padding: "44px 40px",
          border: "1px solid rgba(10,102,194,0.18)",
          overflow: "hidden",
        }}>
          <div aria-hidden style={{
            position: "absolute", right: -60, top: -60, width: 320, height: 320,
            borderRadius: 9999,
            background: "radial-gradient(closest-side, rgba(10,102,194,0.16), transparent 70%)",
          }}/>
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral,
                              letterSpacing: ".18em", textTransform: "uppercase" }}>
                The weekly · 1 email · Friday 10am IST
              </div>
              <h3 style={{ marginTop: 14, font: "800 clamp(1.7rem,2.8vw,2.2rem)/1.1 var(--font-sans-brand)",
                              color: V2.ink, letterSpacing: "-0.025em" }}>
                One quiet email. Three hooks. Zero list-bait.
              </h3>
              <p style={{ marginTop: 12, font: "400 15.5px/1.55 var(--font-sans-brand)", color: "#525B66",
                            maxWidth: 460, textWrap: "pretty" }}>
                Subscribe and we'll send you the three hooks that performed best
                across our network this week — plus the one we deleted.
              </p>
            </div>
            <div className="lg:col-span-5">
              <form onSubmit={(e) => e.preventDefault()}
                style={{ display: "flex", gap: 8, padding: 6, borderRadius: 9999,
                            background: V2.cream, border: "1px solid rgba(15,20,26,0.08)" }}>
                <input type="email" placeholder="you@yourcompany.com"
                  style={{ flex: 1, padding: "12px 16px", border: 0, background: "transparent",
                              outline: "none", font: "400 14px/1 var(--font-sans-brand)", color: V2.ink }}/>
                <button type="submit"
                  style={{ background: V2.coral, color: "#fff", border: 0,
                              padding: "12px 18px", borderRadius: 9999, cursor: "pointer",
                              font: "600 13.5px/1 var(--font-sans-brand)", letterSpacing: "-0.005em",
                              transition: "background .15s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = V2.coralHover; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = V2.coral; }}>
                  Subscribe →
                </button>
              </form>
              <div style={{ marginTop: 12, font: "400 12.5px/1 var(--font-sans-brand)", color: "#8B95A1",
                              display: "flex", alignItems: "center", gap: 8 }}>
                <CheckCircle size={14}/> 12,000+ readers · unsubscribe in one click
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
