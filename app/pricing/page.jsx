import PricingPageV2 from "@/components/landingpage/PricingPageV2";

export const revalidate = 300;

const APP_ORIGIN = process.env.APP_ORIGIN || "https://app.linkassist.ai";

export const metadata = {
  title: "Pricing — LinkAssist",
  description:
    "Simple, transparent LinkedIn automation pricing. Starter and Growth plans with a 7-day free trial, billed monthly, quarterly, or yearly.",
};

async function getPlans() {
  try {
    const res = await fetch(`${APP_ORIGIN}/api/pricing/plans`, {
      next: { revalidate: 300 },
    });
    const data = await res.json();
    if (!res.ok || !data.success) return {};
    const byId = {};
    for (const plan of data.data.plans) byId[plan.id] = plan;
    return byId;
  } catch {
    return {};
  }
}

export default async function PricingPage() {
  const plans = await getPlans();
  return <PricingPageV2 plans={plans} />;
}
