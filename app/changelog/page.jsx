import { InteriorPage, WhitePanel } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/changelog",
  title: "Changelog - LinkAssist",
  description: "Everything that shipped in LinkAssist, from v1 to v2, newest first.",
});

const RELEASES = [
  {
    version: "v2",
    span: "March 2026 – now",
    summary: "Rebuilt around your voice: a Copilot that plans and writes with you, stronger hooks, and tools to stay consistent.",
    entries: [
      { date: "Sep 2026", t: "Copilot in the Chrome extension", d: "Open Copilot in a side panel on LinkedIn to plan, write and fill comments without leaving the feed." },
      { date: "Sep 2026", t: "LinkAssist in ChatGPT, Claude and Cursor", d: "Connect once and write, schedule and publish posts from the AI tools you already use. Attach images and edit your User DNA there too." },
      { date: "Sep 2026", t: "Live voice mode", d: "Talk to Copilot out loud. Every voice turn goes through Copilot and stays in your chat, and voice typing is more reliable." },
      { date: "Sep 2026", t: "Copilot remembers your preferences", d: "Tell Copilot how you like to write once. It keeps your latest preference and drops the one it replaces." },
      { date: "Sep 2026", t: "Smoother dashboard and support", d: "Switching tabs no longer reloads your dashboard, and support opens from the account menu, with the chat bubble tucked away on phones." },
      { date: "Sep 2026", t: "Billing clarity", d: "Invoice status stays current, and a banner flags an unpaid invoice." },
      { date: "Sep 2026", t: "Post version history", d: "Every edit to a post is kept. Compare earlier versions and restore one in a click." },
      { date: "Sep 2026", t: "Template library", d: "A curated library of proven post structures. Pick one and your draft follows its shape, in your words." },
      { date: "Sep 2026", t: "Analytics by date range", d: "Pick any range and see your numbers in your own timezone, not the server's." },
      { date: "Sep 2026", t: "Faster, live Copilot", d: "Copilot replies stream in as they are written, and posts come back noticeably faster." },
      { date: "Sep 2026", t: "Marketing site v2", d: "New homepage, pricing, tools and blog. Same product, calmer surface." },
      { date: "Aug 2026", t: "Consistency tracker", d: "An activity heatmap, weekly goals and custom activities, so showing up becomes a habit you can see." },
      { date: "Aug 2026", t: "News feed in Idea Labs", d: "A live news feed across topics to spark timely post ideas." },
      { date: "Aug 2026", t: "Copilot, rebuilt", d: "Strategy chat is now Copilot. Chats live in the sidebar, one clean card per post, and the post opens straight in the editor." },
      { date: "Aug 2026", t: "Stronger hooks", d: "Several opening lines are written and scored for every post, and the strongest one leads." },
      { date: "Jul 2026", t: "New User DNA page", d: "Your positioning, audience and voice in four simple cards, saved in one go." },
      { date: "Jul 2026", t: "Post editor rework", d: "A reworked editor with your LinkedIn media gallery and live Chrome extension status." },
      { date: "Jul 2026", t: "Product tour and live chat", d: "A guided tour for new users, plus in-app chat support when you get stuck." },
      { date: "Jun 2026", t: "Company page publishing", d: "Post to the LinkedIn company pages you admin, not just your personal profile." },
      { date: "Jun 2026", t: "Scheduled comments", d: "Queue a follow-up comment that goes live right after your post publishes." },
      { date: "Jun 2026", t: "Workspaces", d: "Work on several drafts side by side without losing your place." },
      { date: "Jun 2026", t: "Campaigns, redesigned", d: "A simpler four-step flow to plan a run of posts around one goal." },
      { date: "Jun 2026", t: "New plans and 7-day free trial", d: "Clearer plans with usage you can see, and self-serve billing from settings." },
      { date: "May 2026", t: "Guided onboarding", d: "Set up your Brand DNA step by step, with drafts that autosave as you go." },
      { date: "Apr 2026", t: "Strategy frameworks", d: "Six LinkedIn strategies, from authority building to hiring brand, matched to your goal." },
    ],
  },
  {
    version: "v1",
    span: "May 2025 – February 2026",
    summary: "The first LinkAssist: generate LinkedIn posts, schedule them, and grow from there.",
    entries: [
      { date: "Feb 2026", t: "Multi-image posts", d: "Attach up to nine images to a single post." },
      { date: "Jan 2026", t: "Past posts on the calendar", d: "See what you already published alongside what is scheduled." },
      { date: "Dec 2025", t: "AI strategy chat", d: "Talk through your LinkedIn strategy with an assistant that knows your profile and posts." },
      { date: "Dec 2025", t: "Chrome extension", d: "Write thoughtful comments and save posts to your swipe file without leaving LinkedIn." },
      { date: "Dec 2025", t: "Repurposing and analytics", d: "Turn existing content into LinkedIn posts, and track how your posts perform." },
      { date: "Nov 2025", t: "Post templates", d: "Start from a template instead of a blank page." },
      { date: "Oct 2025", t: "Campaign approvals", d: "Review and approve campaign posts before anything goes live." },
      { date: "Sep 2025", t: "AI images", d: "Generate an image to go with your post." },
      { date: "Aug 2025", t: "Writing style profile", d: "LinkAssist learns your about and writing style so drafts sound like you." },
      { date: "Jun 2025", t: "Drafts and campaigns", d: "Save posts as drafts and schedule a run of posts in one campaign." },
      { date: "May 2025", t: "LinkAssist alpha", d: "The first release: generate a LinkedIn post and schedule it." },
    ],
  },
];

function Timeline({ entries }) {
  return (
    <ul style={{ padding: 0, listStyle: "none", margin: 0, position: "relative" }}>
      <span
        aria-hidden
        style={{
          position: "absolute", left: 7, top: 10, bottom: 10, width: 2,
          background: "linear-gradient(180deg, rgba(10,102,194,0.35), rgba(15,20,26,0.08))",
          borderRadius: 99,
        }}
      />
      {entries.map((e) => (
        <li key={e.t} style={{ padding: "18px 0 18px 36px", position: "relative" }}>
          <span style={{
            position: "absolute", left: 0, top: 24, width: 16, height: 16, borderRadius: 99,
            background: "#fff", border: `3px solid ${V2.blue}`,
          }} />
          <div style={{ font: "600 12px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".08em" }}>{e.date}</div>
          <div style={{ marginTop: 8, font: "800 20px/1.25 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.02em" }}>{e.t}</div>
          <p style={{ marginTop: 6, font: "400 15px/1.55 var(--font-sans-brand)", color: "#525B66" }}>{e.d}</p>
        </li>
      ))}
    </ul>
  );
}

export default function ChangelogPage() {
  return (
    <InteriorPage
      label="LinkAssist · Changelog"
      eyebrow="Product · Changelog"
      title="What shipped."
      accent="v1 to v2."
      sub="The short list of things that actually changed how people show up on LinkedIn, newest first."
    >
      {RELEASES.map((r) => (
        <WhitePanel key={r.version}>
          <div className="flex flex-wrap items-center gap-3">
            <span style={{
              font: "800 13px/1 var(--font-sans-brand)", color: "#fff", background: V2.blue,
              padding: "7px 12px", borderRadius: 9999, letterSpacing: ".04em",
            }}>
              {r.version}
            </span>
            <span style={{ font: "500 13px/1 var(--font-sans-brand)", color: "#8B95A1" }}>{r.span}</span>
          </div>
          <p style={{
            marginTop: 14, maxWidth: 680,
            font: "500 16px/1.55 var(--font-sans-brand)", color: V2.ink,
          }}>
            {r.summary}
          </p>
          <div style={{ marginTop: 8 }}>
            <Timeline entries={r.entries} />
          </div>
        </WhitePanel>
      ))}
    </InteriorPage>
  );
}
