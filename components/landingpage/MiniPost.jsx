// MiniPost - a compact LinkedIn-style post card used in the hero stack,
// scheduling demo feed, and elsewhere. ~340px wide.

import React from 'react';
import { V2 } from './Tokens';

const AVATAR_BG = ["#DCEBFA", "#FCE4DE", "#E3F3E6", "#F3E8FB", "#FFF1D6", "#E0F4F7"];
const AVATAR_SKIN = ["#F4CBA6", "#D9A277", "#B9794F", "#8D5B3B"];
const AVATAR_HAIR = ["#2B2420", "#5A3B2A", "#1F2A44", "#7A5230"];
const AVATAR_SHIRT = ["#0A66C2", "#1F8A70", "#C2410C", "#5B21B6", "#374151", "#B91C1C"];

// Deterministic head-and-shoulders illustration, so a fictional poster still reads as a person.
function IllustratedAvatar({ name, size = 38 }) {
  const h = [...name].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const pick = (list, k) => list[(Math.imul(h ^ k, 2654435761) >>> 8) % list.length];
  const bg = pick(AVATAR_BG, 1);
  const skin = pick(AVATAR_SKIN, 2);
  const hair = pick(AVATAR_HAIR, 3);
  const shirt = pick(AVATAR_SHIRT, 4);
  const style = pick([0, 1, 2, 3], 5);
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 38 38"
      style={{ borderRadius: 9999, flexShrink: 0, border: "1px solid rgba(15,20,26,0.06)" }}>
      <circle cx="19" cy="19" r="19" fill={bg} />
      {style === 1 && <ellipse cx="19" cy="18" rx="9.5" ry="11" fill={hair} />}
      <path d="M5 38c1-8 6-11 14-11s13 3 14 11z" fill={shirt} />
      <circle cx="19" cy="16" r="7" fill={skin} />
      {style === 0 && <path d="M12 15c0-6 14-6 14 0v-1c-1-4-4-5-7-5s-6 1-7 5z" fill={hair} />}
      {style === 2 && <path d="M12 16c0-7 14-7 14 0-2-3-4-4-7-4s-5 1-7 4z" fill={hair} />}
      {style === 3 && (<><path d="M12 15c0-6 14-6 14 0-1-4-4-5-7-5s-6 1-7 5z" fill={hair} /><circle cx="19" cy="8.5" r="3" fill={hair} /></>)}
    </svg>
  );
}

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
        {avatar ? (
          <img src={avatar} alt="" width="38" height="38" loading="lazy"
            style={{ width: 38, height: 38, borderRadius: 9999, flexShrink: 0, objectFit: "cover", border: "1px solid rgba(15,20,26,0.06)" }} />
        ) : (
          <IllustratedAvatar name={name} />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ font: "600 13.5px/1.2 var(--font-sans-brand)", color: V2.ink }}>{name}</span>
            <span style={{ font: "400 13px/1.2 var(--font-sans-brand)", color: "#8B95A1" }}>· 1st</span>
          </div>
          <div style={{ font: "400 13px/1.3 var(--font-sans-brand)", color: "#8B95A1", marginTop: 1 }}>{role}</div>
          <div style={{
            font: "400 13px/1.2 var(--font-sans-brand)", color: "#8B95A1", marginTop: 2,
            display: "flex", alignItems: "center", gap: 4
          }}>
            <span>{time}</span><span>·</span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z" /></svg>
          </div>
        </div>
        {pinned && (
          <span style={{
            font: "600 13px/1 var(--font-sans-brand)", color: V2.coral, background: V2.coralTint,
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
        borderTop: "1px solid rgba(15,20,26,0.06)", font: "400 13px/1 var(--font-sans-brand)", color: "#8B95A1"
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
