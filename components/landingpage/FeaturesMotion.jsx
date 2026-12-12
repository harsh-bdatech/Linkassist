"use client";

/* eslint-disable @next/next/no-img-element -- the window's screenshot layers are cropped with a
   calc() width and stacked absolutely; next/image's wrapper and sizing fight both. */

/**
 * Features, told in motion instead of a 12-card grid.
 *
 *   1. Arrive   headline words rise; feature tiles enter at their own depth and speed
 *   2. Scatter  pinned; tiles drift apart, near ones fast, far ones slow and soft
 *   3. Gather   tiles pull to the centre, the headline lifts, the app window opens
 *   4. Settle   each tile lands on its sidebar item, top to bottom
 *   5. Tour     still pinned: each scroll moves the window to the next part of the app,
 *               and Lenis snaps between them so a small flick always lands on a whole screen
 *
 * Copy (names, tags, headline, payoff) comes from FEATURES in lib/landingCopy.js.
 * Sidebar labels mirror the real app's sidebar (linkedin-autopilot) and read as product UI.
 * Reduced motion, and the first paint before the script runs, show the settled window with no pin.
 * Prototype this was built from: prototypes/features-motion.html.
 */

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { acquireLenis, releaseLenis } from "@/lib/smoothScroll";
import { Accent } from "./Tokens";
import { FEATURES, HERO } from "@/lib/landingCopy";
import { startFreeTrial } from "@/lib/landingCta";
import s from "./FeaturesMotion.module.css";

const P = "/assets/product/";

const I = {
  chat: "M4 5h16v11H8l-4 4z",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  pen: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  dna: "M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21c0-4 3.6-7 8-7s8 3 8 7",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  cal: "M4 6h16v14H4zM4 10h16M9 3v4M15 3v4",
  send: "M4 12l16-8-6 16-3-7z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  flame: "M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3 1-5 1-8z",
  dash: "M4 4h16v16H4zM4 14l4-4 4 3 8-7",
  ext: "M4 7h4V4h8v3h4v13H4zM9 13h6",
  plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
  rocket: "M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 4-8 11-9-1 7-5 10-9 11zM15 9.01V9",
  home: "M3 11l9-7 9 7v9h-6v-6H9v6H3z",
  bars: "M5 20V10M10 20V5M15 20v-8M20 20H3",
  bot: "M5 9h14v10H5zM12 5v4M9 14h.01M15 14h.01M3 13v3M21 13v3",
  fp: "M12 11v4M8 9a4 4 0 0 1 8 0v5M5 12a7 7 0 0 1 14 0v3M9 18c1-1 1-2 1-4",
  blocks: "M4 13h7v7H4zM13 13h7v7h-7zM4 4h7v7H4zM15 3l5 5-5 5-5-5z",
  right: "M9 6l6 6-6 6",
  updown: "M8 9l4-4 4 4M8 15l4 4 4-4",
  arrow: "M5 12h14M13 6l6 6-6 6",
};
const Icon = ({ d, z = 18, w = 1.75 }) => (
  <svg width={z} height={z} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={I[d]} /></svg>
);

// The real app sidebar, top to bottom. shot = screenshot, c = px where that screenshot's own sidebar ends.
const NAV = [
  { k: "write", label: "Write Post", ic: "pen", shot: "post-writer.jpg", c: 284, kind: "write" },
  { k: "start", label: "Get Started", ic: "rocket", end: "4/5" },
  { k: "dashboard", label: "Dashboard", ic: "home", shot: "dashboard.jpg", c: 284 },
  { k: "analytics", label: "Analytics", ic: "bars", shot: "analytics.jpg", c: 284 },
  { k: "consistency", label: "Consistency", ic: "flame", shot: "consistency.jpg", c: 284 },
  { k: "ideas", label: "Idea Labs", ic: "bulb", shot: "idea-labs.jpg", c: 284 },
  { k: "posts", label: "All Posts", ic: "cal", shot: "all-posts.jpg", c: 284 },
  { k: "frameworks", label: "Frameworks", ic: "blocks", shot: "frameworks.jpg", c: 284 },
  { k: "dna", label: "User DNA", ic: "fp", shot: "user-dna.jpg", c: 256 },
  { k: "copilot", label: "Copilot", ic: "bot", shot: "copilot.jpg", c: 284, end: "right" },
  { k: "user", label: "LinkAssist User", kind: "user" },
];
const NAV_ORDER = Object.fromEntries(NAV.map((n, i) => [n.k, i]));
// How it works (the section above) walks through User DNA, Idea Labs, Write Post and Frameworks as
// its steps 1-4, so the tour stops only on the rest. Those four stay in the sidebar, shown but not visited.
const SHOWN_IN_HOW = new Set(["write", "ideas", "frameworks", "dna"]);
const TOUR = NAV.filter((n) => n.shot && !SHOWN_IN_HOW.has(n.k)).map((n) => n.k);

// Scene layout per feature, in FEATURES.cards order (matched by name, so a copy reorder can't
// misplace a tile). icon, screenshot, size, left%, top%, depth (0.6 far … 1.4 near), tilt°,
// phone left%, phone top%, the sidebar item it lands on.
const SCENE = {
  "Copilot": ["chat", "copilot.jpg", "lg", 5, 9, 1.3, -4, 4, 5, "copilot"],
  "Idea Labs": ["bulb", "idea-labs.jpg", "lg", 75, 7, 0.9, 3, 56, 3, "ideas"],
  "Post Writer": ["pen", "post-writer.jpg", "lg", 72, 60, 1.2, -3, 56, 67, "write"],
  "User DNA": ["dna", "user-dna.jpg", "sm", 31, 8, 0.6, 2, 6, 24, "dna"],
  "Frameworks and swipe file": ["grid", "frameworks.jpg", "sm", 52, 15, 1.1, -2, 42, 25, "frameworks"],
  "All Posts": ["cal", "all-posts.jpg", "sm", 27, 82, 1.0, 3, 6, 89, "posts"],
  "Campaigns": ["send", "campaign.jpg", "lg", 6, 60, 0.8, 4, 3, 68, "posts"],
  "Analytics": ["chart", "analytics.jpg", "sm", 52, 84, 0.65, -3, 50, 90, "analytics"],
  "Consistency": ["flame", "consistency.jpg", "sm", 85, 42, 1.4, 5, 4, 61, "consistency"],
  "Dashboard": ["dash", "dashboard.jpg", "sm", 2, 42, 1.2, -5, 62, 60, "dashboard"],
  "Chrome extension": ["ext", "extension.jpg", "sm", 79, 88, 0.7, 2, 30, 84, "user"],
  "ChatGPT, Claude, Cursor and Grok": ["plug", "settings-mcp.jpg", "sm", 24, 27, 1.0, -2, 12, 31, "user"],
};
const TILES = FEATURES.cards.filter((c) => SCENE[c.t]).map((c, i) => {
  const [ic, img, size, l, t, d, r, pl, pt, to] = SCENE[c.t];
  return { name: c.t, tag: c.tag, ic, img, size, l, t, d, r, pl, pt, to, i };
});
// Same crops the live cards use (FEATURE_ITEMS in SectionsA.jsx)
const CROP = { "copilot.jpg": ["56% 74%", 1.8], "idea-labs.jpg": ["55% 42%", 1.7], "post-writer.jpg": ["42% 36%", 1.8], "campaign.jpg": ["58% 40%", 1.8] };
// the approved name + tag shown for each tour stop
const stopCopy = (k) => TILES.find((t) => t.to === k);
const pad = (n) => String(n).padStart(2, "0");

const words = (text, extra = "") =>
  text.split(/\s+/).filter(Boolean).map((w, i, a) => (
    <Fragment key={extra + i}>
      <span className={"w " + extra} aria-hidden="true"><span>{w}</span></span>{i < a.length - 1 ? " " : ""}
    </Fragment>
  ));

export default function FeaturesMotion() {
  const root = useRef(null);
  const goTo = useRef(() => {});

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = root.current;
    const $ = (sel) => section.querySelector(sel);
    const stage = $(".stage"), side = $(".side"), cap = $(".cap"), pill = $(".pill");
    const layers = [...section.querySelectorAll(".view .layer")];
    const navEl = (k) => side.querySelector(`[data-k="${k}"]`);
    const pillBox = (el) => ({ x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight });

    /* ---------- the tour's active section ---------- */
    let active = 0, capTl;
    const markActive = (i) => {
      side.querySelectorAll("[data-k]").forEach((b) => b.classList.toggle("on", b.dataset.k === TOUR[i]));
      layers.forEach((l, j) => l.classList.toggle("on", j === i));
    };
    const setActive = (i, instant) => {
      if (i === active) return;
      const dir = i > active ? 1 : -1;
      active = i;
      markActive(i);
      const { name, tag } = stopCopy(TOUR[i]), roll = cap.querySelector(".roll>span");
      const write = () => {
        roll.querySelector("b").textContent = name;
        roll.querySelector("small").textContent = tag;
        cap.querySelector(".cn").textContent = pad(i + 1) + " / " + pad(TOUR.length);
      };
      capTl && capTl.kill();
      if (instant) { write(); return; }
      // the caption rolls in the scroll direction
      capTl = gsap.timeline()
        .to(roll, { yPercent: -100 * dir, opacity: 0, duration: 0.18, ease: "power2.in" })
        .add(write)
        .fromTo(roll, { yPercent: 100 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.32, ease: "power3.out" });
      // phones: keep the active tab in view
      const el = navEl(TOUR[i]);
      if (side.scrollWidth > side.clientWidth) {
        gsap.to(side, { scrollLeft: el.offsetLeft - side.clientWidth / 2 + el.offsetWidth / 2, duration: 0.5, ease: "power2.out" });
      }
    };
    goTo.current = (i) => setActive(i, true);

    /* ---------- geometry ---------- */
    // centre of el inside the stage, ignoring transforms (stable mid-animation)
    const pos = (el) => {
      let x = 0, y = 0;
      for (let e = el; e && e !== stage; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
      return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
    };
    const navFor = (t) => navEl(t.dataset.to);
    // land on the item's icon; on phones the profile row is hidden, so those tiles land on the window itself
    const rowFor = (t) => { const ic = navFor(t).querySelector(".ic"); return ic && ic.offsetParent ? ic : $(".view"); };

    /* ---------- motion ---------- */
    const mm = gsap.matchMedia(section);
    mm.add({
      desktop: "(min-width:768px) and (prefers-reduced-motion:no-preference)",
      phone: "(max-width:767px) and (prefers-reduced-motion:no-preference)",
    }, (ctx) => {
      const { phone, desktop } = ctx.conditions;
      section.classList.remove("still");

      // Smooth, inertial scrolling: the site-wide Lenis (lib/smoothScroll.js), borrowed for the snap.
      const lenis = acquireLenis();

      const tiles = gsap.utils.toArray(".tile", section);
      const tin = tiles.map((t) => t.querySelector(".tin"));
      const ptr = tiles.map((t) => t.querySelector(".ptr"));
      const cards = tiles.map((t) => t.querySelector(".card"));
      const D = (t) => +t.dataset.d;
      // landing order follows the sidebar, top to bottom, so the cascade reads as a list filling in
      const byRow = [...tiles].sort((a, b) => NAV_ORDER[a.dataset.to] - NAV_ORDER[b.dataset.to] || a.dataset.i - b.dataset.i);
      const UNIT = phone ? 560 : 740; // scroll px per timeline unit

      // Depth of field: far tiles are smaller and slightly soft; near ones are larger and crisp.
      ptr.forEach((p, i) => gsap.set(p, { scale: 0.78 + 0.22 * D(tiles[i]) }));
      if (desktop) cards.forEach((c, i) => { if (D(tiles[i]) < 0.8) gsap.set(c, { filter: "blur(1.2px)", opacity: 0.82 }); });

      // Idle float: the scene keeps breathing when the reader stops scrolling.
      cards.forEach((c, i) => gsap.to(c, {
        y: i % 2 ? 7 : -7, rotation: i % 3 ? 0.8 : -0.8,
        duration: 2.4 + (i % 4) * 0.35, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.13,
      }));

      // Pointer parallax on desktop, scaled by depth.
      let onMove;
      if (desktop) {
        const qx = ptr.map((p) => gsap.quickTo(p, "x", { duration: 0.9, ease: "power3" }));
        const qy = ptr.map((p) => gsap.quickTo(p, "y", { duration: 0.9, ease: "power3" }));
        onMove = (e) => {
          const r = stage.getBoundingClientRect(), mx = (e.clientX - r.left) / r.width - 0.5, my = (e.clientY - r.top) / r.height - 0.5;
          tiles.forEach((t, i) => { qx[i](-mx * 26 * D(t)); qy[i](-my * 18 * D(t)); });
        };
        stage.addEventListener("pointermove", onMove);
      }

      // ACT 1 · Arrive: the headline rises word by word, once.
      gsap.from(".title .w>span", { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.06,
        scrollTrigger: { trigger: section, start: "top 65%", once: true } });
      // y only: opacity on the eyebrow belongs to the pinned timeline, which fades it out later
      gsap.from(".eyebrow", { y: 14, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 65%", once: true } });

      // ACT 1 · tiles enter from below, each at its own speed.
      gsap.fromTo(tin,
        { y: (i) => D(tiles[i]) * (phone ? 200 : 260), x: (i) => (i % 2 ? 40 : -40) * D(tiles[i]), rotate: (i) => tiles[i].dataset.r * 2.5 },
        { y: 0, x: 0, rotate: (i) => +tiles[i].dataset.r, ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "top top", scrub: true } });

      // ACTS 2–5 · pinned
      gsap.set(".frame", { opacity: 0, clipPath: "inset(42% 38% 42% 38% round 22px)" });
      gsap.set(".payoff", { opacity: 0, y: 16 });
      gsap.set(".side [data-k]", { opacity: 0.2 });
      gsap.set(".view", { opacity: 0 });

      const cx = () => stage.offsetWidth / 2, cy = () => stage.offsetHeight / 2;
      const navH = () => parseFloat(getComputedStyle(section).getPropertyValue("--fm-nav")) || 0;
      let T0 = 99;
      const SD = 0.6; // tour start (set below) and length of one tour step, in timeline units
      // the headline scales about its centre, then lifts to sit as a title above the window, clear of the site nav
      // laptop-height screens (the CSS's max-height: 879px) settle the title smaller and higher,
      // so the window below it can keep its full width and most of its height
      const short = () => !phone && window.innerHeight < 880;
      const headLift = () => navH() + (phone ? 58 : short() ? 62 : 70) - cy();
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
        trigger: stage, start: "top top", end: () => "+=" + Math.round(tl.duration() * UNIT),
        pin: true, scrub: 1, invalidateOnRefresh: true,
      } });
      // follow the (scrub-smoothed) timeline itself, not scroll events, so the caption and active tab
      // keep up even after the scroll has stopped and the scrub is still catching up
      tl.eventCallback("onUpdate", () => setActive(gsap.utils.clamp(0, TOUR.length - 1, Math.round((tl.time() - T0) / SD))));

      // 2 · Scatter: drift apart, near tiles travel further
      tl.to(tiles, { y: (i, t) => -D(t) * (phone ? 120 : 150), x: (i, t) => (i % 2 ? -1 : 1) * D(t) * (phone ? 14 : 24),
        rotate: (i, t) => -t.dataset.r * 0.6, duration: 1 }, 0)
        .to(".dots", { y: -60, duration: 1 }, 0)
        .to(".hint", { opacity: 0, duration: 0.25 }, 0.1)

      // 3 · Gather: pulled toward the centre, the headline lifts and shrinks to a title
        .to(tiles, { x: (i, t) => (cx() - pos(t).x) * 0.38, y: (i, t) => (cy() - pos(t).y) * 0.38 - D(t) * 40,
          rotate: 0, scale: 0.92, duration: 0.6, ease: "power2.inOut" }, 1)
        .to(".head", { y: headLift, scale: () => (phone ? 0.62 : short() ? 0.42 : 0.5), duration: 0.6, ease: "power2.inOut" }, 1)
        .to(".eyebrow", { opacity: 0, duration: 0.25 }, 1)
        .to(".frame", { opacity: 1, duration: 0.15 }, 1.35)
        .to(".frame", { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 0.55, ease: "power3.inOut" }, 1.35)
        .to(".dots", { opacity: 0.35, duration: 0.5 }, 1.35);

      // 4 · Settle: each tile lands on its row icon, in sidebar order; the row lights as it arrives
      const LAND = 1.8, STEP = phone ? 0.06 : 0.075, FLY = 0.5;
      byRow.forEach((t, k) => {
        const at = LAND + k * STEP, row = navFor(t), ic = row.querySelector(".ic");
        tl.to(t, { x: () => pos(rowFor(t)).x - pos(t).x, y: () => pos(rowFor(t)).y - pos(t).y,
          scale: () => 22 / t.offsetHeight, duration: FLY, ease: "power3.in" }, at)
          .to(t, { opacity: 0, duration: 0.08 }, at + FLY - 0.06)
          .to(row, { opacity: 1, duration: 0.1 }, at + FLY - 0.06)
          .fromTo(ic, { scale: 1.6 }, { scale: 1, duration: 0.25, ease: "back.out(3)" }, at + FLY - 0.06);
      });
      const done = LAND + (byRow.length - 1) * STEP + FLY;
      // items with no feature tile of their own (Get Started) light up with the first landing
      tl.to(".side .static", { opacity: 1, duration: 0.15 }, LAND + FLY)
        .to(".view", { opacity: 1, duration: 0.25 }, done - 0.2)
        .to(".payoff", { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, done);

      // 5 · Tour: still pinned, each step of scroll brings in the next section of the app.
      //    The incoming screen wipes up from the bottom edge while the outgoing one lifts away and fades;
      //    the highlight glides to the new sidebar item over the same beat, so eye and hand agree.
      T0 = done + 0.35;
      gsap.set(layers.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(pill, pillBox(navEl(TOUR[0])));
      tl.addLabel("s0", T0);
      for (let k = 1; k < TOUR.length; k++) {
        const at = T0 + (k - 1) * SD + SD * 0.12, du = SD * 0.82, to = () => pillBox(navEl(TOUR[k]));
        tl.fromTo(layers[k], { clipPath: "inset(100% 0% 0% 0%)", yPercent: 4, scale: 1.035 },
          { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0, scale: 1, duration: du, ease: "power3.inOut" }, at)
          // the outgoing screen stays faintly visible so the window is never blank mid-wipe
          .fromTo(layers[k - 1], { yPercent: 0, scale: 1, opacity: 1 },
            { yPercent: -6, scale: 0.965, opacity: 0.3, duration: du, ease: "power3.inOut", immediateRender: false }, at)
          .to(pill, { x: () => to().x, y: () => to().y, width: () => to().width, height: () => to().height,
            duration: du, ease: "power3.inOut" }, at)
          .addLabel("s" + k, T0 + k * SD);
      }
      tl.to({}, { duration: 0.45 }); // a beat on the last section before the pin releases

      // Snap: when the reader stops inside the tour, Lenis glides to the nearest section,
      // leaning in the direction they were scrolling, so a small flick always lands somewhere whole.
      const st = tl.scrollTrigger;
      const stops = () => TOUR.map((_, k) => st.start + (tl.labels["s" + k] / tl.duration()) * (st.end - st.start));
      const ease = (x) => 1 - Math.pow(1 - x, 4);
      let idle, snapping = false;
      const glide = (y, duration) => {
        snapping = true;
        lenis.scrollTo(y, { duration, easing: ease, onComplete: () => { snapping = false; } });
      };
      const snap = () => {
        if (snapping) return;
        const y = lenis.scroll, P = stops(), dir = lenis.direction || 1, gap = P[1] - P[0];
        if (y < P[0] - gap * 0.6 || y > P[P.length - 1] + 2) return;
        let t;
        if (y <= P[0]) t = dir > 0 ? 0 : -1;
        else {
          const i = P.findIndex((p, j) => y >= p && y < (P[j + 1] ?? Infinity)), f = (y - P[i]) / gap;
          t = Math.min(dir > 0 ? (f > 0.12 ? i + 1 : i) : (f < 0.88 ? i : i + 1), P.length - 1);
        }
        if (t < 0 || Math.abs(P[t] - y) < 2) return;
        glide(P[t], 0.9);
      };
      const offSnap = lenis.on("scroll", () => { clearTimeout(idle); idle = setTimeout(snap, 140); }); // shared Lenis: unsubscribe on cleanup
      // clicking a sidebar item scrolls the story to that section, so the scroll position never lies
      goTo.current = (i) => glide(stops()[i], 1.1);

      // Re-measure whenever the page above changes height. Sections above keep growing after load
      // (images, fonts, reveal animations); with stale positions the pin starts hundreds of px early
      // and the fixed stage covers How it works.
      let lastH = 0, refreshT;
      const ro = new ResizeObserver(() => {
        const h = document.body.scrollHeight;
        if (Math.abs(h - lastH) < 2) return;
        lastH = h;
        clearTimeout(refreshT);
        refreshT = setTimeout(() => ScrollTrigger.refresh(), 120);
      });
      ro.observe(document.body);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        ro.disconnect();
        clearTimeout(refreshT);
        clearTimeout(idle);
        offSnap();
        releaseLenis();
        if (onMove) stage.removeEventListener("pointermove", onMove);
        goTo.current = (i) => setActive(i, true);
        section.classList.add("still");
      };
    });

    return () => { mm.revert(); capTl && capTl.kill(); };
  }, []);

  const first = stopCopy(TOUR[0]);

  return (
    <section id="features" ref={root} className={`${s.root} still`} aria-labelledby="features-title" data-motion="off">
      <div className="stage">
        <div className="dots" aria-hidden="true" />

        <div className="head">
          <div className="eyebrow">{FEATURES.eyebrow}</div>
          <h2 id="features-title" className="title" aria-label={`${FEATURES.title} ${FEATURES.titleAccent}`}>
            {words(FEATURES.title)}{" "}
            <span className="w acc" aria-hidden="true"><span><Accent style={{ fontWeight: 500 }}>{FEATURES.titleAccent}</Accent></span></span>
          </h2>
          <div className="hint" aria-hidden="true"><i />Scroll</div>
        </div>

        <div className="tiles" aria-hidden="true">
          {TILES.map((t) => (
            <div key={t.name} className={`tile ${t.size}${t.d < 0.8 ? " far" : ""}`}
              data-d={t.d} data-r={t.r} data-i={t.i} data-to={t.to}
              style={{ "--l": t.l + "%", "--t": t.t + "%", "--pl": t.pl + "%", "--pt": t.pt + "%" }}>
              <div className="tin"><div className="ptr"><div className="card">
                {t.size === "lg" ? (
                  <>
                    <div className="shot">
                      <img src={P + t.img} alt="" loading="lazy" decoding="async"
                        style={{ objectPosition: CROP[t.img][0], transform: `scale(${CROP[t.img][1]})`, transformOrigin: CROP[t.img][0] }} />
                    </div>
                    <div className="nm">{t.name}<small>{pad(t.i + 1)}</small></div>
                  </>
                ) : (
                  <>
                    <span className="ic"><Icon d={t.ic} /></span>
                    <span className="nm">{t.name}</span>
                  </>
                )}
                <span className="tag">{t.tag}</span>
              </div></div></div>
            </div>
          ))}
        </div>

        <div className="one">
          <div className="frame">
            <nav className="side" aria-label="Parts of the LinkAssist app">
              <i className="pill" aria-hidden="true" />
              <div className="brand">
                <img src="/assets/logo-icon.png" alt="" />
                <span><b>LinkAssist</b><small>Growth</small></span>
              </div>
              {NAV.map((n) => {
                // only tour stops are buttons; the other items are the app's sidebar, shown but not visited
                const stop = TOUR.includes(n.k), on = n.k === TOUR[0] ? " on" : "";
                const go = () => goTo.current(TOUR.indexOf(n.k));
                if (n.kind === "write") {
                  const body = <><span className="ic"><Icon d={n.ic} /></span>{n.label}</>;
                  return stop
                    ? <button key={n.k} type="button" data-k={n.k} className={"write" + on} onClick={go}>{body}</button>
                    : <div key={n.k} data-k={n.k} className="write idle">{body}</div>;
                }
                if (n.kind === "user") return (
                  <div key={n.k} data-k={n.k} className="user">
                    <img className="ic" src="/assets/logo-icon.png" alt="" />
                    <span className="lb">{n.label}</span><Icon d="updown" z={16} />
                  </div>
                );
                const inner = (
                  <>
                    <span className="ic"><Icon d={n.ic} /></span>
                    <span className="lb">{n.label}</span>
                    {n.end && <span className="end">{n.end === "right" ? <Icon d="right" z={16} /> : n.end}</span>}
                  </>
                );
                if (stop) return <button key={n.k} type="button" data-k={n.k} className={"row" + on} onClick={go}>{inner}</button>;
                return <div key={n.k} data-k={n.k} className={"row " + (n.shot ? "idle" : "static")}>{inner}</div>;
              })}
            </nav>
            <div className="main">
              <div className="view">
                {TOUR.map((k, i) => {
                  const n = NAV[NAV_ORDER[k]];
                  return (
                    <img key={k} className={"layer" + (i ? "" : " on")} src={P + n.shot} alt={`${stopCopy(k).name} in LinkAssist`}
                      loading={i < 2 ? "eager" : "lazy"} decoding="async" style={{ "--w": 1600, "--c": n.c }} />
                  );
                })}
                <div className="cap" aria-live="polite">
                  <span className="cn">{pad(1)} / {pad(TOUR.length)}</span>
                  <span className="roll"><span><b>{first.name}</b><small>{first.tag}</small></span></span>
                </div>
              </div>
            </div>
          </div>
          <div className="payoff">
            <p>{FEATURES.sub}</p>
            <button type="button" className="cta" onClick={() => startFreeTrial("Features", HERO.ctaPrimary)}>
              {HERO.ctaPrimary}<Icon d="arrow" z={16} w={2.2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
