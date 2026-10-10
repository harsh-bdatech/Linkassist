import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/tools/linkedin-post-preview",
  title: "Free LinkedIn Post Preview | LinkAssist",
  description:
    "See exactly how your LinkedIn post will look before publishing. Real-time preview with formatting feedback and optimization tips.",
  keywords: [
    "linkedin post preview",
    "preview linkedin post",
    "linkedin post simulator",
    "test linkedin post",
    "linkedin post formatting",
    "free linkedin tools",
  ],
});

export default function PostPreviewLayout({ children }) {
  return children;
}
