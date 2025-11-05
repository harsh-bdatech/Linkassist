// Import landing page components
import Navigation from "@/components/landingpage/Navigation";
import HeroSection from "@/components/landingpage/HeroSection";
import LogoCloud from "@/components/landingpage/LogoCloud";
import FeaturesSection from "@/components/landingpage/FeaturesSection";
import PostSchedulingDemo from "@/components/landingpage/PostSchedulingDemo";
import HowItWorksSection from "@/components/landingpage/HowItWorksSection";
import BeforeAfterSection from "@/components/landingpage/BeforeAfterSection";
import AnalyticsSection from "@/components/landingpage/AnalyticsSection";
import TestimonialsSection from "@/components/landingpage/TestimonialsSection";
import FAQSection from "@/components/landingpage/FAQSection";
import CTASection from "@/components/landingpage/CTASection";
import Footer from "@/components/landingpage/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <LogoCloud />
      <FeaturesSection />
      <PostSchedulingDemo />
      <HowItWorksSection />
      <BeforeAfterSection />
      <AnalyticsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
