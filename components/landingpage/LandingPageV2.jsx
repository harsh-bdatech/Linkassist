"use client";

import React, { useState } from "react";
import NavV2 from "./NavV2";
import HeroV2 from "./HeroV2";
import { LogoMarquee, FeaturesV2 } from "./SectionsA";
import { HowItWorksV2 } from "./HowItWorksV2";
import { SchedulingDemoV2, AnalyticsV2 } from "./SectionsB";
import { BeforeAfterV2 } from "./SectionsC";
import { TestimonialsV2, FAQV2, CTAV2, FooterV2 } from "./SectionsD";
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
    <div className="w-full relative" data-screen-label="LinkAssist · Marketing site (v2 redesign)">
      <NavV2 />

      <div className="overflow-x-clip">
        <FramerScroll animation="fade-up">
          <HeroV2
            headline={t.headline}
            headlineAccent={t.headlineAccent}
            typePairing={t.typePairing}
            variant={t.heroVariant}
            density={t.density}
          />
        </FramerScroll>

        <FramerScroll animation="scale-in">
          <LogoMarquee />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <FeaturesV2 density={t.density} />
        </FramerScroll>
      </div>

      <HowItWorksV2 density={t.density} />

      <div className="overflow-x-clip">
        <FramerScroll animation="reveal-card">
          <SchedulingDemoV2 density={t.density} />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <AnalyticsV2 density={t.density} />
        </FramerScroll>

        <FramerScroll animation="scale-in">
          <BeforeAfterV2 density={t.density} />
        </FramerScroll>

        <FramerScroll animation="fade-up">
          <TestimonialsV2 density={t.density} />
        </FramerScroll>

        <FramerScroll animation="reveal-card">
          <FAQV2 density={t.density} />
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
