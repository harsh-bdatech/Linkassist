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
            Last Updated: January 1, 2025
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. About LinkAssist</h2>
            <p>
              LinkAssist is an AI tool that helps users create LinkedIn content.
              The Service is provided by LinkAssist, having its office at Uttar
              Pradesh, India and contact at support@linkassist.in. These Terms
              govern your use of linkassist.in, the web app, and related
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

          {/* Add more sections as needed from the full terms */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">27. Contact</h2>
            <p>Questions about these Terms: support@linkassist.in</p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
