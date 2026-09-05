import Link from "next/link";
import MarketingShell from "@/components/landingpage/MarketingShell";
import { V2 } from "@/components/landingpage/Tokens";

export const metadata = {
  title: "Page Not Found | LinkAssist",
  description: "The page you're looking for doesn't exist or has been removed.",
};

export default function NotFound() {
  return (
    <MarketingShell label="LinkAssist · 404">
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "140px 24px 80px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 480 }}>
          <div style={{ font: "800 72px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: "-0.04em" }}>404</div>
          <h1 style={{ marginTop: 16, font: "800 32px/1.15 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.03em" }}>
            This page doesn’t exist
          </h1>
          <p style={{ marginTop: 12, font: "400 16px/1.55 var(--font-sans-brand)", color: "#525B66" }}>
            It may have moved. Try the homepage, tools, or blog.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/"
              style={{
                padding: "12px 18px",
                borderRadius: 9999,
                background: V2.blueGrad,
                color: "#fff",
                font: "600 14px/1 var(--font-sans-brand)",
                textDecoration: "none",
              }}
            >
              Go home
            </Link>
            <Link
              href="/blog"
              style={{
                padding: "12px 18px",
                borderRadius: 9999,
                border: "1px solid rgba(15,20,26,0.12)",
                color: V2.ink,
                font: "600 14px/1 var(--font-sans-brand)",
                textDecoration: "none",
                background: "#fff",
              }}
            >
              View blog
            </Link>
          </div>
        </div>
      </div>
    </MarketingShell>
  );
}
