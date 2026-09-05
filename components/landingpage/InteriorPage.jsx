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
