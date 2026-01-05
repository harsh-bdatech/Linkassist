import { Card, CardContent } from "@/components/ui/card";
import {
  Eye,
  UserPlus,
  Clock,
  BarChart,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const analyticsFeatures = [
  {
    icon: Eye,
    title: "Impressions, Engagement, Results",
    description: "See your numbers rise with every post.",
  },
  {
    icon: UserPlus,
    title: "Audience Growth",
    description: "Watch your network expand - daily.",
  },
  {
    icon: Clock,
    title: "Optimal Posting Times",
    description: "Never miss your best moment to shine.",
  },
  {
    icon: BarChart,
    title: "Content Performance",
    description: "Discover which posts resonate most with your audience.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance & Safety",
    description:
      "Grow confidently with automation designed to protect your account.",
  },
];

export default function AnalyticsSection() {
  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center ">
          <Badge variant="outline" className="text-[#0066B2] border-[#0066B2]">
            Analytics
          </Badge>
          <h2 className=" mt-2 text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Your LinkedIn Growth, Made Simple
          </h2>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-5">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="mt-5 space-y-6">
              {analyticsFeatures.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-[#0066B2] to-[#004D8A] text-white">
                      <feature.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-base text-gray-500 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 lg:mt-2 lg:col-span-7">
            <Card className="shadow-xl overflow-hidden">
              <div className="p-4 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="ml-4 text-sm text-gray-600 dark:text-gray-400">
                  Your Growth Dashboard
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    This Month's Performance
                  </h3>
                </div>

                <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg mb-6 flex items-center justify-center">
                  <img
                    src="/images/monthly-analytics.png"
                    alt="Analytics Dashboard Mockup"
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* <div className="grid grid-cols-3 gap-4 text-center">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-2xl font-bold text-[#0066B2]">
                        12.5K
                      </div>
                      <div className="text-sm text-gray-500">Impressions</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-2xl font-bold text-[#0066B2]">
                        1,847
                      </div>
                      <div className="text-sm text-gray-500">Engagements</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-2xl font-bold text-[#0066B2]">
                        234
                      </div>
                      <div className="text-sm text-gray-500">New Followers</div>
                    </CardContent>
                  </Card>
                </div> */}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
