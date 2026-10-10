import { InteriorPage, WhitePanel } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/brand",
  title: "Brand kit - LinkAssist",
  description: "Logo and colour guidance for press, partners, and anyone writing about LinkAssist.",
});

const TOKENS = [
  { name: "LinkedIn blue", value: "#0066B2", use: "Primary buttons, links, key UI" },
  { name: "Ink", value: "#0F141A", use: "Headlines and body" },
  { name: "Cream", value: "#F8FBFF", use: "Page backgrounds" },
  { name: "Accent", value: "#0A66C2", use: "Highlights and serif accents" },
];

const RULES = [
  { ok: true, t: "Give the icon breathing room", d: "Keep clear space equal to the antenna height on all sides." },
  { ok: true, t: "Use the official blue", d: "On cream or white. On photography, place it on a light card." },
  { ok: false, t: "Don’t recolour the robot", d: "No gradients, outlines, drop shadows, or inverted fills." },
  { ok: false, t: "Don’t lock it up with other marks", d: "Never combine with LinkedIn’s logo or squeeze it into a wordmark of your own." },
];

export default function BrandKitPage() {
  return (
    <InteriorPage
      label="LinkAssist · Brand kit"
      eyebrow="Resources · Brand kit"
      title="Use the mark."
      accent="Don’t reinvent it."
      sub="Logo, colour, and a few hard rules - for press, partners, and anyone writing about LinkAssist."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <WhitePanel>
          <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".14em" }}>LOCKUP</div>
          <div style={{
            marginTop: 18, display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
            minHeight: 160, borderRadius: 18, background: V2.cream, border: "1px solid rgba(15,20,26,0.06)",
          }}>
            <img src="/assets/logo-icon.png" alt="LinkAssist icon" width={72} height={72} style={{ borderRadius: 18 }} />
            <span style={{ font: "800 28px/1 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.03em" }}>LinkAssist</span>
          </div>
          <div style={{
            marginTop: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
            minHeight: 120, borderRadius: 18, background: V2.blue,
          }}>
            <img src="/assets/logo-icon.png" alt="" width={56} height={56} style={{ borderRadius: 14, background: "#fff", padding: 6 }} />
            <span style={{ font: "800 24px/1 var(--font-sans-brand)", color: "#fff", letterSpacing: "-0.03em" }}>LinkAssist</span>
          </div>
          <p style={{ marginTop: 16, font: "400 14px/1.55 var(--font-sans-brand)", color: "#525B66" }}>
            Download{" "}
            <a href="/assets/logo-icon.png" style={{ color: V2.blue }}>icon</a>
            {" · "}
            <a href="/assets/logo.png" style={{ color: V2.blue }}>full logo</a>.
          </p>
        </WhitePanel>
        <WhitePanel>
          <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".14em" }}>COLOUR</div>
          <ul style={{ marginTop: 18, padding: 0, listStyle: "none", display: "grid", gap: 10 }}>
            {TOKENS.map((t) => (
              <li key={t.name} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ width: 56, height: 56, borderRadius: 14, background: t.value, border: "1px solid rgba(15,20,26,0.08)", flexShrink: 0 }} />
                <span>
                  <span style={{ display: "block", font: "700 15px/1.2 var(--font-sans-brand)", color: V2.ink }}>{t.name}</span>
                  <span style={{ display: "block", marginTop: 3, font: "500 13px/1 var(--font-sans-brand)", color: "#8B95A1" }}>{t.value}</span>
                  <span style={{ display: "block", marginTop: 4, font: "400 13px/1.4 var(--font-sans-brand)", color: "#525B66" }}>{t.use}</span>
                </span>
              </li>
            ))}
          </ul>
        </WhitePanel>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RULES.map((r) => (
          <WhitePanel key={r.t}>
            <div style={{ font: "700 11px/1 var(--font-sans-brand)", color: r.ok ? V2.blue : "#B45309", letterSpacing: ".12em" }}>
              {r.ok ? "DO" : "DON’T"}
            </div>
            <div style={{ marginTop: 10, font: "700 18px/1.25 var(--font-sans-brand)", color: V2.ink }}>{r.t}</div>
            <p style={{ marginTop: 8, font: "400 14px/1.55 var(--font-sans-brand)", color: "#525B66" }}>{r.d}</p>
          </WhitePanel>
        ))}
      </div>
    </InteriorPage>
  );
}
