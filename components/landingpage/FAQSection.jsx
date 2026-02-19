"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function FAQSection() {
  const [openSections, setOpenSections] = useState([]); // All sections closed by default
  const [openQuestions, setOpenQuestions] = useState([]);

  const toggleSection = (sectionId) => {
    setOpenSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId],
    );
  };

  const toggleQuestion = (questionId) => {
    setOpenQuestions((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId],
    );
  };

  const faqData = [
    {
      id: "product-features",
      title: "Product & Features",
      questions: [
        {
          id: "question-1",
          question:
            "How long does it take to launch my first LinkedIn campaign?",
          answer:
            "It takes less than 15 minutes. Just connect your LinkedIn account, set your target, and launch. Our step-by-step setup makes everything simple and quick.",
        },
        {
          id: "question-2",
          question: "Can I run multiple LinkedIn campaigns at the same time?",
          answer:
            "Yes. You can manage multiple campaigns from a single dashboard. Activate both outreach and automation for as many campaigns as you need-no switching screens.",
        },
        {
          id: "question-3",
          question: "Does LinkAssist write the LinkedIn posts and messages?",
          answer:
            "Yes. LinkAssist creates unique posts and messages matched to your brand and audience. You can edit any content, and the system learns your style for future updates.",
        },
        {
          id: "question-4",
          question: "Can I edit the content LinkAssist generates?",
          answer:
            "Yes. You have full control over every post and message. Make any changes you want-LinkAssist adapts to your edits and improves your results over time.",
        },
        {
          id: "question-5",
          question: "Can LinkAssist handle objections in conversations?",
          answer:
            "Yes. LinkAssist uses your input and company info to respond to common objections during outreach. You can add more responses anytime, so your messaging stays sharp and effective.",
        },
      ],
    },
    {
      id: "setup-integration",
      title: "Setup & Integration",
      questions: [
        {
          id: "setup-1",
          question: "How do I connect my LinkedIn account safely?",
          answer:
            "We use LinkedIn’s official authentication for a secure connection. Your login is never stored or shared, and your account is always protected with industry-standard security.",
        },
        {
          id: "setup-2",
          question: "What LinkedIn account types are supported?",
          answer:
            "LinkAssist works with all LinkedIn accounts-Personal, Premium, Sales Navigator, and Recruiter. Different plans allow different numbers of connected accounts.",
        },
        {
          id: "setup-3",
          question: "Can I integrate LinkAssist with my CRM or other tools?",
          answer:
            "Yes. LinkAssist integrates with top CRMs like Salesforce, HubSpot, and Pipedrive. You can also use our API for custom workflows.",
        },
        {
          id: "setup-4",
          question: "Is there a mobile app?",
          answer:
            "LinkAssist works best on desktop and tablet web browsers right now. The mobile app is coming soon for monitoring and basic management on the go.",
        },
      ],
    },
    {
      id: "campaign-management",
      title: "Campaign Management",
      questions: [
        {
          id: "campaign-1",
          question: "How does smart scheduling work?",
          answer:
            "LinkAssist studies when your audience is most active and suggests the best times to post. You can plan posts weeks ahead, and LinkAssist handles the rest for top engagement.",
        },
        {
          id: "campaign-2",
          question: "Can I target specific industries or job titles?",
          answer:
            "Yes. Target by industry, job title, company size, location, and more. Build precise audience lists for every campaign.",
        },
        {
          id: "campaign-3",
          question: "How does LinkAssist keep my account safe?",
          answer:
            "LinkAssist runs on LinkedIn-compliant automation, using smart delays and human-like actions. Your account stays within LinkedIn’s rules, with built-in safety features.",
        },
        {
          id: "campaign-4",
          question: "How do I track my campaign’s results?",
          answer:
            "See every number live in your dashboard-impressions, engagement, new connections, and leads. Download reports any time for deeper analysis.",
        },
      ],
    },
    {
      id: "pricing-trials",
      title: "Pricing & Trials",
      questions: [
        {
          id: "pricing-1",
          question: "Is there a free trial?",
          answer:
            "Yes, you get 7 days free-all features, no card required. Upgrade anytime during or after the trial.",
        },
        {
          id: "pricing-2",
          question: "What do I get with each plan?",
          answer:
            "Starter ($29/month): 10 posts, basic analytics, 1 account. Professional ($79/month): 50 posts, advanced analytics, 3 accounts, automation. Enterprise ($199/month): Unlimited posts, 10 accounts, team tools, dedicated support.",
        },
        {
          id: "pricing-3",
          question: "Can I change my plan later?",
          answer:
            "Yes, upgrade or downgrade any time-changes are instant and charges are adjusted automatically. No lock-in.",
        },
        {
          id: "pricing-4",
          question: "Do you offer refunds?",
          answer:
            "Yes. We offer a 30-day money-back guarantee. If you’re not happy in the first 30 days, we’ll refund your payment-no questions asked.",
        },
      ],
    },
    {
      id: "results-roi",
      title: "Results & ROI",
      questions: [
        {
          id: "results-1",
          question: "When will I see results?",
          answer:
            "Most users see better engagement in the first week. Followers and lead growth usually start picking up in 4-6 weeks of regular use. Actual results depend on your industry and strategy.",
        },
        {
          id: "results-2",
          question: "What ROI can I expect?",
          answer:
            "On average, our users report 3x more engagement and 2–5x more qualified leads within 3 months. Many recover their subscription fee in the first month through new business.",
        },
        {
          id: "results-3",
          question: "How is campaign success measured?",
          answer:
            "Key metrics like profile views, post engagement, connection rates, and leads are tracked for you. The analytics dashboard makes it easy to see what’s working.",
        },
        {
          id: "results-4",
          question: "What if I don’t get results?",
          answer:
            "Our experts offer one-on-one guidance and campaign reviews to boost your success. We also provide proven templates and best practice guides to help you improve fast.",
        },
      ],
    },
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered FAQ Header */}
        <div className="lg:text-center mb-12">
          <Badge variant="outline" className="text-[#0066B2] border-[#0066B2]">
            FAQ
          </Badge>
          <h2 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Explore how our AI LinkedIn platform works, integrates with your
            business, and delivers results.
          </p>
        </div>

        {/* FAQ Accordion - Full Width */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqData.map((section) => (
              <div
                key={section.id}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700"
              >
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-100 dark:hover:bg-gray-700 rounded-2xl transition-colors duration-200"
                  suppressHydrationWarning
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {section.title}
                  </h3>
                  {openSections.includes(section.id) ? (
                    <ChevronUp size={20} className="text-gray-500" />
                  ) : (
                    <ChevronDown size={20} className="text-gray-500" />
                  )}
                </button>

                {/* Section Content */}
                {openSections.includes(section.id) &&
                  section.questions.length > 0 && (
                    <div className="px-6 pb-6">
                      <div className="space-y-4">
                        {section.questions.map((item, index) => (
                          <div
                            key={item.id}
                            className="border-t border-gray-200 dark:border-gray-600 pt-4"
                          >
                            <button
                              onClick={() => toggleQuestion(item.id)}
                              className="w-full flex items-start justify-between text-left group"
                            >
                              <div className="flex items-start space-x-3 flex-1">
                                <span className="shrink-0 w-6 h-6 bg-blue-100 dark:bg-blue-900 text-[#0066B2] dark:text-[#0066B2] rounded-full flex items-center justify-center text-sm font-medium">
                                  {index + 1}
                                </span>
                                <span className="text-gray-900 dark:text-white font-medium group-hover:text-[#0066B2] dark:group-hover:text-[#0066B2] transition-colors duration-200">
                                  {item.question}
                                </span>
                              </div>
                              {openQuestions.includes(item.id) ? (
                                <ChevronUp
                                  size={16}
                                  className="text-gray-400 mt-1 ml-4 shrink-0"
                                />
                              ) : (
                                <ChevronDown
                                  size={16}
                                  className="text-gray-400 mt-1 ml-4 shrink-0"
                                />
                              )}
                            </button>

                            {openQuestions.includes(item.id) && (
                              <div className="mt-3 ml-9">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                  {item.answer}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
