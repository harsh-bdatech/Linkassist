import { InteriorPage, WhitePanel, PillLink } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/partners",
  title: "Partners - LinkAssist",
  description: "Agency and affiliate partnerships with LinkAssist.",
});

const PROGRAMS = [
  {
    n: "01",
    t: "Agencies",
    d: "Run more founder accounts without hiring another writer. Shared queue, white-glove onboarding, and a partner who stays inside LinkedIn’s rules.",
    points: ["Multi-account workspace", "Shared calendar & approvals", "Partner success lead"],
  },
  {
    n: "02",
    t: "Affiliates",
    d: "Recommend LinkAssist to an audience that already cares about showing up. Simple tracking. A clean rev-share. No spammy funnels.",
    points: ["Unique link & dashboard", "Monthly payouts", "Launch kit & copy"],
  },
  {
    n: "03",
    t: "Integrations",
    d: "If you build for operators - Slack, Notion, CRMs - and can stay as quiet as we are, we’ll talk about shipping together.",
    points: ["Official LinkedIn auth only", "No scraping partners", "Co-marketing when it ships"],
  },
];

export default function PartnersPage() {
  return (
    <InteriorPage
      label="LinkAssist · Partners"
      eyebrow="Company · Partners"
      title="Agencies, affiliates,"
      accent="operators."
      sub="If you already help founders show up on LinkedIn, we’d rather work with you than compete with a ghostwriter retainer."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PROGRAMS.map((p) => (
          <WhitePanel key={p.n}>
            <div style={{ font: "700 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".14em" }}>PROGRAM {p.n}</div>
            <div style={{ marginTop: 12, font: "800 22px/1.2 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.02em" }}>{p.t}</div>
            <p style={{ marginTop: 10, font: "400 14.5px/1.55 var(--font-sans-brand)", color: "#525B66" }}>{p.d}</p>
            <ul style={{ marginTop: 16, padding: 0, listStyle: "none", display: "grid", gap: 8 }}>
              {p.points.map((x) => (
                <li key={x} style={{ display: "flex", gap: 8, font: "500 13.5px/1.4 var(--font-sans-brand)", color: V2.ink }}>
                  <span style={{ color: V2.blue, flexShrink: 0 }}>→</span>
                  {x}
                </li>
              ))}
            </ul>
          </WhitePanel>
        ))}
      </div>
      <WhitePanel>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div style={{ font: "700 22px/1.25 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.02em" }}>Start a conversation</div>
            <p style={{ marginTop: 8, font: "400 15px/1.55 var(--font-sans-brand)", color: "#525B66", maxWidth: 520 }}>
              Tell us who you serve and how you work. We reply from support@linkassist.ai - usually within two business days.
            </p>
          </div>
          <PillLink href="/contact">Talk to partnerships</PillLink>
        </div>
      </WhitePanel>
    </InteriorPage>
  );
}
