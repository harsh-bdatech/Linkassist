// Tweaks integration — exposes 4 controls for the redesign:
//   headline, type pairing (sans-only / sans + Instrument Serif),
//   hero variant, density.
// Tokens get persisted to disk via the host EDITMODE markers.
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { V2 } from './Tokens';
import { HERO } from '@/lib/landingCopy';

export const TWEAK_DEFAULTS = {
  "headline": HERO.headline,
  "headlineAccent": HERO.headlineAccent,
  "typePairing": "sans-serif",
  "heroVariant": "post-stack",
  "density": "airy"
};

export function useTweaks() {
  const [t, setT] = useState(TWEAK_DEFAULTS);
  useEffect(() => {
    const onMsg = (e) => {
      const d = e?.data;
      if (d?.type === "__tweaks_apply" && d.edits) setT((p) => ({ ...p, ...d.edits }));
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  const setTweak = useCallback((keyOrObj, val) => {
    const edits = typeof keyOrObj === "string" ? { [keyOrObj]: val } : keyOrObj;
    setT((p) => ({ ...p, ...edits }));
    if (typeof window !== 'undefined' && window.parent) {
      window.parent.postMessage({ type: "__edit_mode_set_keys", edits }, "*");
    }
  }, []);

  return [t, setTweak];
}

export function TweaksPanel({ t, setTweak, onClose }) {
  return (
    <div
      style={{
        position: "fixed", top: 80, right: 20, width: 320, zIndex: 100,
        background: "#fff", border: "1px solid #E5E7EB", borderRadius: 16,
        boxShadow: "0 20px 60px -20px rgba(0,0,0,0.25)",
        fontFamily: "var(--font-sans-brand), system-ui, sans-serif",
        overflow: "hidden",
      }}>
      <div style={{ padding: "14px 16px", borderBottom: "1px solid #F3F4F6",
                    display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: 9999, background: V2.coral }} />
          <strong style={{ fontSize: 13, color: "#111827" }}>Tweaks</strong>
        </div>
        <button onClick={onClose}
          style={{ width: 28, height: 28, borderRadius: 8, border: 0, background: "transparent", cursor: "pointer", color: "#6B7280", fontSize: 18 }}>×</button>
      </div>

      <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 16, maxHeight: "70vh", overflow: "auto" }}>

        <Section title="Headline">
          <input
            value={t.headline}
            onChange={(e) => setTweak("headline", e.target.value)}
            style={input} />
          <div style={muted}>Type the accent phrase (will render in coral)</div>
          <input
            value={t.headlineAccent}
            onChange={(e) => setTweak("headlineAccent", e.target.value)}
            style={input} />
        </Section>

        <Section title="Type pairing">
          <Segmented value={t.typePairing} onChange={(v) => setTweak("typePairing", v)}
            options={[{ value: "sans-serif", label: "Sans only" }, { value: "sans+serif", label: "+ Serif italic" }]} />
          <div style={muted}>Adds an italic serif emphasis to the coral phrase in the hero.</div>
        </Section>

        <Section title="Hero variant">
          <Segmented value={t.heroVariant} onChange={(v) => setTweak("heroVariant", v)}
            cols={2}
            options={[
              { value: "post-stack", label: "Post stack" },
              { value: "dashboard",  label: "Dashboard" },
              { value: "calendar",   label: "Calendar" },
              { value: "numbers",    label: "Big numbers" },
            ]} />
        </Section>

        <Section title="Density">
          <Segmented value={t.density} onChange={(v) => setTweak("density", v)}
            options={[{ value: "airy", label: "Airy" }, { value: "compact", label: "Compact" }]} />
        </Section>

      </div>
    </div>
  );
}

const input = {
  width: "100%", padding: "8px 10px", border: "1px solid #E5E7EB", borderRadius: 8,
  font: "400 13px/1.4 var(--font-sans-brand), system-ui", color: "#111827", background: "#fff",
  outline: "none",
};
const muted = { fontSize: 11, color: "#6B7280" };

function Section({ title, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".06em",
                    textTransform: "uppercase", color: "#6B7280" }}>{title}</div>
      {children}
    </div>
  );
}

function Segmented({ value, onChange, options, cols = 0 }) {
  if (cols > 0) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: 6 }}>
        {options.map((o) => {
          const on = value === o.value;
          return (
            <button key={o.value} onClick={() => onChange(o.value)}
              style={{
                padding: "8px 10px", borderRadius: 8,
                border: on ? `1px solid ${V2.blue}` : "1px solid #E5E7EB",
                background: on ? V2.blue : "#fff",
                color: on ? "#fff" : "#374151",
                font: "500 12px/1 var(--font-sans-brand), system-ui", cursor: "pointer",
              }}>{o.label}</button>
          );
        })}
      </div>
    );
  }
  return (
    <div style={{ display: "inline-flex", background: "#F3F4F6", borderRadius: 9999, padding: 3, alignSelf: "flex-start", width: "100%" }}>
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button key={o.value} onClick={() => onChange(o.value)}
            style={{
              flex: 1, padding: "6px 10px", borderRadius: 9999, border: 0,
              background: on ? "#fff" : "transparent",
              boxShadow: on ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
              color: on ? "#111827" : "#6B7280", cursor: "pointer",
              font: "500 12px/1 var(--font-sans-brand), system-ui",
            }}>{o.label}</button>
        );
      })}
    </div>
  );
}

// Edit-mode host protocol
export function useEditModeAvailability(onActivate, onDeactivate) {
  useEffect(() => {
    const onMsg = (e) => {
      if (e?.data?.type === "__activate_edit_mode") onActivate();
      if (e?.data?.type === "__deactivate_edit_mode") onDeactivate();
    };
    window.addEventListener("message", onMsg);
    if (typeof window !== 'undefined' && window.parent) {
      window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    }
    return () => window.removeEventListener("message", onMsg);
  }, [onActivate, onDeactivate]);
}
