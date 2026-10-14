"use client";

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
      <CTAV2 />
      <FooterV2 />
    </div>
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
