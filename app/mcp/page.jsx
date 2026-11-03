import {
  AnswerBox, CodeBlock, CtaRow, FaqPanel, InteriorPage, LegalList, LegalSection, LegalTable, TextLink,
} from "@/components/landingpage/InteriorPage";
import { breadcrumbLd, faqLdFor, ldJson, pageMeta } from "@/lib/seo";

const PATH = "/mcp";
const MCP_URL = "https://app.linkassist.ai/api/mcp";
const SETUP_DOCS = "https://help.linkassist.ai/docs/features/ai-apps";
const TOOLS_DOCS = "https://help.linkassist.ai/docs/features/mcp-tools";

export const metadata = pageMeta({
  path: PATH,
  title: "Post to LinkedIn from ChatGPT, Claude & Cursor (MCP)",
  description:
    "Connect LinkAssist over MCP. Write, schedule and publish LinkedIn posts in your voice from ChatGPT, Claude, Cursor or Grok. No API key.",
});

const FAQ_ITEMS = [
  { q: "Do I need an API key?", a: "No. There is no key or token to paste. Your AI app opens LinkAssist in the browser and you press Connect." },
  { q: "Will it auto-publish to LinkedIn?", a: "No. Publishing requires your explicit confirmation on the exact post. There's also a 30-second cancel window and a risk check." },
  { q: "Does this replace the LinkAssist dashboard?", a: "No. MCP is another front door. Drafts, calendar, User DNA and analytics still live in LinkAssist." },
  { q: "Which plans include MCP?", a: "MCP works on Trial, Starter, Growth, Premium and Enterprise while the plan is active. If you see a plan error, upgrade from Settings, Subscription. See linkassist.ai/pricing for current plans." },
  { q: "Can it change my User DNA?", a: "Yes, but only after you agree. You can ask it to undo." },
  { q: "Where is the full tool list?", a: `In the MCP tools reference at ${TOOLS_DOCS}, also available as Markdown for AI assistants.` },
];

const SETUP = [
  ["ChatGPT", ["Settings, Apps & Connectors (turn on Developer mode under Advanced if needed).", "Create a connector named LinkAssist.", "Paste the MCP URL and choose OAuth.", "Press Connect, log in to LinkAssist, press Connect again."]],
  ["Claude (claude.ai and Desktop)", ["Settings, Connectors, Add custom connector.", "Name it LinkAssist, paste the URL, Add.", "Connect, log in, Connect."]],
  ["Grok and other MCP apps", ["Any client that supports remote MCP with OAuth: add the same URL, then press Connect on the LinkAssist page.", "Menu names change often. If a step doesn't match, use the \"other apps\" path in the setup guide."]],
];

export default function McpPage() {
  return (
    <InteriorPage
      label="LinkAssist · MCP"
      eyebrow="LinkAssist MCP"
      title="Post and schedule LinkedIn from"
      accent="ChatGPT, Claude, Cursor or Grok"
      sub="Use the AI apps you already live in. LinkAssist supplies the LinkedIn writer, your User DNA, and a safe path to draft, schedule or publish, without an API key."
      ctaCopy={{
        eyebrow: "LinkAssist MCP",
        title: "Someone else is becoming the expert in your industry,",
        titleAccent: "from inside the same AI apps you use.",
      }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLdFor(FAQ_ITEMS), breadcrumbLd(PATH, "LinkAssist MCP")) }} />

      <div>
        <CtaRow trial="Start free trial" href={SETUP_DOCS} label="Full setup guide" />
      </div>

      <AnswerBox title="Can ChatGPT or Claude post to LinkedIn for me?">
        Yes, through LinkAssist MCP. It lets ChatGPT, Claude, Cursor and other MCP clients write, schedule and publish LinkedIn posts using your LinkAssist User DNA. You connect with the URL {MCP_URL} over OAuth, with no API key. Publishing is intentional: the assistant must get your confirmation, LinkAssist keeps a 30-second cancel window, and a risk check can hold unsafe posts as drafts.
      </AnswerBox>

      <LegalSection n={1} title="Your connection URL" intro="Paste this into your AI app. It's also under Settings, MCP in the LinkAssist app.">
        <CodeBlock>{MCP_URL}</CodeBlock>
      </LegalSection>

      <LegalSection n={2} title="Why connect LinkedIn to your AI app?">
        <p>You brainstorm in ChatGPT. You refine in Claude. You ship code in Cursor.</p>
        <p>Then the LinkedIn part turns into copy-paste: reformat the post, open LinkedIn, fight the editor, forget to schedule, lose the thread. The work isn&apos;t writing. It&apos;s context-switching.</p>
      </LegalSection>

      <LegalSection n={3} title="How does LinkAssist MCP work?">
        <LegalList items={[
          "Connect once. Paste the MCP URL into your AI app. Sign in to LinkAssist and press Connect. No token to paste.",
          "Ask in plain language. \"Write a post about the hire we almost didn't make.\" \"Plan my week and save drafts.\" \"Schedule this for Thursday 9am IST.\"",
          "Stay in control. Everything lands in your LinkAssist drafts and calendar. Publishing only happens after you explicitly confirm, and there's a short window to cancel.",
        ]} />
        <p>Your AI app uses the same LinkAssist writer, User DNA, templates and quality checks as the dashboard.</p>
      </LegalSection>

      <LegalSection n={4} title="What can you ask it?">
        <LegalList items={[
          "Read my LinkAssist profile, then write a LinkedIn post about a lesson from this week.",
          "Plan my LinkedIn posts for this week and save them as drafts.",
          "What did my three best posts this month have in common?",
          "Improve my LinkAssist User DNA from what you know about me.",
          "Make the opening of my last draft punchier.",
          "Generate an image for this post and attach it.",
          "Schedule it for Thursday at 9am. Or: publish it now.",
        ]} />
        <p>In Claude and Cursor you can also use the built-in prompts <code>write-linkedin-post</code> and <code>plan-my-week</code>.</p>
        <LegalTable
          head={["Area", "What MCP can do"]}
          rows={[
            ["Read", "User DNA, plan usage, drafts, scheduled and published posts, performance, templates, today's ideas"],
            ["Voice", "Improve User DNA, only after you agree"],
            ["Write", "Generate and revise posts with LinkAssist's writer, check text against writing rules, save drafts"],
            ["Images", "Attach PNG, JPEG, WebP or GIF, up to 10 MB each"],
            ["Schedule", "Schedule, move or cancel"],
            ["Publish", "Publish to LinkedIn immediately, only after you confirm"],
          ]}
        />
        <p>Full tool reference, for humans and AI assistants: <TextLink href={TOOLS_DOCS}>MCP tools</TextLink>.</p>
      </LegalSection>

      <LegalSection n={5} title="How do you set it up?" intro="Short versions below. The setup guide has screenshots and the latest menu names.">
        {SETUP.map(([app, steps]) => (
          <div key={app}>
            <h3 style={{ font: "600 16px/1.4 var(--font-sans-brand)", color: "#0F141A", marginBottom: 6 }}>{app}</h3>
            <LegalList items={steps} />
          </div>
        ))}
        <div>
          <h3 style={{ font: "600 16px/1.4 var(--font-sans-brand)", color: "#0F141A", marginBottom: 6 }}>Cursor</h3>
          <p style={{ marginBottom: 8 }}>Settings, MCP, add a server with the URL, or add it to <code>~/.cursor/mcp.json</code>:</p>
          <CodeBlock>{`{
  "mcpServers": {
    "linkassist": { "url": "${MCP_URL}" }
  }
}`}</CodeBlock>
        </div>
        <div>
          <h3 style={{ font: "600 16px/1.4 var(--font-sans-brand)", color: "#0F141A", marginBottom: 6 }}>Claude Code</h3>
          <CodeBlock>{`claude mcp add --transport http linkassist ${MCP_URL}`}</CodeBlock>
          <p style={{ marginTop: 8 }}>Then run <code>/mcp</code>, pick linkassist, and press Connect in the browser.</p>
        </div>
        <p>Step-by-step for every app: <TextLink href={SETUP_DOCS}>AI apps setup guide</TextLink>.</p>
      </LegalSection>

      <LegalSection n={6} title="Is it safe to let an AI app publish to LinkedIn?">
        <LegalList items={[
          "Your AI app must ask you first. It may only publish after you've seen the final post and said to publish.",
          "About 30 seconds before it goes live, say cancel and it returns to drafts.",
          "A risk check can hold a post, for example a damaging claim about a named person or company, for review in the dashboard.",
        ]} />
        <p>LinkAssist never auto-likes, follows or messages anyone. <TextLink href="/safe-linkedin-ai">How LinkAssist stays inside LinkedIn&apos;s rules</TextLink>.</p>
      </LegalSection>

      <LegalSection n={7} title="Does it use my plan?">
        <p>AI app activity uses your plan the same way the dashboard does. Each new post written or saved counts as 1 toward your monthly post limit. Revising, scheduling or publishing doesn&apos;t use an extra post. Images you bring yourself don&apos;t use AI image quota.</p>
        <p>MCP works on Trial, Starter, Growth, Premium and Enterprise. See <TextLink href="/pricing">pricing</TextLink> for current plans, or <TextLink href="/compare">how LinkAssist compares with other LinkedIn tools</TextLink>.</p>
      </LegalSection>

      <FaqPanel items={FAQ_ITEMS} />
    </InteriorPage>
  );
}
