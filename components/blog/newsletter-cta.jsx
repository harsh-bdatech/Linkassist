import { Button } from "@/components/ui/button";
import Link from "next/link";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.linkassist.ai";

export function NewsletterCTA() {
  return (
    <section className="bg-gray-50 dark:bg-gray-950 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center justify-center">
          {/* Light LinkedIn Blue Circular Background */}
          <div className="relative">
            {/* Oval/Pill shaped container with light LinkedIn blue background */}
            <div className="relative bg-[#0066B2]/5 dark:bg-[#0066B2]/10 border-2 border-[#0066B2]/20 dark:border-[#0066B2]/30 rounded-[60px] md:rounded-[80px] px-12 md:px-24 py-12 md:py-16 overflow-hidden">
              {/* Decorative gradient circles */}
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-[#0066B2]/10 dark:bg-[#0066B2]/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#004D8A]/10 dark:bg-[#004D8A]/20 rounded-full blur-3xl"></div>

              {/* Content */}
              <div className="relative z-10 text-center max-w-2xl">
                <h2 className="mb-6 text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 leading-tight">
                  Transform how your organization operates with{" "}
                  <span className="text-[#0066B2] dark:text-[#0066B2]">
                    LinkAssist
                  </span>
                </h2>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href={`${APP_URL}/pricing`} target="_blank" rel="noopener noreferrer">
                    <Button className="bg-linear-to-r from-[#0066B2] to-[#004D8A] text-white hover:from-[#004D8A] hover:to-[#003A70] px-6 py-2.5 rounded-lg font-medium shadow-lg shadow-[#0066B2]/20 hover:shadow-xl hover:shadow-[#0066B2]/30 hover:scale-105 transition-all duration-200">
                      See pricing
                    </Button>
                  </a>
                  <Link href="/contact">
                    <Button
                      variant="outline"
                      className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800 bg-white dark:bg-gray-800 px-6 py-2.5 rounded-lg font-medium transition-all"
                    >
                      Contact sales
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
