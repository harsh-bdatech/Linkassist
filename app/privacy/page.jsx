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
          <p className="text-muted-foreground mb-2">
            linkassist.ai - Effective Date: January 1, 2025
          </p>
          <p className="text-muted-foreground mb-6">
            Last Updated: December 28, 2025
          </p>

          <section className="mb-8 p-6 bg-blue-50 border border-blue-100 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4 text-blue-900">
              Chrome Web Store Limited Use Disclosure
            </h2>
            <p className="text-blue-800 leading-relaxed">
              LinkAssist&apos;s use and transfer to any other app of information
              received from Google APIs will adhere to the{" "}
              <a
                href="https://developer.chrome.com/docs/webstore/program-policies/user-data/#limited-use"
                className="underline font-medium"
              >
                Chrome Web Store User Data Policy
              </a>
              , including the Limited Use requirements. We do not use user data
              for any purposes other than providing and improving the core
              functionality of the LinkAssist extension and SaaS platform.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">About Us</h2>
            <p className="mb-4">
              LinkAssist.ai is an AI-powered SaaS platform and Chrome Extension
              that helps professionals create compelling LinkedIn content. We
              are committed to protecting your privacy and handling your
              personal data with care and transparency.
            </p>
            <div className="space-y-2">
              <p>
                <strong>Company Name:</strong> LinkAssist
              </p>
              <p>
                <strong>Location:</strong> Uttar Pradesh, India
              </p>
              <p>
                <strong>Contact Email:</strong> support@linkassist.ai
              </p>
              <p>
                <strong>Website:</strong> https://linkassist.ai
              </p>
            </div>
          </section>

          {/* NEW SECTION FOR CHROME EXTENSION */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Chrome Extension Specific Disclosures
            </h2>
            <p className="mb-4">
              To provide our AI-powered features within the browser, the
              LinkAssist Chrome Extension utilizes specific permissions:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Storage:</strong> Used to locally cache your
                authentication tokens and preferences.
              </li>
              <li>
                <strong>ActiveTab & Scripting:</strong> Used to analyze post
                content only when you trigger the AI assistant and to insert
                generated replies directly into the comment box.
              </li>
              <li>
                <strong>Website Content:</strong> We capture post text and media
                only when you explicitly use the &quot;Save to Swipe File&quot;
                feature.
              </li>
            </ul>
            <p className="italic text-sm text-muted-foreground">
              Note: We do not monitor your private browsing history or collect
              data from websites other than LinkedIn and our authorized service
              domains.
            </p>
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
                <strong>Content Data:</strong> Text inputs, saved &quot;Swipe
                File&quot; posts, content preferences, and generated content
                drafts
              </li>
              <li>
                <strong>Payment Information:</strong> Billing details, payment
                method information (processed securely through third-party
                payment processors like Razorpay)
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">
              Automatically Collected Information
            </h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Usage Data:</strong> How you interact with our platform
                and extension features
              </li>
              <li>
                <strong>Device Information:</strong> IP address, browser type,
                operating system
              </li>
              <li>
                <strong>Log Data:</strong> Access times, pages viewed, errors
                encountered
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
                content generation and intelligent comment suggestions
              </li>
              <li>
                <strong>Personalization:</strong> Training your personal AI
                voice model based on your historical posts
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
            </ul>
            <p className="mb-4">
              <strong>Important Note:</strong> We do NOT sell your data to third
              parties. Your content inputs remain private and are used solely
              for your personal content generation.
            </p>
          </section>

          {/* ... Keep the rest of your sections (Sharing, Security, Rights, etc.) as they were ... */}

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Data Subject Rights</h2>
            <p className="mb-4">
              Under the{" "}
              <strong>Digital Personal Data Protection (DPDP) Act 2023</strong>,
              India, you have the right to access, correct, or erase your data.
              To exercise these rights, please contact us at
              support@linkassist.ai.
            </p>
          </section>

          <section className="mb-8 border-t pt-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
            <p>
              For questions, concerns, or requests related to this privacy
              policy:
            </p>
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
        </div>
      </div>

      <Footer />
    </div>
  );
}
