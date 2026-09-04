"use client";

import { PageNav } from "@/components/landingpage/PageNav";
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
      <PageNav active="tools" />
      <ToolsHeroV2 />
      <FeaturedTool />
      <ToolsGrid />
      <ComingSoon />
      <CTAV2 />
      <FooterV2 />
    </div>
  );
}
