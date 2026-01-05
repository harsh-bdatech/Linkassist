import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

const steps = [
  {
    number: "1",
    title: "Connect Instantly",
    description: "Link your LinkedIn account securely. No tech setup.",
    image: "/images/connect-instantly.png", // Added image property
  },
  {
    number: "2",
    title: "Launch Campaign",
    description: "Choose your rules and schedule. The system does the rest.",
    image: "/images/launch-campaign.png", // Added image property
  },
  {
    number: "3",
    title: "Track & Grow",
    description: "See what works and grow faster, every week.",
    image: "/images/track-grow.png", // Added image property
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <Badge variant="outline" className="text-[#0066B2] border-[#0066B2]">
            How It Works
          </Badge>
          <h2 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            3 Steps to Growth
          </h2>
        </div>

        <div className="mt-16">
          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <Card
                key={index}
                className="relative z-10 bg-white dark:bg-gray-900"
              >
                <CardContent className="p-8">
                  <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-gradient-to-r from-[#0066B2] to-[#004D8A] flex items-center justify-center text-white font-bold">
                    {step.number}
                  </div>
                  <CardTitle className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </CardTitle>
                  <CardDescription className="text-gray-500 dark:text-gray-400">
                    {step.description}
                  </CardDescription>
                  <div className="mt-6">
                    <img
                      src={step.image} // Replaced placeholder with image
                      alt={`Step ${step.number} - ${step.title}`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
