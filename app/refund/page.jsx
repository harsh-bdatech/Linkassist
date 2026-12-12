import { InteriorPage, LegalList, LegalSection, PillLink, WhitePanel } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/refund",
  title: "Refund & Cancellation Policy - LinkAssist",
  description: "How cancellations, free trials and refunds work for LinkAssist subscriptions billed through Chargebee.",
});

const SUMMARY = [
  { t: "Cancel anytime", d: "Cancel from your account. Your plan stays active until the end of the billing period you've paid for." },
  { t: "Trial before you pay", d: "Every paid plan starts with a 7-day free trial. Cancel before it ends and you won't be charged." },
  { t: "First-payment refund", d: "Refunds on your first paid charge within 7 days, if you've used 5 content generations or fewer." },
  { t: "Billing by Chargebee", d: "Payments, invoices and renewal reminders are handled by Chargebee, our billing provider." },
];

export default function RefundPage() {
  return (
    <InteriorPage
      label="LinkAssist · Refund"
      eyebrow="Legal · Refunds"
      title="Refund & Cancellation Policy"
      sub="How cancelling, free trials and refunds work. Effective January 1, 2026 · Last updated October 10, 2026."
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
        title="Billing and payments"
        intro="LinkAssist subscriptions are billed through Chargebee, a subscription billing platform. By subscribing you agree to this policy."
      >
        <LegalList
          items={[
            "You pay on Chargebee's secure hosted checkout. Your card details go to Chargebee and its payment partners and never reach our servers.",
            "Plans are billed monthly, quarterly or yearly, in Indian Rupees (INR) unless stated otherwise.",
            "Chargebee issues your invoices, including GST, and emails them to you. You can view and download past invoices from the billing portal in your account.",
            "Before each renewal you receive a reminder, including the pre-debit notification required for recurring payments in India.",
          ]}
        />
      </LegalSection>

      <LegalSection n={2} title="Free trial">
        <LegalList
          items={[
            "New subscriptions start with a 7-day free trial. A payment method is collected at checkout to start the trial.",
            "If you cancel before the trial ends, you will not be charged.",
            "If you don't cancel, your first payment is taken when the trial ends and your chosen plan continues.",
          ]}
        />
      </LegalSection>

      <LegalSection n={3} title="Cancellation" intro="You stay in full control of your subscription. There are no cancellation fees.">
        <LegalList
          items={[
            "How to cancel: from the billing settings in your account, or by emailing support@linkassist.ai.",
            "Effect of cancelling: your plan stays active until the end of your current paid billing period, and you keep full access to your features until then. For example, if your billing period ends on October 31 and you cancel on October 10, you keep access until October 31.",
            "Future billing: you won't be charged for any billing period after you cancel.",
            "No pro-rata refunds: cancelling doesn't refund the unused part of the current period. For refunds, see Section 4.",
          ]}
        />
      </LegalSection>

      <LegalSection
        n={4}
        title="Refund policy"
        intro="Our refund policy lets you test the service properly while covering the computing costs of AI content generation."
      >
        <p style={{ fontWeight: 600, color: V2.ink }}>Eligibility. We refund your first paid charge if both of these are true:</p>
        <LegalList
          items={[
            "You request the refund within 7 calendar days of that first charge.",
            "You have used 5 content generations or fewer in that time.",
          ]}
        />
        <p style={{ fontWeight: 600, color: V2.ink }}>Refunds are not provided for:</p>
        <LegalList
          items={[
            "Renewal payments (monthly, quarterly or yearly). You get a reminder before every renewal so you can cancel in time.",
            "Accounts that used more than 5 content generations within the 7-day window.",
            "Requests made more than 7 days after the first charge.",
            "Payments for upgrades or plan changes.",
            "A change of mind after the eligibility period, because AI generation has real computing costs.",
            "Taxes such as GST, which are non-refundable.",
          ]}
        />
      </LegalSection>

      <LegalSection n={5} title="How to request a refund">
        <LegalList
          items={[
            "Email support@linkassist.ai from the email address on your LinkAssist account.",
            "Use the subject line \"Refund Request - [your account email]\" and briefly tell us why.",
            "We review the request against Section 4 and process it within 7-10 business days.",
            "Approved refunds are issued through Chargebee to your original payment method. Your bank may take a few extra days to show it.",
          ]}
        />
      </LegalSection>

      <LegalSection n={6} title="Technical issues">
        <p>
          If a persistent technical failure or extended downtime on our side stops you from using LinkAssist, contact support right away. If we confirm the fault
          is ours, we may, at our discretion, offer a partial pro-rata refund or a service credit for the affected period.
        </p>
      </LegalSection>

      <LegalSection n={7} title="Governing law and jurisdiction">
        <p>
          This policy is governed by the laws of India. Any legal action relating to it will be brought exclusively in the competent courts of New Delhi, India.
        </p>
      </LegalSection>

      <LegalSection n={8} title="Changes to this policy">
        <p>
          We may update this policy. We&apos;ll tell you about significant changes by email or by posting the new version here. Continuing to use LinkAssist after a
          change means you accept the updated policy.
        </p>
      </LegalSection>

      <WhitePanel>
        <p style={{ font: "400 14px/1.6 var(--font-sans-brand)", color: "#525B66" }}>
          Questions about this policy? Email support@linkassist.ai. Effective January 1, 2026 · Last updated October 10, 2026.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <PillLink href="/terms">Terms of Service</PillLink>
          <PillLink href="/privacy">Privacy Policy</PillLink>
        </div>
      </WhitePanel>
    </InteriorPage>
  );
}
