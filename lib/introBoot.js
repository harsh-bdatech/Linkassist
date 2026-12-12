// The home-page intro (components/landingpage/IntroLoader.jsx) is switched on here, before first
// paint, so a visitor without JavaScript never gets it. Pure constants: app/layout.jsx (a server
// component) inlines INTRO_BOOT as the first thing in <body>.

export const INTRO_CLASS = "la-intro";

// Home page only, on every load, never with reduced motion, for crawlers, or for a visitor arriving
// at a section (/#features, or the nav from another page) - they came for that section.
// ?intro=<anything> forces it, for testing. If the page's JS never takes over (a failed bundle),
// the class comes off after 12s so the page is never locked behind the loader.
export const INTRO_BOOT = `(function(){try{var d=document.documentElement,f=/[?&]intro=/.test(location.search);
if(location.pathname!=="/")return;
if(!f&&(location.hash||sessionStorage.getItem("scrollToSection")))return;
if(!f&&(matchMedia("(prefers-reduced-motion: reduce)").matches||/bot|crawl|spider|slurp/i.test(navigator.userAgent)))return;
d.classList.add("${INTRO_CLASS}");
setTimeout(function(){if(!window.__laIntroLive)d.classList.remove("${INTRO_CLASS}")},12000)}catch(e){}})();`;
