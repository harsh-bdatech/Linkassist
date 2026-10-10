// MiniPost - a compact LinkedIn-style post card used in the hero stack,
// scheduling demo feed, and elsewhere. ~340px wide.

import React from 'react';
import { V2 } from './Tokens';

export default function MiniPost({
  name = "Ambesh Tiwari",
  role = "Founder, CEO at BDA Technologies",
  avatar = null,
  time = "2h",
  body,
  likes = "1.2K",
  comments = "84",
  image = null,
  pinned = false,
  width = 340,
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div
      style={{
        width,
        background: "#fff",
        border: "1px solid rgba(15,20,26,0.08)",
        borderRadius: 16,
        boxShadow: "0 1px 2px rgba(15,20,26,0.04), 0 10px 30px -16px rgba(15,20,26,0.18)",
        overflow: "hidden",
        fontFamily: "var(--font-sans-brand), system-ui, sans-serif",
      }}>
      <div style={{ padding: "12px 14px 6px", display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div aria-hidden="true"
          style={{
            width: 38, height: 38, borderRadius: 9999, flexShrink: 0,
            border: "1px solid rgba(15,20,26,0.06)", background: V2.coralTint,
            color: V2.coralPress, display: "flex", alignItems: "center", justifyContent: "center",
            font: "700 11px/1 var(--font-sans-brand)",
          }}>{initials}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ font: "600 13.5px/1.2 var(--font-sans-brand)", color: V2.ink }}>{name}</span>
            <span style={{ font: "400 12px/1.2 var(--font-sans-brand)", color: "#8B95A1" }}>· 1st</span>
          </div>
          <div style={{ font: "400 11.5px/1.3 var(--font-sans-brand)", color: "#8B95A1", marginTop: 1 }}>{role}</div>
          <div style={{
            font: "400 11px/1.2 var(--font-sans-brand)", color: "#8B95A1", marginTop: 2,
            display: "flex", alignItems: "center", gap: 4
          }}>
            <span>{time}</span><span>·</span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z" /></svg>
          </div>
        </div>
        {pinned && (
          <span style={{
            font: "600 10px/1 var(--font-sans-brand)", color: V2.coral, background: V2.coralTint,
            padding: "4px 8px", borderRadius: 9999, letterSpacing: ".04em"
          }}>SCHEDULED</span>
        )}
      </div>

      <div style={{ padding: "4px 14px 12px", font: "400 13px/1.55 var(--font-sans-brand)", color: V2.ink, whiteSpace: "pre-wrap" }}>
        {body}
      </div>

      {image && (
        <div style={{ height: 140, background: image, borderTop: "1px solid rgba(15,20,26,0.06)" }} />
      )}

      <div style={{
        padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between",
        borderTop: "1px solid rgba(15,20,26,0.06)", font: "400 11.5px/1 var(--font-sans-brand)", color: "#8B95A1"
      }}
        className="flex justify-between items-center w-full">
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ display: "inline-flex" }}>
            {[["#378FE9", "M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"],
            ["#E16745", "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"],
            ["#DFA249", "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.8.8 1.3 1.5 1.5 2.5M9 18h6M10 22h4"]]
              .map(([fill, d], i) => (
                <span key={i} style={{
                  width: 14, height: 14, borderRadius: 9999, background: fill,
                  border: "1.5px solid #fff", marginLeft: i === 0 ? 0 : -3,
                  display: "inline-flex", alignItems: "center", justifyContent: "center"
                }}>
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
                </span>
              ))}
          </span>
          <span style={{ marginLeft: 6 }}>{likes}</span>
        </div>
        <div>{comments} comments</div>
      </div>
    </div>
  );
}
