"use client";

// One Lenis instance for the whole site, driven by GSAP's ticker so ScrollTrigger stays in sync.
// SiteMotion holds it for every page; FeaturesMotion borrows the same instance for its snapping
// instead of creating a second one (two Lenis instances fight over the same window scroll).
// Reference-counted: it goes away when the last user lets go.

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

let lenis = null;
let users = 0;
let tick = null;

export function acquireLenis() {
  if (!lenis) {
    gsap.registerPlugin(ScrollTrigger);
    // anchors: every in-page #link scrolls smoothly; sections clear the fixed nav with scroll-mt-*
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: { duration: 1.1 } });
    lenis.on("scroll", ScrollTrigger.update);
    tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }
  users += 1;
  return lenis;
}

export function releaseLenis() {
  if (!lenis || --users > 0) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
  tick = null;
}

// Scroll to a section the way a visitor expects: measured now (after every pin has re-measured,
// so a pinned hero above it cannot throw it off), through the shared Lenis when it runs, and
// clear of the fixed nav.
export function scrollToSection(el, { immediate = false } = {}) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.refresh();
  const offset = innerWidth < 768 ? 64 : 84;
  const y = el.getBoundingClientRect().top + scrollY - offset;
  if (lenis) lenis.scrollTo(y, { immediate, duration: 1.1, force: true });
  else scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
}
