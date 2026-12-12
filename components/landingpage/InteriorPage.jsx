"use client";

import Link from "next/link";
import MarketingShell, { PageHero } from "./MarketingShell";
import { CTAV2 } from "./SectionsD";
import { V2 } from "./Tokens";
import { startFreeTrial } from "@/lib/landingCta";
import { TRIAL_CTA } from "@/lib/landingCopy";

export function InteriorPage({
  label,
  eyebrow,
  title,
  accent,
  sub,
  children,
  wide = true,
  cta = true,
  ctaCopy,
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
      {cta && <CTAV2 copy={ctaCopy} />}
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
        boxShadow: "0 18px 50px -36px rgba(10,102,194,0.35)",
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
        boxShadow: "0 10px 22px -12px rgba(10,102,194,0.55)",
      }}
    >
      {children}
    </Link>
  );
}

export function TrialButton({ children = TRIAL_CTA }) {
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

/** Visible Q&A that backs a page's FAQPage JSON-LD; the two must say the same thing. */
export function FaqPanel({ items, title = "Common questions" }) {
  return (
    <WhitePanel>
      <h2 style={{ font: "700 20px/1.3 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.01em" }}>{title}</h2>
      <div style={{ marginTop: 14, display: "grid", gap: 18 }}>
        {items.map(({ q, a }) => (
          <div key={q}>
            <h3 style={{ font: "600 15.5px/1.4 var(--font-sans-brand)", color: V2.ink }}>{q}</h3>
            <p style={{ ...LEGAL_TEXT, marginTop: 6 }}>{a}</p>
          </div>
        ))}
      </div>
    </WhitePanel>
  );
}

/** The short-answer card at the top of a page: the paragraph we want lifted into snippets. */
export function AnswerBox({ title, children }) {
  return (
    <WhitePanel>
      <h2 style={{ font: "700 20px/1.3 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.01em" }}>{title}</h2>
      <p style={{ ...LEGAL_TEXT, marginTop: 10, fontSize: 16 }}>{children}</p>
    </WhitePanel>
  );
}

export function CodeBlock({ children }) {
  return (
    <pre style={{ margin: 0, padding: "14px 16px", borderRadius: 12, background: V2.ink, color: "#E6EDF5", overflowX: "auto", font: "400 13px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace" }}>
      <code>{children}</code>
    </pre>
  );
}

/** Internal hrefs route client-side; external ones open in a new tab and pass no ranking. */
export function TextLink({ href, children }) {
  const style = { color: V2.coral, textDecoration: "underline", textUnderlineOffset: 3 };
  if (href.startsWith("/")) return <Link href={href} style={style}>{children}</Link>;
  if (!href.startsWith("http")) return <a href={href} style={style}>{children}</a>;
  return <a href={href} target="_blank" rel="nofollow noopener noreferrer" style={style}>{children}</a>;
}

export function CtaRow({ trial = TRIAL_CTA, href = "/pricing", label = "See pricing" }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <TrialButton>{trial}</TrialButton>
      {href && <PillLink href={href}>{label}</PillLink>}
    </div>
  );
}

/** Testimonials quoted exactly as they appear on the home page. */
export function QuotePanel({ title, quotes }) {
  return (
    <WhitePanel>
      <h2 style={{ font: "700 20px/1.3 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.01em" }}>{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ marginTop: 16 }}>
        {quotes.map(([text, name, role]) => (
          <figure key={name} style={{ margin: 0, padding: 18, borderRadius: 16, background: V2.coralBg, border: "1px solid rgba(15,20,26,0.06)" }}>
            <blockquote style={{ margin: 0, font: "500 15px/1.55 var(--font-sans-brand)", color: V2.ink }}>&ldquo;{text}&rdquo;</blockquote>
            <figcaption style={{ marginTop: 10, font: "400 13px/1.4 var(--font-sans-brand)", color: "#525B66" }}>
              <strong style={{ color: V2.ink }}>{name}</strong>, {role}
            </figcaption>
          </figure>
        ))}
      </div>
    </WhitePanel>
  );
}
