import MarketingShell, { PageHero } from "@/components/landingpage/MarketingShell";
import { CTAV2 } from "@/components/landingpage/SectionsD";
import { ContactForm } from "@/components/contact/ContactForm";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/contact",
  title: "Contact LinkAssist - Talk to Sales or Support",
  description:
    "Reach Sales, Support, or Partnerships. We'll help you evaluate LinkAssist, pricing, onboarding, and more.",
});

const CHANNELS = [
  { n: "01", title: "Support", desc: "Account, billing, or something broken in the product.", email: "support@linkassist.ai" },
  { n: "02", title: "Sales", desc: "Plans, pricing, onboarding, and whether Pro is right for your team.", email: "support@linkassist.ai" },
  { n: "03", title: "Partnerships", desc: "Agencies, affiliates, co-marketing, and integrations.", email: "support@linkassist.ai" },
];

export default function ContactPage() {
  return (
    <MarketingShell label="LinkAssist · Contact">
      <PageHero
        eyebrow="Company · Contact"
        title="Talk to a human."
        accent="We’ll reply."
        sub="Sales, support, or partnerships - pick a lane. We typically respond within 1–2 business days."
      />

      <section style={{ padding: "0 24px 28px" }}>
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {CHANNELS.map((c) => (
            <div
              key={c.title}
              style={{
                background: "#fff",
                border: "1px solid rgba(15,20,26,0.08)",
                borderRadius: 22,
                padding: 24,
                boxShadow: "0 18px 50px -36px rgba(0,102,178,0.35)",
              }}
            >
              <div style={{ font: "700 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".14em" }}>CHANNEL {c.n}</div>
              <div style={{ marginTop: 12, font: "800 22px/1.15 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.02em" }}>{c.title}</div>
              <p style={{ marginTop: 8, font: "400 14.5px/1.55 var(--font-sans-brand)", color: "#525B66", minHeight: 48 }}>{c.desc}</p>
              <a
                href={`mailto:${c.email}`}
                style={{
                  marginTop: 16,
                  display: "inline-flex",
                  padding: "10px 14px",
                  borderRadius: 9999,
                  background: V2.coralTint,
                  color: V2.blue,
                  font: "600 13px/1 var(--font-sans-brand)",
                  textDecoration: "none",
                }}
              >
                {c.email}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="contact-form" style={{ padding: "0 24px 40px" }}>
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-5 gap-5">
          <div className="md:col-span-3">
            <ContactForm />
          </div>
          <aside className="md:col-span-2" style={{ display: "grid", gap: 16, alignContent: "start" }}>
            <div
              style={{
                background: "#fff",
                border: "1px solid rgba(15,20,26,0.08)",
                borderRadius: 22,
                padding: 24,
              }}
            >
              <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".14em" }}>OFFICE</div>
              <div style={{ marginTop: 10, font: "700 18px/1.25 var(--font-sans-brand)", color: V2.ink }}>Ghaziabad, India</div>
              <p style={{ marginTop: 10, font: "400 14.5px/1.55 var(--font-sans-brand)", color: "#525B66" }}>
                B-233, 2nd Floor, Pacific Business Park, Sahibabad, Ghaziabad, UP- 201306
              </p>
            </div>
            <div
              style={{
                background: V2.creamDeep,
                border: "1px solid rgba(15,20,26,0.06)",
                borderRadius: 22,
                padding: 24,
              }}
            >
              <div style={{ font: "600 11px/1 var(--font-sans-brand)", color: V2.coral, letterSpacing: ".14em" }}>HOURS</div>
              <div style={{ marginTop: 10, font: "700 18px/1.25 var(--font-sans-brand)", color: V2.ink }}>Mon–Fri</div>
              <p style={{ marginTop: 8, font: "400 14.5px/1.55 var(--font-sans-brand)", color: "#525B66" }}>
                9:00–18:00 IST. We don’t do weekend ticket theatre - if it’s urgent, say so in the subject.
              </p>
            </div>
          </aside>
        </div>
      </section>
      <CTAV2 />
    </MarketingShell>
  );
}
