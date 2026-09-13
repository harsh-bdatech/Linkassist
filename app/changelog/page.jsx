import { InteriorPage, WhitePanel } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";

export const metadata = {
  title: "Changelog - LinkAssist",
  description: "What shipped in LinkAssist - quietly, and in order.",
};

const ENTRIES = [
  { date: "Sep 2026", t: "Marketing site v2", d: "New homepage, pricing, tools, and blog - same product, calmer surface." },
  { date: "May 2026", t: "Style-matched drafts", d: "Posts trained on your own writing, not generic industry templates." },
  { date: "Jan 2026", t: "Official LinkedIn auth", d: "Human-like delays, no browser automation, account stays inside the rules." },
  { date: "2025", t: "Calm weekly queue", d: "Plan a week in minutes, edit until the minute it posts." },
];

export default function ChangelogPage() {
  return (
    <InteriorPage
      label="LinkAssist · Changelog"
      eyebrow="Product · Changelog"
      title="What shipped."
      accent="Quietly."
      sub="We don’t do launch-week noise. Here is the short list of things that actually changed how people show up."
    >
      <WhitePanel>
        <ul style={{ padding: 0, listStyle: "none", margin: 0, position: "relative" }}>
          <span
            aria-hidden
            style={{
              position: "absolute", left: 7, top: 10, bottom: 10, width: 2,
              background: "linear-gradient(180deg, rgba(0,102,178,0.35), rgba(15,20,26,0.08))",
              borderRadius: 99,
            }}
          />
          {ENTRIES.map((e) => (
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
      </WhitePanel>
    </InteriorPage>
  );
}
