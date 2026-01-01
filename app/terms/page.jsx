"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Import components
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";

export default function TermsPage() {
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

        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-6">
            Last Updated: January 1, 2026
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. About LinkAssist</h2>
            <p>
              LinkAssist is an AI tool that helps users create LinkedIn content.
              The Service is provided by LinkAssist, having its office at Uttar
              Pradesh, India and contact at support@linkassist.ai. These Terms
              govern your use of linkassist.ai, the web app, and related
              services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Acceptance</h2>
            <p>
              By creating an account or using the Service, you agree to these
              Terms and our Privacy Policy. If you do not agree, do not use the
              Service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Eligibility</h2>
            <p>
              You must be at least 18 years old and have authority to bind
              yourself or your business. You cannot use the Service where local
              law forbids it.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              4. Account and Security
            </h2>
            <p>
              Provide accurate details when you register. Keep your password
              safe. You are responsible for all activity in your account. Tell
              us at support@linkassist.ai if you suspect misuse.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              5. What the Service Does
            </h2>
            <p>
              LinkAssist lets you draft and manage LinkedIn posts, hooks,
              captions, and related assets. It may connect to third party
              services that you choose, such as LinkedIn. We may add, change, or
              remove features at any time.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Acceptable Use</h2>
            <p className="mb-4">
              Use the Service only for lawful business purposes. You agree that
              you will not:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Send spam or bulk unsolicited messages.</li>
              <li>Post or generate illegal, harmful, or infringing content.</li>
              <li>
                Try to bypass rate limits, security controls, or access the
                source code.
              </li>
              <li>
                Copy, modify, or host the Service for others without permission.
              </li>
              <li>Scrape LinkedIn or other sites, or break their terms.</li>
              <li>Misuse personal data collected through the Service.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Your Content</h2>
            <p>
              You own your prompts, inputs, and outputs. You give us a
              worldwide, non-exclusive, royalty-free license to host and process
              that content to run the Service and to meet legal duties. We do
              not use your inputs or outputs to train public models. We may use
              anonymised usage data to improve the Service. If you opt in to
              share prompts or outputs for product improvement, you can opt out
              later.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              8. AI and Model Providers
            </h2>
            <p>
              AI outputs can be wrong or unsafe if used without care. You should
              review before posting. We may use our own models and third party
              model providers. Their terms may apply to you. We may filter or
              block content that breaks these Terms or law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              9. Third Party Services
            </h2>
            <p>
              If you connect LinkedIn or any other service, their terms and
              privacy rules apply. We are not responsible for third party
              services or any change made by them.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              10. Fees, Trials, and Taxes
            </h2>
            <p>
              Paid plans are billed as per the pricing shown on our site or
              order form. Fees are in INR unless stated otherwise. Plans
              auto-renew unless you cancel before the renewal date. Except as
              required by law or our refund policy, fees are non-refundable. You
              are responsible for all taxes, levies, and duties.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              11. Fair Use and Limits
            </h2>
            <p>
              We may apply usage caps, rate limits, storage limits, or
              throttling to keep the Service stable. We may suspend or restrict
              accounts that exceed fair use or abuse the Service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              12. Intellectual Property
            </h2>
            <p>
              We own the Service, software, design, and branding. You get a
              limited, non-transferable, revocable license to use the Service as
              per these Terms. Do not reverse engineer, copy, or create
              derivative works.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">13. Confidentiality</h2>
            <p>
              If you access non-public information about the Service, keep it
              confidential. This includes benchmarks and test results.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              14. Privacy and Data Protection
            </h2>
            <p>
              We process personal data as described in our Privacy Policy. You
              must follow Indian data laws when you upload or process personal
              data, including the Digital Personal Data Protection Act, 2023.
              You are the data fiduciary for end-user data you bring to the
              Service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">15. Security</h2>
            <p>
              We use standard security measures. No system is fully secure. You
              are responsible for secure use of your account and devices.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              16. Publicity and Feedback
            </h2>
            <p>
              We may use your name and logo on our customer lists and site,
              unless you opt out by email. Feedback you give may be used by us
              without restriction or payment.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              17. Beta and Trial Features
            </h2>
            <p>
              We may offer beta or trial features. They are for testing and may
              change or stop at any time. They are provided without warranties.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              18. Suspension and Termination
            </h2>
            <p>
              You may cancel at any time from the dashboard or by email. We may
              suspend or terminate your access if you breach these Terms, do not
              pay fees, or if required by law. After termination, your access
              ends. We will handle your data as per our retention policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">19. Disclaimer</h2>
            <p>
              The Service is provided on an "as is" and "as available" basis. We
              do not promise any specific results, uptime, or that outputs will
              be accurate or fit for a purpose.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              20. Limitation of Liability
            </h2>
            <p>
              To the maximum extent allowed by law, we are not liable for
              indirect, incidental, special, or punitive damages. Our total
              liability for all claims in a 12-month period will not exceed the
              fees you paid for the Service in that period.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">21. Indemnity</h2>
            <p>
              You will defend and indemnify us from claims and losses that arise
              from your use of the Service, your content, or your breach of
              these Terms or law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              22. Compliance with Platform Rules
            </h2>
            <p>
              You must follow the LinkedIn User Agreement, API rules, and any
              rate limits or posting rules. We are not affiliated with LinkedIn
              or Microsoft. If LinkedIn or any platform restricts your account,
              this is outside our control.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              23. Export and Sanctions
            </h2>
            <p>
              You confirm you are not barred from using the Service under Indian
              law or applicable sanctions rules. Do not use the Service in
              violation of export controls.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              24. Changes to the Service or Terms
            </h2>
            <p>
              We may update these Terms. If changes are important, we will
              notify you in the app or by email. Continued use means you accept
              the updated Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              25. Governing Law and Disputes
            </h2>
            <p>
              These Terms are governed by the laws of India. Courts in Delhi
              will have exclusive jurisdiction.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              26. Notices and Grievance Officer
            </h2>
            <p className="mb-4">
              Legal notices and user concerns can be sent to:
            </p>
            <p className="mb-2">Grievance Officer: Ambesh Tiwari</p>
            <p className="mt-2">
              Email:{" "}
              <a
                href="mailto:support@linkassist.ai"
                className="text-blue-600 hover:text-blue-800"
              >
                support@linkassist.ai
              </a>
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">27. Contact</h2>
            <p>Questions about these Terms: support@linkassist.ai</p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
