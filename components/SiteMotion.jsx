"use client";

// Site-wide scroll motion, for every page, from one place (mounted once in app/layout.jsx).
//
//   - smooth, inertial scrolling (Lenis, shared with FeaturesMotion: lib/smoothScroll.js)
//   - a scroll-progress hairline at the top of the window (Framer Motion)
//   - section headings rise behind a mask that wipes down them; their eyebrow and subtitle follow
//   - grids of cards stagger in as they arrive
//   - large images open with a wipe
//   - decorative glows drift slower than the page; [data-scroll-out] eases back as it leaves
//
// The UX rules it keeps:
//   - Nothing that is on screen when the page loads is touched: no flash of hidden content.
//   - Everything runs once; nothing re-hides when you scroll back up.
//   - Reading and doing areas stay still: blog articles (.blog-v2), forms, nav, footer, and
//     anything under [data-motion="off"] (sections that own their motion, like the pinned tours).
//   - Elements whose transform or opacity is already owned by Framer Motion are left alone.
//   - prefers-reduced-motion gets none of it, and no-JS visitors see the page as authored,
//     because content is only hidden by the script that will reveal it.

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { acquireLenis, releaseLenis } from "@/lib/smoothScroll";

const SKIP = 'nav, header, footer, form, dialog, [role="dialog"], .blog-v2, [data-motion="off"], [data-lenis-prevent]';
const EASE = "expo.out";

function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{
        position: "fixed", top: 0, left: 0, right: 0, height: 2, zIndex: 9990,
        background: "#0A66C2", transformOrigin: "0 50%", scaleX, pointerEvents: "none",
      }}
    />
  );
}

export default function SiteMotion() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  // smooth scrolling lives as long as the site does
  useEffect(() => {
    if (reduce) return;
    acquireLenis();
    return releaseLenis;
  }, [reduce]);

  // Every pin and trigger measures the page once. When anything above it changes height later
  // (a lazy image, a section that sizes itself on first view, a font swap), they all go stale and
  // a pinned section locks hundreds of pixels early. Re-measure whenever the page height changes.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const height = () => document.scrollingElement.scrollHeight;
    let last = height(), t = 0;
    const ro = new ResizeObserver(() => {
      const h = height();
      if (Math.abs(h - last) < 2) return;
      last = h;
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    // body can be a fixed-height shell; watch what is inside it
    for (const el of [document.body, ...document.body.children]) ro.observe(el);
    document.querySelectorAll("main, main > *, main > * > *").forEach((el) => ro.observe(el));
    return () => { ro.disconnect(); clearTimeout(t); };
  }, [pathname]);

  useEffect(() => {
    if (reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    let ctx = null;
    let cancelled = false;

    const setup = () => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const vh = innerHeight;
        const usable = (el) => !el.closest(SKIP) && el.offsetParent !== null;
        const owned = (el) => el.style.transform || el.style.opacity;
        const later = (el) => el.getBoundingClientRect().top > vh * 0.9;
        const once = (trigger, start = "top 86%") => ({ trigger, start, once: true });
        // a CSS transition on transform/opacity would drag behind every GSAP frame: park it
        const park = (els) => els.map((e) => { const t = e.style.transition; e.style.transition = "none"; return () => { e.style.transition = t; }; });
        const claimed = new Set();

        // 1. Headings rise behind a mask that wipes down them. Deliberately not SplitText: its
        //    revert() rewrites innerHTML, which swaps out nodes React and Framer Motion still hold
        //    (it broke RevealWords). Only the heading's own clip-path and transform are touched.
        document.querySelectorAll("h2").forEach((h) => {
          if (!usable(h) || owned(h) || !later(h)) return;
          claimed.add(h);
          const near = [h.previousElementSibling, h.nextElementSibling].filter((e) =>
            e && usable(e) && !owned(e) && !/^H[1-3]$/.test(e.tagName) && e.textContent.length < 420 && !e.querySelector("img, video, canvas, svg"));
          near.forEach((e) => claimed.add(e));
          gsap.set(near, { opacity: 0, y: 18 });
          gsap.timeline({ scrollTrigger: once(h) })
            .fromTo(h, { clipPath: "inset(0% 0% 100% 0%)", y: 48 },
              { clipPath: "inset(-10% -5% -25% -5%)", y: 0, duration: 1.15, ease: EASE, clearProps: "clipPath,transform" })
            .to(near, { opacity: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.06, clearProps: "opacity,transform" }, 0.15);
        });

        // 2. Grids of cards: stagger in, then give the transform back to the cards' own hover.
        const grids = [...document.querySelectorAll("section div, section ul, section ol, main div, main ul")]
          .filter((g) => g.children.length > 1 && getComputedStyle(g).display === "grid");
        grids.forEach((g) => {
          if (!usable(g) || !later(g) || [...claimed].some((c) => c.contains(g) || g.contains(c))) return;
          const items = [...g.children].filter((c) => usable(c) && !owned(c) && c.offsetHeight > 0);
          if (items.length < 2) return;
          claimed.add(g);
          gsap.set(items, { opacity: 0, y: 44 });
          let restore = [];
          gsap.to(items, {
            opacity: 1, y: 0, duration: 1, ease: EASE, stagger: { each: 0.07, from: "start" },
            scrollTrigger: once(g),
            onStart: () => { restore = park(items); },
            onComplete: () => { gsap.set(items, { clearProps: "opacity,transform" }); restore.forEach((r) => r()); },
          });
        });

        // 3. Large images and videos: a wipe from the bottom with a slight settle.
        document.querySelectorAll("section img, section video, main img").forEach((m) => {
          if (!usable(m) || owned(m) || !later(m) || m.getBoundingClientRect().width < 260) return;
          if ([...claimed].some((c) => c.contains(m))) return;
          gsap.fromTo(m, { clipPath: "inset(0% 0% 100% 0%)", scale: 1.06 },
            { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.2, ease: "expo.inOut",
              scrollTrigger: once(m, "top 90%"), clearProps: "clipPath,transform" });
        });

        // 4. Decorative glows drift slower than the page.
        document.querySelectorAll('[aria-hidden] > div, [aria-hidden="true"] > div').forEach((d, i) => {
          if (d.closest(SKIP) || !d.style.background?.includes("radial-gradient") || d.style.position !== "absolute") return;
          gsap.to(d, {
            y: i % 2 ? -90 : 90, ease: "none",
            scrollTrigger: { trigger: d.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        });

        // 5. The hero eases back as the reader moves past it.
        document.querySelectorAll("[data-scroll-out]").forEach((el) => {
          gsap.to(el, {
            y: -70, opacity: 0.25, ease: "none",
            scrollTrigger: { trigger: el.closest("section") || el, start: "top top", end: "bottom top", scrub: 0.4 },
          });
        });
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    // let the new page commit and its own pinned sections register first
    const fonts = document.fonts?.ready ?? Promise.resolve();
    let raf = 0;
    fonts.then(() => { raf = requestAnimationFrame(() => requestAnimationFrame(setup)); });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, [pathname, reduce]);

  return reduce ? null : <ProgressBar />;
}
