import Link from "next/link";
import { InteriorPage, LegalList, LegalSection, LegalTable, PillLink, WhitePanel } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/terms",
  title: "Terms of Service - LinkAssist",
  description: "The terms that govern your use of LinkAssist, its web app, Chrome extension and LinkedIn content tools.",
});

const SUMMARY = [
  { t: "You own your content", d: "Your prompts, inputs and AI outputs are yours. We don't use your content to train models." },
  { t: "Plans auto-renew", d: "Subscriptions renew each billing period until you cancel. Billing runs through Chargebee." },
  { t: "Cancel anytime", d: "Cancel from your account. Access continues until the end of the period you've paid for." },
  { t: "Review AI output", d: "AI can be wrong. You're responsible for checking content before it's posted." },
];

const link = { color: V2.blue, textDecoration: "underline" };
const sub = { fontWeight: 600, color: V2.ink };

export default function TermsPage() {
  return (
    <InteriorPage
      label="LinkAssist · Terms"
      eyebrow="Legal · Terms"
      title="Terms of Service"
      sub="The rules for using LinkAssist, written in plain English. Effective January 1, 2026 · Last updated October 10, 2026 · Version 3.0."
      wide={false}
      cta={false}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SUMMARY.map((p) => (
          <WhitePanel key={p.t}>
            <div style={{ font: "700 18px/1.3 var(--font-sans-brand)", color: V2.ink }}>{p.t}</div>
            <p style={{ marginTop: 8, font: "400 14.5px/1.55 var(--font-sans-brand)", color: "#525B66" }}>{p.d}</p>
          </WhitePanel>
        ))}
      </div>

      <LegalSection
        n={1}
        title="About LinkAssist"
        intro="LinkAssist is an AI-powered SaaS platform that helps users create LinkedIn content. These Terms govern your use of linkassist.ai, the web app, the Chrome extension and related services (the Service)."
      >
        <LegalTable
          head={["Detail", "Value"]}
          rows={[
            ["Service provider", "LinkAssist"],
            ["Location", "Uttar Pradesh, India"],
            ["Contact email", "support@linkassist.ai"],
            ["Website", "linkassist.ai"],
          ]}
        />
      </LegalSection>

      <LegalSection n={2} title="Acceptance and scope">
        <p>
          By creating an account or using the Service, you accept these Terms and our <Link href="/privacy" style={link}>Privacy Policy</Link>. If you do not agree,
          do not use the Service.
        </p>
      </LegalSection>

      <LegalSection n={3} title="Eligibility and accounts">
        <p><span style={sub}>Age.</span> You must be at least 18 years old and have authority to bind yourself or your business.</p>
        <p>
          <span style={sub}>Account security.</span> Provide accurate details when you register and keep your sign-in secure. You are responsible for all activity
          in your account. Tell us at support@linkassist.ai if you suspect misuse.
        </p>
        <p><span style={sub}>Restrictions.</span> You can&apos;t use the Service where local law forbids it or if you are on any sanctions list.</p>
      </LegalSection>

      <LegalSection n={4} title="What the Service does">
        <p>
          LinkAssist lets you draft and manage LinkedIn posts, comments, campaigns and related content. It may connect to third-party services you choose, such as
          LinkedIn. We may add, change or remove features at any time, and we&apos;ll notify you of material changes.
        </p>
      </LegalSection>

      <LegalSection n={5} title="Acceptable use" intro="Use the Service only for lawful business purposes. You agree not to:">
        <LegalList
          items={[
            "Send spam or bulk unsolicited messages.",
            "Post or generate illegal, harmful or infringing content.",
            "Try to bypass rate limits or security controls, or access our source code.",
            "Copy, modify or host the Service for others without permission.",
            "Scrape LinkedIn or other sites, or break their terms.",
            "Misuse personal data collected through the Service.",
          ]}
        />
      </LegalSection>

      <LegalSection n={6} title="Your content and intellectual property">
        <p>
          <span style={sub}>You own your content.</span> You own your prompts, inputs and outputs. You give us a worldwide, non-exclusive, royalty-free license to host
          and process that content to run the Service and meet legal duties. We do not use your content to train public models. We may use anonymised usage data to
          improve the Service. If you opt in to share prompts or outputs for product improvement, you can opt out later.
        </p>
        <p>
          <span style={sub}>We own the Service.</span> We own the Service, software, design and branding. You get a limited, non-transferable, revocable license to use
          it under these Terms. Do not reverse engineer, copy or create derivative works.
        </p>
      </LegalSection>

      <LegalSection n={7} title="AI output disclaimer">
        <p>AI outputs can be inaccurate, incomplete, biased or unsafe if used without care. Review all AI-generated content before you post it.</p>
        <p>
          <span style={sub}>Model providers.</span> We use third-party model providers, including Anthropic, OpenAI and Google. Their terms may also apply to you.
        </p>
        <p><span style={sub}>Content filtering.</span> We may filter or block content that breaks these Terms or the law.</p>
      </LegalSection>

      <LegalSection n={8} title="Third-party services">
        <p>
          If you connect LinkedIn or any other service, its terms and privacy rules apply. We are not responsible for third-party services or changes they make.
        </p>
      </LegalSection>

      <LegalSection n={9} title="Subscriptions, payments and taxes">
        <LegalTable
          head={["Item", "Details"]}
          rows={[
            ["Billing provider", "Subscriptions, payments and invoicing are handled by Chargebee. You pay on Chargebee's secure hosted checkout; card details never reach our servers."],
            ["Free trial", "Plans start with a 7-day free trial. A payment method is collected at checkout. Cancel before the trial ends and you aren't charged; otherwise the first payment is taken when it ends."],
            ["Currency", "INR (Indian Rupees) unless stated otherwise."],
            ["Billing periods", "Monthly, quarterly or yearly, at the prices shown on our pricing page or order form."],
            ["Auto-renewal", "Plans renew automatically at the end of each billing period until you cancel. You receive a reminder before each renewal."],
            ["Invoices", "Chargebee issues GST-compliant invoices and emails them to you. Past invoices are available in the billing portal in your account."],
            ["Price changes", "30 days' notice by email before changes take effect."],
            ["Refunds", <span key="r">Fees are non-refundable except as required by law or our <Link href="/refund" style={link}>Refund Policy</Link>.</span>],
            ["Taxes", "You are responsible for applicable taxes, levies and duties (18% GST in India)."],
          ]}
        />
        <p>
          <span style={sub}>Cancellation.</span> You may cancel at any time from your account&apos;s billing settings or by email. The Service stays available until
          the end of the current billing period.
        </p>
      </LegalSection>

      <LegalSection n={10} title="Fair use and rate limits">
        <p>
          We may apply usage caps, rate limits, storage limits or throttling to keep the Service stable for everyone. We may suspend or restrict accounts that exceed
          fair use or abuse the Service. Repeated violations may result in permanent termination.
        </p>
      </LegalSection>

      <LegalSection n={11} title="Privacy and data protection">
        <p>We process personal data as described in our <Link href="/privacy" style={link}>Privacy Policy</Link>.</p>
        <p>
          <span style={sub}>Your responsibilities.</span> You must follow Indian data laws, including the Digital Personal Data Protection Act, 2023, when you upload or
          process personal data. You are the data fiduciary for end-user data you bring to the Service.
        </p>
      </LegalSection>

      <LegalSection n={12} title="Security" intro="We use industry-standard security measures, including:">
        <LegalList
          items={[
            "AES-256-GCM encryption for stored LinkedIn access tokens.",
            "TLS 1.2+ encryption in transit.",
            "Role-based access controls.",
            "Error monitoring and alerting.",
          ]}
        />
        <p>No system is fully secure. You are responsible for secure use of your account and devices.</p>
      </LegalSection>

      <LegalSection n={13} title="Suspension and termination">
        <p><span style={sub}>Your rights.</span> You may cancel at any time from your account or by email to support@linkassist.ai.</p>
        <p><span style={sub}>Our rights.</span> We may suspend or terminate your access if you breach these Terms, do not pay fees, or if required by law.</p>
        <p>
          <span style={sub}>After termination.</span> Your access ends. We handle your data under our retention policy: a 30-day grace period, then permanent deletion.
        </p>
      </LegalSection>

      <LegalSection n={14} title="Disclaimer and limitation of liability">
        <p>
          The Service is provided on an &quot;as is&quot; and &quot;as available&quot; basis. We do not promise any specific results, uptime, or that outputs will be
          accurate or fit for a purpose.
        </p>
        <p>
          To the maximum extent allowed by law, we are not liable for indirect, incidental, special or punitive damages. Our total liability for all claims in a
          12-month period will not exceed the fees you paid for the Service in that period.
        </p>
      </LegalSection>

      <LegalSection n={15} title="Indemnity">
        <p>
          You will defend and indemnify us from claims and losses arising from your use of the Service, your content, or your breach of these Terms or the law. We
          will notify you promptly, let you run the defence, and help if you cover reasonable costs.
        </p>
      </LegalSection>

      <LegalSection n={16} title="Compliance with platform rules">
        <p>
          You must follow the LinkedIn User Agreement, its API rules, and any rate limits or posting rules. LinkAssist is not affiliated with LinkedIn or Microsoft.
          If LinkedIn or any platform restricts your account, that is outside our control and we are not responsible.
        </p>
      </LegalSection>

      <LegalSection n={17} title="Changes to the Service or Terms">
        <p>
          We may update these Terms. For important changes we will notify you in the app or by email at least 30 days before they take effect. Continued use means
          you accept the updated Terms. If you disagree, you may cancel before the changes take effect.
        </p>
      </LegalSection>

      <LegalSection n={18} title="Governing law and disputes">
        <LegalTable
          head={["Item", "Details"]}
          rows={[
            ["Governing law", "Laws of India"],
            ["Jurisdiction", "Courts in Delhi, India (exclusive venue)"],
          ]}
        />
      </LegalSection>

      <LegalSection n={19} title="Additional legal terms">
        <p><span style={sub}>Force majeure.</span> Neither of us owes damages for events we can&apos;t control, such as outages, disasters or war. Duties pause during the event. If it lasts 30 days, either side may cancel and we refund unused fees.</p>
        <p><span style={sub}>Assignment.</span> LinkAssist may transfer this agreement to an affiliate or buyer with 30 days&apos; notice. You may transfer it only with our written consent, which we won&apos;t unreasonably withhold.</p>
        <p><span style={sub}>Severability and no waiver.</span> If a clause is invalid, the rest still stands. Not enforcing a right once doesn&apos;t waive it later.</p>
        <p><span style={sub}>Export and sanctions.</span> You confirm you are not barred from using the Service under Indian law or applicable sanctions rules, and you will not use it in violation of export controls.</p>
        <p><span style={sub}>Publicity and feedback.</span> We may use your name and logo on our customer lists and site unless you opt out by email. We may use feedback you give without restriction or payment.</p>
        <p><span style={sub}>Beta and trial features.</span> Beta or trial features are for testing, may change or stop at any time, and are provided without warranties.</p>
      </LegalSection>

      <LegalSection n={20} title="Notices and grievance officer">
        <LegalTable
          head={["Contact", "Details"]}
          rows={[
            ["Grievance officer", "Ambesh Tiwari · support@linkassist.ai · legal notices and user concerns"],
            ["General questions", "support@linkassist.ai · we reply within 72 hours"],
          ]}
        />
      </LegalSection>

      <WhitePanel>
        <p style={{ font: "400 14px/1.6 var(--font-sans-brand)", color: "#525B66" }}>
          By using LinkAssist, you acknowledge that you have read, understood and agree to these Terms. Version 3.0 · Last updated October 10, 2026.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <PillLink href="/privacy">Privacy Policy</PillLink>
          <PillLink href="/refund">Refund Policy</PillLink>
        </div>
      </WhitePanel>
    </InteriorPage>
  );
}
