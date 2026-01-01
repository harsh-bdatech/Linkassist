"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Import components
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";

export default function RefundPage() {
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

        <h1 className="text-4xl font-bold mb-8">
          Refund and Cancellation Policy
        </h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-6">
            linkassist.ai - Effective Date: January 1, 2026
          </p>

          <section className="mb-8">
            <p className="mb-6">
              At linkassist.ai, our goal is to provide a powerful and intuitive
              AI tool to elevate your LinkedIn presence. We want you to be
              satisfied with our service. This policy outlines your rights and
              our procedures regarding cancellations and refunds.
            </p>

            <p className="mb-8">
              By subscribing to our services, you acknowledge that you have
              read, understood, and agree to be bound by this policy.
            </p>
          </section>

          <section className="mb-8">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  1. Cancellation Policy
                </h2>
                <p className="mb-4">
                  We believe in giving you full control over your subscription.
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      How to Cancel:
                    </h3>
                    <p>
                      You can cancel your subscription at any time directly from
                      your account dashboard or billing settings. There are no
                      cancellation fees.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Effect of Cancellation:
                    </h3>
                    <p>
                      When you cancel, your subscription will remain active
                      until the end of your current paid billing period (monthly
                      or annual). You will continue to have full access to all
                      your subscribed features until this date.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Future Billings:
                    </h3>
                    <p>
                      You will not be charged for any subsequent billing cycles
                      after cancellation.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      No Pro-Rata Refunds for Cancellation:
                    </h3>
                    <p>
                      Please note that cancelling a subscription does not
                      automatically trigger a refund for the partially used
                      period. For refunds, please see Section 2 below.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  2. Refund Policy
                </h2>
                <p className="mb-4">
                  Our refund policy is designed to allow you to test our service
                  while protecting us from the costs associated with content
                  generation.
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Eligibility for a Refund:
                    </h3>
                    <p className="mb-2">
                      We offer a refund on your very first subscription payment
                      provided you meet both of the following conditions:
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>
                        <strong>Timeframe:</strong> You must request the refund
                        within 7 (seven) calendar days of your initial purchase.
                      </li>
                      <li>
                        <strong>Usage Limit:</strong> Your account usage during
                        these 7 days has not exceeded 5 content generations.
                        This allows you to adequately test the platform&apos;s
                        capabilities without extensive use.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      When Refunds Are Not Provided:
                    </h3>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>
                        <strong>Subscription Renewals:</strong> This refund
                        policy applies only to your initial subscription. We do
                        not offer refunds on any renewal payments (monthly or
                        annual). We send reminder emails before your renewal
                        date to ensure you have time to cancel if you wish.
                      </li>
                      <li>
                        <strong>Exceeding Usage Limits:</strong> If you have
                        used the service beyond the specified usage limit within
                        the 7-day window, you will not be eligible for a refund.
                      </li>
                      <li>
                        <strong>After 7 Days:</strong> No refunds will be
                        granted for requests made after the 7-day period from
                        the initial purchase date.
                      </li>
                      <li>
                        <strong>Upgrades or Downgrades:</strong> Payments made
                        for subscription upgrades are non-refundable.
                      </li>
                      <li>
                        <strong>&quot;Change of Mind&quot;:</strong> As our
                        service involves significant computational costs for AI
                        generation, we cannot offer refunds simply for a change
                        of mind after the eligibility period.
                      </li>
                      <li>
                        <strong>Taxes:</strong> Please note that any applicable
                        taxes, such as GST, are non-refundable.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  3. How to Request a Refund
                </h2>
                <p className="mb-4">
                  If you meet the eligibility criteria outlined in Section 2:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    Please send an email to our support team at{" "}
                    <a
                      href="mailto:support@linkassist.ai"
                      className="text-blue-600 hover:text-blue-800"
                    >
                      support@linkassist.ai
                    </a>{" "}
                    from the email address associated with your linkassist.ai
                    account.
                  </li>
                  <li>
                    Use the subject line: &quot;Refund Request - [Your Account
                    Email]&quot;.
                  </li>
                  <li>
                    In the email body, please briefly state the reason for your
                    request.
                  </li>
                </ul>
                <p className="mt-4">
                  Our team will review your request against the eligibility
                  criteria and process it within 7-10 business days. Approved
                  refunds will be credited back to the original method of
                  payment.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  4. Technical Issues
                </h2>
                <p>
                  If you are unable to use the linkassist.ai service due to a
                  persistent technical failure or extended downtime originating
                  from our end, please contact our support team immediately. We
                  will investigate the issue, and if we determine it&apos;s a
                  fault on our side, we may, at our discretion, offer a partial
                  pro-rata refund or a service credit for the affected period.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  5. Governing Law and Jurisdiction
                </h2>
                <p>
                  This Refund and Cancellation Policy shall be governed by and
                  construed in accordance with the laws of India. You agree that
                  any legal action or proceeding arising out of or relating to
                  this policy will be brought exclusively in the competent
                  courts of New Delhi, India.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  6. Policy Modifications
                </h2>
                <p>
                  linkassist.ai reserves the right to modify this policy at any
                  time. We will notify you of any significant changes by posting
                  the new policy on our website or by sending you an email. Your
                  continued use of our service after such changes have been made
                  constitutes your acceptance of the new policy.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">7. Contact Us</h2>
                <p>
                  If you have any questions about this policy, please don&apos;t
                  hesitate to contact us at{" "}
                  <a
                    href="mailto:support@linkassist.ai"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    support@linkassist.ai
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
