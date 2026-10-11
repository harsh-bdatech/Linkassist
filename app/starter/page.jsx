import { StarterPageV2 } from "@/components/landingpage/PricingPageV2";
import { getPlans, pageMeta } from "@/lib/seo";

export const revalidate = 300;

export const metadata = pageMeta({
  path: "/starter",
  title: "Starter plan - LinkAssist",
  description: "Try LinkAssist with the Starter plan, with a 7-day free trial.",
  robots: { index: false, follow: false },
});

export default async function StarterPage() {
  return <StarterPageV2 plans={await getPlans()} />;
}
