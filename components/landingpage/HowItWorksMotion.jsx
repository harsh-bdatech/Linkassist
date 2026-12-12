"use client";

/**
 * How it works, as a motion graphic. One founder's post goes through the six steps of HOW
 * (lib/landingCopy.js) on a loop that plays while the section is on screen.
 *
 *   01 DNA        four questions fly into the profile card, each fills a row, and the card is scored
 *   02 Ideas      the card folds into a corner chip; four sources feed Idea Labs; ideas come out; one is picked
 *   03 Write      the picked idea opens into the draft; the founder's voice flows in; the draft types itself
 *   04 Library    the draft steps aside; saved posts drop into the swipe file; a search finds the hooks; one is modelled
 *   05 Visible    the post goes live, a comment comes in, and a suggested reply is sent
 *   06 Compound   the post shrinks into one day of many, the curve bends up, inbound messages arrive
 *
 * The step list is the section's real text and drives the stage: click a step to jump to it.
 * A pause button stops the loop (WCAG 2.2.2), and it only runs while on screen. Reduced motion
 * shows each step's settled frame instead of playing. The stage is a fixed 520×520 design scaled
 * to its box, so every position below is in stage pixels. Its height never changes with the step,
 * so it cannot move the pinned Features section below it.
 * Names, numbers and post text inside the stage are sample data, not claims.
 */

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Accent } from "./Tokens";
import { SectionHead } from "./SectionsA";
import { HOW } from "@/lib/landingCopy";
import { startFreeTrial } from "@/lib/landingCta";
import s from "./HowItWorksMotion.module.css";

const STEP = 3.6;    // seconds each step holds the stage; the loop is six of them
const SETTLE = 3.05; // a moment inside every step when all of it has landed
const W = 520;       // the stage's design size, square

const I = {
  q: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.2 1-1.2 1.8v.5M12 17h.01",
  check: "M5 12.5l4.5 4.5L19 7",
  dna: "M7 3c0 4.5 10 4.5 10 9s-10 4.5-10 9M17 3c0 4.5-10 4.5-10 9s10 4.5 10 9M8.5 6.5h7M8.5 17.5h7",
  news: "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5",
  trend: "M3 17l6-6 4 4 8-8M14 7h7v7",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  pen: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  mic: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  bookmark: "M6 3h12v18l-6-4-6 4z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  blocks: "M4 13h7v7H4zM13 13h7v7h-7zM4 4h7v7H4zM15 3l5 5-5 5-5-5z",
  comment: "M4 5h16v11H8l-4 4z",
  spark: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z",
  thumb: "M7 11v9H4v-9zM7 11l4-7c1.5 0 2.5 1 2.2 2.6L12.5 10H19a2 2 0 0 1 2 2.3l-1.2 6a2 2 0 0 1-2 1.7H7",
  heart: "M12 20s-8-4.6-8-10.4A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.6C20 15.4 12 20 12 20z",
  mail: "M3 5h18v14H3zM3 7l9 6 9-6",
  userplus: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M19 8v6M16 11h6",
  cal: "M4 6h16v14H4zM4 10h16M9 3v4M15 3v4",
  arrow: "M5 12h14M13 6l6 6-6 6",
};
const Icon = ({ d, z = 16, w = 2 }) => (
  <svg width={z} height={z} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={I[d]} /></svg>
);

// Sample data for the stage: it reads as product UI, not as claims.
const DNA = [["Who you help", "Ops leaders"], ["How you sound", "Direct, no jargon"], ["What you believe", "Ops is the moat"], ["Proof", "12 years in freight"]];
const QS = ["Who do you help?", "How do you sound?", "What do you believe?", "What have you done?"];
const SRC = [["news", "News"], ["trend", "Trends"], ["eye", "Competitors"], ["pen", "Your notes"]];
const IDEAS = [["news", "News · today", "Freight rates just moved."], ["trend", "Trending · this week", "Why we stopped cold outreach"],
  ["eye", "Competitor · 2 days ago", "The one metric our ops team obsesses over"]];
const VOICE = ["Direct", "Ops leaders", "No jargon"];
const HOOK = "Freight rates just moved. Here's what we're telling customers.";
const BODY = "We didn't wait for anyone to ask.\nEvery customer got a note this morning.\nThree things we're doing about it:";
const SEARCH = "hooks that work";
const TILES = [["Hook", true], ["Story"], ["Hook", true], ["Lesson"], ["List"], ["Contrarian"]];
const INBOUND = [["mail", "Inbound DM"], ["userplus", "Intro request"], ["cal", "Call booked"]];
const SHADE = Array.from({ length: 30 }, (_, i) => (0.3 + ((i * 7) % 6) * 0.11).toFixed(2));

// step 2's wires: four sources into Idea Labs (centre 214,268), and Idea Labs out to three ideas
const SRC_Y = [139, 219, 299, 379];
const IDEA_Y = [187, 273, 359];
const WIRES = [...SRC_Y.map((y) => `M69 ${y}C122 ${y} 120 268 170 268`), ...IDEA_Y.map((y) => `M258 268C288 268 284 ${y} 312 ${y}`)];
const CURVE = "M0 184C90 182 170 170 240 140S370 50 440 14";

// the helix on the DNA card: two strands of eight dots, turned by phase
const helixAt = (ph) => Array.from({ length: 8 }, (_, i) => {
  const a = ph + i * 0.78, y = 11 * Math.sin(a), z = Math.cos(a);
  return { x: (5 + i * 8.9).toFixed(1), ya: (17 + y).toFixed(1), yb: (17 - y).toFixed(1), ra: (2.4 + z).toFixed(2), rb: (2.4 - z).toFixed(2) };
});

// The whole loop as one paused, repeating timeline. Call inside a gsap.context scoped to the stage.
function build(cv, onUpdate) {
  const q = gsap.utils.selector(cv);
  const one = (sel) => q(sel)[0];
  // centre of an element in stage pixels; offsets ignore transforms, so this is where it sits at rest
  const ctr = (el) => {
    let x = el.offsetWidth / 2, y = el.offsetHeight / 2;
    for (let e = el; e && e !== cv; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
    return [x, y];
  };
  // the x/y that carries an element onto another element, or onto a point
  const onto = (el, target) => {
    const [ax, ay] = ctr(el), [bx, by] = Array.isArray(target) ? target : ctr(target);
    return { x: bx - ax, y: by - ay };
  };

  const body = one(".post .body"), lq = one(".lq"), sn = one(".dna .sn"), rn = one(".rn"), cn = one(".cn");
  const reset = () => { body.textContent = ""; lq.textContent = ""; sn.textContent = "0"; rn.textContent = "0"; cn.textContent = "0"; };
  reset();
  const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "power3.out" }, onUpdate, onRepeat: reset });
  const [t1, t2, t3, t4, t5, t6] = [0, 1, 2, 3, 4, 5].map((k) => k * STEP);

  // 01 · User DNA: four questions fly into the card, each one fills its row, then the card is scored
  const lines = q(".hx line"), dots = q(".hx circle"), ph = { v: 0 };
  const turn = () => helixAt(ph.v).forEach((h, i) => {
    lines[i].setAttribute("y1", h.ya); lines[i].setAttribute("y2", h.yb);
    dots[i * 2].setAttribute("cy", h.ya); dots[i * 2].setAttribute("r", h.ra);
    dots[i * 2 + 1].setAttribute("cy", h.yb); dots[i * 2 + 1].setAttribute("r", h.rb);
  });
  tl.fromTo(ph, { v: 0 }, { v: 9, duration: STEP, ease: "none", onUpdate: turn }, t1)
    .fromTo(".dna", { autoAlpha: 0, y: 26, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55 }, t1 + 0.05)
    .fromTo(".qq", { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(2)", stagger: 0.09 }, t1 + 0.3);
  const rows = q(".dna .row");
  q(".qq").forEach((chip, i) => {
    const at = t1 + 0.85 + i * 0.4, row = rows[i];
    tl.to(chip, { ...onto(chip, row), scale: 0.3, autoAlpha: 0, duration: 0.34, ease: "power2.in" }, at)
      .fromTo(row, { backgroundColor: "#DCEBFA" }, { backgroundColor: "#F5F8FC", duration: 0.6, ease: "power2.out", immediateRender: false }, at + 0.3)
      .fromTo(row.querySelector(".sk"), { opacity: 1 }, { opacity: 0, duration: 0.12 }, at + 0.3)
      .fromTo(row.querySelector("b"), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.3 }, at + 0.3)
      .fromTo(row.querySelector(".ok"), { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(3)" }, at + 0.34);
  });
  const score = { v: 0 };
  tl.fromTo(".dna .rf", { strokeDashoffset: 100 }, { strokeDashoffset: 8, duration: 0.7, ease: "power2.out" }, t1 + 2.3)
    .fromTo(score, { v: 0 }, { v: 92, duration: 0.7, ease: "power2.out", onUpdate: () => { sn.textContent = Math.round(score.v); } }, t1 + 2.3);

  // 02 · Ideas: the card folds into a chip that stays in the corner; four sources feed Idea Labs; ideas come out
  tl.to(".dna", { ...onto(one(".dna"), one(".me")), scale: 0.15, autoAlpha: 0, duration: 0.45, ease: "power3.in" }, t2)
    .fromTo(".me", { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, t2 + 0.32)
    .fromTo(".src", { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.07 }, t2 + 0.35)
    .fromTo(".hub", { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.8)" }, t2 + 0.45)
    .fromTo(".wires", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, t2 + 0.5)
    .fromTo(".wires .wb", { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.45, ease: "power2.inOut", stagger: 0.05 }, t2 + 0.5)
    .fromTo(".am", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3 }, t2 + 0.75)
    .fromTo(".hub .pulse", { scale: 1, opacity: 0.55 }, { scale: 1.9, opacity: 0, duration: 0.8, ease: "power2.out", repeat: 2, immediateRender: false }, t2 + 1.1);
  // a short dash runs down each wire, like a signal. Dash lengths are in hundredths of the path:
  // GSAP rounds stroke offsets to whole pixels, so a 0–1 scale would snap instead of move.
  const flow = q(".wires .wf");
  flow.slice(0, 4).forEach((p, i) => tl.fromTo(p, { strokeDashoffset: 8 },
    { strokeDashoffset: -100, duration: 0.6, ease: "power1.inOut", repeat: 2, immediateRender: false }, t2 + 0.85 + i * 0.1));
  q(".idea").forEach((c, k) => {
    const at = t2 + 1.35 + k * 0.35;
    tl.fromTo(flow[4 + k], { strokeDashoffset: 8 }, { strokeDashoffset: -100, duration: 0.35, ease: "power1.in", immediateRender: false }, at - 0.3)
      .fromTo(c, { autoAlpha: 0, x: -36, scale: 0.7 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, at);
  });
  tl.to(".idea.i0", { borderColor: "#0A66C2", boxShadow: "0 22px 44px -22px rgba(10,102,194,.6)", scale: 1.04, duration: 0.3 }, t2 + 2.6)
    .fromTo(".idea.i0 .pick", { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(3)" }, t2 + 2.6)
    .to(".idea.i1, .idea.i2", { opacity: 0.35, duration: 0.3 }, t2 + 2.6);

  // 03 · Write: the picked idea opens into the draft; the founder's voice flows in; the draft types itself
  const post = one(".post");
  tl.to(".src, .hub, .am, .wires, .idea.i1, .idea.i2", { autoAlpha: 0, duration: 0.3, ease: "power2.in" }, t3)
    .to(".idea.i0", { ...onto(one(".idea.i0"), one(".post .hook")), scale: 1.25, autoAlpha: 0, duration: 0.42, ease: "power2.in" }, t3 + 0.05)
    .fromTo(post, { autoAlpha: 0, scale: 0.72, y: 18 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.55, ease: "expo.out" }, t3 + 0.3)
    .fromTo(".vc", { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: "back.out(2)", stagger: 0.1 }, t3 + 0.7);
  const typed = { n: 0 };
  tl.fromTo(typed, { n: 0 }, { n: BODY.length, duration: 1.5, ease: "none", onUpdate: () => { body.textContent = BODY.slice(0, Math.round(typed.n)); } }, t3 + 0.75);
  q(".vc").forEach((v, i) => {
    const at = t3 + 1.25 + i * 0.14;
    tl.to(v, { ...onto(v, post), scale: 0.35, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, at)
      .fromTo(".post .glow", { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 1.04, duration: 0.5, ease: "power2.out", immediateRender: false }, at + 0.38);
  });
  tl.fromTo(".you", { autoAlpha: 0, scale: 0.5, rotate: -8 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.4, ease: "back.out(2.5)" }, t3 + 2.4);

  // 04 · Library: the draft steps aside; saved posts drop in; a search finds the hooks; one is modelled
  tl.to(".you", { autoAlpha: 0, duration: 0.2 }, t4)
    .to(post, { x: -138, scale: 0.56, duration: 0.6, ease: "power3.inOut" }, t4)
    .fromTo(".lib", { autoAlpha: 0, x: 44 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: "expo.out" }, t4 + 0.15)
    .fromTo(".lt", { autoAlpha: 0, y: -22, scale: 0.85 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.32, ease: "back.out(2)", stagger: 0.09 }, t4 + 0.4)
    .fromTo(".lt .bm", { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(3)", stagger: 0.09 }, t4 + 0.52)
    .fromTo(".caret", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "steps(1)", repeat: 9, yoyo: true, immediateRender: false }, t4 + 0.5);
  const sq = { n: 0 };
  tl.fromTo(sq, { n: 0 }, { n: SEARCH.length, duration: 0.7, ease: "none", onUpdate: () => { lq.textContent = SEARCH.slice(0, Math.round(sq.n)); } }, t4 + 1.0)
    .to(".lt:not(.hit)", { opacity: 0.3, duration: 0.3 }, t4 + 1.75)
    .to(".lt.hit", { borderColor: "#0A66C2", backgroundColor: "#F2F8FE", duration: 0.3 }, t4 + 1.75)
    .fromTo(".model", { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.28, ease: "back.out(2.2)" }, t4 + 2.05);
  const [px, py] = ctr(post);
  tl.to(".model", { ...onto(one(".model"), [px - 138, py]), scale: 0.5, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, t4 + 2.45)
    .fromTo(".post .glow", { opacity: 0.8, scale: 1 }, { opacity: 0, scale: 1.05, duration: 0.55, ease: "power2.out", immediateRender: false }, t4 + 2.88);

  // 05 · Visible: the post goes live, a comment comes in, a suggested reply is sent
  tl.to(".lib", { autoAlpha: 0, x: 44, duration: 0.35, ease: "power2.in" }, t5)
    .to(post, { x: -40, y: -46, scale: 0.86, duration: 0.6, ease: "power3.inOut" }, t5)
    .to(".post .draft", { autoAlpha: 0, y: -8, duration: 0.2 }, t5 + 0.45)
    .fromTo(".post .live", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.25 }, t5 + 0.5)
    .to(".post .sd", { backgroundColor: "#12A15A", duration: 0.2 }, t5 + 0.5)
    .fromTo(".post .pf", { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.3 }, t5 + 0.6);
  const rc = { r: 0, c: 0 };
  tl.fromTo(rc, { r: 0, c: 0 }, { r: 148, c: 23, duration: 1.6, ease: "power2.out",
    onUpdate: () => { rn.textContent = Math.round(rc.r); cn.textContent = Math.round(rc.c); } }, t5 + 0.65)
    .fromTo(".bell", { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "back.out(2)" }, t5 + 0.9)
    .fromTo(".cm", { autoAlpha: 0, y: 22, scale: 0.95 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45 }, t5 + 1.15)
    .fromTo(".rp", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.45 }, t5 + 1.75)
    .to(".rp .send", { keyframes: [{ scale: 0.9, duration: 0.08 }, { scale: 1, duration: 0.3, ease: "back.out(3)" }] }, t5 + 2.65)
    .fromTo(".rp .sent", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, t5 + 2.72);

  // 06 · Compound: the post shrinks into one day of many, the curve bends up, inbound messages arrive
  tl.to(".cm, .rp, .bell, .me", { autoAlpha: 0, duration: 0.3, ease: "power2.in" }, t6)
    .to(post, { ...onto(post, one(".wk i")), scale: 0.06, autoAlpha: 0, duration: 0.6, ease: "power3.in" }, t6 + 0.08)
    .fromTo(".wk", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, t6 + 0.3)
    .fromTo(".wk i", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.28, ease: "back.out(2)", stagger: 0.022 }, t6 + 0.55)
    .fromTo(".curve", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, t6 + 0.95)
    .fromTo(".curve", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power1.inOut" }, t6 + 0.95)
    .fromTo(".ib", { autoAlpha: 0, y: 12, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(2)", stagger: 0.32 }, t6 + 1.45)
    .fromTo(".curve .tp", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(3)" }, t6 + 2.4)
    // everything leaves before the loop starts over, so the restart is an empty stage, not a cut
    .to(".wk, .curve, .ib", { autoAlpha: 0, duration: 0.35, ease: "power2.in" }, t6 + 3.2)
    .set({}, {}, 6 * STEP);
  return tl;
}

export function HowItWorksMotion() {
  const rootRef = useRef(null), stageRef = useRef(null), cvRef = useRef(null), tlRef = useRef(null);
  const activeRef = useRef(0), userPaused = useRef(false), inView = useRef(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = rootRef.current, stage = stageRef.current, cv = cvRef.current;
    const fit = () => cv.style.setProperty("--k", String(stage.clientWidth / W));
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    fit();

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // the step list follows the playhead: which step is on, and how far through it we are
    const sync = () => {
      const tl = tlRef.current;
      if (!tl) return;
      const t = tl.time(), k = Math.min(5, Math.floor(t / STEP));
      root.style.setProperty("--p", Math.min(1, (t - k * STEP) / STEP).toFixed(3));
      if (k !== activeRef.current) { activeRef.current = k; setActive(k); }
    };

    // positions are measured from the laid-out text, so build once the fonts are in
    let ctx, io, dead = false;
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      if (dead) return;
      ctx = gsap.context(() => { tlRef.current = build(cv, sync); }, cv);
      const tl = tlRef.current;
      // reduced motion: no autoplay; the first step waits, settled, and the button offers to play
      if (reduce) { userPaused.current = true; setPaused(true); tl.seek(SETTLE, false); }
      io = new IntersectionObserver(([e]) => {
        inView.current = e.isIntersecting;
        if (e.isIntersecting && !userPaused.current) tl.play();
        else tl.pause();
      }, { threshold: 0.35 });
      io.observe(stage);
    });

    return () => {
      dead = true;
      ro.disconnect();
      io?.disconnect();
      ctx?.revert();
      tlRef.current = null;
    };
  }, []);

  // paused (by the button, or by reduced motion), a step shows its settled frame; playing, it starts from its top
  const go = (k) => {
    const tl = tlRef.current;
    if (!tl) return;
    if (userPaused.current) tl.seek(k * STEP + SETTLE, false);
    else { tl.seek(k * STEP, false); if (inView.current) tl.play(); }
  };
  const toggle = () => {
    const tl = tlRef.current;
    if (!tl) return;
    const stop = !userPaused.current;
    userPaused.current = stop;
    setPaused(stop);
    if (stop) tl.pause();
    else if (inView.current) tl.play();
  };
  const state = (i) => (i === active ? "on" : i < active ? "done" : "");

  return (
    <section id="how-it-works" ref={rootRef} className={`${s.root} scroll-mt-24 lg:scroll-mt-32`} data-motion="off">
      <div className="wrap">
        <SectionHead center eyebrow={HOW.eyebrow} title={<>{HOW.title} <Accent>{HOW.titleAccent}</Accent></>} sub={HOW.sub} />

        <div className="grid">
          <div className="side">
            <div className="segs">
              {HOW.steps.map((st, i) => (
                <button key={st.title} type="button" tabIndex={-1} aria-hidden="true" className={state(i)} onClick={() => go(i)}><i /></button>
              ))}
            </div>
            <ol className="rail">
              {HOW.steps.map((st, i) => (
                <li key={st.title} className={state(i)}>
                  <button type="button" onClick={() => go(i)} aria-current={i === active ? "step" : undefined}>
                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="tx">
                      <b>{st.title}</b>
                      <span className="dd"><span><span className="d">{st.desc}</span></span></span>
                    </span>
                  </button>
                  <i className="bar" />
                </li>
              ))}
            </ol>
          </div>

          <div className="stage" ref={stageRef}>
            <div className="cv" ref={cvRef} aria-hidden="true">
              <svg className="wires" viewBox="0 0 520 520">
                {WIRES.map((d, i) => (
                  <g key={i}><path className="wb" d={d} pathLength={100} /><path className="wf" d={d} pathLength={100} /></g>
                ))}
              </svg>

              {/* 01 · User DNA */}
              <div className="dna">
                <div className="dh">
                  <span className="av">AM</span>
                  <span className="who"><b>Aarav Mehta</b><small>Founder, Fieldwork</small></span>
                  <svg className="hx" viewBox="0 0 72 34">
                    {helixAt(0).map((h, i) => <line key={i} x1={h.x} x2={h.x} y1={h.ya} y2={h.yb} />)}
                    {helixAt(0).flatMap((h, i) => [
                      <circle key={"a" + i} cx={h.x} cy={h.ya} r={h.ra} />,
                      <circle key={"b" + i} cx={h.x} cy={h.yb} r={h.rb} />,
                    ])}
                  </svg>
                </div>
                {DNA.map(([k, v]) => (
                  <div className="row" key={k}><small>{k}</small><span className="sk" /><b>{v}</b><i className="ok"><Icon d="check" z={12} w={3} /></i></div>
                ))}
                <div className="score">
                  <svg viewBox="0 0 36 36"><circle className="rt" cx="18" cy="18" r="15" /><circle className="rf" cx="18" cy="18" r="15" pathLength={100} /></svg>
                  <span>DNA score</span><b className="sn">92</b>
                </div>
              </div>
              {QS.map((t, i) => <span key={t} className={`qq q${i}`}><Icon d="q" />{t}</span>)}
              <div className="me"><span className="av sm">AM</span>Your DNA<span className="mx"><Icon d="dna" z={14} /></span></div>

              {/* 02 · Ideas */}
              {SRC.map(([ic, label], i) => (
                <div key={label} className={`src sr${i}`}><span className="dot"><Icon d={ic} z={20} /></span><small>{label}</small></div>
              ))}
              <div className="hub"><i className="pulse" /><span className="hc"><Icon d="bulb" z={34} w={1.8} /></span><small>Idea Labs</small></div>
              <span className="am"><Icon d="sun" z={13} />Every morning</span>
              {IDEAS.map(([ic, src, t], i) => (
                <div key={t} className={`idea i${i}`}><small><Icon d={ic} z={11} w={2.4} />{src}</small><b>{t}</b><i className="pick"><Icon d="check" z={12} w={3} /></i></div>
              ))}

              {/* 03 · Write: the post the rest of the loop follows */}
              <article className="post">
                <i className="glow" />
                <div className="ph">
                  <span className="av">AM</span>
                  <span className="who"><b>Aarav Mehta</b><small>Founder, Fieldwork</small></span>
                  <span className="st"><i className="sd" /><em className="draft">Draft</em><em className="live">Posted</em></span>
                </div>
                <p className="hook">{HOOK}</p>
                <p className="body">{BODY}</p>
                <div className="pf">
                  <span className="rx"><b className="r1"><Icon d="thumb" z={11} w={2.2} /></b><b className="r2"><Icon d="heart" z={11} w={2.2} /></b><em className="rn">148</em></span>
                  <span><em className="cn">23</em> comments</span>
                </div>
              </article>
              {VOICE.map((t, i) => <span key={t} className={`vc v${i}`}>{t}</span>)}
              <span className="you"><b><Icon d="mic" z={15} /></b>Sounds like you</span>

              {/* 04 · Swipe library */}
              <div className="lib">
                <div className="lh"><span className="lbi"><Icon d="bookmark" z={14} /></span><b>Swipe file</b><small>128 saved</small></div>
                <div className="ls"><Icon d="search" z={14} /><span className="lq">{SEARCH}</span><i className="caret" /></div>
                <div className="lg">
                  {TILES.map(([tag, hit], i) => (
                    <div key={i} className={hit ? "lt hit" : "lt"}><span className="la" /><i /><i /><i /><em>{tag}</em><b className="bm"><Icon d="bookmark" z={10} w={2.4} /></b></div>
                  ))}
                </div>
              </div>
              <span className="model"><Icon d="blocks" z={13} />Model this hook</span>

              {/* 05 · Stay visible */}
              <span className="bell"><b><Icon d="comment" z={12} w={2.4} /></b>New comment</span>
              <div className="cm"><span className="av sm pr">PS</span><p><b>Priya Shah</b>This is exactly what our customers needed.</p></div>
              <div className="rp">
                <small><Icon d="spark" z={11} w={2.4} />Suggested reply</small>
                <p>Thanks Priya! What did your team change first?</p>
                <span className="send">Send<span className="sent"><Icon d="check" z={12} w={3} />Sent</span></span>
              </div>

              {/* 06 · Authority compounds */}
              <div className="wk">{SHADE.map((o, i) => <i key={i} style={{ "--o": o }} />)}</div>
              <svg className="curve" viewBox="0 0 440 200">
                <defs>
                  <linearGradient id="hiwm-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#0A66C2" stopOpacity="0.22" /><stop offset="1" stopColor="#0A66C2" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="base" d="M0 199H440" />
                <path d={CURVE + "L440 200L0 200Z"} fill="url(#hiwm-fill)" />
                <path className="cl" d={CURVE} />
                <circle className="tp" cx="440" cy="14" r="6" />
              </svg>
              {INBOUND.map(([ic, t], i) => <span key={t} className={`ib b${i}`}><b><Icon d={ic} z={12} w={2.4} /></b>{t}</span>)}
            </div>

            <button type="button" className="pp" onClick={toggle} aria-label={paused ? "Play the animation" : "Pause the animation"}>
              {paused
                ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
                : <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>}
            </button>
          </div>
        </div>

        <div className="cta">
          <button type="button" onClick={() => startFreeTrial("HowItWorks", HOW.cta)}>
            {HOW.cta}
            <Icon d="arrow" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default HowItWorksMotion;
