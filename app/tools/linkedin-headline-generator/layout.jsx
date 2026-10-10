import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/tools/linkedin-headline-generator",
  title: "Free LinkedIn Headline Generator | LinkAssist",
  description:
    "Craft the perfect LinkedIn headline that attracts your ideal audience. AI-powered headline generator - stand out from 900M+ users.",
  keywords: [
    "linkedin headline generator",
    "linkedin headline",
    "linkedin profile headline",
    "linkedin headline ideas",
    "linkedin headline examples",
    "free linkedin tools",
  ],
});

export default function HeadlineGeneratorLayout({ children }) {
  return children;
}
