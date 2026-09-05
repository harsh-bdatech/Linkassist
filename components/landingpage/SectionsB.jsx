// SectionsB — SchedulingDemoV2 (live scrolling LinkedIn feed + calendar)
// and AnalyticsV2 (hand-built animated mini dashboard).
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { V2 } from './Tokens';
import MiniPost from './MiniPost';
import { SectionHead, TypewriterWords } from './SectionsA';
import FramerScroll from './FramerScroll';
import GlassSurface from './GlassSurface';

// Reusable hook: fires a new "replayKey" every time the observed element
// enters the viewport — including re-entering after scrolling away and back
// UP or DOWN. Used to replay SVG line draws, bar heights, and count-up tickers.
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

// Animated count-up stat number component
function CountUpStat({ value, label }) {
  const isPercent = value.endsWith("%");
  const targetNum = parseInt(value, 10);
  const [currentNum, setCurrentNum] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const node = ref.current;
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
    <div ref={ref}>
      <motion.div
        initial={{ y: 8, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ font: "700 22px/1 var(--font-sans-brand)", color: V2.ink }}
      >
        {currentNum}{isPercent ? "%" : ""}
      </motion.div>
      <div style={{ font: "400 11.5px/1.3 var(--font-sans-brand)", color: "#8B95A1", marginTop: 4 }}>{label}</div>
    </div>
  );
}

// Card-scaled animated background lines — same "drawing line" technique as
// the BackgroundLines component, but sized/colored for a small card instead
// of a full hero. Muted brand blue/coral tones, low stroke width, kept behind
// content at low opacity so text on top stays fully readable.
const cardLinePathVariants = {
  initial: { pathLength: 0, pathOffset: 0, opacity: 0 },
  animate: {
    pathLength: [0, 0.08, 0.08, 0],
    pathOffset: [0, 0.3, 0.7, 1],
    opacity: [0, 0.9, 0.9, 0],
  },
};

function TopPostBackgroundLines({ replayKey }) {
  // Small set of diagonal flowing paths, tuned to a 400x180 card viewBox.
  const paths = [
    "M-20 160 C 40 140, 90 170, 130 150 S 220 100, 260 120 S 340 60, 420 40",
    "M-20 40 C 50 60, 90 20, 140 45 S 230 90, 280 70 S 360 130, 420 150",
    "M-20 100 C 60 80, 100 120, 160 95 S 250 55, 300 80 S 380 30, 420 20",
    "M-20 20 C 70 45, 110 5, 170 30 S 260 75, 320 55 S 390 95, 420 110",
    "M-20 180 C 80 150, 120 190, 190 160 S 280 110, 330 135 S 400 80, 420 60",
    "M-20 70 C 90 95, 130 55, 200 80 S 300 130, 340 105 S 400 150, 420 170",
  ];
  const colors = [V2.blue, V2.coral, "#60A5FA", V2.blue, V2.coral, "#93C5FD"];

  return (
    <motion.svg
      key={replayKey}
      viewBox="0 0 400 180"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none",
      }}
    >
      {paths.map((path, idx) => (
        <motion.path
          key={idx}
          d={path}
          stroke={colors[idx % colors.length]}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          variants={cardLinePathVariants}
          initial="initial"
          animate="animate"
          transition={{
            duration: 6,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
            delay: idx * 0.6,
            repeatDelay: 1.5,
          }}
        />
      ))}
    </motion.svg>
  );
}

// Single engagement bar — grows in on scroll replay, then holds a continuous
// flowing gradient fill (same moving-color technique as FollowerTicker's
// background, adapted to a narrow vertical bar shape).
function EngagementBar({ height, isPeak, index }) {
  return (
    <motion.div
      initial={{ height: "0%" }}
      animate={{ height: `${height}%` }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: "easeOut" }}
      style={{
        position: "relative",
        borderRadius: "8px 8px 2px 2px",
        overflow: "hidden",
        opacity: isPeak ? 1 : 0.55,
      }}
    >
      <motion.div
        animate={{ backgroundPosition: ["0% 0%", "0% 100%", "0% 0%"] }}
        transition={{
          duration: isPeak ? 4 : 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
        style={{
          position: "absolute",
          inset: 0,
          background: isPeak
            ? `linear-gradient(180deg, #64C3FF 0%, ${V2.blue} 35%, #003A70 65%, ${V2.blue} 100%)`
            : `linear-gradient(180deg, #8ED0FF 0%, #1C83D3 35%, ${V2.blue} 65%, #1C83D3 100%)`,
          backgroundSize: "100% 220%",
        }}
      />
    </motion.div>
  );
}
// ─────────────────────────────────────────────────────────────────────────────
// Interactive Calendar Widget — Month / Week / Day views with live navigation
// ─────────────────────────────────────────────────────────────────────────────
function CalendarWidget() {
  const DEMO_TODAY = new Date(2026, 6, 24); // July 24 2026
  const [view, setView] = useState('month');
  const [anchor, setAnchor] = useState(new Date(2026, 6, 1));

  function getWeekStart(date) {
    const d = new Date(date);
    const day = d.getDay(); // 0=Sun
    d.setDate(d.getDate() - day);
    return d;
  }

  function fmtKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  }

  const prev = () => {
    if (view === 'month') setAnchor(new Date(anchor.getFullYear(), anchor.getMonth() - 1, 1));
    else setAnchor(new Date(anchor.getTime() - 7 * 86400000));
  };
  const next = () => {
    if (view === 'month') setAnchor(new Date(anchor.getFullYear(), anchor.getMonth() + 1, 1));
    else setAnchor(new Date(anchor.getTime() + 7 * 86400000));
  };
  const goToday = () => setAnchor(view === 'month' ? new Date(DEMO_TODAY.getFullYear(), DEMO_TODAY.getMonth(), 1) : getWeekStart(DEMO_TODAY));

  // ── Events matching the screenshot ─────────────────────────────────────────
  const EVENTS = {
    '2026-07-02': [{ label: 'Forbes India featured m...', type: 'linkedin' }],
    '2026-07-05': [{ label: 'If you think adding AI m...', type: 'linkedin' }],
    '2026-07-09': [{ label: 'Every flashy AI demo I s...', type: 'linkedin' }],
    '2026-07-10': [
      { label: 'If you think the freshest...', type: 'linkedin' },
      { label: 'My colleague said "ever...', type: 'linkedin' },
    ],
    '2026-07-11': [{ label: "If you're building Indian...", type: 'linkedin' }],
    '2026-07-13': [{ label: 'Building AI SaaS Fast Wi...', type: 'linkedin' }],
    '2026-07-15': [{ type: 'comment', count: 2 }],
    '2026-07-16': [
      { label: '--- BLOG ARTICLE SUMM...', type: 'published' },
      { label: '✓ Comment', type: 'check' },
    ],
    '2026-07-19': [{ label: 'News: "Catching up in the..."', type: 'published' }],
    '2026-07-24': [
      { label: 'write the marketing post f...', type: 'published' },
      { label: '✓ Comment', type: 'check' },
    ],
  };

  // ── Week slots ───────────────────────────────────────────────────────────────
  const WEEK_SLOTS = [
    { day: 'Mon 13', time: '9:00',  label: 'Founder story' },
    { day: 'Tue 14', time: '14:30', label: 'Carousel · ROI' },
    { day: 'Wed 15', time: '11:00', label: 'Quick take' },
    { day: 'Thu 16', time: '8:30',  label: 'Customer quote' },
    { day: 'Fri 17', time: '17:00', label: 'Long-form essay' },
    { day: 'Sat 18', time: null,    label: null },
    { day: 'Sun 19', time: '10:00', label: 'Carousel · Hiring' },
  ];

  // ── Month grid generation ────────────────────────────────────────────────────
  const generateMonthGrid = () => {
    const year = anchor.getFullYear();
    const month = anchor.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay(); // 0=Sun
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();
    const cells = [];
    for (let i = firstWeekday - 1; i >= 0; i--)
      cells.push({ date: new Date(year, month - 1, daysInPrev - i), cur: false });
    for (let d = 1; d <= daysInMonth; d++)
      cells.push({ date: new Date(year, month, d), cur: true });
    const rem = (7 - (cells.length % 7)) % 7;
    for (let d = 1; d <= rem; d++)
      cells.push({ date: new Date(year, month + 1, d), cur: false });
    return cells;
  };

  const isToday = (d) => fmtKey(d) === fmtKey(DEMO_TODAY);
  const monthTitle = anchor.toLocaleString('default', { month: 'long', year: 'numeric' });
  const weekStart = getWeekStart(anchor);
  const weekLabel = weekStart.toLocaleString('default', { month: 'short', day: 'numeric' });

  // ── Shared styles ────────────────────────────────────────────────────────────
  const viewBtnSt = (active) => ({
    padding: '5px 10px', borderRadius: 8, cursor: 'pointer',
    border: active ? `1px solid ${V2.blue}` : '1px solid rgba(15,20,26,0.1)',
    background: active ? '#EFF6FF' : '#F9FAFB',
    color: active ? V2.blue : '#374151',
    font: '500 11px/1 var(--font-sans-brand)',
  });
  const navBtn = {
    width: 26, height: 26, borderRadius: 6, cursor: 'pointer',
    border: '1px solid rgba(15,20,26,0.1)', background: '#F9FAFB',
    color: '#374151', font: '500 14px/26px var(--font-sans-brand)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  };

  return (
    <div style={{ background: '#fff', border: '1px solid rgba(15,20,26,0.08)', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 10, height: '100%', overflow: 'hidden' }}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        {/* Left: title + legend */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
            </svg>
            <span style={{ font: '700 14px/1 var(--font-sans-brand)', color: V2.ink }}>
              {view === 'month' ? monthTitle : `Week of ${weekLabel}`}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {[['#3B82F6','Scheduled'],['#10B981','Published'],['#8B5CF6','LinkedIn']].map(([c,l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: 9999, background: c, display: 'inline-block' }}/>
                <span style={{ font: '400 10px/1 var(--font-sans-brand)', color: '#6B7280' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Right: view toggles + nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {[['month','Month'],['week','Week'],['day','Day']].map(([v,label]) => (
            <button key={v} onClick={() => setView(v)} style={viewBtnSt(view === v)}>{label}</button>
          ))}
          <button onClick={goToday} style={{ ...viewBtnSt(false), marginLeft: 4 }}>Today</button>
          <button onClick={prev} style={navBtn}>‹</button>
          <button onClick={next} style={navBtn}>›</button>
        </div>
      </div>

      {/* ── Month View ─────────────────────────────────────────────────────── */}
      {view === 'month' && (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
          {/* Day-of-week headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,minmax(0,1fr))' }}>
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
              <div key={d} style={{ textAlign: 'center', font: '500 10px/1 var(--font-sans-brand)', color: '#9CA3AF', padding: '4px 0', borderBottom: '1px solid #F3F4F6' }}>{d}</div>
            ))}
          </div>
          {/* Date cells */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,minmax(0,1fr))', gap: 1, flex: 1 }}>
            {generateMonthGrid().map((cell, idx) => {
              const key = fmtKey(cell.date);
              const evs = EVENTS[key] || [];
              const today = isToday(cell.date);
              return (
                <div key={idx} style={{
                  minHeight: 56, padding: '3px', background: cell.cur ? '#fff' : '#FAFAFA',
                  border: '1px solid #F0F0F0', display: 'flex', flexDirection: 'column', gap: 2,
                }}>
                  {/* Date number */}
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%',
                    background: today ? V2.blue : 'transparent',
                    color: today ? '#fff' : cell.cur ? V2.ink : '#D1D5DB',
                    font: `${today ? '700' : '400'} 10px/18px var(--font-sans-brand)`,
                    textAlign: 'center', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{cell.date.getDate()}</div>
                  {/* Events */}
                  {evs.slice(0, 2).map((ev, ei) => {
                    if (ev.type === 'comment') return (
                      <div key={ei} style={{ display: 'flex', alignItems: 'center', gap: 3, font: '400 9px/1 var(--font-sans-brand)', color: '#6B7280' }}>
                        <span>💬</span><span>{ev.count}</span>
                      </div>
                    );
                    if (ev.type === 'check') return (
                      <div key={ei} style={{ display: 'flex', alignItems: 'center', gap: 2, font: '400 8px/1.2 var(--font-sans-brand)', color: '#6B7280', border: '1px solid #E5E7EB', borderRadius: 3, padding: '1px 3px' }}>
                        <span>☐</span><span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{ev.label}</span>
                      </div>
                    );
                    return (
                      <div key={ei} style={{
                        display: 'flex', alignItems: 'center', gap: 2,
                        padding: '2px 3px', borderRadius: 3, overflow: 'hidden',
                        background: ev.type === 'linkedin' ? '#8B5CF6' : '#10B981',
                        color: '#fff', font: '500 8px/1.2 var(--font-sans-brand)',
                      }}>
                        {ev.type === 'linkedin' && (
                          <span style={{ flexShrink:0, background:'rgba(0,0,0,0.25)', borderRadius:2, padding:'0 2px', font:'700 7px/1 var(--font-sans-brand)' }}>la</span>
                        )}
                        <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{ev.label}</span>
                      </div>
                    );
                  })}
                  {evs.length > 2 && (
                    <div style={{ font: '400 8px/1 var(--font-sans-brand)', color: '#9CA3AF' }}>+{evs.length-2}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Week / Day View ────────────────────────────────────────────────── */}
      {(view === 'week' || view === 'day') && (
        <>
          <div style={{ overflowX: 'auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 8, minWidth: 560 }}>
              {WEEK_SLOTS.map((s, i) => (
                <div key={i} style={{ font: '500 11px/1 var(--font-sans-brand)', color: '#8B95A1', textAlign: 'center', padding: '4px 0' }}>{s.day}</div>
              ))}
              {WEEK_SLOTS.map((s, i) => (
                <div key={i} style={{
                  height: 170, background: '#F8FAFF', borderRadius: 10, padding: 6,
                  border: '1px dashed rgba(15,20,26,0.1)',
                  display: 'flex', flexDirection: 'column', gap: 4,
                }}>
                  {s.time && (
                    <motion.div
                      initial={{ y: -12, opacity: 0, scale: 0.9 }}
                      whileInView={{ y: 0, opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.4, delay: i * 0.07, ease: 'easeOut' }}
                      style={{
                        background: '#fff', borderLeft: `3px solid ${V2.blue}`,
                        padding: '8px 8px', borderRadius: 7,
                        boxShadow: '0 1px 2px rgba(15,20,26,0.06)',
                      }}
                    >
                      <div style={{ font: '600 11px/1 var(--font-sans-brand)', color: V2.ink }}>{s.time}</div>
                      <div style={{ font: '500 11px/1.3 var(--font-sans-brand)', color: '#525B66', marginTop: 3 }}>{s.label}</div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
          {/* Stats row */}
          <div style={{ paddingTop: 12, borderTop: '1px solid rgba(15,20,26,0.06)', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
            <CountUpStat value="12" label="Posts this week" />
            <CountUpStat value="45" label="Posts this month" />
            <CountUpStat value="98%" label="On-time delivery" />
          </div>
        </>
      )}
    </div>
  );
}

// 1) Scheduling demo — left: vertically auto-scrolling feed of post mocks.
// Right: CalendarWidget — interactive month/week/day calendar with events.
export function SchedulingDemoV2({ density }) {
  // Sample posts to scroll
  const feed = [
    {
      name: "Aanya Mehta", role: "Solopreneur · 47k followers", avatar: "/assets/testimonials/prashum-lucky.png", time: "Today · 9:00 AM", pinned: true,
      body: "I quit posting on LinkedIn for 6 months. Here's what nobody warned me about ↓\n\n1/ Audience didn't 'die' — they just got quieter.\n2/ Coming back without a hook costs you 2 weeks.", likes: "3.4K", comments: "212"
    },
    {
      name: "Marc Bowen", role: "Partner, Atlas Ventures", avatar: "/assets/testimonials/pranav-prathi.png", time: "Tomorrow · 2:30 PM", pinned: true,
      body: "After 18 years in venture, one signal still predicts most founder outcomes more than the deck: how they tell their company's story in one tweet.", likes: "—", comments: "—"
    },
    {
      name: "Priya Nair", role: "Founder, Linen & Co.", avatar: "/assets/testimonials/shweta.png", time: "Wed · 8:00 AM", pinned: true,
      body: "Our 'no-AI' policy lasted exactly six weeks. Here's the honest debrief — and the three rules we now ship to.", likes: "—", comments: "—"
    },
    {
      name: "Karan Sehgal", role: "Engineering Lead · Series B", avatar: "/assets/testimonials/durgesh-tiwary.png", time: "Wed · 5:30 PM", pinned: true,
      body: "How we cut our LinkedIn drafting time from 2 hours to 14 minutes — without sounding like a robot.", likes: "—", comments: "—"
    },
    {
      name: "Riya Bose", role: "Brand designer", avatar: "/assets/testimonials/atul-gupta.png", time: "Thu · 11:00 AM", pinned: true,
      body: "The carousel-PDF trick that's getting us 4× our normal reach. A receipt-style walkthrough.", likes: "—", comments: "—"
    },
    {
      name: "Debasisa Pattanaik", role: "Team Lead · Fintech", avatar: "/assets/testimonials/debasisa-pattanaik.png", time: "Fri · 8:30 AM", pinned: true,
      body: "Three uncomfortable truths about LinkedIn DMs nobody tells founders. Read this before you send the next one.", likes: "—", comments: "—"
    },
  ];
  const padY = density === "compact" ? "py-8 md:py-16" : "py-12 md:py-24";

  return (
    <section className={padY} style={{ background: "#fff" }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="See It Working"
          title={<>Your week of posts, <TypewriterWords text="already written." color={V2.coral} /></>}
          sub="The composer drafts on Sunday. The queue fills the week. You glance, edit, or ignore — and they ship at peak time." />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">

          {/* LEFT — auto-scrolling feed */}
          <div className="lg:col-span-4" style={{
            position: "relative", height: 540,
            borderRadius: 22, padding: 18,
            background: V2.cream,
            border: "1px solid rgba(15,20,26,0.06)",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: 14, left: 18, zIndex: 3,
              background: "#fff", padding: "5px 10px", borderRadius: 9999,
              border: "1px solid rgba(15,20,26,0.08)",
              font: "600 11px/1 var(--font-sans-brand)", color: V2.ink,
              display: "inline-flex", alignItems: "center", gap: 6,
              boxShadow: "0 1px 2px rgba(15,20,26,0.04)"
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: 9999, background: V2.coral,
                boxShadow: `0 0 0 3px ${V2.coralTint}`
              }} />
              Live · queued for you
            </div>
            <div aria-hidden style={{
              position: "absolute", left: 0, right: 0, top: 0, height: 60, zIndex: 2,
              background: `linear-gradient(to bottom, ${V2.cream}, transparent)`
            }} />
            <div aria-hidden style={{
              position: "absolute", left: 0, right: 0, bottom: 0, height: 60, zIndex: 2,
              background: `linear-gradient(to top, ${V2.cream}, transparent)`
            }} />
            <div style={{
              display: "flex", flexDirection: "column", gap: 14, marginTop: 0,
              animation: "lcFeed 30s linear infinite", width: "100%",
            }}>
              {[...feed, ...feed].map((p, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "center" }}>
                  <MiniPost {...p} width={320} />
                </div>
              ))}
            </div>
            <style>{`@keyframes lcFeed { 0% { transform: translateY(0); } 100% { transform: translateY(-50%); } }`}</style>
          </div>

          {/* RIGHT — interactive CalendarWidget */}
          <div className="lg:col-span-8" style={{ height: 540, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <CalendarWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
const pillBtn = { font: "500 12px/1 var(--font-sans-brand)", color: "#374151", background: "#F4F6F8", border: 0, borderRadius: 9999, padding: "6px 12px", cursor: "pointer" };
const chevBtn2 = { width: 28, height: 28, borderRadius: 8, background: "#F4F6F8", border: 0, cursor: "pointer", color: "#374151", font: "500 14px/1 var(--font-sans-brand)" };


// 2) Analytics — hand-built mini dashboard with scroll-triggered SVG draw & count-up ticker
export function AnalyticsV2({ density }) {
  const padY = density === "compact" ? "py-8 md:py-16" : "py-12 md:py-24";
  const [chartRef, chartKey] = useScrollReplay(0.3);
  const [barsRef, barsKey] = useScrollReplay(0.4);
  const [topPostRef, topPostKey] = useScrollReplay(0.4);

  return (
    <section className={padY} style={{ background: V2.creamDeep }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="Chapter 04 · The view"
          title={<>One screen. Every signal that matters. <TypewriterWords text="No more guessing." color={V2.coral} /></>}
          sub="No 14-tab dashboard, no exports, no LinkedIn analytics scavenger hunt. Just the chart that tells you what to do next." />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main chart */}
          <div className="lg:col-span-8" ref={chartRef}>
            <FramerScroll animation="reveal-card" delay={0.1}>
              <div style={{
                background: "#fff", border: "1px solid rgba(15,20,26,0.06)", borderRadius: 22, padding: 24,
                boxShadow: "0 20px 50px -30px rgba(15,20,26,0.15)",
              }}>
                <div style={{ display: "flex", alignItems: "center", justifycontent: "space-between" }}
                  className="flex justify-between items-center w-full">
                  <div>
                    <div style={{ font: "600 15px/1.2 var(--font-sans-brand)", color: V2.ink }}>Reach</div>
                    <div style={{ font: "400 12.5px/1.4 var(--font-sans-brand)", color: "#8B95A1" }}>Last 30 days · vs. previous</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ font: "800 28px/1 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.02em" }}>184.2k</span>
                    <span style={{ font: "600 13px/1 var(--font-sans-brand)", color: V2.coral }}>+22%</span>
                  </div>
                </div>

                {/* SVG Reach Chart — replays drawing on scroll up & down */}
                <svg key={chartKey} viewBox="0 0 700 220" style={{ width: "100%", height: 220, marginTop: 16, display: "block" }}>
                  <defs>
                    <linearGradient id="areaA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={V2.blue} stopOpacity="0.32" />
                      <stop offset="100%" stopColor={V2.blue} stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Gridlines */}
                  {[40, 90, 140, 190].map((y) => (
                    <line key={y} x1="0" x2="700" y1={y} y2={y} stroke="#E5E7EB" strokeDasharray="3 4" />
                  ))}

                  {/* Area fill */}
                  <motion.path
                    d="M0 165 C 40 150, 80 175, 130 160 S 220 110, 280 130 S 360 175, 420 100 S 520 50, 580 70 S 660 30, 700 25 L 700 220 L 0 220 Z"
                    fill="url(#areaA)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
                  />

                  {/* Line draw */}
                  <motion.path
                    d="M0 165 C 40 150, 80 175, 130 160 S 220 110, 280 130 S 360 175, 420 100 S 520 50, 580 70 S 660 30, 700 25"
                    fill="none" stroke={V2.blue} strokeWidth="2.5" strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
                  />

                  {/* Peak Marker Dot */}
                  <motion.circle
                    cx="580" cy="70" r="6" fill={V2.coral} stroke="#fff" strokeWidth="2.5"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 1.2, ease: "backOut" }}
                    style={{ transformOrigin: "580px 70px" }}
                  />

                  {/* Peak Marker Pulsing Wave */}
                  <motion.circle
                    cx="580" cy="70" r="14" fill="none" stroke={V2.coral} strokeWidth="1.5"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: [0.5, 1.4], opacity: [0.8, 0] }}
                    transition={{ duration: 1.2, delay: 1.3, repeat: Infinity, ease: "easeOut" }}
                    style={{ transformOrigin: "580px 70px" }}
                  />

                  {/* Callout Bubble */}
                  <motion.g
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 1.4, ease: "easeOut" }}
                  >
                    <g transform="translate(490 24)">
                      <rect x="0" y="0" width="160" height="34" rx="8" fill={V2.ink} />
                      <text x="14" y="22" fill="#fff" style={{ font: "500 12px var(--font-sans-brand)" }}>&ldquo;Hooks that worked&rdquo; · 18.4k</text>
                    </g>
                    <line x1="580" y1="60" x2="580" y2="34" stroke={V2.ink} strokeWidth="1.5" />
                  </motion.g>
                </svg>

                <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
                  {["W1", "W2", "W3", "W4", "W5", "W6", "W7"].map((w) => (
                    <div key={w} style={{ font: "400 11px/1 var(--font-sans-brand)", color: "#8B95A1", textAlign: "center" }}>{w}</div>
                  ))}
                </div>
              </div>
            </FramerScroll>
          </div>

          {/* Side stack: engagement bars + follower ticker + top post */}
          <div className="lg:col-span-4" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <FramerScroll animation="reveal-card" delay={0.15}>
              <div ref={barsRef} style={{ background: "#fff", border: "1px solid rgba(15,20,26,0.06)", borderRadius: 22, padding: 22 }}>
                <div style={{ font: "600 14px/1.2 var(--font-sans-brand)", color: V2.ink }}>Engagement by day</div>
                <div key={barsKey} style={{ marginTop: 14, display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6, alignItems: "end", height: 110 }}>
                  {[28, 65, 42, 88, 100, 36, 22].map((h, i) => (
                    <EngagementBar key={i} height={h} isPeak={i === 4} index={i} />
                  ))}
                </div>
                <div style={{ marginTop: 8, display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6 }}>
                  {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                    <div key={i} style={{ font: "400 10px/1 var(--font-sans-brand)", color: "#8B95A1", textAlign: "center" }}>{d}</div>
                  ))}
                </div>
                <div style={{ marginTop: 10, font: "500 12px/1.4 var(--font-sans-brand)", color: "#525B66" }}>
                  Best window — <strong style={{ color: V2.blue }}>Fri 5–6 PM</strong>
                </div>
              </div>
            </FramerScroll>

            <FramerScroll animation="scale-in" delay={0.25}>
              <FollowerTicker />
            </FramerScroll>

            {/* Top post this week — now with animated background lines */}
            <FramerScroll animation="reveal-card" delay={0.35}>
              <div
                ref={topPostRef}
                style={{
                  background: "#fff", border: "1px solid rgba(15,20,26,0.06)", borderRadius: 22, padding: 22,
                  position: "relative", overflow: "hidden",
                }}
              >
                <TopPostBackgroundLines replayKey={topPostKey} />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ font: "600 14px/1.2 var(--font-sans-brand)", color: V2.ink }}>Top post this week</div>
                  <p style={{ marginTop: 10, font: "400 13.5px/1.5 var(--font-sans-brand)", color: V2.ink }}>
                    &ldquo;I quit posting on LinkedIn for 6 months. Here&apos;s what nobody warned me about &darr;&rdquo;
                  </p>
                  <div style={{ marginTop: 12, display: "flex", gap: 16, font: "500 11.5px/1 var(--font-sans-brand)", color: "#525B66" }}>
                    <span><strong style={{ color: V2.ink }}>3.4K</strong> reactions</span>
                    <span><strong style={{ color: V2.ink }}>212</strong> comments</span>
                  </div>
                </div>
              </div>
            </FramerScroll>
          </div>
        </div>
      </div>
    </section>
  );
}

// Pure Light Blue & Deep Blue Background Gradient Animation for FollowerTicker
function BackgroundGradientAnimation() {
  return (
    <div aria-hidden style={{
      position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0,
      background: "linear-gradient(135deg, #0B2545 0%, #003B73 50%, #081C38 100%)",
    }}>
      {/* Orb 1 — Luminous Light Blue */}
      <motion.div
        animate={{ x: ["-25%", "25%", "-25%"], y: ["-15%", "15%", "-15%"], scale: [1, 1.25, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", top: "5%", left: "5%", width: 360, height: 360, borderRadius: 9999,
          background: "radial-gradient(circle, rgba(100, 195, 255, 0.9) 0%, rgba(28, 131, 211, 0.7) 70%)",
          filter: "blur(45px)",
        }}
      />
      {/* Orb 2 — Deep Midnight Navy Blue */}
      <motion.div
        animate={{ x: ["30%", "-20%", "30%"], y: ["25%", "-25%", "25%"], scale: [1.15, 0.9, 1.15] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", bottom: "5%", right: "5%", width: 420, height: 420, borderRadius: 9999,
          background: "radial-gradient(circle, rgba(0, 102, 178, 0.9) 0%, rgba(0, 58, 112, 0.8) 70%)",
          filter: "blur(55px)",
        }}
      />
      {/* Orb 3 — Bright Soft Light Blue */}
      <motion.div
        animate={{ rotate: [0, 360], scale: [0.95, 1.25, 0.95] }}
        transition={{ duration: 13, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute", top: "20%", right: "10%", width: 320, height: 320, borderRadius: 9999,
          background: "radial-gradient(circle, rgba(188, 229, 255, 0.95) 0%, rgba(100, 195, 255, 0.7) 70%)",
          filter: "blur(45px)",
        }}
      />
      {/* Orb 4 — Deep Ocean Blue */}
      <motion.div
        animate={{ x: ["-15%", "30%", "-15%"], y: ["30%", "-10%", "30%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", bottom: "10%", left: "10%", width: 360, height: 360, borderRadius: 9999,
          background: "radial-gradient(circle, rgba(10, 102, 194, 0.9) 0%, rgba(0, 77, 138, 0.85) 70%)",
          filter: "blur(40px)",
        }}
      />
    </div>
  );
}

// FollowerTicker — live count-up on scroll up & down
export function FollowerTicker() {
  const [tickerRef, tickerKey] = useScrollReplay(0.3);
  const [count, setCount] = useState(11000);

  useEffect(() => {
    let start = 11000;
    const end = 11842;
    const duration = 1000;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = (end - start) / steps;
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [tickerKey]);

  useEffect(() => {
    const id = setInterval(() => setCount((x) => x + Math.floor(Math.random() * 3) + 1), 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      ref={tickerRef}
      style={{
        background: "#0B2545", // fallback color, matches gradient's darkest stop
        color: "#fff",
        borderRadius: 22,
        padding: 22,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* animated deep-blue gradient background */}
      <BackgroundGradientAnimation />

      {/* content — must stay above the gradient */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ font: "500 12px/1 var(--font-sans-brand)", color: "rgba(255,255,255,0.7)", letterSpacing: ".06em", textTransform: "uppercase" }}>
          Followers · live
        </div>
        <motion.div
          key={tickerKey}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{ marginTop: 10, font: "800 36px/1 var(--font-sans-brand)", letterSpacing: "-0.02em" }}
        >
          {count.toLocaleString()}
        </motion.div>
        <div style={{ marginTop: 6, font: "500 12px/1.4 var(--font-sans-brand)", color: "#fff" }}>
          +412 this week
        </div>
      </div>
    </div>
  );
}