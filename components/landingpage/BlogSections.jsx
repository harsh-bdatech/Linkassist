"use client";

import React, { useState } from 'react';
import { V2, Accent } from './Tokens';
import { Search, ArrowRight, CheckCircle } from './Icons';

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
          Field notes from <Accent>consistent feeds.</Accent>
        </h1>

        <p style={{ marginTop: 22, maxWidth: 620,
                     font: "400 clamp(16px, 2.2vw, 19px)/1.55 var(--font-sans-brand)", color: "#374151", textWrap: "pretty" }}>
          Playbooks, scroll-stopping hooks, scheduling timings, and what we&apos;ve
          learned about growing on LinkedIn. Short reads, no fluff, no list-bait.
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
              background: "#fff", font: "400 16px/1 var(--font-sans-brand)",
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
    <section style={{ background: V2.cream, paddingTop: 8, paddingBottom: 40 }}>
      <div className="max-w-[880px] mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter posts by category">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={c === active} onClick={() => onSelect(c)} className="blog-pill">
            {c}
          </button>
        ))}
      </div>
    </section>
  );
}

export function FeaturedPost({ post }) {
  return (
    <section style={{ background: "#fff", padding: "32px 0 64px" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <a href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
          <article className="blog-card blog-card--featured grid lg:grid-cols-[1.05fr_1fr]">
            {/* Editorial visual - the cover photo when there is one, coral slab when there isn't */}
            <div className="blog-featured-pane lg:min-h-[360px]" style={{
              position: "relative",
              background: V2.coral, color: "#fff",
              display: "flex", flexDirection: "column", justifyContent: "space-between",
            }}>
              {/* Covers are often screenshots of pages that carry their own headline,
                  so the wash sits far back and blurred: texture, not a second title. */}
              {post.image && (
                <img src={post.image} alt={post.imageAlt || post.title} aria-hidden
                     style={{
                       position: "absolute", inset: 0, width: "100%", height: "100%",
                       objectFit: "cover", opacity: 0.16, filter: "blur(2px)",
                     }} />
              )}
              <div aria-hidden style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                background: post.image
                  ? "linear-gradient(180deg, rgba(10,102,194,0.82) 0%, rgba(10,102,194,0.95) 100%)"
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
                  {/* White plate: the mark is LinkedIn blue and vanishes on the blue panel. */}
                  <span style={{
                    width: 36, height: 36, borderRadius: 9999, flexShrink: 0,
                    background: "#fff",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 2px 10px rgba(15,20,26,0.18)",
                  }}>
                    <img src={post.author.avatar} alt=""
                         style={{ width: 22, height: 22, objectFit: "contain" }}/>
                  </span>
                  <div>
                    <div style={{ font: "600 13.5px/1.2 var(--font-sans-brand)", color: "#fff" }}>{post.author.name}</div>
                    <div style={{ font: "400 12.5px/1.3 var(--font-sans-brand)", color: "rgba(255,255,255,0.55)" }}>
                      {post.read} read
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - typographic "page" preview, paper-feel */}
            <div className="blog-featured-pane" style={{ position: "relative", background: V2.cream,
                            display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".18em",
                              textTransform: "uppercase" }}>Hook example #4</div>
              <p style={{ marginTop: 16, font: "500 22px/1.45 var(--font-sans-brand)", color: V2.ink,
                            letterSpacing: "-0.012em", textWrap: "pretty" }}>
                &quot;I closed ₹40L of pipeline from a single Wednesday post.
                Here&apos;s the line that did the work - and the three I tried before it.&quot;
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
  // Every 4th card takes the active-pill tint so the grid has rhythm.
  const tinted = i % 4 === 3;
  return (
    <a href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}>
      <article className={`blog-card${tinted ? " blog-card--tinted" : ""}`} style={{ padding: "26px 24px 22px", height: "100%" }}>
        {post.image && (
          <div style={{
            margin: "-26px -24px 20px",
            aspectRatio: "16 / 9",
            overflow: "hidden",
            borderBottom: "1.5px solid #0F141A",
            background: V2.creamDeep,
          }}>
            <img src={post.image} alt={post.imageAlt || post.title} loading="lazy"
                 style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{
            padding: "5px 11px", borderRadius: 9999, border: "1.5px solid #0F141A",
            background: tinted ? "#fff" : "#E5F1FB", color: V2.ink,
            font: "600 11px/1 var(--font-sans-brand)", letterSpacing: ".02em",
          }}>{post.category}</span>
          <span style={{ font: "400 11.5px/1 var(--font-sans-brand)", color: "#5C6670" }}>{post.date}</span>
        </div>

        <h3 style={{
          marginTop: 16,
          font: "700 19px/1.25 var(--font-sans-brand)",
          color: V2.ink, letterSpacing: "-0.015em",
          textWrap: "balance",
        }}>{post.title}</h3>

        <p style={{
          marginTop: 10, font: "400 14px/1.55 var(--font-sans-brand)",
          color: "#3F4A56",
          textWrap: "pretty",
        }}>{post.excerpt}</p>

        <div style={{ marginTop: 22, display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{
              width: 26, height: 26, borderRadius: 9999, flexShrink: 0,
              background: "#fff",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              border: "1.5px solid #0F141A",
            }}>
              <img src={post.author.avatar} alt=""
                   style={{ width: 16, height: 16, objectFit: "contain" }}/>
            </span>
            <span style={{ font: "500 12.5px/1 var(--font-sans-brand)",
                              color: V2.ink }}>{post.author.name}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10,
                          font: "400 11.5px/1 var(--font-sans-brand)",
                          color: "#5C6670" }}>
            <span>{post.read} read</span>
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
            No posts here yet. Try a different category.
          </div>
        )}
      </div>
    </section>
  );
}

export function BlogPagination({ page, totalPages, hrefFor }) {
  if (totalPages <= 1) return null;
  const link = (enabled) => ({
    padding: "10px 18px", borderRadius: 9999, textDecoration: "none",
    border: "1px solid rgba(15,20,26,0.1)", background: "#fff",
    color: enabled ? V2.ink : "#B6BEC7", pointerEvents: enabled ? "auto" : "none",
    font: "500 13.5px/1 var(--font-sans-brand)",
  });
  return (
    <nav aria-label="Blog pagination" style={{ background: "#fff", paddingBottom: 64 }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 flex items-center justify-center gap-4">
        <a href={hrefFor(page - 1)} rel="prev" aria-disabled={page <= 1} style={link(page > 1)}>← Newer</a>
        <span style={{ font: "500 13px/1 var(--font-sans-brand)", color: "#8B95A1" }}>
          Page {page} of {totalPages}
        </span>
        <a href={hrefFor(page + 1)} rel="next" aria-disabled={page >= totalPages} style={link(page < totalPages)}>Older →</a>
      </div>
    </nav>
  );
}

// Newsletter - warm coral-tint card with a coral pill input. Sits before CTA.
export function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState({ status: "idle", message: "" });

  const subscribe = async (e) => {
    e.preventDefault();
    setState({ status: "sending", message: "" });
    try {
      const body = new FormData();
      body.set("intent", "newsletter");
      body.set("email", email);
      const res = await fetch("/api/contact", { method: "POST", body });
      const data = await res.json();
      setState({ status: data.status === "success" ? "done" : "error", message: data.message });
      if (data.status === "success") setEmail("");
    } catch {
      setState({ status: "error", message: "Something went wrong. Please try again." });
    }
  };

  return (
    <section style={{ background: V2.cream, padding: "88px 0" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div className="newsletter-card" style={{
          position: "relative",
          background: "#fff",
          borderRadius: 24,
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
                The weekly · 1 email
              </div>
              <h3 style={{ marginTop: 14, font: "800 clamp(1.7rem,2.8vw,2.2rem)/1.1 var(--font-sans-brand)",
                              color: V2.ink, letterSpacing: "-0.025em" }}>
                One quiet email. Three hooks. Zero list-bait.
              </h3>
              <p style={{ marginTop: 12, font: "400 15.5px/1.55 var(--font-sans-brand)", color: "#525B66",
                            maxWidth: 460, textWrap: "pretty" }}>
                Subscribe and we&apos;ll send you the three hooks that performed best
                across our network this week - plus the one we deleted.
              </p>
            </div>
            <div className="lg:col-span-5">
              <form onSubmit={subscribe} className="newsletter-form"
                style={{ display: "flex", gap: 8, padding: 6,
                            background: V2.cream, border: "1px solid rgba(15,20,26,0.08)" }}>
                <input type="email" name="email" required aria-label="Email address" placeholder="you@yourcompany.com"
                  value={email} onChange={(e) => setEmail(e.target.value)} className="newsletter-input"
                  style={{ flex: 1, minWidth: 0, padding: "12px 16px", border: 0, borderRadius: 9999, background: "transparent",
                              outline: "none", font: "400 16px/1 var(--font-sans-brand)", color: V2.ink }}/>
                <button type="submit" disabled={state.status === "sending"}
                  style={{ background: V2.coral, opacity: state.status === "sending" ? 0.7 : 1, color: "#fff", border: 0,
                              padding: "12px 18px", borderRadius: 9999, cursor: "pointer",
                              font: "600 13.5px/1 var(--font-sans-brand)", letterSpacing: "-0.005em",
                              transition: "background .15s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = V2.coralHover; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = V2.coral; }}>
                  {state.status === "sending" ? "Subscribing…" : "Subscribe →"}
                </button>
              </form>
              <div style={{ marginTop: 12, font: "400 12.5px/1 var(--font-sans-brand)", color: "#8B95A1",
                              display: "flex", alignItems: "center", gap: 8 }}>
                <CheckCircle size={14}/>unsubscribe in one click
              </div>
              {state.message && (
                <p role="status" style={{ marginTop: 10, font: "500 13px/1.4 var(--font-sans-brand)",
                                            color: state.status === "done" ? "#059669" : "#DC2626" }}>
                  {state.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
