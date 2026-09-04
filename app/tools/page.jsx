"use client";

import NavV2 from "@/components/landingpage/NavV2";
import {
  ToolsHeroV2,
  FeaturedTool,
  ToolsGrid,
  ComingSoon,
} from "@/components/landingpage/ToolsSections";
import { CTAV2, FooterV2 } from "@/components/landingpage/SectionsD";

export default function ToolsPage() {
  return (
    <div data-screen-label="LinkAssist · Free tools">
      <NavV2 />
      <ToolsHeroV2 />
      <FeaturedTool />
      <ToolsGrid />
      <ComingSoon />
      <CTAV2 />
      <FooterV2 />
    </div>
  );
}
