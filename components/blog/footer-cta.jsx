import { Button } from "@/components/ui/button";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.linkassist.ai";

export function NewsletterCTA() {
  return (
    <section className="bg-linear-to-r from-[#0066B2] to-[#004D8A] dark:bg-gray-950 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center justify-center">
          {/* Light LinkedIn Blue Circular Background */}
          <div className="relative">
            {/* Oval/Pill shaped container with light blue background */}
            <div className="relative bg-sky-100 dark:bg-sky-950/30 border-2 border-sky-200 dark:border-sky-800 rounded-[60px] md:rounded-[80px] px-12 md:px-24 py-12 md:py-16 overflow-hidden">
              {/* Decorative gradient circles */}
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-sky-100 dark:bg-sky-900/30 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-3xl"></div>

              {/* Content */}
              <div className="relative z-10 text-center max-w-2xl">
                <h2 className="mb-6 text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 leading-tight">
                  Transform how your organization operates with{" "}
                  <span className="text-sky-600 dark:text-sky-400">
                    LinkAssist
                  </span>
                </h2>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href={`${APP_URL}/pricing`} target="_blank" rel="noopener noreferrer">
                    <Button className="bg-sky-600 text-white hover:bg-sky-700 px-6 py-2.5 rounded-lg font-medium shadow-md shadow-sky-500/20 hover:shadow-lg hover:shadow-sky-500/30 transition-all">
                      Get Started
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
