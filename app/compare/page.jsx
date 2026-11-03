import {
  AnswerBox, CtaRow, FaqPanel, InteriorPage, LegalList, LegalSection, LegalTable, TextLink,
} from "@/components/landingpage/InteriorPage";
import { COMPETITOR_PRICES } from "@/lib/landingCopy";
import { breadcrumbLd, faqLdFor, ldJson, livePrices, pageMeta } from "@/lib/seo";

export const revalidate = 300;

const PATH = "/compare";
const { taplio, supergrow, authoredup } = COMPETITOR_PRICES;
const usd = (plans, key = "monthly") => plans.map((p) => `${p.name} $${p[key]}`).join(" · ");

export const metadata = pageMeta({
  path: PATH,
  title: "Taplio vs Supergrow vs AuthoredUp vs LinkAssist (2026)",
  description:
    "Honest comparison of Taplio, Supergrow, AuthoredUp and LinkAssist for founders: features, pricing in USD and INR, and who each tool fits.",
});

const faq = ({ growth }) => [
  {
    q: "Is this page paid or affiliate?",
    a: "No. It's our own product comparison. We try to be fair, and Taplio, Supergrow and AuthoredUp change features and prices, so verify on their sites.",
  },
  {
    q: "Which is cheapest: Taplio, Supergrow, AuthoredUp or LinkAssist?",
    a: `On published monthly prices for one person, AuthoredUp Individual is $${authoredup.plans[0].monthly}, Supergrow Pro is $${supergrow.plans[0].monthly} and Taplio Growth (its AI plan) is $${taplio.plans[1].monthly}. LinkAssist has a Free plan${growth ? `, and Growth is ${growth} a month plus GST, billed in rupees` : " and Growth billed in rupees"}.`,
  },
  {
    q: "What's the cheapest way to try LinkAssist?",
    a: "The Free plan includes 5 AI posts a month and User DNA. Paid plans start with a 7-day free trial.",
  },
  {
    q: "Do you auto-engage on LinkedIn?",
    a: "No. LinkAssist helps you draft and you send. It never auto-likes, auto-follows or auto-DMs.",
  },
  {
    q: "Where should Indian founders start?",
    a: "Most start with our Taplio alternative page for the rupee-billing view, then this page for the four-way comparison.",
  },
];

export default async function ComparePage() {
  const prices = await livePrices();
  const { growth, premium } = prices;
  const items = faq(prices);
  const linkassistPrice = growth ? `Free ₹0 · Growth ${growth}${premium ? ` · Premium ${premium}` : ""} /mo excl. GST · Enterprise custom` : "Free ₹0 · paid plans on /pricing";

  return (
    <InteriorPage
      label="LinkAssist · Compare"
      eyebrow="Compare · LinkedIn tools"
      title="Taplio vs Supergrow vs AuthoredUp"
      accent="vs LinkAssist"
      sub="Four tools founders actually shortlist when LinkedIn needs to become a client channel, not another tab they feel guilty about. Here's a straight comparison. Prices are taken from each tool's pricing page; anything we couldn't verify says so."
      ctaCopy={{ eyebrow: "Compare", title: "Pick the system", titleAccent: "you'll actually stick with." }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLdFor(items), breadcrumbLd(PATH, "Compare LinkedIn tools")) }} />

      <div>
        <CtaRow href="/taplio-alternative" label="Taplio alternative for India" />
      </div>

      <AnswerBox title="Taplio, Supergrow, AuthoredUp or LinkAssist: which should you pick?">
        Choose by the job. AuthoredUp is the lightest and focuses on formatting, preview and analytics. Supergrow covers AI writing, repurposing, scheduling and team approvals. Taplio is a broad growth suite with a viral-post library, engagement and lead tools, billed in USD. LinkAssist is a voice-matched system (User DNA, ideas, campaigns, scheduling, AI comment drafts, MCP) billed in rupees with GST invoices, with optional done-for-you and Enterprise plans.
      </AnswerBox>

      <LegalSection n={1} title="Quick picks">
        <LegalList items={[
          "Choose Taplio if you want a mature LinkedIn toolkit with a large viral-post library, engagement feeds and lead tools, and you're fine paying in USD.",
          "Choose Supergrow if you want AI writing from your own Content DNA, AI interviews and repurposing, with team approval workflows on its Teams plan.",
          "Choose AuthoredUp if you care most about post formatting, previews, a hooks library and analytics at a low per-profile price.",
          "Choose LinkAssist if you want voice-matched writing (User DNA), ideas, campaigns, scheduling and engagement in one system, INR pricing with GST invoices, WhatsApp support, MCP in your AI apps, and optional Premium done-for-you or Enterprise CXO approvals.",
        ]} />
      </LegalSection>

      <LegalSection n={2} title="The full comparison" intro="Competitor details are what each tool's own pricing page lists. Features change, so check before you buy.">
        <LegalTable
          head={["", "Taplio", "Supergrow", "AuthoredUp", "LinkAssist"]}
          rows={[
            ["Best for", "LinkedIn growth and engagement at scale", "AI writing and repurposing, solo or teams", "Writing and formatting craft", "End-to-end system, your voice, India billing"],
            ["AI writing / voice", "Growth and up (Starter has no AI writing)", "Content DNA, AI interviews", "Coauthor, learns from your posts (closed beta)", "User DNA on every plan; Advanced writer on Growth and up"],
            ["Ideas", "Viral post library and generators", "Not listed on pricing page", "Hooks and closing-line library", "Idea Labs, daily, with dated sources"],
            ["Scheduling", "Yes", "Yes, calendar and kanban", "Yes, via the extension", "Yes, calendar, list and kanban, plus Campaigns"],
            ["Engagement / comments", "Reply credits on Growth and up", "Engage", "Reminders to engage", "AI comment drafts in the Chrome extension; you send"],
            ["Analytics", "Yes", "Profile analytics, weekly report", "Content analytics, post comparison", "Health score, golden hours, hook and format insights"],
            ["MCP / AI apps", "Listed on pricing page", "Supergrow MCP", "Not listed (Analytics API instead)", "Yes: ChatGPT, Claude, Cursor and other MCP apps"],
            ["Teams", "Organization seat discounts", "Teams plan: 5 accounts, approvals", "Business plan from 3 profiles", "Enterprise: per-leader voice, one-tap CXO approvals"],
            ["Monthly price", usd(taplio.plans), usd(supergrow.plans), usd(authoredup.plans), linkassistPrice],
            ["Billing", "USD", "USD", "USD", "INR, GST invoice; WhatsApp support on Growth"],
          ]}
        />
        <p style={{ fontSize: 13 }}>
          Prices checked on {taplio.checkedOn} from <TextLink href={taplio.source}>Taplio</TextLink>, <TextLink href={supergrow.source}>Supergrow</TextLink> and <TextLink href={authoredup.source}>AuthoredUp</TextLink> pricing pages, monthly billing. Yearly billing is cheaper on all four. LinkAssist prices from <TextLink href="/pricing">linkassist.ai/pricing</TextLink>, excluding 18% GST.
        </p>
      </LegalSection>

      <LegalSection n={3} title="Taplio">
        <p>Taplio is a well-known LinkedIn growth suite: scheduling, analytics, a large viral-post library, and on Growth and Pro plans AI writing plus engagement feeds. Starter is intentionally non-AI. Pro adds heavier AI limits and lead outreach. The tradeoff for many Indian founders is USD billing and forex. <TextLink href="/taplio-alternative">Full Taplio vs LinkAssist comparison</TextLink>.</p>
      </LegalSection>

      <LegalSection n={4} title="Supergrow">
        <p>Supergrow builds posts from a Content DNA, with AI interviews (Postcast), repurposing from YouTube, articles and PDFs, a carousel maker, scheduling and engagement. Its Teams plan adds five accounts, a Content DNA per member and feedback and approval workflows, which makes it a reasonable pick for small teams billed in USD.</p>
      </LegalSection>

      <LegalSection n={5} title="AuthoredUp">
        <p>AuthoredUp is loved for the writing craft: text formatting, multi-device preview, a large library of hooks and endings, and solid content analytics, at the lowest price of the four. Its AI writer, Coauthor, is in closed beta, and it lists an Analytics API rather than an AI app integration. A good fit if you write yourself and want to write better.</p>
      </LegalSection>

      <LegalSection n={6} title="LinkAssist">
        <p>LinkAssist is built as a system, not a single writing box: User DNA for voice, Idea Labs, Post Writer (including YouTube, blog and PDF flows), Campaigns, the Chrome extension, analytics, MCP for AI apps, and Premium or Enterprise when you need people or multi-leader approvals. Pricing is in INR with GST invoices on paid plans. See the <TextLink href="/ai-linkedin-post-writer">AI post writer</TextLink> and <TextLink href="/mcp">MCP</TextLink>.</p>
      </LegalSection>

      <LegalSection n={7} title="When is LinkAssist the wrong fit?">
        <p>If you only need a formatter, AuthoredUp may be enough. If you want Taplio&apos;s lead database and outreach features on Pro, compare that job carefully. If you want a senior human ghostwriter for high-stakes narrative, read <TextLink href="/linkedin-ghostwriter-cost-india">what a LinkedIn ghostwriter costs in India</TextLink>: tools and retainers solve different jobs.</p>
      </LegalSection>

      <FaqPanel items={items} />
    </InteriorPage>
  );
}
