"use client";

import { Calendar, CheckCircle, Clock, Video } from "./Icons";
import { startFreeTrial } from "@/lib/landingCta";
import { V2 } from "./Tokens";

const CHIPS = [
  { icon: Clock, label: "20 minutes" },
  { icon: Video, label: "Google Meet" },
  { icon: Calendar, label: "Invite on confirm" },
  { icon: CheckCircle, label: "No pitch deck" },
];

const ON_CALL = [
  { n: "01", t: "Walk the product", d: "DNA, ideas, writer, queue, analytics." },
  { n: "02", t: "Draft in your voice", d: "A live post so you can judge the output." },
  { n: "03", t: "Ask anything", d: "Pricing, safety, onboarding, Pro." },
];

export default function BookDemoView() {
  return (
    <>
      <section
        className="relative overflow-hidden"
        style={{ background: V2.cream, paddingTop: 112, paddingBottom: 8 }}
      >
        <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: -100,
              right: -60,
              width: 420,
              height: 420,
              background: "radial-gradient(closest-side, rgba(0,102,178,0.16), transparent 70%)",
            }}
          />
        </div>

        <div className="relative max-w-[920px] mx-auto px-6 lg:px-10 text-center">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 9999,
              background: "#fff",
              border: "1px solid rgba(15,20,26,0.08)",
              font: "500 12.5px/1 Geist",
              color: "#525B66",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral }} />
            Book a demo
          </div>

          <h1
            style={{
              marginTop: 18,
              font: "800 clamp(2rem, 4.6vw, 3.25rem)/1.05 Geist",
              color: V2.ink,
              letterSpacing: "-0.035em",
              textWrap: "balance",
            }}
          >
            Pick a time. We’ll show you{" "}
            <span
              style={{
                color: V2.coral,
                fontFamily: '"Instrument Serif", Georgia, serif',
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              the week shipping.
            </span>
          </h1>

          <p
            style={{
              margin: "14px auto 0",
              maxWidth: 520,
              font: "400 16.5px/1.55 Geist",
              color: "#525B66",
              textWrap: "pretty",
            }}
          >
            A live 20-minute walkthrough — not a recording, not a sales deck.
          </p>

          <ul
            className="flex flex-wrap justify-center gap-2"
            style={{ listStyle: "none", padding: 0, margin: "22px 0 0" }}
          >
            {CHIPS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 12px",
                  borderRadius: 9999,
                  background: "#fff",
                  border: "1px solid rgba(15,20,26,0.08)",
                  font: "500 13px/1 Geist",
                  color: V2.ink,
                }}
              >
                <Icon size={15} style={{ color: V2.blue }} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="book" style={{ padding: "28px 24px 20px" }}>
        <div
          className="max-w-[920px] mx-auto"
          style={{
            background: "#fff",
            border: "1px solid rgba(15,20,26,0.08)",
            borderRadius: 28,
            overflow: "hidden",
            boxShadow: "0 28px 60px -36px rgba(0,102,178,0.4)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              padding: "16px 20px",
              borderBottom: "1px solid rgba(15,20,26,0.06)",
              background: V2.cream,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ display: "flex", gap: 6 }}>
                {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                  <span key={c} style={{ width: 10, height: 10, borderRadius: 99, background: c }} />
                ))}
              </span>
              <span style={{ font: "600 13.5px/1 Geist", color: V2.ink }}>
                Choose a date and time
              </span>
            </div>
            <span style={{ font: "500 12.5px/1 Geist", color: "#8B95A1" }}>
              Times in your timezone
            </span>
          </div>

          <iframe
            src="https://link.bdatechnologies.com/widget/booking/80wPLJB5MIo5fktKX161"
            style={{ width: "100%", border: "none", display: "block", minHeight: 720 }}
            scrolling="no"
            id="b7gtCDVK4LdbbJlA4hyE_1766840814898"
            title="Book a Demo with LinkAssist"
          />
        </div>
      </section>

      <section style={{ padding: "8px 24px 48px" }}>
        <div className="max-w-[920px] mx-auto">
          <div
            className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(15,20,26,0.06)]"
            style={{
              background: "#fff",
              border: "1px solid rgba(15,20,26,0.08)",
              borderRadius: 22,
              overflow: "hidden",
            }}
          >
            {ON_CALL.map((item) => (
              <div key={item.n} style={{ padding: "18px 20px" }}>
                <div style={{ font: "700 11px/1 Geist", color: V2.coral, letterSpacing: ".12em" }}>
                  {item.n}
                </div>
                <div style={{ marginTop: 8, font: "700 15px/1.25 Geist", color: V2.ink }}>
                  {item.t}
                </div>
                <p style={{ marginTop: 6, font: "400 13.5px/1.45 Geist", color: "#525B66" }}>
                  {item.d}
                </p>
              </div>
            ))}
          </div>

          <p
            style={{
              marginTop: 28,
              textAlign: "center",
              font: "400 14.5px/1.5 Geist",
              color: "#5C6670",
            }}
          >
            Prefer to try it yourself?{" "}
            <button
              type="button"
              onClick={() => startFreeTrial("Book a demo")}
              style={{
                background: "none",
                border: 0,
                padding: 0,
                color: V2.blue,
                font: "600 14.5px/1.5 Geist",
                cursor: "pointer",
                textDecoration: "underline",
                textUnderlineOffset: 3,
              }}
            >
              Start free for 7 days
            </button>
          </p>
        </div>
      </section>
    </>
  );
}
