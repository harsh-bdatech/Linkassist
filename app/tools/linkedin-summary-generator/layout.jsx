import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/tools/linkedin-summary-generator",
  title: "Free LinkedIn Summary Generator | LinkAssist",
  description:
    "Create a compelling LinkedIn About section with AI. Get 3 professionally written variations tailored to your background and goals.",
  keywords: [
    "linkedin summary generator",
    "linkedin about section generator",
    "linkedin bio generator",
    "write linkedin summary",
    "linkedin about me generator",
    "free linkedin tools",
  ],
});

export default function SummaryGeneratorLayout({ children }) {
  return children;
}
