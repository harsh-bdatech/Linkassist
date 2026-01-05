"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Users,
  Clock,
  MessageSquare,
  BarChart3,
  Calendar,
  AlertCircle,
  CheckCircle,
  TrendingDown,
  UserMinus,
  Zap,
} from "lucide-react";

export default function BeforeAfterSection() {
  const [activeTab, setActiveTab] = useState("with-LinkAssist");

  const beforeSteps = [
    {
      icon: Users,
      number: 1,
      text: " No idea what to post",
    },
    {
      icon: MessageSquare,
      number: 2,
      text: "Writing everything manually",
    },
    {
      icon: Clock,
      number: 3,
      text: "Inconsistent posting",
    },
    {
      icon: BarChart3,
      number: 4,
      text: "No performance insights",
    },
    {
      icon: Calendar,
      number: 5,
      text: "Off-brand content",
    },
  ];

  const withoutLinkAssistStruggles = [
    {
      icon: Clock,
      number: 1,
      text: "Hours lost in manual posting",
    },
    {
      icon: Users,
      number: 2,
      text: "Inconsistent schedule despite good ideas",
    },
    {
      icon: TrendingDown,
      number: 3,
      text: "Posts miss peak times",
    },
    {
      icon: AlertCircle,
      number: 4,
      text: "No performance feedback",
    },
    {
      icon: UserMinus,
      number: 5,
      text: "Growth is slow and scattered",
    },
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="lg:text-center">
          <Badge
            variant="outline"
            className="text-[#0066B2] border-[#0066B2] mb-4"
          >
            Workflow Transformation
          </Badge>

          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Before vs. After{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066B2] to-[#004D8A]">
              LinkAssist
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            From time-consuming manual LinkedIn management to effortless
            Algorithmic-powered automation
          </p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex justify-center mb-10" suppressHydrationWarning>
          <div className="bg-gray-100 dark:bg-gray-700 rounded-full p-1 inline-flex">
            <Button
              variant="ghost"
              onClick={() => setActiveTab("without-LinkAssist")}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                activeTab === "without-LinkAssist"
                  ? "bg-gray-800 text-white shadow-sm"
                  : "text-gray-600 dark:text-gray-300 "
              }`}
              suppressHydrationWarning
            >
              With Idea
            </Button>
            <Button
              variant="ghost"
              onClick={() => setActiveTab("with-LinkAssist")}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                activeTab === "with-LinkAssist"
                  ? "bg-blue-500 text-white shadow-sm"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              suppressHydrationWarning
            >
              Without Idea
            </Button>
          </div>
        </div>

        {/* Content Cards */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Before Section */}
              <div className="p-6 border-r border-gray-200 dark:border-gray-700">
                <div className="flex items-center mb-6">
                  <div className="w-3 h-3 bg-gray-800 rounded-full mr-3"></div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Before LinkAssist
                  </h3>
                </div>

                {activeTab === "without-LinkAssist" ? (
                  <div className="space-y-4">
                    {withoutLinkAssistStruggles.map((struggle, index) => (
                      <div
                        key={index}
                        className="flex items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700"
                      >
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
                          <struggle.icon size={16} className="text-blue-500" />
                        </div>
                        <div className="flex items-center">
                          <span className="text-base font-semibold text-blue-500 mr-2">
                            {struggle.number}
                          </span>
                          <span className="text-gray-900 dark:text-gray-100 font-medium text-sm">
                            {struggle.text}
                          </span>
                        </div>
                      </div>
                    ))}

                    <div className="rounded-lg">
                      <div className="mt-6 flex items-center justify-center p-3 bg-red-50 rounded-lg">
                        <Clock size={18} className="text-red-500 mr-2" />
                        <span className="text-red-600 font-medium text-sm">
                          10+ hours per week on LinkedIn management
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {beforeSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700"
                      >
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
                          <step.icon size={16} className="text-blue-500" />
                        </div>
                        <div className="flex items-center">
                          <span className="text-base font-semibold text-blue-500 mr-2">
                            {step.number}
                          </span>
                          <span className="text-gray-900 dark:text-gray-100 font-medium text-sm">
                            {step.text}
                          </span>
                        </div>
                      </div>
                    ))}

                    <div className="mt-6 flex items-center justify-center p-3 bg-red-50 rounded-lg">
                      <AlertCircle size={18} className="text-red-500 mr-2" />
                      <span className="text-red-600 font-medium text-sm">
                        Time-consuming manual process
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* After Section - Always shows Autopilot */}
              <div className="p-6">
                <div className="flex items-center ">
                  <div className="w-3 h-3 bg-[#0066B2] rounded-full mr-3"></div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    After LinkAssist
                  </h3>
                </div>

                <div className="flex flex-col items-center justify-center h-full min-h-[280px]">
                  <div className="text-center">
                    <div className="mb-5">
                      <h4 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        Autopilot
                      </h4>
                    </div>

                    {/* Always On Toggle */}
                    <div className="relative inline-flex items-center">
                      <div className="relative inline-flex h-13 w-23 items-center rounded-full bg-[#0066B2] shadow-lg cursor-not-allowed">
                        <span className="inline-block h-8 w-8 transform rounded-full bg-white shadow-lg translate-x-13">
                          <span className="flex h-full w-full items-center justify-center">
                            <span className="h-5 w-5 rounded-full border-2 border-[#0066B2] bg-[#0066B2]" />
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-[#0066B2]">10x</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Faster Content Creation
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-[#0066B2]">95%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Time Saved Weekly
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-[#0066B2]">300%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Average Growth Increase
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
