"use client";

import { sendGTMEvent } from "@/lib/gtm";
import { Button } from "@/components/ui/button";
import { redirectToApp } from "@/lib/redirect";
import { useRouter } from "next/navigation";

export default function CTASection() {
  const router = useRouter();

  const handleGetStarted = () => {
    // Track CTA click
    sendGTMEvent({
      event: "cta_click",
      cta_text: "Get Started",
      section: "CTA Section",
    });
    redirectToApp();
  };

  const handleWatchDemo = () => {
    // Track demo watch click
    sendGTMEvent({
      event: "cta_click",
      cta_text: "Book a Demo",
      section: "CTA Section",
    });
    router.push("/book-a-demo");
  };

  return (
    <section
      id="cta-section"
      className="bg-linear-to-r from-[#0066B2] to-[#004D8A] text-white"
    >
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          <span className="block">
            Ready to grow your influence with LinkAssist.
          </span>
        </h2>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 lg:mt-0 lg:shrink-0">
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-[#0066B2] hover:bg-gray-50 hover:text-[#004D8A]"
            onClick={handleGetStarted}
            suppressHydrationWarning
          >
            Get Started
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-[#0066B2]"
            onClick={handleWatchDemo}
            suppressHydrationWarning
          >
            Book a Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
