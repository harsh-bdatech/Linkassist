import { InteriorPage, WhitePanel, PillLink } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/careers",
  title: "Careers - LinkAssist",
  description: "LinkAssist is hiring soon.",
});

export default function CareersPage() {
  return (
    <InteriorPage
      label="LinkAssist · Careers"
      eyebrow="Company · Careers"
      title="We're hiring"
      accent="soon."
      sub="No open roles right now. Check back shortly."
    >
      <WhitePanel>
        <div className="flex flex-col items-center text-center gap-5" style={{ padding: "12px 0" }}>
          <span style={{
            font: "600 11px/1 var(--font-sans-brand)", color: V2.blue, background: V2.coralTint,
            padding: "6px 12px", borderRadius: 9999, letterSpacing: ".08em", textTransform: "uppercase",
          }}>
            Hiring soon
          </span>
          <p style={{ maxWidth: 520, font: "400 15px/1.6 var(--font-sans-brand)", color: "#525B66" }}>
            Want to be first to hear when we open roles? Drop us a note.
          </p>
          <PillLink href="/contact">Get in touch</PillLink>
        </div>
      </WhitePanel>
    </InteriorPage>
  );
}
