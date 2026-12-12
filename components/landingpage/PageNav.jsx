// PageNav - sibling of NavV2 used by the sub-pages (About / Blog / Tools).
// Same chrome and motion as NavV2, but link targets are Next.js routes.
// Pass `active` to highlight the current item.
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { V2 } from './Tokens';
import { signInToApp, startFreeTrial } from "@/lib/landingCta";
import { TRIAL_CTA } from "@/lib/landingCopy";

export function PageNav({ active = "" }) {
  const [isOpen, setIsOpen] = useState(false);
  const items = [
    { key: "features", label: "Features", href: "/#features" },
    { key: "how-it-works", label: "How it works", href: "/#how-it-works" },
    { key: "pricing", label: "Pricing", href: "/pricing" },
    { key: "tools", label: "Free tools", href: "/tools" },
    { key: "blog", label: "Blog", href: "/blog" },
  ];

  return (
    <nav
      className="sticky top-0 z-50 w-full"
      style={{
        background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(15,20,26,0.06)"
      }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between" style={{ height: 56 }}>
          <Link
            href="/"
            onClick={() => {
              if (typeof window !== "undefined") {
                sessionStorage.removeItem("scrollToSection");
              }
            }}
            className="flex items-center gap-2"
            style={{ textDecoration: "none" }}
          >
            <img src="/assets/logo-icon.png" alt="" style={{ width: 28, height: 28, borderRadius: 7 }} />
            <span style={{ font: "700 16px/1 var(--font-sans-brand)", color: V2.ink, letterSpacing: "-0.01em" }}>LinkAssist</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {items.map((item) => {
              const on = active === item.key;
              return (
                <Link key={item.key} href={item.href}
                  style={{
                    font: "500 13.5px/1 var(--font-sans-brand)",
                    color: on ? V2.coral : "#525B66",
                    padding: "8px 12px", textDecoration: "none",
                    transition: "color .15s",
                  }}
                  onMouseEnter={(e) => { if (!on) e.currentTarget.style.color = V2.ink; }}
                  onMouseLeave={(e) => { if (!on) e.currentTarget.style.color = "#525B66"; }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => signInToApp("page_nav")}
              style={{
                font: "500 13.5px/1 var(--font-sans-brand)", color: "#525B66",
                padding: "8px 10px", border: 0, background: "transparent", cursor: "pointer",
              }}>Sign in</button>
            <button
              type="button"
              onClick={() => startFreeTrial("Page nav")}
              style={{
                font: "600 13.5px/1 var(--font-sans-brand)", color: "#fff",
                padding: "9px 16px", borderRadius: 9999, border: 0, cursor: "pointer",
                background: V2.coral, letterSpacing: "-0.005em",
                transition: "transform .15s, background .15s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = V2.coralHover; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = V2.coral; }}
            >
              {TRIAL_CTA}
            </button>
          </div>

          {/* Hamburger button on mobile */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                background: "transparent",
                border: 0,
                cursor: "pointer",
                padding: "8px",
                color: V2.ink,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div
          className="md:hidden border-t border-[rgba(15,20,26,0.06)] flex flex-col gap-1 px-6 py-4 bg-white"
          style={{
            background: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          {items.map((item) => {
            const on = active === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setIsOpen(false)}
                style={{
                  font: "500 15px var(--font-sans-brand)",
                  color: on ? V2.coral : "#525B66",
                  padding: "10px 0",
                  textDecoration: "none",
                  display: "block",
                  transition: "color .15s",
                }}
                onMouseEnter={(e) => { if (!on) e.currentTarget.style.color = V2.ink; }}
                onMouseLeave={(e) => { if (!on) e.currentTarget.style.color = "#525B66"; }}
              >
                {item.label}
              </Link>
            );
          })}
          <hr style={{ border: 0, borderTop: "1px solid rgba(15,20,26,0.06)", margin: "8px 0" }} />
          <div className="flex flex-col gap-3 pt-2 pb-4">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                signInToApp("page_nav_mobile");
              }}
              style={{
                font: "500 15px var(--font-sans-brand)", color: "#525B66",
                padding: "8px 0", border: 0, background: "transparent", cursor: "pointer",
                textAlign: "left",
              }}>
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                startFreeTrial("Page nav mobile");
              }}
              style={{
                font: "600 15px var(--font-sans-brand)", color: "#fff",
                padding: "12px 20px", borderRadius: 9999, border: 0, cursor: "pointer",
                background: V2.coral, letterSpacing: "-0.005em",
                textAlign: "center",
                transition: "background .15s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = V2.coralHover; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = V2.coral; }}
            >
              {TRIAL_CTA}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// Shared section eyebrow + title used across sub-pages (mirrors SectionHead in
// SectionsA.jsx so pages don't need to load SectionsA just for it).
export function PageSectionHead({ eyebrow, title, sub, center = false, light = false }) {
  return (
    <div style={{
      textAlign: center ? "center" : "left", maxWidth: center ? 760 : "none",
      marginLeft: center ? "auto" : 0, marginRight: center ? "auto" : 0
    }}>
      <div style={{
        font: "600 11px/1 var(--font-sans-brand)", color: light ? "rgba(255,255,255,0.55)" : V2.coral,
        letterSpacing: ".18em", textTransform: "uppercase",
      }}>{eyebrow}</div>
      <h2 style={{
        marginTop: 14,
        font: "800 clamp(1.85rem, 3.5vw, 2.6rem)/1.05 var(--font-sans-brand)",
        color: light ? "#fff" : V2.ink,
        letterSpacing: "-0.025em",
        textWrap: "balance",
      }}>{title}</h2>
      {sub && <p style={{
        marginTop: 14, font: "400 17px/1.5 var(--font-sans-brand)",
        color: light ? "rgba(255,255,255,0.7)" : "#525B66",
        maxWidth: 640, textWrap: "pretty",
        marginLeft: center ? "auto" : 0, marginRight: center ? "auto" : 0,
      }}>{sub}</p>}
    </div>
  );
}
