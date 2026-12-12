"use client";

// The home-page intro, drawn by hand: a doodled LinkAssist robot and a doodled LinkedIn "in" sit on
// the page; a wobbly cord draws itself out of the robot and plugs into the "in", a scribbled spark
// goes off, the "in" fills with blue marker, and three ticks get scratched in beside it.
// No counter, no button: Esc still skips it.
// Every line is a stroke with pathLength="1", so "drawing" is stroke-dashoffset 1 -> 0. The lines
// boil (a three-frame displacement filter) the way pen drawings do in animation.
//
// Phase A is pure CSS, so the robot and the "in" draw themselves before hydration: the overlay is in the server
// HTML and shows only when the boot script (lib/introBoot.js, first thing in <body>) has put
// .la-intro on <html>. Phase B is a GSAP timeline that starts once the page is ready.
// Testing: ?intro=1 forces it; ?intro=slow | hang | fast fake a slow load, a load that never
// finishes, and no wait; ?intro=hold waits for window.__laIntro.play() (development only), and
// window.__laIntro.tl is the timeline, to pause and seek.

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INTRO } from "@/lib/landingCopy";
import { INTRO_CLASS } from "@/lib/introBoot";
import { useIntro, setIntro } from "./introStore";
import s from "./IntroLoader.module.css";

// One pen stroke. `later` lines wait for the timeline; the rest draw in CSS before hydration.
const L = ({ d, later, i, c, w }) => (
  <path d={d} pathLength="1" data-i={i}
    className={`${s.ln} ${later ? s.later : s.first} ${c || ""}`} style={w ? { strokeWidth: w } : undefined} />
);

function Scene() {
  return (
    <div className={s.scene} data-i="scene">
      <svg viewBox="0 0 660 300" className={s.sketch} aria-hidden="true">
        <defs>
          {[1, 2, 3].map((n) => (
            <filter key={n} id={`la-boil-${n}`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={n * 7} />
              <feDisplacementMap in="SourceGraphic" scale="2.6" />
            </filter>
          ))}
        </defs>

        <g className={s.ink}>
          {/* LinkAssist, the robot */}
          <L d="M121 92 L120 70" />
          <L d="M113 62 C113 54 128 54 128 62 C128 70 113 70 113 62" />
          <L d="M80 114 C78 99 87 93 101 92 L142 91 C157 91 165 100 164 114 L165 160 C165 175 156 183 141 183 L101 184 C86 184 78 175 79 161 Z" />
          <L d="M79 126 L68 127 L67 151 L79 151" />
          <L d="M165 125 L176 125 L177 149 L165 149" />
          <L d="M100 128 C100 122 110 122 110 128 C110 134 100 134 100 128" w={5} />
          <L d="M133 127 C133 121 143 121 143 127 C143 133 133 133 133 127" w={5} />
          <L d="M105 157 Q121 168 138 156" />

          {/* your LinkedIn, the "in" */}
          <L d="M462 95 C462 90 466 88 471 88 L566 87 C572 87 575 91 575 96 L577 203 C577 209 573 212 567 212 L472 213 C466 213 463 209 463 203 Z" />

          {/* the blue marker fill, under the letters */}
          <L later i="fill" c={s.blue} w={15}
            d="M474 102 L492 99 L474 125 L520 98 L474 152 L548 98 L475 180 L563 104 L478 203 L563 136 L506 204 L563 170 L540 204" />

          <L d="M497 120 L498 123" w={6} />
          <L d="M497 140 L497 190" w={5} />
          <L d="M519 190 L519 140 M519 156 C523 140 548 138 550 155 L550 190" w={5} />

          {/* the cord draws out of the robot and plugs in */}
          <L later i="cord" d="M177 137 C222 137 214 214 268 208 C322 202 300 118 352 127 C388 133 382 152 412 152" />
          <g data-i="plug" className={s.plugHead}>
            <L later i="plugLn" d="M412 139 L433 139 C437 139 438 141 438 145 L438 159 C438 163 437 165 433 165 L412 165 Z" />
            <L later i="plugLn" d="M438 146 L463 146 M438 158 L463 158" />
          </g>

          {/* the spark when it connects */}
          {["M446 124 L440 110", "M461 128 L470 117", "M446 181 L440 195", "M462 177 L471 188", "M432 128 L424 120"].map((d) => (
            <L key={d} later i="spark" d={d} c={s.blueInk} />
          ))}

          {/* and the posts go out: three ticks */}
          {["M600 112 L608 121 L625 99", "M600 152 L608 161 L625 139", "M600 192 L608 201 L625 179"].map((d) => (
            <L key={d} later i="tick" d={d} w={4} />
          ))}
        </g>

        <text x="122" y="236" className={s.hand}>{INTRO.assist}</text>
        <text x="519" y="252" className={s.hand}>{INTRO.linkedin}</text>
      </svg>
    </div>
  );
}

export default function IntroLoader() {
  const intro = useIntro();
  const root = useRef(null);
  const api = useRef({});
  const active = intro === "cover" || intro === "lift";

  useEffect(() => {
    if (!active) return;
    const el = root.current;
    const $ = (k) => el.querySelector(`[data-i="${k}"]`);
    const $$ = (k) => [...el.querySelectorAll(`[data-i="${k}"]`)];
    const mode = new URLSearchParams(location.search).get("intro");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tl = null, cancelled = false, finished = false;

    window.__laIntroLive = true;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {}, el);

    const finish = () => {
      if (finished) return;
      finished = true;
      setIntro("done");
      document.documentElement.classList.remove(INTRO_CLASS);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const skip = () => {
      if (finished || cancelled) return;
      tl?.kill();
      setIntro("lift");
      ctx.add(() => gsap.to([$("panel"), $("blue")], { autoAlpha: 0, duration: 0.3, ease: "power2.out", onComplete: finish }));
    };
    api.current.skip = skip;
    const onKey = (e) => e.key === "Escape" && skip();
    addEventListener("keydown", onKey);

    const play = () => {
      if (cancelled) return;
      ctx.add(() => {
        // the CSS counter hands over to GSAP where it stands
        const p0 = parseInt(getComputedStyle(el).getPropertyValue("--la-p"), 10) || 0;
        el.style.animation = "none";
        el.style.setProperty("--la-p", p0);
        const prog = { p: p0 };
        const count = { p: 100, onUpdate: () => el.style.setProperty("--la-p", Math.round(prog.p)) };
        const panel = $("panel"), blue = $("blue");

        const later = [...el.querySelectorAll(`.${s.later}`)];
        const draw = (t, d, at, ease = "power1.inOut", extra = {}) =>
          tl.fromTo(t, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: d, ease, ...extra }, at);

        if (reduce) {
          // no movement: the finished drawing
          gsap.set(later, { strokeDashoffset: 0 });
          gsap.set($$("spark"), { opacity: 0 });
          tl = gsap.timeline({ onComplete: finish })
            .to(prog, { ...count, duration: 0.4 })
            .call(() => setIntro("lift"))
            .to([panel, blue], { autoAlpha: 0, duration: 0.4 });
          return;
        }

        const plug = $("plug");
        tl = gsap.timeline({ onComplete: finish });
        tl.to(prog, { ...count, duration: 1.6, ease: "power1.inOut" }, 0);
        draw($("cord"), 0.6, 0.05, "power1.in");
        tl.set(plug, { x: -16 }, 0.6);
        draw($$("plugLn"), 0.14, 0.62, "none", { stagger: 0.05 });
        // push it home
        tl.to(plug, { x: 0, duration: 0.18, ease: "back.out(3)" }, 0.84)
          .to($("cord"), { x: 4, duration: 0.18, ease: "power2.out" }, 0.84);
        draw($$("spark"), 0.12, 0.98, "power2.out", { stagger: 0.025 });
        tl.to($$("spark"), { opacity: 0, duration: 0.25 }, 1.3);
        draw($("fill"), 0.45, 1.05, "power1.inOut");
        draw($$("tick"), 0.16, 1.45, "power2.out", { stagger: 0.17 });

        const E = 2.15;
        tl.to($("scene"), { y: -20, opacity: 0, duration: 0.35, ease: "power2.in" }, E)
          .fromTo(panel, { clipPath: "inset(0% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 100%)", duration: 0.6, ease: "power3.inOut", immediateRender: false }, E + 0.15)
          .fromTo(blue, { clipPath: "inset(0% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 100%)", duration: 0.6, ease: "power3.inOut", immediateRender: false }, E + 0.23)
          .call(() => setIntro("lift"), null, E + 0.25);
        tl.timeScale(1.45);
      });
    };

    // Wait for the page (fonts + load), let the scene register, never past the cap.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const loaded = document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((r) => addEventListener("load", r, { once: true }));
    let ready = Promise.all([loaded, document.fonts?.ready]);
    if (mode === "slow") ready = ready.then(() => wait(3500));
    if (mode === "hang") ready = new Promise(() => {});
    const CAP = 1800, BEAT = mode === "fast" ? 0 : 350;
    if (process.env.NODE_ENV !== "production") window.__laIntro = { play, skip, get tl() { return tl; } };
    if (mode !== "hold") Promise.race([ready, wait(Math.max(0, CAP - performance.now()))])
      .then(() => wait(Math.max(0, BEAT - performance.now())))
      .then(play);
    const failsafe = mode === "hold" ? 0 : setTimeout(finish, 12000); // nobody is held past this

    return () => {
      cancelled = true;
      clearTimeout(failsafe);
      removeEventListener("keydown", onKey);
      ctx.revert();
    };
  }, [active]);

  if (intro === "off" || intro === "done") return null;

  return (
    <div ref={root} className={s.root} data-lenis-prevent>
      <div data-i="blue" className={s.blue} aria-hidden="true" />
      <div data-i="panel" className={s.panel}>
        <div className={s.stage} aria-hidden="true"><Scene /></div>
        <span role="status" className="sr-only">{INTRO.status}</span>
      </div>
    </div>
  );
}
