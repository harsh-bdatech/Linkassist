import { InteriorPage, WhitePanel, PillLink } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";

export const metadata = {
  title: "Careers — LinkAssist",
  description: "Open roles at LinkAssist. A small team shipping daily LinkedIn showup.",
};

const VALUES = [
  { t: "Outcomes", d: "We ship ‘one post live by Tuesday’, not ‘AI-powered’." },
  { t: "Quiet", d: "No streaks, no popups. The product should feel like an assistant." },
  { t: "Inside the rules", d: "Official LinkedIn auth. Human-like delays. Always." },
  { t: "India-first", d: "We price and hire for India first, then the rest of the world." },
];

const ROLES = [
  {
    t: "Founding designer",
    loc: "Bengaluru or remote",
    tag: "Design",
    d: "Owns the whole product surface — marketing, app, and the quiet in-between. You ship taste, not decks.",
  },
  {
    t: "Full-stack engineer",
    loc: "Remote · India-first",
    tag: "Engineering",
    d: "LinkedIn auth, queues, and a Next.js surface that has to stay fast. Small team, real users, no theatre.",
  },
];

export default function CareersPage() {
  return (
    <InteriorPage
      label="LinkAssist · Careers"
      eyebrow="Company · Careers"
      title="A small team."
      accent="Twelve thousand teachers."
      sub="We hire slowly. If you care about daily showup more than launch theatre, write to us."
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {VALUES.map((v) => (
          <div
            key={v.t}
            style={{
              background: "#fff",
              border: "1px solid rgba(15,20,26,0.08)",
              borderRadius: 18,
              padding: 18,
            }}
          >
            <div style={{ font: "700 15px/1.2 var(--font-sans-brand)", color: V2.ink }}>{v.t}</div>
            <p style={{ marginTop: 8, font: "400 13px/1.5 var(--font-sans-brand)", color: "#525B66" }}>{v.d}</p>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {ROLES.map((r) => (
          <WhitePanel key={r.t}>
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
              <div style={{ maxWidth: 640 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                  <span style={{
                    font: "600 11px/1 var(--font-sans-brand)", color: V2.blue, background: V2.coralTint,
                    padding: "6px 10px", borderRadius: 9999, letterSpacing: ".06em",
                  }}>{r.tag}</span>
                  <span style={{ font: "500 13px/1 var(--font-sans-brand)", color: "#8B95A1" }}>{r.loc}</span>
                </div>
                <div style={{ marginTop: 12, font: "800 24px/1.2 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.025em" }}>{r.t}</div>
                <p style={{ marginTop: 10, font: "400 15px/1.55 var(--font-sans-brand)", color: "#525B66" }}>{r.d}</p>
              </div>
              <PillLink href="/contact">Apply</PillLink>
            </div>
          </WhitePanel>
        ))}
      </div>
    </InteriorPage>
  );
}
