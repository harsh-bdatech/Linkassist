import { useSyncExternalStore } from "react";
import { INTRO_CLASS } from "@/lib/introBoot";

// Where the first-visit intro is, shared by IntroLoader (which runs it) and HeroV2 (which waits for it):
//   "cover" - the loader is over the page · "lift" - it is lifting, the hero enters
//   "done"  - finished this visit · "off" - no intro this visit · "ssr" - server render / hydration
let state = null;
const subs = new Set();

export const introState = () =>
  state ?? (state = document.documentElement.classList.contains(INTRO_CLASS) ? "cover" : "off");

export const setIntro = (next) => {
  if (state === next) return;
  state = next;
  subs.forEach((f) => f());
};

const subscribe = (f) => {
  subs.add(f);
  return () => subs.delete(f);
};

export const useIntro = () => useSyncExternalStore(subscribe, introState, () => "ssr");
