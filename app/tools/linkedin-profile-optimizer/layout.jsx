import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/tools/linkedin-profile-optimizer",
  title: "Free LinkedIn Profile Optimizer | LinkAssist",
  description:
    "Get a comprehensive AI analysis of your LinkedIn profile. Receive a score and actionable tips to optimize your headline, about section, and keywords.",
  keywords: [
    "linkedin profile optimizer",
    "linkedin profile analyzer",
    "optimize linkedin profile",
    "linkedin profile score",
    "linkedin profile checker",
    "free linkedin tools",
  ],
});

export default function ProfileOptimizerLayout({ children }) {
  return children;
}
