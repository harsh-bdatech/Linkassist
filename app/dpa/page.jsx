import { InteriorPage, WhitePanel, PillLink } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/dpa",
  title: "Data Processing Addendum - LinkAssist",
  description: "How LinkAssist processes personal data on your behalf. Request a signed DPA from support.",
});

const POINTS = [
  { t: "Roles", d: "LinkAssist is the processor. You remain the controller of your LinkedIn and account data." },
  { t: "Purpose", d: "We process data only to provide the service: drafting, scheduling, analytics, and support." },
  { t: "Sub-processors", d: "Infrastructure, billing (Chargebee), email, and AI providers needed to run the product. The full list is in our Privacy Policy. We don’t sell personal data." },
  { t: "Security", d: "Encryption in transit, access controls, and official LinkedIn authentication - no browser scraping." },
  { t: "Deletion", d: "You can request export or deletion of account data. We’ll confirm within the timelines in our Privacy Policy." },
  { t: "Contact", d: "For DPA execution or questions, email support@linkassist.ai with the subject “DPA”." },
];

export default function DpaPage() {
  return (
    <InteriorPage
      label="LinkAssist · DPA"
      eyebrow="Legal · DPA"
      title="Data Processing Addendum"
      sub="This page summarises how we process personal data on your behalf. For the full legal terms, request a signed DPA."
      cta={false}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {POINTS.map((p) => (
          <WhitePanel key={p.t}>
            <div style={{ font: "700 18px/1.3 var(--font-sans-brand)", color: V2.ink }}>{p.t}</div>
            <p style={{ marginTop: 8, font: "400 14.5px/1.55 var(--font-sans-brand)", color: "#525B66" }}>{p.d}</p>
          </WhitePanel>
        ))}
      </div>
      <WhitePanel>
        <p style={{ font: "400 14px/1.6 var(--font-sans-brand)", color: "#525B66" }}>
          Effective with the Privacy Policy dated January 1, 2026. This summary is for convenience - the signed DPA controls if one is in place.
        </p>
        <PillLink href="/privacy">Read the Privacy Policy</PillLink>
      </WhitePanel>
    </InteriorPage>
  );
}
