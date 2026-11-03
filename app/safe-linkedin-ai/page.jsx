import {
  AnswerBox, CtaRow, FaqPanel, InteriorPage, LegalList, LegalSection, LegalTable, TextLink,
} from "@/components/landingpage/InteriorPage";
import { breadcrumbLd, faqLdFor, ldJson, pageMeta } from "@/lib/seo";

const PATH = "/safe-linkedin-ai";
const LINKEDIN_RULE = "https://www.linkedin.com/help/linkedin/answer/a1341387";
const COMMENTS_DOCS = "https://help.linkassist.ai/docs/chrome-extension/comments";

export const metadata = pageMeta({
  path: PATH,
  title: "Are AI LinkedIn Comment Tools Safe? | LinkAssist",
  description:
    "LinkedIn bans bots that auto-like, comment or message. What's allowed, what gets accounts restricted, and how AI drafts comments you send.",
});

const FAQ_ITEMS = [
  { q: "Is it safe to use AI to write LinkedIn comments?", a: "Using AI to draft a comment that you review and post yourself isn't automation. LinkedIn's rules prohibit bots and extensions that automatically comment, like, message or connect on your behalf. LinkAssist drafts; you press Post." },
  { q: "Can LinkedIn ban you for using a Chrome extension?", a: "LinkedIn says it doesn't permit extensions that scrape, modify the appearance of, or automate activity on its website, and members using them risk restrictions. Check what an extension actually does before installing it." },
  { q: "Does LinkAssist auto-like, auto-follow or auto-DM?", a: "No. LinkAssist drafts comments, DMs and connection notes and can type them into the box, but you press Post or Send. Nothing is sent automatically." },
  { q: "Does LinkAssist read my LinkedIn messages?", a: "No. It reads your own profile, your own posts and your own analytics only. Never messages, never other people's analytics." },
  { q: "Can LinkAssist post without my approval?", a: "Only posts you scheduled or a campaign you launched. Campaigns can require approval with an email before each post. AI apps need your explicit OK to publish, with a 30-second undo." },
  { q: "How many AI comments can I draft?", a: "Unlimited on Growth, Premium and Enterprise, 500 a month on Starter and during the trial. The Free plan doesn't include AI comments." },
  { q: "Which browsers does the extension support?", a: "Chrome and Chromium browsers that support side panels. Not Firefox, Safari or mobile." },
];

export default function SafeLinkedinAiPage() {
  return (
    <InteriorPage
      label="LinkAssist · Safety"
      eyebrow="Safety · Chrome extension · AI comments"
      title="Are AI LinkedIn comment tools safe?"
      accent="Here's where LinkedIn draws the line"
      sub="Commenting is the cheapest way to grow on LinkedIn, and the easiest place to get your account restricted. The difference isn't whether AI wrote the words. It's whether a bot pressed the button."
      ctaCopy={{ eyebrow: "Safe engagement", title: "Engage every day.", titleAccent: "Press Post yourself." }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLdFor(FAQ_ITEMS), breadcrumbLd(PATH, "Are AI LinkedIn tools safe?")) }} />

      <div>
        <CtaRow trial="Try AI comments free for 7 days" href="/pricing" label="See pricing" />
      </div>

      <AnswerBox title="Will an AI comment tool get my LinkedIn account banned?">
        It depends on what the tool does, not on whether it uses AI. LinkedIn prohibits bots, scripts and browser extensions that automatically like, comment, share, message, connect or otherwise drive inauthentic engagement, and accounts using them risk being restricted or shut down. A tool that only drafts a comment, which you read, edit and post yourself, isn&apos;t automating activity on LinkedIn. That&apos;s how LinkAssist works.
      </AnswerBox>

      <LegalSection n={1} title="What LinkedIn actually prohibits" intro="LinkedIn's Help page on prohibited software and extensions says it doesn't permit third-party software, including bots, browser plug-ins or extensions, that scrape, modify the appearance of, or automate activity on its website. Under Section 8.2 of the User Agreement, members can't:">
        <LegalList items={[
          "Use bots or other unauthorised automated methods to access LinkedIn, add or download contacts, send or redirect messages, or create, comment on, like, share or re-share posts.",
          "Drive inauthentic engagement or use tools that try to manipulate LinkedIn's content algorithms.",
          "Scrape or copy profiles and other data.",
        ]} />
        <p>LinkedIn says members who use these tools risk having their accounts restricted or shut down. Source: <TextLink href={LINKEDIN_RULE}>LinkedIn Help, Prohibited software and extensions</TextLink>.</p>
      </LegalSection>

      <LegalSection n={2} title="Safe, risky, and against the rules">
        <LegalTable
          head={["What the tool does", "Who presses the button", "Risk"]}
          rows={[
            ["Drafts a comment in a popup or side panel; you edit and post", "You", "Low: you're still the one acting on LinkedIn"],
            ["Writes and schedules your own posts through LinkedIn's official login", "You approve; publishing via official access", "Low"],
            ["Shows your own analytics", "Nobody acts", "Low"],
            ["Auto-likes posts or replies on your behalf", "A bot", "High: listed as prohibited"],
            ["Auto-comments on posts from a list", "A bot", "High: listed as prohibited"],
            ["Sends automatic DMs or connection requests", "A bot", "High: listed as prohibited"],
            ["Scrapes profiles or lead data", "A bot", "High: listed as prohibited"],
            ["Engagement pods or bought likes", "Other accounts, in bulk", "High: inauthentic engagement"],
          ]}
        />
        <p>The safest way to use AI for LinkedIn engagement is to let it draft and let yourself send. LinkedIn&apos;s rules target automation: bots that like, comment, message or connect on your behalf, and anything that fakes engagement. AI that suggests a comment you review and post by hand keeps you inside the line, and usually produces better comments anyway.</p>
      </LegalSection>

      <LegalSection n={3} title="How LinkAssist keeps you on the right side of that line">
        <LegalList items={[
          "It drafts. You post. The Chrome extension adds a LinkAssist button inside every LinkedIn comment and reply box. Pick a strength (Safe, Balanced or Bold), a type (Add Value, Agree, Disagree or Congrats) and up to three variants. The comment goes into the box. You review it, edit it, and press LinkedIn's Post button yourself.",
          "No auto-likes, auto-follows or auto-messages. Ever. LinkAssist drafts comments, DMs and connection notes and can type them into the box, but nothing is sent automatically.",
          "Official LinkedIn login. LinkAssist reads only your own profile, your own posts and your own analytics. Never your messages, never other people's analytics. Your LinkedIn connection is stored encrypted.",
          "Nothing publishes without you. Posts go out only when you schedule them or a campaign you launched generates them. Campaigns can require approval, with an email before each post goes live. Copilot and AI apps connected through MCP must get your explicit OK to publish, and every publish has a 30-second undo.",
          "A risk check on every post. Before scheduling or publishing, LinkAssist checks the post. If it looks risky, for example a damaging claim about a named person or company, it stays in your drafts for you to review.",
        ]} />
        <p>Read the <TextLink href={COMMENTS_DOCS}>AI comment guide</TextLink>, or see how publishing from <TextLink href="/mcp">ChatGPT and Claude</TextLink> stays under your control.</p>
      </LegalSection>

      <LegalSection n={4} title="Why drafted comments beat automated ones anyway">
        <p>Automated comments are easy to spot: &quot;Great insights!&quot;, &quot;Thanks for sharing&quot;, posted thirty seconds after the post went up. They don&apos;t start conversations, and conversations are the point.</p>
        <p>A drafted comment in your voice, from your User DNA, can add a real example, a number or a disagreement. You can add the detail only you know before you post. That&apos;s the kind of comment that gets a reply, a profile visit and, eventually, a DM from someone who needs what you do.</p>
      </LegalSection>

      <LegalSection n={5} title="A 30-second safety check for any LinkedIn tool" intro="Before you install any LinkedIn extension or AI tool, ask:">
        <LegalList items={[
          "Does it ever like, comment, message or connect without me pressing a button? If yes, it's automating activity LinkedIn prohibits.",
          "Does it ask for my LinkedIn password? Use tools that connect through LinkedIn's official login.",
          "Does it scrape other people's profiles or build lead lists from LinkedIn? Scraping is listed as prohibited.",
          "Does it promise followers, likes or \"engagement pods\"? That's inauthentic engagement.",
          "Can I review and edit everything before it goes live? You should always be able to.",
        ]} />
        <p>Comparing tools on this? See <TextLink href="/compare">Taplio vs Supergrow vs AuthoredUp vs LinkAssist</TextLink>.</p>
      </LegalSection>

      <FaqPanel items={FAQ_ITEMS} />
    </InteriorPage>
  );
}
