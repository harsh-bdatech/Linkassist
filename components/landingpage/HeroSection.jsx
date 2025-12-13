"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle, Linkedin } from "lucide-react";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push("/contact");
  };

  return (
    <section className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
            Only{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#0077B5] to-[#005582]">
              LinkedIn Assistant
            </span>{" "}
            You Ever Need
          </h1>
          <div className="mt-6 max-w-3xl mx-auto text-xl text-gray-600 dark:text-gray-300">
            <p>
              <strong>Effortless. Intelligent. Unstoppable.</strong>
            </p>
            <p className="mt-4">
              Grow your LinkedIn influence with LinkAssist - the most advanced
              platform <br /> built for leaders.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            {["Viral Content", "Smart Scheduling", "Style Matching"].map(
              (feature) => (
                <div key={feature} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  {feature}
                </div>
              )
            )}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button
              size="lg"
              onClick={handleGetStarted}
              className="bg-linear-to-r from-[#0077B5] to-[#005582] hover:from-[#005582] hover:to-[#004466] text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <div className="flex items-center">
                <span>Get Started with</span>
                <Linkedin className="w-5 h-5 ml-2" />
              </div>
            </Button>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Start Instantly - No Card Details Needed
          </p>
        </div>
      </div>
    </section>
  );
}
