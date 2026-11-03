"use client";

import Link from "next/link";
import NavV2 from "./NavV2";
import { PlanComparison, PricingHero, PricingStack3D, StarterOffer } from "./PricingSections";
import { V2 } from "./Tokens";
import { CTAV2, FooterV2 } from "./SectionsD";

export default function PricingPageV2({ plans }) {
  return (
    <div data-screen-label="LinkAssist · Pricing">
      <NavV2 />
      <PricingHero />
      <PricingStack3D plans={plans} />
      <PlanComparison plans={plans} />
      <PricingGuides />
      <CTAV2 />
      <FooterV2 />
    </div>
  );
}

const GUIDES = [
  ["Comparing with a ghostwriter? See the real cost", "/linkedin-ghostwriter-cost-india"],
  ["Switching from Taplio?", "/taplio-alternative"],
  ["Taplio vs Supergrow vs AuthoredUp vs LinkAssist", "/compare"],
  ["The AI post writer that sounds like you", "/ai-linkedin-post-writer"],
  ["Running LinkedIn for founders and CXOs? See Enterprise", "/enterprise"],
];

function PricingGuides() {
  return (
    <section style={{ background: V2.cream, padding: "8px 24px 56px" }}>
      <div className="max-w-[1100px] mx-auto flex flex-wrap justify-center gap-3">
        {GUIDES.map(([label, href]) => (
          <Link key={href} href={href} style={{
            padding: "10px 16px", borderRadius: 9999, background: "#fff", color: V2.blue,
            border: "1px solid rgba(15,20,26,0.08)", font: "500 14px/1.3 var(--font-sans-brand)", textDecoration: "none",
          }}>
            {label}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function StarterPageV2({ plans }) {
  return (
    <div data-screen-label="LinkAssist · Starter">
      <NavV2 />
      <PricingHero
        eyebrow="A plan to get you started"
        title={<>Try LinkAssist with the <span style={{ color: V2.coral }}>Starter plan.</span></>}
        subtitle="A simple way to experience LinkAssist, or to give it to someone close to you. Starts with a 7-day free trial."
      />
      <StarterOffer plans={plans} />
      <FooterV2 />
    </div>
  );
}
