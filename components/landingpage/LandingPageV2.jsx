"use client";

import React, { useState } from "react";
import NavV2 from "./NavV2";
import HeroV2 from "./HeroV2";
import { LogoMarquee } from "./SectionsA";
import FeaturesMotion from "./FeaturesMotion";
import { HowItWorksMotion } from "./HowItWorksMotion";
import { TestimonialsV2, FAQV2, CTAV2, FooterV2 } from "./SectionsD";
import { CompareRowsV2, DiagnosisV2, CostV2, AudienceV2 } from "./SectionsE";
import { useTweaks, TweaksPanel, useEditModeAvailability } from "./Tweaks";
import FramerScroll from "./FramerScroll";
import FloatingScrollDock from "./FloatingScrollDock";
import IntroLoader from "./IntroLoader";

// Nine sections, one job each. Problem, Cost, Meet LinkAssist, the scheduling demo, Outcomes,
// Who it's for and Ask AI left in the December 2026 cut: each restated a point another section
// already makes. They are unmounted, not deleted (CLAUDE.md, "Known dead code").
export default function LandingPageV2() {
  const [t, setTweak] = useTweaks();
  const [panelOpen, setPanelOpen] = useState(false);

  useEditModeAvailability(
    () => setPanelOpen(true),
    () => setPanelOpen(false),
  );

  return (
    <div className="w-full relative" data-screen-label="LinkAssist">
      <IntroLoader />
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

        {/* The one problem section: the daily loop, and what it costs. */}
        <FramerScroll animation="fade-up">
          <DiagnosisV2 />
        </FramerScroll>

        {/* What the loop costs: a receipt that prints out of a slot as it scrolls in. */}
        <FramerScroll animation="fade-up">
          <CostV2 />
        </FramerScroll>
      </div>

      <HowItWorksMotion />

      <div className="overflow-x-clip">
        {/* Proof straight after the product story, not at the bottom of the page. */}
        <FramerScroll animation="fade-up">
          <TestimonialsV2 density={t.density} />
        </FramerScroll>

        {/* Not wrapped in FramerScroll: it pins itself, and a transformed ancestor would break the pin. */}
        <FeaturesMotion />

        {/* Who it is for: the tree grows in, then a dot walks it from root to each industry. */}
        <FramerScroll animation="fade-up">
          <AudienceV2 />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <CompareRowsV2 />
        </FramerScroll>

        <FramerScroll animation="reveal-card">
          <FAQV2 density={t.density} />
        </FramerScroll>

        {/* By here the page has made its case: headline and button, no paragraph. */}
        <FramerScroll animation="scale-in">
          <CTAV2 copy={{ lead: null }} />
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
