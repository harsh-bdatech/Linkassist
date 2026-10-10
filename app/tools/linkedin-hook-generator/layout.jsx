import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/tools/linkedin-hook-generator",
  title: "Free LinkedIn Hook Generator | LinkAssist",
  description:
    "Generate attention-grabbing LinkedIn post hooks instantly with AI. Free tool by LinkAssist - create scroll-stopping first lines for your LinkedIn content.",
  keywords: [
    "linkedin hook generator",
    "linkedin hooks",
    "linkedin post hooks",
    "linkedin opening lines",
    "linkedin content ideas",
    "free linkedin tools",
  ],
});

export default function HookGeneratorLayout({ children }) {
  return children;
}
