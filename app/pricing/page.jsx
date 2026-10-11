import PricingPageV2 from "@/components/landingpage/PricingPageV2";
import { getPlans, ldJson, pageMeta, softwareLd } from "@/lib/seo";

export const revalidate = 300;

export const metadata = pageMeta({
  path: "/pricing",
  title: "Pricing - LinkAssist",
  description:
    "Simple, transparent LinkedIn automation pricing. A free plan, plus Growth and Premium with a 7-day free trial, billed monthly, quarterly, or yearly.",
});

export default async function PricingPage() {
  const { starter, ...plans } = await getPlans();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(softwareLd(plans)) }} />
      <PricingPageV2 plans={plans} />
    </>
  );
}
