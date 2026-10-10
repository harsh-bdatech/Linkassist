"use client";

import Link from "next/link";
import MarketingShell, { PageHero } from "./MarketingShell";
import { CTAV2 } from "./SectionsD";
import { V2 } from "./Tokens";
import { startFreeTrial } from "@/lib/landingCta";

export function InteriorPage({
  label,
  eyebrow,
  title,
  accent,
  sub,
  children,
  wide = true,
  cta = true,
}) {
  return (
    <MarketingShell label={label}>
      <PageHero eyebrow={eyebrow} title={title} accent={accent} sub={sub} />
      <section style={{ padding: "0 0 80px" }}>
        <div
          className={wide ? "max-w-[1100px]" : "max-w-[860px]"}
          style={{ margin: "0 auto", padding: "0 24px", display: "grid", gap: 18 }}
        >
          {children}
        </div>
      </section>
      {cta && <CTAV2 />}
    </MarketingShell>
  );
}

export function WhitePanel({ children }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid rgba(15,20,26,0.08)",
        borderRadius: 24,
        padding: "28px 26px",
        boxShadow: "0 18px 50px -36px rgba(0,102,178,0.35)",
      }}
    >
      {children}
    </div>
  );
}

export function PillLink({ href, children }) {
  return (
    <Link
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        marginTop: 22,
        padding: "12px 18px",
        borderRadius: 9999,
        background: V2.blueGrad,
        color: "#fff",
        font: "600 14px/1 var(--font-sans-brand)",
        textDecoration: "none",
        boxShadow: "0 10px 22px -12px rgba(0,102,178,0.55)",
      }}
    >
      {children}
    </Link>
  );
}

export function TrialButton({ children = "Start free for 7 days" }) {
  return (
    <button
      type="button"
      onClick={() => startFreeTrial("Interior page")}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        marginTop: 22,
        padding: "12px 18px",
        borderRadius: 9999,
        background: V2.blueGrad,
        color: "#fff",
        font: "600 14px/1 var(--font-sans-brand)",
        border: 0,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

const LEGAL_TEXT = { font: "400 14.5px/1.65 var(--font-sans-brand)", color: "#3F4A56" };

/** A numbered policy section: heading, optional intro, then any content. */
export function LegalSection({ n, title, intro, children }) {
  return (
    <WhitePanel>
      <h2 id={`section-${n}`} style={{ font: "700 20px/1.3 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.01em", scrollMarginTop: 110 }}>
        <span style={{ color: V2.blue, marginRight: 8 }}>{n}.</span>{title}
      </h2>
      {intro && <p style={{ ...LEGAL_TEXT, marginTop: 10 }}>{intro}</p>}
      <div style={{ marginTop: 14, display: "grid", gap: 14, ...LEGAL_TEXT }}>{children}</div>
    </WhitePanel>
  );
}

export function LegalList({ items }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6, listStyle: "disc" }}>
      {items.map((item) => <li key={typeof item === "string" ? item : item.key}>{item}</li>)}
    </ul>
  );
}

export function LegalTable({ head, rows }) {
  return (
    <div style={{ overflowX: "auto", border: "1px solid rgba(15,20,26,0.08)", borderRadius: 14 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", font: "400 13.5px/1.5 var(--font-sans-brand)" }}>
        <thead>
          <tr style={{ background: "#F3F7FC" }}>
            {head.map((h) => (
              <th key={h} style={{ textAlign: "left", padding: "10px 14px", font: "600 12.5px/1.3 var(--font-sans-brand)", color: V2.ink, whiteSpace: "nowrap" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} style={{ borderTop: "1px solid rgba(15,20,26,0.06)" }}>
              {r.map((c, i) => (
                <td key={i} style={{ padding: "10px 14px", color: i === 0 ? V2.ink : "#525B66", fontWeight: i === 0 ? 600 : 400, verticalAlign: "top" }}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
