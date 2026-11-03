import {
  AnswerBox, FaqPanel, InteriorPage, LegalList, LegalSection, LegalTable, PillLink, TextLink,
} from "@/components/landingpage/InteriorPage";
import { breadcrumbLd, faqLdFor, ldJson, livePrices, pageMeta } from "@/lib/seo";

export const revalidate = 300;

const PATH = "/enterprise";
const MAIL = "mailto:support@linkassist.ai?subject=Enterprise%20enquiry";

export const metadata = pageMeta({
  path: PATH,
  title: "LinkedIn for Founders & CXOs | LinkAssist Enterprise",
  description:
    "Run LinkedIn for your founders and CXOs from one place. Brand voice per leader, one-tap approval links, company pages, central billing in INR.",
});

const FAQ_ITEMS = [
  { q: "Can LinkAssist manage multiple LinkedIn profiles?", a: "Growth covers one personal profile and up to four company pages. Enterprise covers CXO and team profiles and unlimited company pages from one workspace." },
  { q: "Does each executive get their own voice?", a: "Yes. Enterprise includes brand style matching per leader, so each one has their own User DNA with positioning, opinions, proof points and hard rules." },
  { q: "How do CXO approvals work?", a: "Each leader gets a one-tap approval link for their posts, so they can approve without logging in to a dashboard. With approval required, nothing publishes until they do." },
  { q: "How much does LinkAssist Enterprise cost?", a: "Enterprise pricing is custom and depends on team size. Book a demo or email support@linkassist.ai." },
  { q: "Is it safe for our executives' accounts?", a: "Profiles connect through LinkedIn's official login. LinkAssist drafts comments and messages but never sends them automatically, and never auto-likes or auto-follows." },
  { q: "Do you invoice in INR with GST?", a: "Yes. Pricing is in rupees, excluding GST, and GST is added to your invoice. Ask us about invoicing details for your company." },
];

const DemoLinks = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
    <PillLink href="/book-a-demo">Book a 20-min demo</PillLink>
    <PillLink href={MAIL}>Talk to us</PillLink>
  </div>
);

export default async function EnterprisePage() {
  const { premium } = await livePrices();

  return (
    <InteriorPage
      label="LinkAssist · Enterprise"
      eyebrow="Enterprise · For marketing teams"
      title="Run LinkedIn for your founders and CXOs,"
      accent="in each leader's own voice"
      sub="Your leaders are your most trusted channel. They're also the hardest people to get a post approved from. LinkAssist Enterprise gives your marketing team one place to plan, write and publish for every leader, with a brand voice per person and a one-tap approval link they'll actually use."
      ctaCopy={{ eyebrow: "Enterprise", title: "Your leaders already have the expertise.", titleAccent: "Give them the system." }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLdFor(FAQ_ITEMS), breadcrumbLd(PATH, "Enterprise")) }} />

      <div>
        <DemoLinks />
        <p style={{ marginTop: 12, font: "400 13px/1.4 var(--font-sans-brand)", color: "#525B66" }}>Custom pricing, based on team size. Priced in INR.</p>
      </div>

      <AnswerBox title="How can a marketing team manage LinkedIn for the CEO and CXOs?">
        Give each leader a voice profile, plan their posts centrally, and make approval a single tap. LinkAssist Enterprise stores a separate brand voice for every leader, lets your team draft and schedule across all their profiles and your company pages, and sends each CXO a one-tap approval link before anything goes live. Billing, onboarding and support are handled centrally.
      </AnswerBox>

      <LegalSection n={1} title="Why executive LinkedIn programmes stall">
        <LegalList items={[
          "Approvals die in inboxes. The draft is ready on Monday. The CFO opens it Friday.",
          "Every leader sounds the same. One writer, five executives, one voice. The audience notices.",
          "Nobody owns the calendar. Leaders post in bursts, then disappear for a month.",
          "Agencies cost per head. Ghostwriting for five leaders at agency rates adds up to over ₹20 lakh a year.",
        ]} />
        <p>See <TextLink href="/linkedin-ghostwriter-cost-india">what LinkedIn ghostwriting costs in India</TextLink>.</p>
      </LegalSection>

      <LegalSection n={2} title="Everything in Growth, for every profile. Plus:">
        <LegalTable
          head={["Feature", "What it does for your team"]}
          rows={[
            ["Brand style matching per leader", "Each leader has their own User DNA: positioning, opinions, proof points and hard rules. The CTO doesn't sound like the CEO."],
            ["One-tap approval link for CXOs", "Leaders approve a post from a link, without logging in to another tool."],
            ["CXOs and team profile management", "Plan, draft and schedule for every leader from one workspace."],
            ["Company profile management", "Publish to as many company pages as you need."],
            ["Central billing and administration", "One bill in INR, one admin view."],
            ["Unlimited posts, images and campaigns", "No per-leader quotas to manage."],
            ["Multi-profile analytics", "See what's working across your leadership team."],
            ["Custom onboarding and a dedicated account manager", "We set up each leader's DNA with your team and stay on call."],
          ]}
        />
      </LegalSection>

      <LegalSection n={3} title="How a week runs">
        <LegalList items={[
          "Monday: your team opens Idea Labs and Copilot, picks angles for each leader, and lets Campaigns draft the week in each leader's voice.",
          "Tuesday: each leader gets an approval link. One tap to approve, or a quick note to change something.",
          "Through the week: approved posts go out at each leader's best times. Your team handles company-page posts from the same calendar.",
          "Every day: leaders use the Chrome extension to draft comments in their own voice, and press Post themselves.",
          "Friday: multi-profile analytics show which leaders, hooks and formats are working.",
        ]} />
        <p>The fastest way to keep executives posting is to remove the two bottlenecks: writing and approvals. LinkAssist Enterprise drafts in each leader&apos;s own stored voice and sends a one-tap approval link before anything goes live, so a CXO&apos;s involvement drops to reviewing a post on their phone.</p>
      </LegalSection>

      <LegalSection n={4} title="Built for brand and compliance teams">
        <LegalList items={[
          "Nothing goes live unapproved when approval is required. Every scheduled post is editable up to the minute it publishes.",
          "Hard rules per leader. Topics to avoid, banned phrases, \"never name competitors\". Enforced on every draft.",
          "A risk check before scheduling or publishing holds back posts with damaging claims about named people or companies.",
          "No engagement automation. LinkAssist never auto-likes, follows or messages on a leader's behalf.",
          "Official LinkedIn login for every profile, and posts aren't used to train AI models.",
        ]} />
        <p>More on <TextLink href="/safe-linkedin-ai">how LinkAssist stays inside LinkedIn&apos;s rules</TextLink>. Leaders can also draft from <TextLink href="/mcp">ChatGPT or Claude</TextLink>.</p>
      </LegalSection>

      <LegalSection n={5} title="Pricing that fits your team">
        <p>Enterprise is custom-priced by the number of leaders and pages. Book a demo and we&apos;ll scope it with you. One leader who wants it done for them? Premium{premium ? ` (${premium} a month plus GST)` : ""} includes a dedicated account manager. See <TextLink href="/pricing">pricing</TextLink>.</p>
        <DemoLinks />
      </LegalSection>

      <FaqPanel items={FAQ_ITEMS} />
    </InteriorPage>
  );
}
