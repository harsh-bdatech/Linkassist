import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import {
  Calendar,
  BarChart3,
  Bot,
  Users,
  Sparkles,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Smart Post Scheduling",
    description: "Plan weeks of content in minutes. Set it and let it work.",
  },
  {
    icon: BarChart3,
    title: "Visual Performance Analytics",
    description: "Track your reach, engagement, and growth - all in one view.",
  },
  {
    icon: Bot,
    title: "Intelligent Engagement ",
    description:
      "Reach your ideal clients automatically connect based on your preferences.",
  },
  {
    icon: Users,
    title: "Audience Insights",
    description:
      "Improve your strategy with who's engaging and what's working.",
  },
  {
    icon: Sparkles,
    title: "Ideas On-Demand",
    description:
      "Never struggle with what to post. Get new, proven ideas matched to your audience.",
  },
  {
    icon: Shield,
    title: "Built-In Safety",
    description:
      "Designed for compliance and account security - your are always protected.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <Badge variant="outline" className="text-[#0066B2] border-[#0066B2]">
            Features
          </Badge>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            The Ultimate LinkedIn Growth Platform
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Everything you need to scale your brand and business-effortlessly.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#0066B2] to-[#004D8A] rounded-lg flex items-center justify-center mb-6">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-gray-500 dark:text-gray-400">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
