import { useState } from "react";
import { sendGTMEvent } from "@/lib/gtm";
import { redirectToApp } from "@/lib/redirect";
import { CheckCircle, Clock, Crown, Building2 } from "lucide-react";

const pricingPlans = {
  monthly: [
    {
      id: "free",
      name: "Free",
      price: "₹0",
      description:
        "Perfect for beginners to explore LinkedIn automation with basic features.",
      features: [
        "5 posts per month",
        "1 campaign",
        "Basic content ideas",
        "LinkedIn posting",
        "Community support",
        "7-day Pro trial for new users",
      ],
      popular: false,
      icon: <CheckCircle className="h-5 w-5" />,
    },
    {
      id: "pro",
      name: "Pro",
      price: "₹1,500",
      description:
        "Perfect for professionals looking to scale their LinkedIn presence with advanced features.",
      features: [
        "50 posts per month",
        "5 campaigns",
        "Unlimited content ideas",
        "AI image generation (20/month)",
        "Advanced scheduling",
        "Email support",
        "All AI features",
        "Advanced analytics",
        "Scheduling Automation",
      ],
      popular: true,
      icon: <Crown className="h-5 w-5" />,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Contact Us",
      description:
        "For large organizations with unlimited LinkedIn account needs and custom requirements.",
      features: [
        "Unlimited posts",
        "Unlimited campaigns",
        "Unlimited content ideas",
        "Unlimited image generation",
        "Priority support",
        "Custom integrations",
        "Advanced analytics",
        "Dedicated account manager",
        "Custom branding",
        "White-label solution",
        "API access",
      ],
      popular: false,
      isEnterprise: true,
      icon: <Building2 className="h-5 w-5" />,
    },
  ],
  yearly: [
    {
      id: "free",
      name: "Free",
      price: "₹0",
      description:
        "Perfect for beginners to explore LinkedIn automation with basic features.",
      features: [
        "5 posts per month",
        "1 campaign",
        "Basic content ideas",
        "LinkedIn posting",
        "Community support",
        "7-day Pro trial for new users",
      ],
      popular: false,
      icon: <CheckCircle className="h-5 w-5" />,
    },
    {
      id: "pro",
      name: "Pro",
      price: "₹10,000",
      originalPrice: "₹18,000",
      monthlyEquivalent: "₹833",
      description:
        "Perfect for professionals looking to scale their LinkedIn presence with advanced features.",
      features: [
        "50 posts per month",
        "5 campaigns",
        "Unlimited content ideas",
        "AI image generation (20/month)",
        "Advanced scheduling",
        "Email support",
        "All AI features",
        "Advanced analytics",
        "Scheduling Automation",
        "Save ₹8,000 annually",
      ],
      popular: true,
      savings: "₹8,000",
      icon: <Crown className="h-5 w-5" />,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Contact Us",
      description:
        "For large organizations with unlimited LinkedIn account needs and custom requirements.",
      features: [
        "Unlimited posts",
        "Unlimited campaigns",
        "Unlimited content ideas",
        "Unlimited image generation",
        "Priority support",
        "Custom integrations",
        "Advanced analytics",
        "Dedicated account manager",
        "Custom branding",
        "White-label solution",
        "API access",
        "Custom billing terms",
      ],
      popular: false,
      isEnterprise: true,
      icon: <Crown className="h-5 w-5" />,
    },
  ],
};

// Simple UI Components (inline definitions)
const Badge = ({ children, className = "", variant = "default" }) => (
  <span
    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
      variant === "outline"
        ? "border border-[#0066B2] text-[#0066B2]"
        : "bg-[#0066B2] text-white"
    } ${className}`}
  >
    {children}
  </span>
);

const Button = ({
  children,
  className = "",
  variant = "default",
  onClick,
  disabled,
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
      variant === "outline"
        ? "border-2 border-gray-300 text-gray-700 hover:bg-gray-50"
        : "bg-[#0066B2] text-white hover:bg-[#004D8A]"
    } ${
      disabled ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
    } ${className}`}
  >
    {children}
  </button>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-lg ${className}`}>{children}</div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`${className}`}>{children}</div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-xl font-bold ${className}`}>{children}</h3>
);

const CardDescription = ({ children, className = "" }) => (
  <p className={`text-sm text-gray-600 ${className}`}>{children}</p>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`${className}`}>{children}</div>
);

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  const currentPlans = isYearly ? pricingPlans.yearly : pricingPlans.monthly;

  const handleGetStarted = (plan) => {
    if (plan.isEnterprise) {
      window.open(
        "mailto:houndsahil12345@gmail.com?subject=Enterprise Plan Inquiry",
        "_blank"
      );
      return;
    }

    // Redirect to signup with plan
    sendGTMEvent({
      event: "pricing_plan_selected",
      plan_id: plan.id,
      plan_name: plan.name,
      billing_cycle: isYearly ? "yearly" : "monthly",
    });
    redirectToApp(`/signup?plan=${plan.id}`);
  };

  return (
    <section id="pricing" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <Badge variant="outline" className="text-[#0066B2] border-[#0066B2]">
            Pricing
          </Badge>
          <h2 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Choose the perfect plan for your goals. New users start with a 7-day
            free trial with full Pro features.
          </p>
          <div className="mt-4 inline-block bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
            Yearly: Save ₹8,000 • No setup fees • Cancel anytime
          </div>
        </div>

        {/* Monthly/Yearly Toggle */}
        <div className="flex justify-center mt-8 mb-16">
          <div className="relative bg-gray-200 rounded-full p-1 inline-flex items-center">
            <div
              className={`absolute top-1 bottom-1 w-[calc(50%-5px)] bg-gradient-to-r from-[#0066B2] to-[#004D8A] rounded-full shadow-md transition-transform duration-300 ease-in-out ${
                isYearly ? "transform translate-x-[calc(100%+2px)]" : ""
              }`}
            />
            <button
              onClick={() => setIsYearly(false)}
              className={`relative z-10 px-6 py-2 rounded-full font-medium transition-colors duration-200 min-w-[120px] ${
                !isYearly ? "text-white" : "text-gray-600"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`relative z-10 px-6 py-2 rounded-full font-medium transition-colors duration-200 min-w-[120px] flex items-center justify-center ${
                isYearly ? "text-white" : "text-gray-600"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className="mt-20 space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-x-8">
          {currentPlans.map((plan) => (
            <Card
              key={`${plan.id}-${isYearly ? "yearly" : "monthly"}`}
              className={`relative hover:scale-105 transition-all duration-300 ${
                plan.popular ? "ring-2 ring-[#0066B2] shadow-2xl scale-105" : ""
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#0066B2] to-[#004D8A] border-0">
                  Most Popular
                </Badge>
              )}

              <CardHeader className="p-6">
                <div className="flex items-center space-x-2">
                  {plan.icon}
                  <CardTitle className="text-lg leading-6 font-medium text-gray-900">
                    {plan.name}
                  </CardTitle>
                </div>

                <CardDescription className="mt-4 text-sm text-gray-500">
                  {plan.description}
                </CardDescription>

                <div className="mt-8">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-extrabold text-gray-900">
                      {plan.price}
                    </span>
                    {!plan.isEnterprise && (
                      <span className="text-base font-medium text-gray-500 ml-1">
                        /{isYearly ? "year" : "month"}
                      </span>
                    )}
                  </div>

                  {isYearly && plan.monthlyEquivalent && (
                    <div className="mt-2">
                      <span className="text-sm text-gray-500">
                        {plan.monthlyEquivalent}/month billed annually
                      </span>
                    </div>
                  )}

                  {isYearly && plan.savings && (
                    <div className="mt-2">
                      <span className="text-sm text-gray-500 line-through mr-2">
                        {plan.originalPrice}
                      </span>
                      <Badge className="text-xs text-green-600">
                        Save {plan.savings}
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <div className="mt-8">
                  <Button
                    className={`w-full transition-all duration-300 ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70] shadow-lg hover:shadow-xl"
                        : plan.isEnterprise
                        ? "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                        : ""
                    }`}
                    variant={plan.id === "free" ? "outline" : "default"}
                    onClick={() => handleGetStarted(plan)}
                  >
                    {plan.isEnterprise
                      ? "Contact Sales"
                      : plan.id === "free"
                      ? "Get Started Free"
                      : "Start Free Trial"}
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="pt-6 pb-8 px-6">
                <h4 className="text-xs font-medium text-gray-900 tracking-wide uppercase">
                  What&apos;s included
                </h4>
                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle className="flex-shrink-0 h-5 w-5 text-green-500" />
                      <p className="ml-3 text-sm text-gray-500">{feature}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500">
            New users get a 7-day free trial with full Pro features. No credit
            card required to start.
          </p>
          <div className="mt-4 flex justify-center space-x-6 text-sm text-gray-500">
            <span>✓ Cancel anytime</span>
            <span>✓ No setup fees</span>
            <span>✓ 24/7 support</span>
            <span>✓ Money-back guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
}
