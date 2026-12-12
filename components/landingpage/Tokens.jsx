// Design tokens for the v2 redesign.
// Single-voice LinkedIn-blue theme (see linkassist.css / globals.css).

export const V2 = {
  // Core
  blue:        "#0A66C2",
  blueHover:   "#004182",
  bluePress:   "#00325F",
  blueGrad:    "linear-gradient(135deg, #0A66C2 0%, #004182 100%)",
  // Primary accent - LinkedIn blue (--linkedin-blue), replaces the old coral.
  coral:       "#0A66C2",
  coralHover:  "#1C83D3",
  coralPress:  "#003060",
  coralTint:   "#E5F1FB",
  coralBg:     "#F5FAFF",
  // Cool blue-tinted neutrals for section banding, matching --gradient-hero.
  cream:       "#F8FBFF",
  creamDeep:   "#EDF6FF",
  ink:         "#0F141A",   // hero h1 ink (deeper than gray-900 for impact)
  // Gradients used on the redesigned CTAs (mirrors --gradient-brand / --gradient-card)
  warmGrad:    "linear-gradient(135deg, #0A66C2 0%, #1C83D3 55%, #64C3FF 100%)",
  warmGradSoft:"linear-gradient(135deg, rgba(10,102,194,0.05) 0%, rgba(100,195,255,0.15) 100%)",
};

// The italic serif word inside a headline. Family comes from the loader in app/layout.jsx.
export const serifAccent = {
  fontFamily: "var(--font-serif-accent), Georgia, serif",
  fontStyle: "italic",
  fontWeight: 400,
  letterSpacing: "-0.005em",
};

export function Accent({ children, color = V2.coral, style }) {
  return <span style={{ ...serifAccent, color, ...style }}>{children}</span>;
}
