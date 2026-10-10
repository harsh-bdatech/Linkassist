import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/tools/linkedin-post-formatter",
  title: "Free LinkedIn Post Formatter | LinkAssist",
  description:
    "Format your LinkedIn posts for maximum readability. Transform walls of text into engaging, easy-to-read content that gets more engagement.",
  keywords: [
    "linkedin post formatter",
    "linkedin formatter",
    "linkedin post format",
    "linkedin text formatter",
    "linkedin readability",
    "free linkedin tools",
  ],
});

export default function PostFormatterLayout({ children }) {
  return children;
}
