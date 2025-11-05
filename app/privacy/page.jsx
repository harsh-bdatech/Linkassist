"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Import components
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="mb-8">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
          >
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-6">
            LinkAssist.in - Effective Date: January 1, 2025
          </p>
          <p className="text-muted-foreground mb-6">
            Last Updated: January 1, 2025
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">About Us</h2>
            <p className="mb-4">
              LinkAssist.in is an AI-powered SaaS platform that helps
              professionals create compelling LinkedIn content. We are committed
              to protecting your privacy and handling your personal data with
              care and transparency.
            </p>
            <div className="space-y-2">
              <p>
                <strong>Company Name:</strong> LinkAssist
              </p>
              <p>
                <strong>Location:</strong> Uttar Pradesh, India
              </p>
              <p>
                <strong>Contact Email:</strong> support@linkassist.in
              </p>
              <p>
                <strong>Website:</strong> https://linkassist.in
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Information We Collect
            </h2>

            <h3 className="text-xl font-semibold mb-3">
              Personal Information You Provide
            </h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Account Information:</strong> Name, email address, phone
                number, professional details
              </li>
              <li>
                <strong>Profile Information:</strong> LinkedIn profile data,
                work experience, industry information
              </li>
              <li>
                <strong>Content Data:</strong> Text inputs, content preferences,
                generated content drafts
              </li>
              <li>
                <strong>Payment Information:</strong> Billing details, payment
                method information (processed securely through third-party
                payment processors)
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">
              Automatically Collected Information
            </h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Usage Data:</strong> How you interact with our platform,
                feature usage patterns
              </li>
              <li>
                <strong>Device Information:</strong> IP address, browser type,
                operating system, device identifiers
              </li>
              <li>
                <strong>Log Data:</strong> Access times, pages viewed, errors
                encountered
              </li>
              <li>
                <strong>Cookies and Tracking:</strong> We use cookies and
                similar technologies to enhance user experience
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              How We Use Your Information
            </h2>

            <h3 className="text-xl font-semibold mb-3">Primary Uses</h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Service Delivery:</strong> Providing AI-powered LinkedIn
                content generation and suggestions
              </li>
              <li>
                <strong>Personalization:</strong> Customizing content
                recommendations based on your professional profile
              </li>
              <li>
                <strong>Account Management:</strong> Creating and managing your
                account, processing payments
              </li>
              <li>
                <strong>Communication:</strong> Sending service updates, support
                responses, and important notifications
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">
              AI and Machine Learning
            </h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Content Generation:</strong> Using your inputs to create
                personalized LinkedIn posts, articles, and comments
              </li>
              <li>
                <strong>Service Improvement:</strong> Analyzing usage patterns
                to enhance our AI models (using aggregated, anonymized data
                only)
              </li>
              <li>
                <strong>Quality Assurance:</strong> Monitoring generated content
                for accuracy and relevance
              </li>
            </ul>
            <p className="mb-4">
              <strong>Important Note:</strong> We do NOT use your personal data
              to train our AI models for other users. Your content inputs remain
              private and are used solely for your content generation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Data Sharing and Disclosure
            </h2>

            <h3 className="text-xl font-semibold mb-3">
              Third-Party Service Providers
            </h3>
            <p className="mb-4">
              We may share your information with trusted service providers who
              assist us in:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Cloud hosting and data storage</li>
              <li>Payment processing</li>
              <li>Email communication services</li>
              <li>Analytics and performance monitoring</li>
              <li>Customer support tools</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Legal Requirements</h3>
            <p className="mb-4">
              We may disclose your information when required by law or to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Comply with legal processes or government requests</li>
              <li>Protect our rights, property, or safety</li>
              <li>Prevent fraud or abuse of our services</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">
              Business Transactions
            </h3>
            <p className="mb-4">
              In the event of a merger, acquisition, or sale of assets, your
              information may be transferred as part of the business
              transaction.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Data Security and Protection
            </h2>

            <h3 className="text-xl font-semibold mb-3">Security Measures</h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Encryption:</strong> All data is encrypted in transit
                and at rest using industry-standard protocols
              </li>
              <li>
                <strong>Access Controls:</strong> Strict access controls limit
                data access to authorized personnel only
              </li>
              <li>
                <strong>Regular Security Audits:</strong> We conduct regular
                security assessments and vulnerability testing
              </li>
              <li>
                <strong>Data Breach Response:</strong> We have procedures in
                place to detect, investigate, and respond to security incidents
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">
              Data Breach Notification
            </h3>
            <p className="mb-4">
              In the event of a data breach affecting your personal information,
              we will notify you and relevant authorities within 72 hours as
              required by applicable data protection laws.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Your Rights and Choices
            </h2>

            <h3 className="text-xl font-semibold mb-3">Data Subject Rights</h3>
            <p className="mb-4">
              Under the Digital Personal Data Protection Act (DPDP) 2023 and
              other applicable laws, you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Access:</strong> Request information about what personal
                data we hold about you
              </li>
              <li>
                <strong>Correction:</strong> Request correction of inaccurate or
                incomplete data
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your personal
                data (subject to legal obligations)
              </li>
              <li>
                <strong>Data Portability:</strong> Request a copy of your data
                in a structured, machine-readable format
              </li>
              <li>
                <strong>Objection:</strong> Object to processing of your
                personal data for specific purposes
              </li>
              <li>
                <strong>Consent Withdrawal:</strong> Withdraw consent where
                processing is based on consent
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">
              How to Exercise Your Rights
            </h3>
            <p className="mb-4">
              To exercise any of these rights, contact us at
              support@linkassist.in with:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Your full name and email address</li>
              <li>Specific request details</li>
              <li>Identity verification information</li>
            </ul>
            <p className="mb-4">
              We will respond to your request within 30 days.
            </p>

            <h3 className="text-xl font-semibold mb-3">Account Settings</h3>
            <p className="mb-4">You can also:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Update your account information through your dashboard</li>
              <li>Adjust privacy settings and communication preferences</li>
              <li>Delete specific content or generated drafts</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Data Retention</h2>

            <h3 className="text-xl font-semibold mb-3">Retention Periods</h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Account Data:</strong> Retained for the duration of your
                account plus 2 years after account closure
              </li>
              <li>
                <strong>Content Data:</strong> Generated content is retained for
                1 year or until you delete it
              </li>
              <li>
                <strong>Usage Analytics:</strong> Aggregated usage data retained
                for 3 years for service improvement
              </li>
              <li>
                <strong>Legal Compliance:</strong> Some data may be retained
                longer to comply with legal obligations
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Data Deletion</h3>
            <p className="mb-4">When you delete your account:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Personal information is deleted within 30 days</li>
              <li>
                Generated content is immediately removed from your account
              </li>
              <li>
                Some data may be retained in backups for up to 90 days for
                technical reasons
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Cookies and Tracking Technologies
            </h2>

            <h3 className="text-xl font-semibold mb-3">
              Types of Cookies We Use
            </h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Essential Cookies:</strong> Required for basic platform
                functionality
              </li>
              <li>
                <strong>Performance Cookies:</strong> Help us understand how
                users interact with our platform
              </li>
              <li>
                <strong>Functional Cookies:</strong> Remember your preferences
                and settings
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Cookie Management</h3>
            <p className="mb-4">
              You can control cookies through your browser settings. Note that
              disabling certain cookies may affect platform functionality.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Third-Party Integrations
            </h2>

            <h3 className="text-xl font-semibold mb-3">LinkedIn Integration</h3>
            <p className="mb-4">
              Our platform may integrate with LinkedIn&apos;s API to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Verify your professional profile</li>
              <li>Suggest relevant content topics</li>
              <li>Help schedule posts (with your explicit permission)</li>
            </ul>
            <p className="mb-4">
              We only access LinkedIn data that you explicitly authorize and in
              compliance with LinkedIn&apos;s Terms of Service.
            </p>

            <h3 className="text-xl font-semibold mb-3">Other Third Parties</h3>
            <p className="mb-4">
              We may integrate with other professional platforms or services. We
              will always seek your consent before accessing data from external
              services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              International Data Transfers
            </h2>
            <p className="mb-4">
              While we primarily process data within India, some service
              providers may be located outside India. When transferring data
              internationally, we ensure:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Adequate protection through standard contractual clauses</li>
              <li>Compliance with applicable data protection laws</li>
              <li>Regular monitoring of data protection practices</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Children&apos;s Privacy
            </h2>
            <p>
              Our service is not intended for individuals under 18 years of age.
              We do not knowingly collect personal information from children
              under 18. If we become aware that we have collected such
              information, we will delete it promptly.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Changes to This Privacy Policy
            </h2>

            <h3 className="text-xl font-semibold mb-3">Policy Updates</h3>
            <p className="mb-4">
              We may update this privacy policy from time to time to reflect:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Changes in our practices</li>
              <li>Updates to applicable laws</li>
              <li>New features or services</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">
              Notification of Changes
            </h3>
            <p className="mb-4">
              We will notify you of significant changes by:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Email notification to your registered email address</li>
              <li>Prominent notice on our platform</li>
              <li>
                Updated &quot;Last Modified&quot; date at the top of this policy
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Your Continued Use</h3>
            <p className="mb-4">
              Continued use of our service after policy changes constitutes
              acceptance of the updated terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Compliance and Governance
            </h2>

            <h3 className="text-xl font-semibold mb-3">
              Data Protection Officer
            </h3>
            <p className="mb-4">
              For data protection matters, you can contact our Data Protection
              Officer at: support@linkassist.in
            </p>

            <h3 className="text-xl font-semibold mb-3">
              Regulatory Compliance
            </h3>
            <p className="mb-4">We comply with:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Digital Personal Data Protection Act (DPDP) 2023, India</li>
              <li>Information Technology Act, 2000, India</li>
              <li>General Data Protection Regulation (GDPR) for EU users</li>
              <li>
                Other applicable local and international data protection laws
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Dispute Resolution</h3>
            <p className="mb-4">
              If you have concerns about our privacy practices:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Contact us directly at support@linkassist.in</li>
              <li>File a complaint with the Data Protection Board of India</li>
              <li>Seek resolution through appropriate legal channels</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
            <p>
              For questions, concerns, or requests related to this privacy
              policy:
            </p>
            <p className="mt-2">
              Email:{" "}
              <a
                href="mailto:support@linkassist.in"
                className="text-blue-600 hover:text-blue-800"
              >
                support@linkassist.in
              </a>
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
