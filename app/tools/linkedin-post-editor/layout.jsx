import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/tools/linkedin-post-editor",
  title: 'LinkedIn Post Editor - Create Formatted Posts | LinkAssist',
  description: 'Create perfectly formatted LinkedIn posts with bold, italic, and stylish text. Real-time preview shows exactly how your post will look.',
});

export default function LinkedInPostEditorLayout({ children }) {
    return children;
}
