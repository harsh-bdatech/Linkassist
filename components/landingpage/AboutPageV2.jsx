"use client";

import NavV2 from "./NavV2";
import {
  AboutHero,
  Manifesto,
  // NumbersStrip,
  StoryTimeline,
  Principles,
  // Team,
  Press,
} from "./AboutSections";
import { CTAV2, FooterV2 } from "./SectionsD";

export default function AboutPageV2() {
  return (
    <div data-screen-label="LinkAssist · About">
      <NavV2 />
      <AboutHero />
      <Manifesto />
      {/* <NumbersStrip /> */}
      <StoryTimeline />
      <Principles />
      {/* <Team /> */}
      <Press />
      <CTAV2 />
      <FooterV2 />
    </div>
  );
}
