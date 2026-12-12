// Structured data, the llms.txt product section and the fallback sitemap, all built from the
// approved copy so search engines, answer engines and the visible page never disagree.
import { SITE_URL } from "./redirect";
import { AUDIENCE, COMPARE, DIAGNOSIS, FAQ, FEATURES, HERO, HOW, PRODUCT } from "./landingCopy";

const APP_ORIGIN = process.env.APP_ORIGIN || "https://app.linkassist.ai";

export const SITE_DESCRIPTION = HERO.description;
export const LINKEDIN_URL = "https://www.linkedin.com/company/107359711/";

// Public marketing pages. Feeds llms.txt and the sitemap fallback; the CMS adds the blog posts.
export const KEY_PAGES = [
  { path: "/", title: "LinkAssist", about: "What LinkAssist is, how it works, who it is for and answers to common questions." },
  { path: "/pricing", title: "Pricing", about: "Plans, prices and the 7-day free trial." },
  { path: "/linkedin-ghostwriter-cost-india", title: "LinkedIn ghostwriter cost in India", about: "What a ghostwriter's fee covers and when an AI tool is enough." },
  { path: "/taplio-alternative", title: "Taplio alternative", about: "How LinkAssist compares with Taplio, with INR billing and GST invoices." },
  { path: "/compare", title: "Taplio vs Supergrow vs AuthoredUp vs LinkAssist", about: "A four-way comparison of LinkedIn tools on features and price." },
  { path: "/mcp", title: "LinkAssist MCP", about: "Write, schedule and publish LinkedIn posts from ChatGPT, Claude, Cursor or Grok." },
  { path: "/ai-linkedin-post-writer", title: "AI LinkedIn post writer", about: "User DNA and Post Writer: LinkedIn posts in your own voice from any source." },
  { path: "/safe-linkedin-ai", title: "Are AI LinkedIn tools safe?", about: "What LinkedIn prohibits and how LinkAssist drafts comments you send yourself." },
  { path: "/enterprise", title: "Enterprise", about: "LinkedIn for founders and CXOs: per-leader voice, one-tap approvals, central billing." },
  { path: "/tools", title: "Free LinkedIn tools", about: "Free tools for LinkedIn profiles, hooks, headlines, summaries and posts." },
  { path: "/tools/linkedin-hook-generator", title: "LinkedIn Hook Generator", about: "Free tool that writes opening lines for LinkedIn posts." },
  { path: "/tools/linkedin-headline-generator", title: "LinkedIn Headline Generator", about: "Free tool that writes LinkedIn profile headlines." },
  { path: "/tools/linkedin-summary-generator", title: "LinkedIn Summary Generator", about: "Free tool that writes the About section of a LinkedIn profile." },
  { path: "/tools/linkedin-profile-optimizer", title: "LinkedIn Profile Optimizer", about: "Free tool that reviews and improves a LinkedIn profile." },
  { path: "/tools/linkedin-post-formatter", title: "LinkedIn Post Formatter", about: "Free tool for bold, italic and list formatting in LinkedIn posts." },
  { path: "/tools/linkedin-post-editor", title: "LinkedIn Post Editor", about: "Free editor with a live preview of how a post looks on LinkedIn." },
  { path: "/tools/linkedin-post-preview", title: "LinkedIn Post Preview", about: "Free tool that shows how a post renders on desktop and mobile." },
  { path: "/blog", title: "Blog", about: "Guides on LinkedIn content, personal branding and inbound growth." },
  { path: "/about", title: "About", about: "Who builds LinkAssist and why." },
  { path: "/book-a-demo", title: "Book a demo", about: "A 20-minute walkthrough with the team." },
  { path: "/contact", title: "Contact", about: "How to reach the team." },
];

/**
 * Per-page metadata. Next merges metadata shallowly, so a page that set only `openGraph.title`
 * would drop the site name and type; every page builds the whole block here instead.
 */
export function pageMeta({ path, title, description, ...rest }) {
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "LinkAssist" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { siteName: "LinkAssist", type: "website", locale: "en_US", title, description, url: path, images },
    twitter: { card: "summary_large_image", title, description, images },
    ...rest,
  };
}

/** Live plans from the app; an empty object when the app is unreachable. */
export async function getPlans() {
  try {
    const res = await fetch(`${APP_ORIGIN}/api/pricing/plans`, { next: { revalidate: 300 } });
    const data = await res.json();
    if (!res.ok || !data.success) return {};
    return Object.fromEntries(data.data.plans.map((plan) => [plan.id, plan]));
  } catch {
    return {};
  }
}

/** Live Growth/Premium prices as display strings; null when the app is unreachable. */
export async function livePrices() {
  const { growth, premium } = await getPlans();
  const fmt = (paise) => (typeof paise === "number" && paise > 0 ? rupees(paise) : null);
  return {
    growth: fmt(growth?.pricing?.monthly),
    growthYearly: fmt(growth?.pricing?.yearly),
    premium: fmt(premium?.pricing?.monthly),
  };
}

export const breadcrumbLd = (path, name) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
  ],
});

// Prices arrive in paise; free and contact-sales plans are not offers.
function paidPlans(plans) {
  return Object.values(plans).filter((p) => typeof p.pricing?.monthly === "number" && p.pricing.monthly > 0);
}

export const rupees = (paise) => `₹${(paise / 100).toLocaleString("en-IN")}`;

/** Serialises JSON-LD for a <script> tag; "<" is escaped so content can't close the tag. */
export function ldJson(...nodes) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}

export const organizationLd = () => ({
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "LinkAssist",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo-icon.png`,
  description: SITE_DESCRIPTION,
  sameAs: [LINKEDIN_URL],
});

export const websiteLd = () => ({
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "LinkAssist",
  publisher: { "@id": `${SITE_URL}/#organization` },
});

export function softwareLd(plans = {}) {
  const offers = paidPlans(plans).map((p) => ({
    "@type": "Offer",
    name: `${p.name} (monthly)`,
    price: (p.pricing.monthly / 100).toFixed(2),
    priceCurrency: "INR",
    url: `${SITE_URL}/pricing`,
  }));
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: "LinkAssist",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    featureList: FEATURES.cards.map((c) => `${c.t}: ${c.d}`),
    ...(offers.length && { offers }),
  };
}

export const faqLdFor = (items) => ({
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

export const faqLd = () => faqLdFor(FAQ);

const page = (path) => `${SITE_URL}${path === "/" ? "" : path}`;
const stripQuotes = (s) => s.replace(/[“”]/g, "\"");

function pricingLines(plans) {
  const paid = paidPlans(plans);
  if (!paid.length) return [`- Plans and prices: ${page("/pricing")}`];
  return [
    ...paid.map((p) => {
      const extra = [p.pricing.quarterly && `${rupees(p.pricing.quarterly)} quarterly`, p.pricing.yearly && `${rupees(p.pricing.yearly)} yearly`]
        .filter(Boolean)
        .join(", ");
      return `- ${p.name}: ${rupees(p.pricing.monthly)} per month${extra ? ` (or ${extra})` : ""}`;
    }),
    "- Enterprise: custom pricing",
    "- Every paid plan starts with a 7-day free trial and can be cancelled anytime.",
    `- Details: ${page("/pricing")}`,
  ];
}

/**
 * The product half of llms.txt. `full` adds the long-form copy for llms-full.txt.
 * Plain hyphens only: these files are read verbatim by models.
 */
export function llmsProduct(plans, { full = false } = {}) {
  const lines = [
    "# LinkAssist",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `LinkAssist (${SITE_URL}) is LinkedIn content software for founders of service businesses. ${PRODUCT.titleAccent} The app runs at https://app.linkassist.ai.`,
    "",
    "## Who it is for",
    "",
    `${AUDIENCE.sub}`,
    ...AUDIENCE.groups.map((g) => `- ${g.name}: ${g.industries.join(", ")}`),
    `- ${AUDIENCE.catchAll}`,
    "",
    "## How it works",
    "",
    ...HOW.steps.map((s, i) => `${i + 1}. ${s.title}: ${stripQuotes(s.desc)}`),
    "",
    "## Features",
    "",
    ...FEATURES.cards.map((c) => `- ${c.t}: ${c.d}`),
    "",
    "## Pricing",
    "",
    ...pricingLines(plans),
    "",
    "## FAQ",
    "",
    ...FAQ.flatMap(({ q, a }) => [`### ${q}`, "", a, ""]),
  ];

  if (full) {
    lines.push(
      "## The problem it solves",
      "",
      `${DIAGNOSIS.title} ${DIAGNOSIS.titleAccent} ${stripQuotes(DIAGNOSIS.sub)}`,
      "",
      `Without a system the day loops through: ${DIAGNOSIS.loop.map(stripQuotes).join(", ")}. Result: ${DIAGNOSIS.loopEnd}.`,
      "",
      "## How it compares",
      "",
      ...COMPARE.rows.map((r) => `- ${r.opt}: ${r.desc}`),
      "",
      ...COMPARE.diffs.map((d) => `- ${d.most} ${d.us}`),
      "",
      "## Product summary",
      "",
      ...PRODUCT.lines.map((l) => `- ${l}`),
      "",
      stripQuotes(PRODUCT.punch),
      "",
      ...PRODUCT.body.map(stripQuotes).flatMap((p) => [p, ""]),
    );
  }

  lines.push(
    "## Key pages",
    "",
    ...KEY_PAGES.map((p) => `- [${p.title}](${page(p.path)}): ${p.about}`),
    "",
  );
  return lines.join("\n");
}

// The CMS file starts with its own "# Title" and "> summary"; keep only its sections.
export function cmsSections(body) {
  if (!body) return "";
  const i = body.search(/^## /m);
  return i === -1 ? "" : body.slice(i).trim();
}

/** Sitemap built locally when the CMS cannot produce one. */
export function fallbackSitemap(posts) {
  const urls = [
    ...KEY_PAGES.map((p) => ({ loc: page(p.path) })),
    ...posts
      .filter((p) => !p.noindex && p.slug)
      .map((p) => ({ loc: p.url || `${SITE_URL}/blog/${p.slug}`, lastmod: p.updatedAt })),
  ];
  const body = urls
    .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${new Date(u.lastmod).toISOString()}</lastmod>` : ""}</url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}
