"use client";

import NavV2 from "./NavV2";
import { PricingHero, PricingStack3D } from "./PricingSections";
import { CTAV2, FooterV2 } from "./SectionsD";

export default function PricingPageV2({ plans }) {
  return (
    <div data-screen-label="LinkAssist · Pricing">
      <NavV2 />
      <PricingHero />
      <PricingStack3D plans={plans} />
      <CTAV2 />
      <FooterV2 />
    </div>
  );
}
