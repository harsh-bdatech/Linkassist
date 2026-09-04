import Script from "next/script";
import MarketingShell from "@/components/landingpage/MarketingShell";
import BookDemoView from "@/components/landingpage/BookDemoView";

export const metadata = {
  title: "Book a Demo — LinkAssist",
  description:
    "Book a 20-minute walkthrough. See how LinkAssist plans, writes, and ships your LinkedIn week.",
};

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
