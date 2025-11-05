"use client";

import Navigation from "@/components/landingpage/Navigation";
import PricingSection from "@/components/landingpage/PricingSection";
import Footer from "@/components/landingpage/Footer";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PricingSection />
      <Footer />
    </div>
  );
}
