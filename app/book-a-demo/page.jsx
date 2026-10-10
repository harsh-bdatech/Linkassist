import Script from "next/script";
import MarketingShell from "@/components/landingpage/MarketingShell";
import BookDemoView from "@/components/landingpage/BookDemoView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/book-a-demo",
  title: "Book a Demo - LinkAssist",
  description:
    "Book a 20-minute walkthrough. See how LinkAssist plans, writes, and ships your LinkedIn week.",
});

export default function BookDemoPage() {
  return (
    <MarketingShell label="LinkAssist · Book a demo">
      <BookDemoView />
      <Script
        src="https://link.bdatechnologies.com/js/form_embed.js"
        strategy="lazyOnload"
      />
    </MarketingShell>
  );
}
