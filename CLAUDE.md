<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# CLAUDE.md - linkassist-public

> The public marketing site: **linkassist.ai** (landing, pricing, blog, free tools).
> The product itself lives in `linkedin-autopilot` (app.linkassist.ai) - a **different repo and a different database**.
> Active branch: `landingpage-copy`

This file is primary. There is deliberately no `AGENTS.md`: `next dev` writes its
managed block to whichever of the two files exists, so keeping only this one
means it upserts here instead of re-creating a second file.

---

## Stack

Next.js 16 (App Router) · React 19 · Tailwind v4 · shadcn/ui · Upstash Redis
(tool rate limits) · Blog Desk headless CMS (blog content, SEO, redirects)

```bash
npm run dev      # localhost:3000
npm run build    # always run before claiming a change works
npm run lint
```

---

## The blog comes from Blog Desk - there is no local CMS

Posts, categories, redirects, sitemap, robots, RSS and llms.txt all live in the
Blog Desk CMS (`BLOG_API_URL`, `BLOG_API_KEY`). There is no admin panel, no
Mongo and no NextAuth in this repo any more; editing happens in Blog Desk.

- **`lib/blog.js` is `server-only`.** The bearer key must never reach a browser
  bundle. The view ping goes through `app/api/blog/views/[slug]` for that reason.
- **Never recompute SEO fields.** `canonicalUrl`, `jsonLd`, `ogTags`,
  `twitterCards`, `description`, heading ids, `readingTime` arrive resolved; the
  CMS is the source of truth across every site it serves.
- **FAQs and `answerSummary` must render visibly.** FAQPage schema with no
  matching visible text is a manual-action risk.
- **`/sitemap.xml` is the CMS's sitemap, verbatim.** A marketing page missing
  from it must be added in Blog Desk (custom sitemap URLs), not here.
- **`/robots.txt` falls back instead of failing** - a 5xx robots makes Google
  pause crawling the entire site.
- **`proxy.js` reads redirects from the CMS directly** (it cannot import the
  `server-only` module) and caches them for a minute, failures included.
- **An unset key renders an empty blog, never sample posts.**

---

## The v2 design system

The site was redesigned onto a single light theme. Its vocabulary is
**cream `#F8FBFF` · ink `#0F141A` · LinkedIn blue `#0A66C2`**, generous radii
(16–22px), soft `rgba(15,20,26,0.08)` borders, and inline styles rather than
utility classes.

- **`components/landingpage/Tokens.jsx`** is the source: the `V2` palette, plus
  `<Accent>` - the italic serif word inside a headline. Every headline accent on
  the site renders through that one component; do not re-declare the font stack
  inline.
- **Fonts resolve through CSS variables**, never a literal family name:
  `--font-sans-brand` (Bricolage Grotesque) and `--font-serif-accent`
  (Newsreader), both set by the loader in `app/layout.jsx`. Changing a typeface
  is a one-line edit there. The variables carry `next/font`'s fallback family,
  so `font:` shorthand stays valid. **Do not write a literal font name into a
  `font:` shorthand** - that is how 378 copies of `Geist` ended up across 43
  files.

### Article typography: `@tailwindcss/typography` is NOT installed

`prose` and every `prose-*` class are **inert** in this repo. They resolve to
nothing. The blog post page used them for its entire article body and rendered
at browser defaults for months without anyone noticing.

Article styling lives in `.blog-v2` (`app/globals.css`). If you need typographic
styles elsewhere, extend that or write real CSS - do not reach for `prose`
unless you also install and register the plugin.

### `/tools` has its own scoped palette

`.tools-v2-theme` (applied once in `app/tools/layout.jsx`) remaps the shadcn
tokens - `--background`, `--card`, `--border`, `--primary` … - to the V2 palette
for that subtree only. It is scoped because `globals.css` also serves the blog. The `tv2-*` classes (`tv2-panel`, `tv2-input`, `tv2-btn`,
`tv2-chip`, `tv2-stat`, `tv2-seg`) are the shared primitives.

---

### Landing copy is approved text - edit `lib/landingCopy.js`, not JSX

The landing page runs the founder/SEO team's signed-off copy. It lives in one
module (`HERO`, `PROBLEM`, `COST`, `DIAGNOSIS`, `ALTERNATIVES`, `PRODUCT`,
`HOW`, `FEATURES`, `COMPARE`, `OUTCOMES`, `AUDIENCE`, `TESTIMONIALS`, `FAQ`,
`FINAL_CTA`) so a revision is one edit rather than nine files, and so the
`Chapter 01…07` labels renumber in one place.

Sections read from it; they never hold their own strings. `SectionsE.jsx` holds
the narrative spine (cost, diagnosis, alternatives, product, comparison,
outcomes, audience) and composes `SectionHead` + `FramerScroll` + `FeatureCard`
rather than introducing new card or heading styles.

**The home page is eleven sections**: Hero (pinned for about one screen of scroll while the headline
flips through `HERO.story`; dots on the right edge), Logos, The Real Problem (the eight-step loop as
a ring, `LoopRing`, round "Nothing gets posted"), The Cost (the receipt that prints as it scrolls in),
How it works, Testimonials, Features, Who it's for (`AudienceV2`, the tree), Compare, FAQ, Final CTA.
The December 2026 cut removed every section that restated another's point; Cost and Audience came
back at the founder's request. The Features tour stops only on screens How it works doesn't show
(`SHOWN_IN_HOW` in `FeaturesMotion.jsx`).
`TRIAL_CTA` is the one trial-button label, site-wide. `HERO.description` is the
meta description (`lib/seo.js`) and is not shown on the page.

**Two claims are load-bearing and must not drift back in:**

- ** The trial is Chargebee card-on-file - a new user
  is locked at status `new` until checkout. Say "7-day free trial". The one
  legitimate use is `/tools`, which really is card-free.
- **No unverified performance stats.** "12,000+ founders", "300% reach",
  "10 hrs/week" were removed. Numbers inside a product mock are fine (they
  read as sample data); numbers in a headline are a claim. `/about`, `/blog`
  and `/tools` still carry some - see the note below.

### Home-page intro (`IntroLoader.jsx`)

On every load the home page opens with a short hand-drawn sketch: a doodled LinkAssist robot and a
doodled LinkedIn "in"; a wobbly cord draws out of the robot and plugs into the "in", a spark, a blue
marker scribble fills it, three ticks. Every line is an SVG stroke with `pathLength="1"` (drawing is
`stroke-dashoffset` 1 -> 0), and a three-frame displacement filter makes the lines boil like pen.
Kept deliberately plain (December 2026): one idea, no pointer tricks, no counter or skip button
(Esc still skips). About 1.5s once it starts.

- `lib/introBoot.js` runs inline, first thing in `<body>` (`app/layout.jsx`), and puts `.la-intro`
  on `<html>` only for `/`, no reduced motion, not a bot. Without the class the overlay is
  `display: none`, so no-JS visitors never get it.
- The robot, the "in" and draw in CSS before hydration; the rest is a GSAP timeline
  that starts on fonts + `load` (at least 0.35s in, capped at 1.8s).
  Esc skips.
- `introStore.js` shares the state; `HeroV2` rises in as the loader lifts.
- Test with `?intro=1` (force), `slow`, `hang`, `fast`, and `hold` (dev: `window.__laIntro.play()`,
  then `window.__laIntro.tl` to pause and seek).
- `INTRO` copy in `lib/landingCopy.js` is pending sign-off.
- Lenis, not Locomotive: Locomotive v5 is a wrapper around Lenis, which FeaturesMotion already runs.

### Site-wide motion (`components/SiteMotion.jsx`)

Mounted once in `app/layout.jsx`, it runs on every page:
- smooth scroll (one shared Lenis in `lib/smoothScroll.js`; FeaturesMotion borrows it, never `new Lenis`)
- a scroll-progress hairline
- `h2` mask wipes, with their eyebrow and subtitle following
- grid-children staggers
- image wipes
- parallax on decorative radial glows
- `[data-scroll-out]` on the hero

`ShineButton` is magnetic (Framer Motion springs).
- It never touches what is on screen at load, `nav`/`footer`/forms/`.blog-v2`, anything under
  `[data-motion="off"]` (the pinned tours), or elements whose inline transform/opacity Framer owns.
  Opt a section out with `data-motion="off"`.
- **Never SplitText a React-rendered heading.** Its `revert()` rewrites `innerHTML`, swapping out
  nodes React and Framer still hold (it broke `RevealWords`); headings use a clip-path wipe instead.

## Conventions

- **One source per constant.** `APP_URL` (`lib/redirect.js`) and `BLOG_AUTHOR`
  (`lib/blogAuthor.js`) each had 5 copies of their value before being unified;
  a typo in any copy fails silently and keeps pointing at the old value.
- **`lib/blogAuthor.js` imports nothing on purpose.** A client component reads it;
  keep pure constants out of server-only modules.
- **No sample-data fallbacks on pages that render CMS content.** The blog index
  used to fall back to seven fabricated articles with invented authors and
  engagement numbers, on slugs that 404. A DB outage would have published them
  under the brand and looked healthy. An empty state is the honest failure.
- **Env vars only for values that genuinely differ per environment.** A brand
  constant is a constant; `process.env.X || "default"` fails silently on a typo.

---

## Things that will bite you

1. **Missing `BLOG_API_KEY` fails quietly.** The blog renders empty and only a
   server log warns. Set it in every environment.
2. **Blog data is ISR-cached for 1 minute** (robots/sitemap/feeds for 1 hour);
   a CMS edit takes that long to appear. Never add a `/blog` Cache-Control in
   `next.config.mjs`: CloudFront honours it on top of ISR and held new posts ~45 min.
3. **`prose` classes do nothing** - see above.
4. **CSS `filter` inherits to children.** Put a filter on an isolated layer, never on a
   container that also holds content whose colours must not change.
5. **Spacing is a system, not per-section.** `--sec-y`, `--sec-head-gap` and `--page-bg` in
   `app/globals.css`; sections opt in with `.la-sec`, `SectionHead` carries `.la-head`. Do not
   give a section its own `py-*` or band colour - the page was cluttered by exactly that.
6. **Blog covers are often screenshots that carry their own headline.** Any
   background wash strong enough to see is strong enough to compete with the
   post title. Keep it ~0.16 and blurred.
7. **Never use `content-visibility: auto` on the landing page.** It sized every off-screen
   section as a placeholder until reached, so the page changed height under every pin: the
   Features tour locked over the testimonials and in-page links landed 900px short. Scroll to a
   section with `scrollToSection` (`lib/smoothScroll.js`), never a hand-computed `window.scrollTo`.
8. **Never branch markup on `useReducedMotion()`** (`{!reduce && …}`): it is null on the server,
   so hydration fails (React #418). Render it always and hide it with the `.rm-hide` class.
9. **`app/api/checkout/route.js` uses `APP_ORIGIN`**, a separate env var for the
   same host as `NEXT_PUBLIC_APP_URL`. Server-vs-client boundary; not yet unified.

---

## Known dead code

- `AnalyticsV2` (`SectionsB.jsx`) is exported but **unmounted** - it left the
  landing page with the approved-copy rewrite and has no home until a
  `/features` route exists. Intentionally kept, not dead.
- `FeaturesV2` (`SectionsA.jsx`, the 12-card grid) is exported but **unmounted** -
  `FeaturesMotion.jsx` replaced it on the landing page. Both read `FEATURES` in
  `lib/landingCopy.js` (names, descriptions, tags). Kept as the fallback design.
- `HowItWorksV2` (`HowItWorksV2.jsx`, the pinned six-step scroll with product
  screenshots) is exported but **unmounted** - `HowItWorksMotion.jsx`, a looping
  motion graphic, replaced it. Both read `HOW` in `lib/landingCopy.js`. Kept as
  the fallback design.
- Cut from the home page in December 2026, **unmounted** and kept as fallback
  designs: `BeforeAfterV2` (`SectionsC.jsx`, The Problem),
  `ProductV2` (Meet LinkAssist), `OutcomesV2` and the
  already-unmounted `AlternativesV2` (`SectionsE.jsx`), `SchedulingDemoV2`
  (`SectionsB.jsx`) and `AskAIV2` (`SectionsD.jsx`; its "Still not sure" moment lives on as
  `AskYourAI`, the centrepiece of `FooterV2` on every page). `WorkflowLoopTrack` (`SectionsE.jsx`, the
  8-card loop) is unmounted too: `LoopRing` replaced it. Their copy stays in
  `lib/landingCopy.js`; `lib/seo.js` still reads `PRODUCT` and `AUDIENCE` for
  llms.txt. The home page's `CTAV2` passes `lead: null`; other pages keep the
  paragraph.
- Unverified stats may still live on `/blog` and `/tools`. `/about` was cleared:
  `NumbersStrip` is unmounted and the story/principles copy keeps the old
  figures only as comments.
