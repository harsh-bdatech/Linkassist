"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Shield,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  Lock,
  FileText,
  Scale,
  Ban,
} from "lucide-react";
import Link from "next/link";

// Import components
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="mb-8">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4">Terms of Service</h1>
          <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
            <span>
              <strong>Effective Date:</strong> January 1, 2026
            </span>
            <span className="hidden sm:block">•</span>
            <span>
              <strong>Last Updated:</strong> January 5, 2026
            </span>
            <span className="hidden sm:block">•</span>
            <span>
              <strong>Version:</strong> 2.0
            </span>
          </div>
        </div>

        {/* Plain-English Summary Box */}
        <section className="mb-12 p-8 bg-white border-2 border-gray-300 rounded-xl shadow-sm">
          <div className="flex items-start gap-4">
            <FileText className="w-10 h-10 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-4">Plain-English Summary</h2>
              <p className="leading-relaxed mb-4">
                By using LinkAssist you agree to the rules below. We use short,
                clear sentences so you can read this quickly and understand your
                rights.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>You own your content and AI outputs</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Plans auto-renew unless you cancel</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>You can cancel anytime from dashboard</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>We don&apos;t use your content to train models</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm border p-8 md:p-12">
          {/* Section 1: About LinkAssist */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Users className="w-8 h-8 text-blue-600" />
              1. About LinkAssist
            </h2>
            <p className="mb-6 leading-relaxed">
              LinkAssist is an AI-powered SaaS platform that helps users create
              LinkedIn content. The Service is provided by LinkAssist, having
              its office at Uttar Pradesh, India. These Terms govern your use of
              linkassist.ai, the web app, Chrome extension, and related
              services.
            </p>
            <div className="p-6 border rounded-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Service Provider</p>
                  <p className="font-semibold">LinkAssist</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Location</p>
                  <p className="font-semibold">Uttar Pradesh, India</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Contact Email</p>
                  <p className="font-semibold">
                    <a
                      href="mailto:support@linkassist.ai"
                      className="text-blue-600 hover:text-blue-700"
                    >
                      support@linkassist.ai
                    </a>
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Website</p>
                  <p className="font-semibold">
                    <a
                      href="https://linkassist.ai"
                      className="text-blue-600 hover:text-blue-700"
                    >
                      linkassist.ai
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Acceptance */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-blue-600" />
              2. Acceptance & Scope
            </h2>
            <div className="p-6 border-2 border-blue-600 rounded-xl">
              <p className="leading-relaxed">
                By creating an account or using the Service, you accept these
                Terms and our{" "}
                <Link
                  href="/privacy"
                  className="font-semibold underline text-blue-600 hover:text-blue-700"
                >
                  Privacy Policy
                </Link>
                . If you do not agree, do not use the Service.
              </p>
            </div>
          </section>

          {/* Section 3: Eligibility */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-600" />
              3. Eligibility & Accounts
            </h2>
            <div className="space-y-4">
              <div className="p-5 border rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  Age Requirement
                </h4>
                <p className="text-sm text-muted-foreground">
                  You must be at least <strong>18 years old</strong> and have
                  authority to bind yourself or your business.
                </p>
              </div>
              <div className="p-5 border rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-blue-600" />
                  Account Security
                </h4>
                <p className="text-sm text-muted-foreground">
                  Provide accurate details when you register. Keep your password
                  safe. You are responsible for all activity in your account.
                  Tell us at{" "}
                  <a
                    href="mailto:support@linkassist.ai"
                    className="underline font-semibold text-blue-600"
                  >
                    support@linkassist.ai
                  </a>{" "}
                  if you suspect misuse.
                </p>
              </div>
              <div className="p-5 border rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Ban className="w-5 h-5" />
                  Restrictions
                </h4>
                <p className="text-sm text-muted-foreground">
                  You cannot use the Service where local law forbids it or if
                  you are on any sanctions list.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: What the Service Does */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              4. What the Service Does
            </h2>
            <p className="mb-4 leading-relaxed">
              LinkAssist lets you draft and manage LinkedIn posts, comments,
              campaigns, and related content. It may connect to third-party
              services that you choose, such as LinkedIn.
            </p>
            <div className="p-4 border-2 rounded-lg">
              <p className="text-sm flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  We may add, change, or remove features at any time. We will
                  notify you of material changes.
                </span>
              </p>
            </div>
          </section>

          {/* Section 5: Acceptable Use */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Scale className="w-8 h-8 text-blue-600" />
              5. Acceptable Use
            </h2>
            <p className="mb-4">
              Use the Service only for lawful business purposes.{" "}
              <strong>You agree that you will not:</strong>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-4 border rounded-lg">
                <div className="flex items-start gap-2">
                  <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">
                      Spam or Abuse
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Send spam or bulk unsolicited messages
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-start gap-2">
                  <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">
                      Illegal Content
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Post or generate illegal, harmful, or infringing content
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-start gap-2">
                  <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">
                      Security Bypass
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Try to bypass rate limits, security controls, or access
                      source code
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-start gap-2">
                  <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">
                      Unauthorized Use
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Copy, modify, or host the Service for others without
                      permission
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-start gap-2">
                  <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">
                      Platform Violation
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Scrape LinkedIn or other sites, or break their terms
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-start gap-2">
                  <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Data Misuse</h4>
                    <p className="text-xs text-muted-foreground">
                      Misuse personal data collected through the Service
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6: Your Content & IP */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              6. Your Content & Intellectual Property
            </h2>
            <div className="space-y-4">
              <div className="p-6 border-2 border-blue-600 rounded-xl">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  You Own Your Content
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  You own your prompts, inputs, and outputs. You give us a
                  worldwide, non-exclusive, royalty-free license to host and
                  process that content to run the Service and to meet legal
                  duties.
                </p>
                <div className="p-4 border rounded-lg">
                  <p className="text-sm font-semibold mb-2">
                    We do NOT use your content to train public models
                  </p>
                  <p className="text-xs text-muted-foreground">
                    We may use anonymized usage data to improve the Service. If
                    you opt in to share prompts or outputs for product
                    improvement, you can opt out later.
                  </p>
                </div>
              </div>
              <div className="p-6 border rounded-xl">
                <h4 className="font-semibold mb-3">We Own the Service</h4>
                <p className="text-sm text-muted-foreground">
                  We own the Service, software, design, and branding. You get a
                  limited, non-transferable, revocable license to use the
                  Service as per these Terms. Do not reverse engineer, copy, or
                  create derivative works.
                </p>
              </div>
            </div>
          </section>

          {/* Section 7: AI & Model Providers */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <AlertTriangle className="w-8 h-8" />
              7. AI Output Disclaimer
            </h2>
            <div className="p-6 border-2 rounded-xl">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-3">
                    ⚠️ AI Outputs Can Be Wrong
                  </h3>
                  <p className="mb-4 leading-relaxed">
                    AI outputs can be inaccurate, incomplete, biased, or unsafe
                    if used without care.{" "}
                    <strong>
                      You should review all AI-generated content before posting.
                    </strong>
                  </p>
                  <div className="p-4 border rounded-lg space-y-2 text-sm">
                    <p>
                      <strong>Model Providers:</strong> We may use our own
                      models and third-party model providers (OpenAI, Google
                      Gemini). Their terms may apply to you.
                    </p>
                    <p>
                      <strong>Content Filtering:</strong> We may filter or block
                      content that breaks these Terms or law.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 8: Third-Party Services */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">8. Third-Party Services</h2>
            <div className="p-5 border rounded-xl">
              <p className="leading-relaxed">
                If you connect LinkedIn or any other service, their terms and
                privacy rules apply. We are not responsible for third-party
                services or any change made by them.
              </p>
            </div>
          </section>

          {/* Section 9: Fees & Subscriptions */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Clock className="w-8 h-8 text-blue-600" />
              9. Subscriptions, Fees & Taxes
            </h2>
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-3 text-left font-semibold">
                        Item
                      </th>
                      <th className="border p-3 text-left font-semibold">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-3 font-medium">Currency</td>
                      <td className="border p-3">
                        INR (Indian Rupees) unless stated otherwise
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border p-3 font-medium">Billing</td>
                      <td className="border p-3">
                        As per pricing shown on our site or order form
                      </td>
                    </tr>
                    <tr>
                      <td className="border p-3 font-medium">Auto-Renewal</td>
                      <td className="border p-3">
                        Plans auto-renew unless you cancel before renewal date
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border p-3 font-medium">Price Changes</td>
                      <td className="border p-3">
                        30 days&apos; notice via email before changes take
                        effect
                      </td>
                    </tr>
                    <tr>
                      <td className="border p-3 font-medium">Refunds</td>
                      <td className="border p-3">
                        Fees are non-refundable except as required by law or our
                        refund policy
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border p-3 font-medium">Taxes</td>
                      <td className="border p-3">
                        You are responsible for all taxes, levies, and duties
                        (18% GST in India)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-4 border-2 border-blue-600 rounded-lg">
                <p className="text-sm flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Cancellation:</strong> You may cancel at any time
                    from the dashboard or by email. Service remains available
                    until the end of the current billing period.
                  </span>
                </p>
              </div>
            </div>
          </section>

          {/* Section 10: Fair Use & Limits */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              10. Fair Use & Rate Limits
            </h2>
            <div className="p-6 border rounded-xl">
              <p className="mb-4 leading-relaxed">
                We may apply usage caps, rate limits, storage limits, or
                throttling to keep the Service stable for all users.
              </p>
              <div className="p-4 border rounded-lg">
                <p className="text-sm">
                  <strong>Enforcement:</strong> We may suspend or restrict
                  accounts that exceed fair use or abuse the Service. Repeated
                  violations may result in permanent termination.
                </p>
              </div>
            </div>
          </section>

          {/* Section 11: Privacy & Data Protection */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Lock className="w-8 h-8 text-blue-600" />
              11. Privacy & Data Protection
            </h2>
            <div className="space-y-4">
              <p>
                We process personal data as described in our{" "}
                <Link
                  href="/privacy"
                  className="text-blue-600 font-semibold underline hover:text-blue-700"
                >
                  Privacy Policy
                </Link>
                .
              </p>
              <div className="p-5 border rounded-xl">
                <h4 className="font-semibold mb-2">Your Responsibilities</h4>
                <p className="text-sm text-muted-foreground">
                  You must follow Indian data laws when you upload or process
                  personal data, including the{" "}
                  <strong>Digital Personal Data Protection Act, 2023</strong>.
                  You are the data fiduciary for end-user data you bring to the
                  Service.
                </p>
              </div>
            </div>
          </section>

          {/* Section 12: Security */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-600" />
              12. Security
            </h2>
            <div className="p-6 border rounded-xl">
              <div className="flex items-start gap-4">
                <Shield className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="mb-4">
                    We use industry-standard security measures including:
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>AES-256-GCM encryption at rest</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>TLS 1.2+ encryption in transit</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Role-based access controls</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>24/7 monitoring and alerting</span>
                    </li>
                  </ul>
                  <div className="mt-4 p-3 border rounded">
                    <p className="text-xs italic">
                      <strong>Note:</strong> No system is fully secure. You are
                      responsible for secure use of your account and devices.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 13: Suspension & Termination */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              13. Suspension & Termination
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 border-2 border-blue-600 rounded-xl">
                <h4 className="font-semibold mb-3">Your Rights</h4>
                <p className="text-sm text-muted-foreground">
                  You may cancel at any time from the dashboard or by email to{" "}
                  <a
                    href="mailto:support@linkassist.ai"
                    className="underline font-semibold text-blue-600"
                  >
                    support@linkassist.ai
                  </a>
                  .
                </p>
              </div>
              <div className="p-5 border-2 rounded-xl">
                <h4 className="font-semibold mb-3">Our Rights</h4>
                <p className="text-sm text-muted-foreground">
                  We may suspend or terminate your access if you breach these
                  Terms, do not pay fees, or if required by law.
                </p>
              </div>
            </div>
            <div className="mt-4 p-5 border-2 rounded-lg">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                After Termination
              </h4>
              <p className="text-sm text-muted-foreground">
                Your access ends immediately. We will handle your data as per
                our{" "}
                <Link
                  href="/privacy"
                  className="underline font-semibold text-blue-600"
                >
                  retention policy
                </Link>{" "}
                (30-day grace period, then permanent deletion).
              </p>
            </div>
          </section>

          {/* Section 14: Disclaimer & Liability */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Scale className="w-8 h-8" />
              14. Disclaimer & Limitation of Liability
            </h2>
            <div className="space-y-4">
              <div className="p-6 border-2 rounded-xl">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6" />
                  &quot;AS IS&quot; Disclaimer
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  The Service is provided on an{" "}
                  <strong>&quot;as is&quot;</strong> and{" "}
                  <strong>&quot;as available&quot;</strong> basis. We do not
                  promise any specific results, uptime, or that outputs will be
                  accurate or fit for a purpose.
                </p>
                <div className="p-4 border rounded-lg">
                  <p className="text-sm font-semibold mb-2">
                    Limitation of Liability
                  </p>
                  <p className="text-xs text-muted-foreground">
                    To the maximum extent allowed by law, we are not liable for
                    indirect, incidental, special, or punitive damages. Our
                    total liability for all claims in a 12-month period will not
                    exceed the fees you paid for the Service in that period.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 15: Indemnity */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">15. Indemnity</h2>
            <div className="p-5 border rounded-xl">
              <p className="leading-relaxed">
                You will defend and indemnify us from claims and losses that
                arise from your use of the Service, your content, or your breach
                of these Terms or law. We&apos;ll notify you quickly, let you
                run the defense, and help if you cover reasonable costs.
              </p>
            </div>
          </section>

          {/* Section 16: Platform Compliance */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              16. Compliance with Platform Rules
            </h2>
            <div className="p-6 border rounded-xl">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="mb-4 leading-relaxed">
                    You must follow the LinkedIn User Agreement, API rules, and
                    any rate limits or posting rules.
                  </p>
                  <div className="p-4 border rounded-lg space-y-2 text-sm">
                    <p>
                      <strong>Disclaimer:</strong> We are not affiliated with
                      LinkedIn or Microsoft.
                    </p>
                    <p className="text-muted-foreground">
                      If LinkedIn or any platform restricts your account, this
                      is outside our control and we are not responsible.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 17: Changes to Terms */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              17. Changes to the Service or Terms
            </h2>
            <div className="p-5 border-2 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <p className="mb-3 leading-relaxed">
                    We may update these Terms. If changes are important, we will
                    notify you in the app or by email at least{" "}
                    <strong>30 days before</strong> they take effect.
                  </p>
                  <p className="text-sm text-muted-foreground p-3 border rounded">
                    <strong>
                      Continued use means you accept the updated Terms.
                    </strong>{" "}
                    If you disagree, you may cancel your account before changes
                    take effect.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 18: Governing Law */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Scale className="w-8 h-8 text-blue-600" />
              18. Governing Law & Disputes
            </h2>
            <div className="p-5 border rounded-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium mb-1">Governing Law</p>
                  <p className="text-muted-foreground">Laws of India</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Jurisdiction</p>
                  <p className="text-muted-foreground">
                    Courts in Delhi, India (exclusive venue)
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 19: Legal Boilerplate */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              19. Additional Legal Terms
            </h2>
            <div className="space-y-4">
              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Force Majeure
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground text-sm">
                  Neither of us owes damages for events we can&apos;t control
                  (e.g., outage, disaster, war). Duties pause during the event.
                  If it lasts 30 days, either side may cancel and we refund
                  unused fees.
                </p>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Assignment
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground text-sm">
                  LinkAssist may transfer this Agreement to an affiliate or
                  buyer with 30 days&apos; notice. You may transfer only with
                  our written consent (not unreasonably withheld).
                </p>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Severability & No Waiver
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground text-sm">
                  If a clause is invalid, the rest still stand. Not enforcing a
                  right once doesn&apos;t waive it later.
                </p>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Export & Sanctions
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground text-sm">
                  You confirm you are not barred from using the Service under
                  Indian law or applicable sanctions rules. Do not use the
                  Service in violation of export controls.
                </p>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Publicity & Feedback
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground text-sm">
                  We may use your name and logo on our customer lists and site,
                  unless you opt out by email. Feedback you give may be used by
                  us without restriction or payment.
                </p>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Beta & Trial Features
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground text-sm">
                  We may offer beta or trial features. They are for testing and
                  may change or stop at any time. They are provided without
                  warranties.
                </p>
              </details>
            </div>
          </section>

          {/* Section 20: Notices & Grievance Officer */}
          <section className="border-t pt-12">
            <h2 className="text-3xl font-bold mb-6">
              20. Notices & Grievance Officer
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border-2 border-blue-600 rounded-xl">
                <h3 className="font-semibold mb-3">Grievance Officer</h3>
                <div className="text-sm space-y-2">
                  <p>
                    <strong>Name:</strong> Ambesh Tiwari
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    <a
                      href="mailto:support@linkassist.ai"
                      className="font-semibold text-blue-600 hover:text-blue-700"
                    >
                      support@linkassist.ai
                    </a>
                  </p>
                  <p className="text-xs text-muted-foreground mt-3 italic">
                    For legal notices and user concerns
                  </p>
                </div>
              </div>
              <div className="p-6 border-2 rounded-xl">
                <h3 className="font-semibold mb-3">General Questions</h3>
                <div className="text-sm space-y-2">
                  <p>
                    <strong>Email:</strong>{" "}
                    <a
                      href="mailto:support@linkassist.ai"
                      className="font-semibold text-blue-600 hover:text-blue-700"
                    >
                      support@linkassist.ai
                    </a>
                  </p>
                  <p>
                    <strong>Response Time:</strong> Within 72 hours
                  </p>
                  <p className="text-xs text-muted-foreground mt-3 italic">
                    Questions about these Terms or the Service
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <div className="mt-12 p-6 border rounded-xl text-center">
          <p className="text-sm mb-2">
            <strong>Acknowledgment:</strong> By using LinkAssist, you
            acknowledge that you have read, understood, and agree to these Terms
            of Service.
          </p>
          <p className="text-xs text-muted-foreground mb-3">
            Version 2.0 • Last Updated: January 5, 2026
          </p>
          <div className="flex justify-center gap-4 text-xs">
            <Link
              href="/privacy"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              Privacy Policy
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link
              href="/refund"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              Refund Policy
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link
              href="/contact"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
