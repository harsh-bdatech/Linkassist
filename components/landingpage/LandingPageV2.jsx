"use client";

import React, { useState } from "react";
import NavV2 from "./NavV2";
import HeroV2 from "./HeroV2";
import { LogoMarquee, FeaturesV2 } from "./SectionsA";
import { HowItWorksV2 } from "./HowItWorksV2";
import { SchedulingDemoV2 } from "./SectionsB";
import { BeforeAfterV2 } from "./SectionsC";
import { TestimonialsV2, FAQV2, AskAIV2, CTAV2, FooterV2 } from "./SectionsD";
import {
  /* AlternativesV2, */ AudienceV2, CompareRowsV2, CostV2, DiagnosisV2, OutcomesV2, ProductV2,
} from "./SectionsE";
import { useTweaks, TweaksPanel, useEditModeAvailability } from "./Tweaks";
import FramerScroll from "./FramerScroll";
import FloatingScrollDock from "./FloatingScrollDock";

export default function LandingPageV2() {
  const [t, setTweak] = useTweaks();
  const [panelOpen, setPanelOpen] = useState(false);

  useEditModeAvailability(
    () => setPanelOpen(true),
    () => setPanelOpen(false),
  );

  return (
    <div className="w-full relative" data-screen-label="LinkAssist">
      <NavV2 />

      <div className="overflow-x-clip">
        <HeroV2
          headline={t.headline}
          headlineAccent={t.headlineAccent}
          typePairing={t.typePairing}
          variant={t.heroVariant}
          density={t.density}
        />

        <FramerScroll animation="scale-in">
          <LogoMarquee />
        </FramerScroll>

        {/* Ch 01 - the problem, before any product talk. */}
        <FramerScroll animation="scale-in">
          <BeforeAfterV2 density={t.density} />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <CostV2 />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <DiagnosisV2 />
        </FramerScroll>

        {/* <FramerScroll animation="fade-up">
          <AlternativesV2 />
        </FramerScroll> */}

        <FramerScroll animation="fade-up">
          <ProductV2 />
        </FramerScroll>
      </div>

      <HowItWorksV2 density={t.density} />

      <div className="overflow-x-clip">
        <FramerScroll animation="fade-up">
          <FeaturesV2 density={t.density} />
        </FramerScroll>

        <FramerScroll animation="reveal-card">
          <SchedulingDemoV2 density={t.density} />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <CompareRowsV2 />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <OutcomesV2 />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <AudienceV2 />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <TestimonialsV2 density={t.density} />
        </FramerScroll>

        <FramerScroll animation="reveal-card">
          <FAQV2 density={t.density} />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <AskAIV2 />
        </FramerScroll>

        <FramerScroll animation="scale-in">
          <CTAV2 />
        </FramerScroll>

        <FooterV2 />
      </div>

      <FloatingScrollDock />

      {panelOpen && (
        <TweaksPanel
          t={t}
          setTweak={setTweak}
          onClose={() => {
            setPanelOpen(false);
            if (typeof window !== "undefined" && window.parent) {
              window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*");
            }
          }}
        />
      )}
    </div>
  );
}
