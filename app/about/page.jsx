import AboutPageV2 from "@/components/landingpage/AboutPageV2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/about",
  title: "About LinkAssist - Grow your LinkedIn. Without the burnout.",
  description:
    "Learn our mission and values. LinkAssist helps professionals grow on LinkedIn with AI-powered content, scheduling, and insights.",
});

export default function AboutPage() {
  return <AboutPageV2 />;
}
