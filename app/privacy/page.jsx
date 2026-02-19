"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Shield,
  Lock,
  Database,
  Users,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import Link from "next/link";

// Import components
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";

export default function PrivacyPage() {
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
          <h1 className="text-5xl font-bold mb-4">Privacy Policy</h1>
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

        {/* Critical Privacy Commitment */}
        <section className="mb-12 p-8 bg-white border-2 border-gray-300 rounded-xl shadow-sm">
          <div className="flex items-start gap-4">
            <Shield className="w-10 h-10 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-4">
                ⚠️ Critical Privacy Commitment
              </h2>
              <div className="space-y-3">
                <p className="text-lg font-semibold">
                  We NEVER sell or rent your personal data.
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>
                      Your LinkedIn posts and profile data are used ONLY for
                      your personal AI content generation
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>
                      We do NOT train AI models for other users with your data
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>
                      We do NOT share your content with advertisers or data
                      brokers
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>
                      Third-party AI providers (OpenAI, Google) do NOT use your
                      data to train their models per their API policies
                    </span>
                  </li>
                </ul>
                <p className="text-sm italic mt-4 pt-4 border-t">
                  This commitment is legally binding under this Privacy Policy
                  and our Terms of Service.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm border p-8 md:p-12">
          {/* Chrome Web Store Disclosure */}
          <section className="mb-12 p-6 border-2 border-blue-600 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <Database className="w-6 h-6 text-blue-600" />
              Chrome Web Store Limited Use Disclosure
            </h2>
            <p className="leading-relaxed">
              LinkAssist&apos;s use and transfer to any other app of information
              received from Google APIs will adhere to the{" "}
              <a
                href="https://developer.chrome.com/docs/webstore/program-policies/user-data/#limited-use"
                className="underline font-medium text-blue-600 hover:text-blue-700"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chrome Web Store User Data Policy
              </a>
              , including the Limited Use requirements. We do not use user data
              for any purposes other than providing and improving the core
              functionality of the LinkAssist extension and SaaS platform.
            </p>
          </section>

          {/* About Us */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">1. About Us</h2>
            <p className="mb-6 leading-relaxed">
              LinkAssist.ai is an AI-powered SaaS platform and Chrome Extension
              that helps professionals create compelling LinkedIn content. We
              are committed to protecting your privacy and handling your
              personal data with care and transparency.
            </p>
            <div className="p-6 border rounded-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Company Name</p>
                  <p className="font-semibold">LinkAssist</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-semibold">Uttar Pradesh, India</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Contact Email</p>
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
                  <p className="text-sm text-muted-foreground">Website</p>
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

          {/* Chrome Extension Disclosures */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              2. Chrome Extension Specific Disclosures
            </h2>
            <p className="mb-6 leading-relaxed">
              To provide our AI-powered features within the browser, the
              LinkAssist Chrome Extension utilizes specific permissions:
            </p>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Storage Permission</h4>
                <p className="text-sm text-muted-foreground">
                  Used to locally cache your authentication tokens and
                  preferences.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">
                  ActiveTab & Scripting Permissions
                </h4>
                <p className="text-sm text-muted-foreground">
                  Used to analyze post content only when you trigger the AI
                  assistant and to insert generated replies directly into the
                  comment box.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Website Content Access</h4>
                <p className="text-sm text-muted-foreground">
                  We capture post text and media only when you explicitly use
                  the &quot;Save to Swipe File&quot; feature.
                </p>
              </div>
            </div>
            <div className="mt-4 p-4 border-2 rounded-lg">
              <p className="text-sm flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Note:</strong> We do not monitor your private browsing
                  history or collect data from websites other than LinkedIn and
                  our authorized service domains.
                </span>
              </p>
            </div>
          </section>

          {/* Information We Collect - TABLE FORMAT */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              3. Information We Collect
            </h2>
            <p className="mb-6 text-muted-foreground italic">
              Plain-English Summary: This section lists every piece of data
              LinkAssist collects, why we need it, and where it comes from. We
              collect only what&apos;s necessary to provide AI-powered LinkedIn
              features.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-3 text-left font-semibold">
                      Category
                    </th>
                    <th className="border p-3 text-left font-semibold">
                      What We Collect
                    </th>
                    <th className="border p-3 text-left font-semibold">
                      Source
                    </th>
                    <th className="border p-3 text-left font-semibold">
                      Legal Basis (GDPR)
                    </th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr>
                    <td className="border p-3 font-medium">Account Data</td>
                    <td className="border p-3">
                      Name, email, password (hashed), phone number
                    </td>
                    <td className="border p-3">You (signup form)</td>
                    <td className="border p-3">Contract (Art. 6(1)(b))</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-medium">LinkedIn Profile</td>
                    <td className="border p-3">
                      Name, headline, profile picture, URL, public ID
                    </td>
                    <td className="border p-3">LinkedIn OAuth API</td>
                    <td className="border p-3">Contract + Consent</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-medium">
                      Professional Details
                    </td>
                    <td className="border p-3">
                      Position, company, work experience, education
                    </td>
                    <td className="border p-3">LinkedIn OAuth API</td>
                    <td className="border p-3">Contract + Consent</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-medium">
                      LinkedIn Analytics
                    </td>
                    <td className="border p-3">
                      Follower count, connections, profile views, impressions
                    </td>
                    <td className="border p-3">LinkedIn API</td>
                    <td className="border p-3">
                      Legitimate Interest (Art. 6(1)(f))
                    </td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-medium">
                      Your LinkedIn Posts
                    </td>
                    <td className="border p-3">
                      Text, media URLs, timestamps, engagement (up to 100 posts)
                    </td>
                    <td className="border p-3">LinkedIn API (with consent)</td>
                    <td className="border p-3">Consent (Art. 6(1)(a))</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-medium">
                      Content You Create
                    </td>
                    <td className="border p-3">
                      AI posts, comments, saved posts, scheduled content
                    </td>
                    <td className="border p-3">You (dashboard/extension)</td>
                    <td className="border p-3">Contract</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-medium">Billing Data</td>
                    <td className="border p-3">
                      Billing name, address, GST number, payment method
                    </td>
                    <td className="border p-3">You + Razorpay</td>
                    <td className="border p-3">Contract + Legal Obligation</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-medium">Usage Data</td>
                    <td className="border p-3">
                      Feature usage, button clicks, session duration, errors
                    </td>
                    <td className="border p-3">Extension + dashboard</td>
                    <td className="border p-3">Legitimate Interest</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-medium">Technical Data</td>
                    <td className="border p-3">
                      IP address, browser type, OS, device ID, access times
                    </td>
                    <td className="border p-3">Automatic (server logs)</td>
                    <td className="border p-3">Legitimate Interest</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 border-2 rounded-lg">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <XCircle className="w-5 h-5" />
                We do NOT collect:
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <li className="flex items-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Health information
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Credit card numbers (Razorpay only)
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Your LinkedIn messages or DMs
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Your connections&apos; private info
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Posts you view but don&apos;t interact with
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Location tracking (beyond IP region)
                </li>
              </ul>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              4. How We Use Your Information
            </h2>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Primary Uses</h3>
              <div className="space-y-3">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-1">Service Delivery</h4>
                  <p className="text-sm text-muted-foreground">
                    Providing AI-powered LinkedIn content generation and
                    intelligent comment suggestions
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-1">Personalization</h4>
                  <p className="text-sm text-muted-foreground">
                    Training your personal AI voice model based on your
                    historical posts
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-1">Account Management</h4>
                  <p className="text-sm text-muted-foreground">
                    Creating and managing your account, processing payments
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-1">Communication</h4>
                  <p className="text-sm text-muted-foreground">
                    Sending service updates, support responses, and important
                    notifications
                  </p>
                </div>
              </div>
            </div>

            {/* NO AI TRAINING CALLOUT */}
            <div className="p-6 border-2 rounded-xl">
              <div className="flex items-start gap-4">
                <Lock className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-4">
                    🔒 AI Model Training Policy
                  </h3>
                  <p className="text-lg font-semibold mb-4">
                    Your data does NOT train AI models for other users.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">How we use AI:</h4>
                      <ul className="space-y-2 ml-4 text-sm">
                        <li>
                          <strong>OpenAI API (GPT-4o-mini):</strong> We send
                          your prompts to OpenAI&apos;s API for generation
                        </li>
                        <li>
                          <strong>OpenAI&apos;s Policy:</strong> Per their API
                          Data Usage Policy, your data is NOT used to train
                          models and is deleted after 30 days
                        </li>
                        <li>
                          <strong>Google Gemini API:</strong> Same policy-API
                          data is NOT used for training
                        </li>
                        <li>
                          <strong>Perplexity API:</strong> Search queries are
                          NOT used to train models
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">
                        Your personal AI model:
                      </h4>
                      <ul className="space-y-2 ml-4 text-sm">
                        <li>
                          We analyze YOUR LinkedIn posts ONLY to match your
                          writing style
                        </li>
                        <li>
                          Your style embeddings (Pinecone) are NOT shared with
                          other users
                        </li>
                        <li>
                          No cross-user training-your data benefits only YOU
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Data Sharing */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              5. How We Share Your Information
            </h2>

            {/* 30-DAY NOTICE POLICY */}
            <div className="mb-6 p-5 border-l-4 border-blue-600 rounded-r-lg">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Sub-Processor Change Notice Policy
              </h3>
              <p className="text-sm mb-2">
                <strong>
                  We will notify you 30 days before adding any new sub-processor
                </strong>{" "}
                that will process your personal or production data.
              </p>
              <p className="text-sm">
                <strong>How we notify:</strong> Email to your registered
                account, dashboard banner notification, and updated
                sub-processor list on this page.
              </p>
            </div>

            <p className="mb-6">
              We share your data with the following third parties{" "}
              <strong>ONLY</strong> to provide our core services:
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-3 text-left font-semibold">
                      Vendor
                    </th>
                    <th className="border p-3 text-left font-semibold">
                      Purpose
                    </th>
                    <th className="border p-3 text-left font-semibold">
                      Location
                    </th>
                    <th className="border p-3 text-left font-semibold">
                      Certifications
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-3 font-medium">OpenAI</td>
                    <td className="border p-3">AI content generation</td>
                    <td className="border p-3">United States</td>
                    <td className="border p-3">SOC 2, ISO 27001</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-medium">Google Gemini</td>
                    <td className="border p-3">AI fallback generation</td>
                    <td className="border p-3">United States</td>
                    <td className="border p-3">SOC 2, ISO 27001</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-medium">Razorpay</td>
                    <td className="border p-3">Payment processing</td>
                    <td className="border p-3">India</td>
                    <td className="border p-3">PCI-DSS Level 1</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-medium">MongoDB Atlas</td>
                    <td className="border p-3">Database storage</td>
                    <td className="border p-3">India (AWS Mumbai)</td>
                    <td className="border p-3">SOC 2, ISO 27001</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-medium">Vercel</td>
                    <td className="border p-3">Application hosting</td>
                    <td className="border p-3">India (AWS Mumbai)</td>
                    <td className="border p-3">SOC 2, ISO 27001</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-medium">Cloudinary</td>
                    <td className="border p-3">Media storage & CDN</td>
                    <td className="border p-3">India (AWS Mumbai)</td>
                    <td className="border p-3">SOC 2, ISO 27001</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-medium">Pinecone</td>
                    <td className="border p-3">Vector database (AI style)</td>
                    <td className="border p-3">United States (AWS)</td>
                    <td className="border p-3">SOC 2, ISO 27001</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-4 border-2 rounded-lg">
              <h4 className="font-semibold mb-2">We will NEVER:</h4>
              <ul className="space-y-1 text-sm ml-4">
                <li>
                  ❌ Sell your personal data to advertisers or data brokers
                </li>
                <li>❌ Share your LinkedIn credentials with anyone</li>
                <li>❌ Use your data to train AI for other users</li>
                <li>❌ Share your content with competing services</li>
              </ul>
            </div>
          </section>

          {/* Data Storage & Security */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              6. Data Storage & Security
            </h2>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-4">
                Where We Store Your Data
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Primary Storage</h4>
                  <p className="text-sm text-muted-foreground">
                    MongoDB Atlas
                    <br />
                    AWS Mumbai, India (ap-south-1)
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Media Files</h4>
                  <p className="text-sm text-muted-foreground">
                    Cloudinary
                    <br />
                    AWS Mumbai, India
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">AI Processing</h4>
                  <p className="text-sm text-muted-foreground">
                    OpenAI/Google
                    <br />
                    United States (temp, 30-day deletion)
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Vector Embeddings</h4>
                  <p className="text-sm text-muted-foreground">
                    Pinecone
                    <br />
                    AWS us-west-2, United States
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-4">Security Measures</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <Lock className="w-5 h-5 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold">Encryption</h4>
                    <p className="text-sm text-muted-foreground">
                      AES-256-GCM at rest, TLS 1.2+ in transit
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <Users className="w-5 h-5 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold">Access Controls</h4>
                    <p className="text-sm text-muted-foreground">
                      Role-based access, JWT tokens, least privilege principle
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <Shield className="w-5 h-5 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold">Monitoring</h4>
                    <p className="text-sm text-muted-foreground">
                      24/7 error tracking via Sentry, rate limiting via Redis
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* DATA RETENTION TABLE */}
            <div>
              <h3 className="text-xl font-semibold mb-4">
                Data Retention Schedule
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-3 text-left font-semibold">
                        Data Type
                      </th>
                      <th className="border p-3 text-left font-semibold">
                        Retention Period
                      </th>
                      <th className="border p-3 text-left font-semibold">
                        Deletion Method
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-3">Active Account Data</td>
                      <td className="border p-3">While account is active</td>
                      <td className="border p-3">N/A</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border p-3">LinkedIn Posts (for AI)</td>
                      <td className="border p-3">While account is active</td>
                      <td className="border p-3">
                        Deleted on account deletion
                      </td>
                    </tr>
                    <tr>
                      <td className="border p-3">Deleted Account Data</td>
                      <td className="border p-3">30-day grace period</td>
                      <td className="border p-3">
                        Permanent deletion after 30 days
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border p-3">Subscription & Invoices</td>
                      <td className="border p-3">7 years after transaction</td>
                      <td className="border p-3">Required by Indian tax law</td>
                    </tr>
                    <tr>
                      <td className="border p-3">Server Logs</td>
                      <td className="border p-3">90 days</td>
                      <td className="border p-3">Automated rotation</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border p-3">Encrypted Backups</td>
                      <td className="border p-3">90 days</td>
                      <td className="border p-3">
                        Overwritten with new backups
                      </td>
                    </tr>
                    <tr>
                      <td className="border p-3">
                        AI API Logs (OpenAI/Gemini)
                      </td>
                      <td className="border p-3">30 days</td>
                      <td className="border p-3">
                        Deleted by provider automatically
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Cookies & Tracking */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              7. Cookies & Tracking Technologies
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-3 text-left font-semibold">Tool</th>
                    <th className="border p-3 text-left font-semibold">
                      Cookie Name
                    </th>
                    <th className="border p-3 text-left font-semibold">
                      Purpose
                    </th>
                    <th className="border p-3 text-left font-semibold">
                      Lifetime
                    </th>
                    <th className="border p-3 text-left font-semibold">Type</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-3">NextAuth.js</td>
                    <td className="border p-3 font-mono text-xs">
                      next-auth.session-token
                    </td>
                    <td className="border p-3">Maintains login session</td>
                    <td className="border p-3">30 days</td>
                    <td className="border p-3 font-semibold">Essential</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3">NextAuth.js</td>
                    <td className="border p-3 font-mono text-xs">
                      __Host-next-auth.csrf-token
                    </td>
                    <td className="border p-3">Prevents CSRF attacks</td>
                    <td className="border p-3">Session</td>
                    <td className="border p-3 font-semibold">Essential</td>
                  </tr>
                  <tr>
                    <td className="border p-3">Extension</td>
                    <td className="border p-3 font-mono text-xs">
                      linkassist_extension_token
                    </td>
                    <td className="border p-3">Extension authentication</td>
                    <td className="border p-3">12 hours</td>
                    <td className="border p-3 font-semibold">Essential</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3">Google Analytics</td>
                    <td className="border p-3 font-mono text-xs">
                      _ga, _gid, _gat
                    </td>
                    <td className="border p-3">Website analytics</td>
                    <td className="border p-3">2 years / 24h / 1min</td>
                    <td className="border p-3 font-semibold">Analytics</td>
                  </tr>
                  <tr>
                    <td className="border p-3">Cloudflare</td>
                    <td className="border p-3 font-mono text-xs">
                      cf_clearance
                    </td>
                    <td className="border p-3">Bot detection & DDoS</td>
                    <td className="border p-3">12 months</td>
                    <td className="border p-3 font-semibold">Security</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-4 border-2 border-blue-600 rounded-lg">
              <p className="text-sm">
                <strong>Note:</strong> We do NOT use advertising cookies or
                third-party tracking pixels (no Facebook Pixel, Google Ads,
                etc.).
              </p>
            </div>
          </section>

          {/* Your Rights */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              8. Your Rights & Choices
            </h2>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-4">
                Under Indian Law (DPDP Act 2023)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Right to Access</h4>
                  <p className="text-sm text-muted-foreground">
                    Request a copy of all personal data we hold about you
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Right to Correction</h4>
                  <p className="text-sm text-muted-foreground">
                    Update inaccurate or incomplete information
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Right to Erasure</h4>
                  <p className="text-sm text-muted-foreground">
                    Request permanent deletion of your data
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Right to Portability</h4>
                  <p className="text-sm text-muted-foreground">
                    Request your data in JSON format
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 border-2 border-blue-600 rounded-xl">
              <h3 className="text-lg font-semibold mb-3">
                How to Exercise Your Rights
              </h3>
              <p className="text-sm mb-2">
                Email{" "}
                <a
                  href="mailto:support@linkassist.ai"
                  className="text-blue-600 font-semibold hover:text-blue-700"
                >
                  support@linkassist.ai
                </a>{" "}
                with:
              </p>
              <ul className="text-sm space-y-1 ml-4">
                <li>
                  • Subject line: &quot;Data Access Request&quot; / &quot;Data
                  Deletion Request&quot; / etc.
                </li>
                <li>• Your registered email address</li>
                <li>• Proof of identity (if required)</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-3 italic">
                Response time: Within 30 days
              </p>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              9. Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Do you sell my data?
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">
                  <strong>No.</strong> We NEVER sell, rent, or share your
                  personal data with advertisers, data brokers, or third parties
                  except as disclosed in Section 5 (service providers only).
                </p>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Is my LinkedIn data used to train AI for other users?
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">
                  <strong>No.</strong> Your LinkedIn posts are analyzed ONLY to
                  match your writing style for YOUR AI content generation. We do
                  NOT train models for other users with your data.
                </p>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Where is my data stored?
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <div className="mt-3 text-sm text-muted-foreground space-y-1">
                  <p>
                    <strong>Primary storage:</strong> MongoDB Atlas (AWS Mumbai,
                    India)
                  </p>
                  <p>
                    <strong>Media files:</strong> Cloudinary (AWS Mumbai, India)
                  </p>
                  <p>
                    <strong>AI processing:</strong> OpenAI/Google (United
                    States, deleted after 30 days)
                  </p>
                  <p>
                    <strong>Vector embeddings:</strong> Pinecone (AWS us-west-2,
                    United States)
                  </p>
                </div>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Can I use LinkAssist without cloud AI features?
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">
                  <strong>Yes.</strong> Enable &quot;Offline Mode&quot; in the
                  extension Options page. This stores all data locally on your
                  device only and disables cloud sync/AI features.
                </p>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  How long do you keep my data after I delete my account?
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">
                  <strong>30-day grace period</strong> for recovery, then{" "}
                  <strong>permanent deletion</strong> from all systems (MongoDB,
                  Cloudinary, Pinecone). Encrypted backups overwritten within 90
                  days. Invoices retained for 7 years (Indian tax law).
                </p>
              </details>

              <details className="group border rounded-lg p-4 hover:border-blue-600 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  Do you have SOC 2 or ISO 27001 certification?
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">
                  <strong>Not yet.</strong> LinkAssist is a startup. However,
                  our infrastructure providers (MongoDB Atlas, Vercel,
                  Cloudinary) are SOC 2 and ISO 27001 certified. We follow
                  industry best practices for security. SOC 2 certification is
                  on our roadmap for 2026.
                </p>
              </details>
            </div>
          </section>

          {/* Children's Privacy */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              10. Children&apos;s Privacy
            </h2>
            <div className="p-5 border-2 rounded-lg">
              <p className="font-semibold mb-2">
                LinkAssist is NOT intended for users under 18 years of age.
              </p>
              <ul className="text-sm space-y-1 ml-4">
                <li>
                  • We do not knowingly collect data from children under 18
                </li>
                <li>
                  • If we discover a child&apos;s data, we will delete it
                  immediately
                </li>
                <li>
                  • Parents: If you believe your child provided data, contact
                  support@linkassist.ai
                </li>
              </ul>
            </div>
          </section>

          {/* Changes to Policy */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">
              11. Changes to This Privacy Policy
            </h2>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">How We Notify You</h4>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>
                    • Email notification for significant changes (30 days
                    advance)
                  </li>
                  <li>• Dashboard banner when policy updates</li>
                  <li>• &quot;Last Updated&quot; date at top of this policy</li>
                </ul>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Your Options</h4>
                <p className="text-sm text-muted-foreground">
                  By continuing to use LinkAssist after changes, you accept the
                  new policy. If you disagree with changes, you may delete your
                  account.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="border-t pt-12">
            <h2 className="text-3xl font-bold mb-6">12. Contact Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border-2 border-blue-600 rounded-xl">
                <h3 className="font-semibold mb-3">For Privacy Questions</h3>
                <p className="text-sm mb-2">
                  Email:{" "}
                  <a
                    href="mailto:support@linkassist.ai"
                    className="font-semibold text-blue-600 hover:text-blue-700"
                  >
                    support@linkassist.ai
                  </a>
                </p>
                <p className="text-xs text-muted-foreground">
                  Response time: Within 72 hours
                </p>
              </div>
              <div className="p-6 border-2 rounded-xl">
                <h3 className="font-semibold mb-3">For Data Subject Rights</h3>
                <p className="text-sm mb-2">
                  Email with request type in subject line
                </p>
                <p className="text-xs text-muted-foreground">
                  Response time: Within 30 days per DPDP Act 2023
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <div className="mt-12 p-6 border rounded-xl text-center">
          <p className="text-sm mb-2">
            <strong>Acknowledgment:</strong> By using LinkAssist, you
            acknowledge that you have read, understood, and agree to this
            Privacy Policy.
          </p>
          <p className="text-xs text-muted-foreground">
            Version 2.0 (Chrome Web Store Compliant) • Last Updated: January 5,
            2026
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
