import { Inter } from "next/font/google";
import { InteriorPage, LegalList, LegalSection, TextLink, WhitePanel } from "@/components/landingpage/InteriorPage";
import { V2 } from "@/components/landingpage/Tokens";
import { pageMeta } from "@/lib/seo";

// The brand's own typeface, loaded only here so the samples render in it.
const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata = pageMeta({
  path: "/brand",
  title: "Brand guidelines - LinkAssist",
  description: "Official LinkAssist brand guidelines: logos, colour, typography, language and usage terms for partners, press and creators.",
});

const ASSETS = [
  { file: "/brand/linkassist-logo.png", label: "Logo, black wordmark", note: "PNG, transparent, for light backgrounds", dark: false, w: 210 },
  { file: "/brand/linkassist-logo-white.png", label: "Logo, white wordmark", note: "PNG, for dark backgrounds", dark: true, w: 230 },
  { file: "/brand/linkassist-icon.png", label: "Icon", note: "Robot tile for app icons and avatars", dark: false, w: 72 },
  { file: "/brand/linkassist-icon-dark.png", label: "Icon for dark", note: "Robot tile for dark backgrounds", dark: true, w: 72 },
];

const COLOURS = [
  { name: "LinkAssist Blue", value: "#0064AE", use: "Logo tile, buttons, links" },
  { name: "Deep Blue", value: "#00528F", use: "Hover and pressed" },
  { name: "Soft Blue", value: "#E6F0F8", use: "Tinted panels, highlights" },
  { name: "Ink", value: "#0D1117", use: "Text, dark backgrounds" },
  { name: "White", value: "#FFFFFF", use: "Robot, backgrounds" },
];

const LOGO_RULES = {
  dos: [
    "Use the logo from the official logo pack.",
    "Use the black wordmark on light backgrounds and the white wordmark on dark ones.",
    "Keep clear space of at least the robot's head height on every side. Minimum width: 96px on screen.",
  ],
  donts: [
    "Add effects to the logo like shadows, glows or outlines.",
    "Recolour the tile, or use any colour other than LinkAssist Blue.",
    "Rotate, stretch or squash it.",
    "Retype the wordmark in any font, or split it into two words.",
    "Place the black-wordmark logo on dark backgrounds, or the blue tile on a blue background.",
  ],
};

const ICON_RULES = {
  dos: [
    "Keep the tile's rounded corners exactly as supplied. In circular avatars, keep the whole tile inside the circle.",
    "Keep the icon at its original proportions, no smaller than 24px.",
  ],
  donts: [
    "Combine the icon with other text to make a new logo.",
    "Crop the tile, remove the robot, or animate its face without approval.",
  ],
};

const COBRAND_RULES = {
  dos: [
    "Match both logos by visual height and separate them with a thin vertical line.",
    "Send all co-branded materials to us for approval before publishing.",
  ],
  donts: [
    "Show LinkAssist at a very different size from the partner logo.",
    "Place the logo over a busy image or a LinkedIn screenshot.",
  ],
};

const LANGUAGE_RULES = {
  dos: [
    "Write LinkAssist: one word, capital L and capital A.",
    "Write the website as linkassist.ai, all lowercase.",
    "Lead with the customer and the outcome they want: a LinkedIn presence that brings business. Then show how the product helps.",
    "Speak to founders and consultants as \"you\". Plain, confident, short sentences.",
  ],
  donts: [
    "Write Link Assist, Linkassist, LINKASSIST, Link-Assist or LA.",
    "Lead with \"AI-powered content tool\" or \"post generator\". It puts us next to every generic writer.",
    "Use hype words like revolutionary, game-changing or supercharge.",
    "Use em dashes in LinkedIn post copy.",
  ],
};

const APPROVED = [
  ["Tagline", "Build a Presence That Brings Business"],
  ["One-liner", "LinkAssist helps founders and consultants turn their expertise into LinkedIn content, stay consistent, and start more business conversations."],
  ["Spoken intro, for events", "I’m building LinkAssist for founders who know their business but struggle to show that expertise on LinkedIn. It helps them find ideas, create posts, and publish consistently."],
];

const PRESS = "LinkAssist helps founders and consultants turn their expertise into LinkedIn content, stay consistent, and start more business conversations. It helps them find ideas, create posts and publish consistently, so their LinkedIn presence brings business. Learn more at linkassist.ai.";

const TERMS = [
  "Only use our Marks if they follow these brand guidelines.",
  "Only use them to refer to LinkAssist or a relationship with us that actually exists.",
  "Do not suggest that LinkAssist endorses or sponsors you without our written permission.",
  "We may update this guide, and changes must be made within a reasonable time.",
  "LinkAssist owns the Marks (trademark application pending) and may withdraw this permission at any time.",
];

const LABEL = { font: "600 11px/1 var(--font-sans-brand)", letterSpacing: ".14em" };
const MUTED = { font: "400 14px/1.55 var(--font-sans-brand)", color: "#525B66" };

function Stage({ dark, children, minHeight = 140 }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center", minHeight, padding: 20, borderRadius: 18,
      background: dark ? "#0D1117" : "#FFFFFF", border: "1px solid rgba(15,20,26,0.08)",
    }}>
      {children}
    </div>
  );
}

function DoDont({ dos, donts }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[[true, dos], [false, donts]].map(([ok, items]) => (
        <div key={String(ok)} style={{ padding: 18, borderRadius: 16, background: ok ? "#F1F8F3" : "#FDF3F2", border: `1px solid ${ok ? "#CDE7D5" : "#F3D3CF"}` }}>
          <div style={{ ...LABEL, color: ok ? "#15753A" : "#B42318" }}>{ok ? "DO" : "DON’T"}</div>
          <ul style={{ margin: "10px 0 0", paddingLeft: 18, display: "grid", gap: 6, listStyle: "disc", ...MUTED, color: "#3F4A56" }}>
            {items.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function BrandKitPage() {
  return (
    <InteriorPage
      label="LinkAssist · Brand guidelines"
      eyebrow="Resources · Brand guidelines"
      title="How to use"
      accent="the LinkAssist brand."
      sub="How to use the LinkAssist name, logo and other brand assets in our own work and in third-party materials. For partners, clients, press, creators and our own team."
    >
      <WhitePanel>
        <div style={{ ...LABEL, color: V2.coral }}>DOWNLOAD RESOURCES</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ marginTop: 18 }}>
          {ASSETS.map((a) => (
            <div key={a.file}>
              <Stage dark={a.dark}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.file} alt={`LinkAssist ${a.label.toLowerCase()}`} style={{ width: a.w, height: "auto" }} />
              </Stage>
              <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                <span>
                  <span style={{ display: "block", font: "700 15px/1.3 var(--font-sans-brand)", color: V2.ink }}>{a.label}</span>
                  <span style={{ display: "block", ...MUTED, fontSize: 13 }}>{a.note}</span>
                </span>
                <a href={a.file} download style={{ font: "600 14px/1 var(--font-sans-brand)", color: V2.blue, whiteSpace: "nowrap" }}>Download</a>
              </div>
            </div>
          ))}
        </div>
        <p style={{ ...MUTED, marginTop: 18 }}>
          By downloading or using these files you agree to the <TextLink href="#usage-terms">trademark and usage terms</TextLink> below. LinkAssist™ is a trademark of LinkAssist; registration has been applied for. Use ™ on the first prominent mention of the name in marketing materials.
        </p>
      </WhitePanel>

      <LegalSection n={1} title="Logo" intro="The logo pairs the blue robot tile with the LinkAssist wordmark. Use it wherever there is room: black wordmark on white or light backgrounds, white wordmark on dark backgrounds. The tile stays blue in both.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Stage>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/linkassist-logo.png" alt="LinkAssist logo on a light background" style={{ width: 220, height: "auto" }} />
          </Stage>
          <Stage dark>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/linkassist-logo-white.png" alt="LinkAssist logo on a dark background" style={{ width: 240, height: "auto" }} />
          </Stage>
        </div>
        <p><strong>Clear space:</strong> at least the robot&apos;s head height on every side. <strong>Minimum width:</strong> 96px on screen.</p>
        <DoDont {...LOGO_RULES} />
      </LegalSection>

      <LegalSection n={2} title="Icon" intro="The icon is the blue robot tile on its own. Use it where the full logo is too large: favicons, app icons, LinkedIn and social avatars, and navigation bars. It works on both light and dark backgrounds.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[[false, 72], [true, 72], [false, 40], [false, 24]].map(([dark, size], i) => (
            <Stage key={i} dark={dark} minHeight={120}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={dark ? "/brand/linkassist-icon-dark.png" : "/brand/linkassist-icon.png"} alt={`LinkAssist icon at ${size}px`} width={size} height={size} />
            </Stage>
          ))}
        </div>
        <DoDont {...ICON_RULES} />
      </LegalSection>

      <LegalSection n={3} title="Using it with other brands" intro="When pairing LinkAssist with a client's or partner's logo, keep balanced spacing and a clear hierarchy. Use the full logo where there is room and the icon in tight spaces.">
        <DoDont {...COBRAND_RULES} />
      </LegalSection>

      <LegalSection n={4} title="Colour" intro="LinkAssist uses one colour family. LinkAssist Blue, from the logo tile, is the only brand colour; Deep Blue is its hover and pressed shade. Everything else is neutral. No gradients.">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {COLOURS.map((c) => (
            <div key={c.value}>
              <div style={{ height: 88, borderRadius: 14, background: c.value, border: "1px solid rgba(15,20,26,0.1)" }} />
              <div style={{ marginTop: 8, font: "700 14px/1.3 var(--font-sans-brand)", color: V2.ink }}>{c.name}</div>
              <div style={{ font: "500 13px/1.4 ui-monospace, Menlo, monospace", color: "#525B66" }}>{c.value}</div>
              <div style={{ ...MUTED, fontSize: 13 }}>{c.use}</div>
            </div>
          ))}
        </div>
        <p>Keep roughly 70% white and light neutrals, 20% Ink and 10% Blue. White text on LinkAssist Blue meets accessibility contrast (6.1:1).</p>
      </LegalSection>

      <LegalSection n={5} title="Typography">
        <p>Inter is the typeface for everything, from headlines to body text. It is free on <TextLink href="https://fonts.google.com/specimen/Inter">Google Fonts</TextLink>, so it works in Google Docs, Slides and Canva. Fall back to Arial where it isn&apos;t available.</p>
        <div className={inter.className} style={{ display: "grid", gap: 18, color: "#0D1117" }}>
          {[["Display, 48 / 700", 48, 700, "Build a Presence That Brings Business"], ["Heading, 24 / 600", 24, 600, "Turn your expertise into posts."], ["Body, 16 / 400", 16, 400, "Find ideas, create posts, and publish consistently."]].map(([label, size, weight, sample]) => (
            <div key={label}>
              <div style={{ ...LABEL, fontFamily: "inherit", color: "#7A8794" }}>{label.toUpperCase()}</div>
              <div style={{ marginTop: 6, fontSize: `clamp(${Math.min(size, 28)}px, 5vw, ${size}px)`, fontWeight: weight, lineHeight: 1.15, letterSpacing: size > 30 ? "-0.02em" : 0 }}>{sample}</div>
            </div>
          ))}
        </div>
      </LegalSection>

      <LegalSection n={6} title="Language" intro="How to refer to LinkAssist and how to describe what it does.">
        <DoDont {...LANGUAGE_RULES} />
        <h3 style={{ font: "600 16px/1.4 var(--font-sans-brand)", color: V2.ink }}>Approved lines, word for word</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {APPROVED.map(([label, text]) => (
            <div key={label} style={{ padding: 16, borderRadius: 14, background: "#E6F0F8" }}>
              <div style={{ ...LABEL, color: "#00528F" }}>{label.toUpperCase()}</div>
              <p style={{ marginTop: 8, font: "500 15.5px/1.55 var(--font-sans-brand)", color: V2.ink }}>{text}</p>
            </div>
          ))}
        </div>
      </LegalSection>

      <LegalSection n={7} title="Press description" intro="Use this description of LinkAssist in press releases and partner materials. For anything else, contact support@linkassist.ai.">
        <blockquote style={{ margin: 0, padding: 18, borderRadius: 14, background: "#F5F8FB", borderLeft: "3px solid #0064AE", font: "500 15.5px/1.6 var(--font-sans-brand)", color: V2.ink }}>{PRESS}</blockquote>
      </LegalSection>

      <div id="usage-terms" style={{ scrollMarginTop: 110 }}>
        <LegalSection n={8} title="Usage terms" intro="“Marks” means the LinkAssist name, logo and icon. By downloading or using the Marks you agree to the following:">
          <LegalList items={TERMS} />
          <p>For permission requests, co-branding approvals or questions about these guidelines, contact <TextLink href="mailto:support@linkassist.ai">support@linkassist.ai</TextLink>.</p>
        </LegalSection>
      </div>
    </InteriorPage>
  );
}
