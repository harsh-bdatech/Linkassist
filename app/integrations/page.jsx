import { InteriorPage, WhitePanel, TrialButton } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/integrations",
  title: "Integrations - LinkAssist",
  description: "LinkAssist connects through official LinkedIn authentication. See what’s available now and what’s on the roadmap.",
});

const NOW = [
  { t: "LinkedIn (official)", d: "Personal, Premium, Sales Navigator, or Recruiter - connected with LinkedIn’s official authentication." },
  { t: "Scheduling queue", d: "Approve, edit, or skip posts up to the minute they go live. No extra calendar app." },
  { t: "Analytics", d: "Reactions, comments, and cadence in one place so you know what to write next." },
  { t: "ChatGPT, Claude & Cursor", d: "Write, schedule, and publish in your voice from the AI app you already use. Attach images and edit your User DNA too. One click to connect." },
  { t: "Chrome extension", d: "Copilot in a side panel on LinkedIn, plus AI comments and a swipe file, without leaving the feed." },
];

const NEXT = [
  { t: "Slack", d: "Draft alerts and weekly recaps in the channels you already live in." },
  { t: "Notion / Docs", d: "Pull briefs and swipe files from the docs your team already keeps." },
  { t: "CRM", d: "Push inbound from comments and DMs into the pipeline you close in." },
];

export default function IntegrationsPage() {
  return (
    <InteriorPage
      label="LinkAssist · Integrations"
      eyebrow="Product · Integrations"
      title="Works with LinkedIn first."
      accent="The rest is coming."
      sub="LinkedIn connects through official auth only. That’s the hard rule. Your AI apps and browser connect on top of it, and the rest ships when it can stay that quiet."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <WhitePanel>
          <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".14em" }}>AVAILABLE NOW</div>
          <ul style={{ marginTop: 18, padding: 0, listStyle: "none", display: "grid", gap: 18 }}>
            {NOW.map((i, idx) => (
              <li key={i.t} style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 12 }}>
                <span style={{
                  width: 40, height: 40, borderRadius: 12, background: V2.coralTint, color: V2.blue,
                  display: "flex", alignItems: "center", justifyContent: "center", font: "700 12px/1 var(--font-sans-brand)",
                }}>{String(idx + 1).padStart(2, "0")}</span>
                <span>
                  <span style={{ display: "block", font: "700 16px/1.3 var(--font-sans-brand)", color: V2.ink }}>{i.t}</span>
                  <span style={{ display: "block", marginTop: 4, font: "400 14px/1.55 var(--font-sans-brand)", color: "#525B66" }}>{i.d}</span>
                </span>
              </li>
            ))}
          </ul>
          <TrialButton />
        </WhitePanel>
        <WhitePanel>
          <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: "#8B95A1", letterSpacing: ".14em" }}>ON THE ROADMAP</div>
          <ul style={{ marginTop: 18, padding: 0, listStyle: "none", display: "grid", gap: 18 }}>
            {NEXT.map((i) => (
              <li key={i.t}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ font: "700 16px/1.3 var(--font-sans-brand)", color: V2.ink }}>{i.t}</div>
                  <span style={{
                    font: "600 10px/1 var(--font-sans-brand)", letterSpacing: ".08em", color: "#8B95A1",
                    border: "1px solid rgba(15,20,26,0.1)", padding: "4px 8px", borderRadius: 9999,
                  }}>SOON</span>
                </div>
                <p style={{ marginTop: 6, font: "400 14px/1.55 var(--font-sans-brand)", color: "#525B66" }}>{i.d}</p>
              </li>
            ))}
          </ul>
        </WhitePanel>
      </div>
    </InteriorPage>
  );
}
