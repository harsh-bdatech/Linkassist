"use client";

import NavV2 from "@/components/landingpage/NavV2";
import { FooterV2 } from "@/components/landingpage/SectionsD";
import { V2 } from "@/components/landingpage/Tokens";

export default function ClientLayout({ children }) {
  return (
    <div className="min-h-screen" style={{ background: V2.cream, color: V2.ink }}>
      <NavV2 />
      {children}
      <FooterV2 />
    </div>
  );
}
