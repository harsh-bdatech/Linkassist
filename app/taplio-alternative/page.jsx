import {
  AnswerBox, CtaRow, FaqPanel, InteriorPage, LegalList, LegalSection, LegalTable, QuotePanel, TextLink,
} from "@/components/landingpage/InteriorPage";
import { COMPETITOR_PRICES } from "@/lib/landingCopy";
import { breadcrumbLd, faqLdFor, ldJson, livePrices, pageMeta } from "@/lib/seo";

export const revalidate = 300;

const PATH = "/taplio-alternative";
const TAPLIO = COMPETITOR_PRICES.taplio;
const [T_STARTER, T_GROWTH, T_PRO] = TAPLIO.plans;
const toInr = (usd) => `₹${(Math.round((usd * TAPLIO.usdToInr) / 5) * 5).toLocaleString("en-IN")}`;

export const metadata = pageMeta({
  path: PATH,
  title: "Taplio Alternative for India: INR Pricing, GST Invoice",
  description:
    "Looking for a Taplio alternative billed in rupees? Compare Taplio and LinkAssist on price, voice, ideas and scheduling, with GST invoices.",
});

const faq = ({ growth }) => [
  {
    q: "Is there a Taplio alternative that bills in Indian rupees?",
    a: `Yes. LinkAssist bills in rupees${growth ? `. Growth is ${growth} a month plus 18% GST` : ""}, with GST invoices that carry your GSTIN.`,
  },
  {
    q: "How much is Taplio in India?",
    a: `Taplio charges in US dollars: $${T_STARTER.monthly}, $${T_GROWTH.monthly} and $${T_PRO.monthly} a month for Starter, Growth and Pro on monthly billing (checked ${TAPLIO.checkedOn}). At ₹${TAPLIO.usdToInr} per dollar that's roughly ${toInr(T_STARTER.monthly)}, ${toInr(T_GROWTH.monthly)} and ${toInr(T_PRO.monthly)} a month, before any forex markup from your bank.`,
  },
  {
    q: "Is LinkAssist cheaper than Taplio?",
    a: `For the core content workflow, yes. LinkAssist Growth${growth ? ` at ${growth} a month` : ""} includes AI writing, unlimited ideas and AI comments, scheduling, campaigns and MCP. Taplio Growth is $${T_GROWTH.monthly} a month. Taplio includes things LinkAssist doesn't, such as a lead database and outreach tools.`,
  },
  {
    q: "Does LinkAssist automate DMs or connection requests like Taplio?",
    a: "No. LinkAssist drafts comments, DMs and connection notes, and you press Post or Send yourself. It never auto-likes, auto-follows or auto-messages.",
  },
  {
    q: "Can I use LinkAssist from ChatGPT or Claude like the Taplio MCP?",
    a: "Yes. LinkAssist's MCP server lets ChatGPT, Claude, Cursor and other MCP apps write, schedule and publish in your voice. There's no API key; you press Connect once.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. Paid plans start with a 7-day free trial, and the Free plan stays free forever with 5 AI posts a month.",
  },
];

export default async function TaplioAlternativePage() {
  const prices = await livePrices();
  const { growth, growthYearly, premium } = prices;
  const items = faq(prices);

  return (
    <InteriorPage
      label="LinkAssist · Taplio alternative"
      eyebrow="Taplio alternative · India"
      title="The Taplio alternative"
      accent="built for Indian founders"
      sub="Taplio is a strong LinkedIn tool, priced in dollars for a global market. LinkAssist does the same core jobs, ideas, writing, scheduling, engagement and analytics, priced in rupees with GST invoices and WhatsApp support. Here's an honest comparison so you can pick the right one."
      ctaCopy={{
        eyebrow: "Taplio alternative",
        title: "Same LinkedIn growth.",
        titleAccent: "Billed in rupees.",
      }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLdFor(items), breadcrumbLd(PATH, "Taplio alternative")) }} />

      <div>
        <CtaRow label="See pricing in ₹" />
        <p style={{ marginTop: 12, font: "400 13px/1.4 var(--font-sans-brand)", color: "#525B66" }}>GST invoice with your GSTIN · Cancel anytime</p>
      </div>

      <AnswerBox title="What's the best Taplio alternative for Indian founders?">
        For founders and consultants in India, LinkAssist is a Taplio alternative that bills in rupees{growth ? ` (Growth is ${growth} a month plus GST)` : ""} and issues GST invoices. It covers daily ideas, voice-matched writing, scheduling, AI comment drafts, analytics and MCP for ChatGPT, Claude and Cursor. Taplio is the better pick if you need a large viral-post database, lead lists or automated outreach.
      </AnswerBox>

      <LegalSection n={1} title="Taplio pricing vs LinkAssist pricing, in rupees">
        <LegalTable
          head={["Plan", "Taplio (USD, monthly)", "Taplio ≈ INR", "LinkAssist (INR, monthly, excl. GST)"]}
          rows={[
            ["Entry", `Starter $${T_STARTER.monthly} (scheduling, analytics, no AI writing listed)`, `≈ ${toInr(T_STARTER.monthly)}`, "Free ₹0 (5 AI posts, User DNA, Chrome extension)"],
            ["Main plan", `Growth $${T_GROWTH.monthly} (AI posts, comments, team collaboration)`, `≈ ${toInr(T_GROWTH.monthly)}`, `Growth${growth ? ` ${growth}` : ""} (50 AI posts, unlimited ideas and AI comments, scheduling, campaigns, MCP)`],
            ["Top individual plan", `Pro $${T_PRO.monthly} (unlimited AI, automated lead outreach)`, `≈ ${toInr(T_PRO.monthly)}`, `Premium${premium ? ` ${premium}` : ""} (everything in Growth, plus a dedicated account manager and our team running your account)`],
            ["Teams", "Organization seat discounts", "-", "Enterprise, custom pricing"],
            ["Billed yearly", `Starter $${T_STARTER.yearly}, Growth $${T_GROWTH.yearly}, Pro $${T_PRO.yearly} per month`, `≈ ${toInr(T_STARTER.yearly)} / ${toInr(T_GROWTH.yearly)} / ${toInr(T_PRO.yearly)}`, `Yearly = 2 months free${growthYearly ? ` (Growth ${growthYearly} a year)` : ""}`],
            ["Free trial", "7 days, Pro access", "", "7 days on paid plans"],
            ["Refund", "Check Taplio's terms", "", "Full refund on first payment within 7 days if 5 or fewer generations used"],
          ]}
        />
        <p style={{ fontSize: 13 }}>Taplio prices from <TextLink href={TAPLIO.source}>taplio.com/pricing</TextLink> on {TAPLIO.checkedOn}. INR figures use the RBI reference rate of ₹{TAPLIO.usdToInr} per US$ on that date, rounded, and are not official Taplio prices. Your bank may add a forex markup of a few percent on USD card payments. LinkAssist prices exclude 18% GST, added at checkout.</p>
        <p>Taplio&apos;s main Growth plan costs ${T_GROWTH.monthly} a month, roughly {toInr(T_GROWTH.monthly)} before your bank&apos;s forex markup. LinkAssist Growth{growth ? ` costs ${growth} a month plus GST,` : " is"} billed in rupees with a GST invoice, and includes 50 AI posts, unlimited ideas and AI comments, scheduling, campaigns and MCP.</p>
      </LegalSection>

      <LegalSection n={2} title="Taplio vs LinkAssist, feature by feature">
        <LegalTable
          head={["What you need", "Taplio", "LinkAssist"]}
          rows={[
            ["Write posts with AI", "Yes (Growth and up)", "Yes, from your User DNA, on every plan"],
            ["Learns your voice", "AI writer with your past posts", "User DNA: positioning, audience, proof points, opinions and hard rules, scored for completeness"],
            ["Write from YouTube, blog, PDF", "Repurpose your own top posts", "YouTube, blog URL, PDF, voice note or raw text"],
            ["Daily ideas", "\"Help me find ideas\"", "Idea Labs: fresh ideas each morning with a dated source, India and global news feed"],
            ["Viral post library", "5M+ posts database", "99 proven post frameworks plus your own swipe file"],
            ["Scheduling and calendar", "Yes", "Yes, calendar, list and kanban"],
            ["Multi-week planning", "Posting schedule and queue", "Campaigns: timeslots, auto-filled drafts, approval email an hour before each post"],
            ["AI comment drafts", "Yes, with comment credits", "Yes, unlimited on Growth; you press Post"],
            ["Automated DMs, connection requests, auto-likes", "Listed on Taplio's pricing page", "Not offered, by design"],
            ["Lead database and lists", "Yes", "No"],
            ["Analytics", "Yes", "Health score, golden hours, hook and format insights"],
            ["ChatGPT / Claude MCP", "Yes (Taplio LinkedIn MCP)", "Yes, no API key"],
            ["Public API / Zapier", "Yes", "No public API; MCP is the programmatic surface"],
            ["Billing currency", "USD", "INR, GST invoice"],
            ["Support", "Email", "Email and WhatsApp on Growth"],
          ]}
        />
      </LegalSection>

      <LegalSection n={3} title="Who Taplio is better for, and who LinkAssist is better for">
        <h3 style={{ font: "600 16px/1.4 var(--font-sans-brand)", color: "#0F141A" }}>Pick Taplio if...</h3>
        <LegalList items={[
          "You want a huge library of viral posts to study.",
          "Lead lists, a lead database and outreach tools are core to how you sell.",
          "You need Zapier or a public API.",
          "You're billed in USD anyway and forex doesn't matter to you.",
        ]} />
        <h3 style={{ font: "600 16px/1.4 var(--font-sans-brand)", color: "#0F141A" }}>Pick LinkAssist if...</h3>
        <LegalList items={[
          "You want to pay in rupees, with a GST invoice your CA can use.",
          "You want posts that start from your positioning and opinions, not a blank prompt.",
          "You want ideas tied to India and global news in your category, every morning.",
          "You'd rather approve a week of posts from your inbox than log in daily.",
          "You want engagement help that never acts on your behalf. You press Post on every comment.",
        ]} />
        <p>Choose Taplio if viral-post research, lead lists and outreach automation matter most to you. Choose LinkAssist if you&apos;re in India and want a voice-first content system: User DNA, daily ideas, campaigns with approval emails and AI comment drafts you send yourself, billed in rupees with GST invoices.</p>
      </LegalSection>

      <LegalSection n={4} title="Why Indian founders look for a Taplio alternative">
        <LegalList items={[
          `Dollar billing adds up. A $${T_GROWTH.monthly} subscription isn't ${toInr(T_GROWTH.monthly)} once. It's ${toInr(T_GROWTH.monthly)} plus a forex markup, every month, on a card that may not support international recurring payments. LinkAssist bills in rupees, with your GSTIN on the invoice.`,
          "Generic AI drafts still need rewriting. Most tools can write a LinkedIn post. The hard part is a post that sounds like someone who has done the work. LinkAssist writes from your User DNA and strips common AI tells, including em dashes and a blocklist of overused phrases.",
          "Ideas that know your market. Idea Labs covers India and global topics, so you can react to what's happening in your market this week, not last month's US trend.",
          "Growth without automation risk. LinkedIn's own rules prohibit bots and extensions that automate likes, comments, messages or connection requests. LinkAssist drafts. You send.",
        ]} />
        <p>Read more on <TextLink href="/safe-linkedin-ai">whether AI LinkedIn tools are safe</TextLink>, or use LinkAssist <TextLink href="/mcp">from ChatGPT, Claude and Cursor</TextLink>.</p>
      </LegalSection>

      <LegalSection n={5} title="Switching from Taplio takes about 10 minutes">
        <LegalList items={[
          "Start free. Sign up and connect LinkedIn with its official login.",
          "Build your User DNA. Answer a few questions on positioning, audience, proof and opinions. Your synced LinkedIn activity fills in the rest.",
          "Move your best drafts. Paste drafts into Post Writer, or save your favourite posts to the swipe file with the Chrome extension.",
          "Set a campaign. Pick timeslots, let it draft the week, approve from your inbox.",
        ]} />
        <CtaRow href="/compare" label="Compare all four tools" />
      </LegalSection>

      <QuotePanel
        title="What users say"
        quotes={[
          ["Finally - a tool that gets my tone right and posts at the right time.", "Shweta", "Professional"],
          ["I stopped overthinking my content. The ideas and the scheduling just work.", "Atul Kumar", "Lead AEM Developer"],
        ]}
      />

      <FaqPanel items={items} />
      <p style={{ font: "400 14px/1.6 var(--font-sans-brand)", color: "#525B66", textAlign: "center" }}>
        Paying a person instead? See <TextLink href="/linkedin-ghostwriter-cost-india">what a LinkedIn ghostwriter costs in India</TextLink>.
      </p>
    </InteriorPage>
  );
}
