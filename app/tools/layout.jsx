import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/tools",
  title: "Free LinkedIn Tools | LinkAssist",
  description:
    "Free AI-powered LinkedIn tools to grow your presence. Optimize your profile, generate hooks, craft headlines, create summaries, preview posts, and more.",
  keywords: [
    "linkedin tools",
    "linkedin hook generator",
    "linkedin headline generator",
    "linkedin post formatter",
    "linkedin profile optimizer",
    "linkedin summary generator",
    "linkedin post preview",
    "free linkedin tools",
  ],
});

export default function ToolsLayout({ children }) {
  return <div className="tools-v2-theme">{children}</div>;
}
