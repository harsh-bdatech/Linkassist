import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { HERO } from "@/lib/landingCopy";

export const alt = `LinkAssist: ${HERO.headline} ${HERO.headlineAccent}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/assets/logo-icon.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #F8FBFF 0%, #E5F1FB 100%)",
          color: "#0F141A",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={logoSrc} width={64} height={64} alt="" style={{ borderRadius: 16 }} />
          <span style={{ fontSize: 40, fontWeight: 700 }}>LinkAssist</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 66, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
          <span>{HERO.headline}</span>
          <span style={{ color: "#0A66C2" }}>{HERO.headlineAccent}</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, color: "#525B66" }}>
          <span>{HERO.badge}</span>
          <span style={{ color: "#0A66C2", fontWeight: 700 }}>linkassist.ai</span>
        </div>
      </div>
    ),
    size,
  );
}
