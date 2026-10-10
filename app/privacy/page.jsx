import { InteriorPage, LegalList, LegalSection, LegalTable, PillLink, WhitePanel } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/privacy",
  title: "Privacy Policy - LinkAssist",
  description: "How LinkAssist collects, uses, stores and protects your data, including your LinkedIn account information and billing details.",
});

const SUMMARY = [
  { t: "We never sell your data", d: "We don't sell or rent personal data, or share your content with advertisers or data brokers." },
  { t: "Your posts power only you", d: "Your LinkedIn posts are used only to match your own writing style. No cross-user training." },
  { t: "AI providers don't train on it", d: "Our AI providers process requests under API terms that don't use your data to train their models." },
  { t: "Payments stay with Chargebee", d: "Card details are entered on Chargebee's hosted checkout and never reach our servers." },
  { t: "Stored in India", d: "Our database, files and AI style data are hosted in AWS Mumbai (ap-south-1)." },
  { t: "You stay in control", d: "Ask for a copy of your data, a correction or deletion at any time." },
];

const sub = { fontWeight: 600, color: V2.ink };

export default function PrivacyPage() {
  return (
    <InteriorPage
      label="LinkAssist · Privacy"
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      sub="What we collect, why, where it lives and the choices you have. Effective January 1, 2026 · Last updated October 10, 2026 · Version 3.0."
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

      <LegalSection n={1} title="About us" intro="LinkAssist is an AI-powered SaaS platform and Chrome extension that helps professionals create LinkedIn content. We handle your personal data with care and transparency.">
        <LegalTable
          head={["Detail", "Value"]}
          rows={[
            ["Company", "LinkAssist"],
            ["Location", "Uttar Pradesh, India"],
            ["Contact email", "support@linkassist.ai"],
            ["Website", "linkassist.ai"],
          ]}
        />
      </LegalSection>

      <LegalSection n={2} title="Chrome extension disclosures">
        <p>
          <span style={sub}>Chrome Web Store Limited Use.</span> LinkAssist&apos;s use and transfer of information received from Google APIs adheres to the Chrome Web
          Store User Data Policy, including the Limited Use requirements. We use this data only to provide and improve the core functionality of the LinkAssist
          extension and platform.
        </p>
        <LegalList
          items={[
            "Storage permission: caches your sign-in token and preferences locally.",
            "ActiveTab and scripting permissions: read a post only when you trigger the AI assistant, and insert the reply you choose into the comment box.",
            "Website content access: captures post text and media only when you use \"Save to Swipe File\".",
          ]}
        />
        <p>We do not monitor your browsing history or collect data from websites other than LinkedIn and our own service domains.</p>
      </LegalSection>

      <LegalSection n={3} title="Information we collect" intro="We collect only what's needed to provide LinkAssist's features.">
        <LegalTable
          head={["Category", "What we collect", "Source", "Legal basis"]}
          rows={[
            ["Account data", "Name, email address, phone number (if you provide it). You sign in with LinkedIn, so we hold no password.", "You, LinkedIn sign-in", "Contract"],
            ["LinkedIn profile", "Name, headline, profile picture, profile URL, public ID", "LinkedIn OAuth", "Contract + consent"],
            ["Professional details", "Position, company, work experience, education", "LinkedIn OAuth", "Contract + consent"],
            ["LinkedIn analytics", "Follower count, connections, profile views, impressions", "LinkedIn", "Legitimate interest"],
            ["Your LinkedIn posts", "Text, media links, timestamps and engagement (up to 500 posts)", "LinkedIn, with your consent", "Consent"],
            ["Content you create", "AI drafts, comments, saved posts, scheduled content", "You (web app, extension)", "Contract"],
            ["Billing data", "Billing name, address, GSTIN, plan, payment status and invoice history", "You, Chargebee", "Contract + legal obligation"],
            ["Usage data", "Feature usage, clicks, session length, errors", "Web app, extension", "Legitimate interest"],
            ["Technical data", "IP address, browser, operating system, device ID, access times", "Server logs", "Legitimate interest"],
          ]}
        />
        <p style={sub}>We do not collect:</p>
        <LegalList
          items={[
            "Full card numbers or CVV codes. You enter these only on Chargebee's hosted checkout.",
            "Health information.",
            "Your LinkedIn messages or DMs.",
            "Private information about your connections.",
            "Posts you view but don't interact with.",
            "Location beyond the region implied by your IP address.",
          ]}
        />
      </LegalSection>

      <LegalSection n={4} title="How we use your information">
        <LegalList
          items={[
            "Service delivery: generating LinkedIn posts, comments and ideas, and publishing what you schedule.",
            "Personalisation: building your User DNA and writing style from your own posts.",
            "Account and billing: managing your account and subscription, and processing payments through Chargebee.",
            "Communication: service updates, billing notices, product emails and support replies. You can unsubscribe from product emails at any time.",
          ]}
        />
        <p style={sub}>AI and your data</p>
        <LegalList
          items={[
            "We send the prompts needed for each request to our AI providers: Anthropic (Claude), OpenAI and Google (Gemini) for writing and images, and Perplexity and Tavily for web research.",
            "These providers process API requests under terms that do not use your data to train their models. They may keep request logs for a limited period (typically up to 30 days) for safety and abuse monitoring.",
            "We analyse your LinkedIn posts only to match your writing style. Your style data is stored in our own database and is never shared with other users.",
            "Your data never trains a model for anyone else.",
          ]}
        />
      </LegalSection>

      <LegalSection n={5} title="Who we share it with" intro="We share data only with the service providers that run LinkAssist, and only what each one needs.">
        <LegalTable
          head={["Provider", "Purpose"]}
          rows={[
            ["Amazon Web Services", "Application hosting, file storage and caching (Mumbai, India)"],
            ["MongoDB Atlas", "Database and AI style search (AWS Mumbai, India)"],
            ["Chargebee", "Subscriptions, payment processing through its payment partners, invoicing and GST"],
            ["Anthropic", "AI content generation"],
            ["OpenAI", "AI content generation and embeddings"],
            ["Google (Gemini)", "AI image generation"],
            ["Perplexity, Tavily", "Web research for content ideas"],
            ["Encharge", "Product and onboarding emails"],
            ["Email provider (SMTP)", "Transactional emails such as sign-in and account notices"],
            ["Cloudflare", "DNS, content delivery and security"],
            ["Sentry", "Error monitoring"],
            ["Google Analytics", "Website analytics"],
          ]}
        />
        <p>
          <span style={sub}>Change notice.</span> We will notify you 30 days before adding a new provider that processes your personal or production data, by email,
          with a dashboard notice, and by updating this list.
        </p>
        <p style={sub}>We will never:</p>
        <LegalList
          items={[
            "Sell your personal data to advertisers or data brokers.",
            "Share your LinkedIn credentials with anyone.",
            "Use your data to train AI for other users.",
            "Share your content with competing services.",
          ]}
        />
      </LegalSection>

      <LegalSection n={6} title="Storage, security and retention">
        <LegalTable
          head={["Data", "Where it's stored"]}
          rows={[
            ["Account and content data", "MongoDB Atlas, AWS Mumbai, India"],
            ["Uploaded files and images", "Amazon S3, Mumbai, India"],
            ["Writing-style data", "MongoDB Atlas Vector Search, AWS Mumbai, India"],
            ["Billing records and invoices", "Chargebee"],
            ["AI requests", "Processed by the AI provider, mainly in the United States, under the limits in Section 4"],
          ]}
        />
        <p style={sub}>Security measures</p>
        <LegalList
          items={[
            "AES-256-GCM encryption for stored LinkedIn access tokens, and encryption at rest by our infrastructure providers.",
            "TLS 1.2+ for data in transit.",
            "Role-based access with least privilege.",
            "Error monitoring, alerting and rate limiting.",
          ]}
        />
        <p style={sub}>Retention</p>
        <LegalTable
          head={["Data", "How long", "Then"]}
          rows={[
            ["Active account data", "While your account is active", "-"],
            ["LinkedIn posts used for your style", "While your account is active", "Deleted with your account"],
            ["Deleted account data", "30-day recovery period", "Permanently deleted"],
            ["Invoices and billing records", "7 years after the transaction", "Required by Indian tax law"],
            ["Server and audit logs", "About 7 days in our database", "Moved to an encrypted archive in AWS Mumbai"],
            ["Encrypted backups", "90 days", "Overwritten"],
            ["AI provider request logs", "Up to 30 days", "Deleted by the provider"],
          ]}
        />
      </LegalSection>

      <LegalSection n={7} title="Cookies and tracking">
        <LegalTable
          head={["Tool", "Purpose", "Type"]}
          rows={[
            ["NextAuth session", "Keeps you signed in (up to 30 days) and protects forms against CSRF", "Essential"],
            ["Extension token", "Signs the Chrome extension in", "Essential"],
            ["Chargebee", "Runs the secure checkout and billing portal pages", "Essential"],
            ["Cloudflare", "Bot detection and DDoS protection", "Security"],
            ["Google Analytics", "Website analytics", "Analytics"],
            ["Encharge", "Measures product email engagement", "Analytics"],
          ]}
        />
        <p>We do not use advertising cookies or third-party ad pixels such as the Facebook Pixel or Google Ads.</p>
      </LegalSection>

      <LegalSection n={8} title="Your rights" intro="Under India's Digital Personal Data Protection Act, 2023, you can:">
        <LegalList
          items={[
            "Access: request a copy of the personal data we hold about you.",
            "Correction: fix inaccurate or incomplete information.",
            "Erasure: request permanent deletion of your data.",
            "Portability: receive your data in JSON format.",
          ]}
        />
        <p>
          To exercise a right, email support@linkassist.ai from your registered address with a subject such as &quot;Data Access Request&quot; or &quot;Data Deletion
          Request&quot;. We may ask you to verify your identity, and we respond within 30 days.
        </p>
      </LegalSection>

      <LegalSection n={9} title="Common questions">
        <p><span style={sub}>Do you sell my data?</span> No. We never sell, rent or share personal data with advertisers, data brokers or third parties, except the service providers in Section 5.</p>
        <p><span style={sub}>Is my LinkedIn data used to train AI for other users?</span> No. Your posts are analysed only to match your own writing style.</p>
        <p><span style={sub}>Where is my data stored?</span> In AWS Mumbai, India: our database, files and style data. AI requests are processed by the providers in Section 4, mainly in the United States.</p>
        <p><span style={sub}>Do you store my card details?</span> No. You enter them on Chargebee&apos;s hosted checkout, and Chargebee and its payment partners process them.</p>
        <p><span style={sub}>How long do you keep my data after I delete my account?</span> 30 days for recovery, then it&apos;s permanently deleted. Encrypted backups are overwritten within 90 days, and invoices are kept for 7 years as Indian tax law requires.</p>
        <p><span style={sub}>Are you SOC 2 or ISO 27001 certified?</span> Not yet. Our infrastructure and billing providers, including AWS, MongoDB Atlas and Chargebee, hold these certifications, and we follow industry best practices.</p>
      </LegalSection>

      <LegalSection n={10} title="Children's privacy">
        <p>
          LinkAssist is not intended for anyone under 18. We do not knowingly collect children&apos;s data, and we delete it if we find any. If you believe a child has
          given us data, contact support@linkassist.ai.
        </p>
      </LegalSection>

      <LegalSection n={11} title="Changes to this policy">
        <p>
          For significant changes we email you 30 days in advance and show a notice in your dashboard. The &quot;last updated&quot; date above always reflects the
          current version. If you continue to use LinkAssist after a change, you accept the new policy; if you disagree, you can delete your account.
        </p>
      </LegalSection>

      <LegalSection n={12} title="Contact us">
        <LegalTable
          head={["For", "How", "Response time"]}
          rows={[
            ["Privacy questions", "support@linkassist.ai", "Within 72 hours"],
            ["Data rights requests", "support@linkassist.ai, with the request type in the subject", "Within 30 days, per the DPDP Act 2023"],
          ]}
        />
      </LegalSection>

      <WhitePanel>
        <p style={{ font: "400 14px/1.6 var(--font-sans-brand)", color: "#525B66" }}>
          By using LinkAssist, you acknowledge that you have read and understood this Privacy Policy. Version 3.0 (Chrome Web Store compliant) · Last updated October 10, 2026.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <PillLink href="/terms">Terms of Service</PillLink>
          <PillLink href="/dpa">Data Processing Addendum</PillLink>
        </div>
      </WhitePanel>
    </InteriorPage>
  );
}
