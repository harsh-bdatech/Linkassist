"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Sparkles, Calendar, BarChart3, ChevUp } from "./Icons";
import { V2 } from "./Tokens";
import GlassSurface from "./GlassSurface";
import { startFreeTrial } from "@/lib/landingCta";

export default function FloatingScrollDock() {
  const [visible, setVisible] = useState(false);
  const [scrollingUp, setScrollingUp] = useState(true);
  // useRef avoids re-rendering on every scroll tick (was causing ~60 re-renders/sec)
  const lastScrollY = useRef(0);
  const visibleRef = useRef(false);
  const scrollingUpRef = useRef(true);
  const dockRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Guard: only setVisible when it actually changes
      const nextVisible = currentY > 250;
      if (nextVisible !== visibleRef.current) {
        visibleRef.current = nextVisible;
        setVisible(nextVisible);
      }

      // Guard: only setScrollingUp when it actually changes
      let nextScrollingUp = scrollingUpRef.current;
      if (currentY < lastScrollY.current - 4) {
        nextScrollingUp = true;
      } else if (currentY > lastScrollY.current + 8) {
        nextScrollingUp = false;
      }
      if (nextScrollingUp !== scrollingUpRef.current) {
        scrollingUpRef.current = nextScrollingUp;
        setScrollingUp(nextScrollingUp);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); // no deps needed — all tracking is done via refs

  // Subtle pointer-reactive sheen — glass "catches" light near the cursor
  const handlePointerMove = (e) => {
    const el = dockRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    el.style.setProperty("--mx", `${px}%`);
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState("", document.title, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>

      {/* Top Global Scroll Reading Bar */}
      <motion.div
        style={{
          scaleX,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: `linear-gradient(90deg, ${V2.coral} 0%, #1c83d3 100%)`,
          transformOrigin: "0%",
          zIndex: 9999,
        }}
      />

      {/* Floating Bottom Scroll Dock — iOS 26 Liquid Glass */}
      <AnimatePresence>
        {visible && (
          <motion.div
            ref={dockRef}
            onPointerMove={handlePointerMove}
            initial={{ y: 80, opacity: 0, scale: 0.88 }}
            animate={{
              y: 0,
              opacity: 1,
              scale: scrollingUp ? 1 : 0.93,
            }}
            exit={{ y: 80, opacity: 0, scale: 0.88 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            style={{
              "--mx": "50%",
              position: "fixed",
              bottom: "24px",
              left: 0,
              right: 0,
              margin: "0 auto",
              width: "fit-content",
              zIndex: 999,
              pointerEvents: "auto",
            }}
          >
            <GlassSurface
              width="100%"
              height="auto"
              borderRadius={9999}
              className="overflow-hidden flex items-center gap-1.5 sm:gap-2.5 md:gap-3 p-1.5 sm:p-1.5 md:p-2 pl-3 sm:pl-4 md:pl-4 pr-3.5 sm:pr-4 md:pr-4"
              backgroundOpacity={0.06}
              saturation={1.9}
              borderWidth={0.04}
              displace={1.5}
              distortionScale={-45}
              style={{
                maxWidth: "calc(100vw - 16px)",
                boxSizing: "border-box",
              }}
              contentStyle={{
                display: "contents",
              }}
            >
              {/* Layer 2 — moving specular sheen */}
              <div
                aria-hidden
                className="glass-specular-sheen"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "9999px",
                  pointerEvents: "none",
                  background: `radial-gradient(120px 60px at var(--mx) 0%, rgba(255, 255, 255, 0.9), transparent 70%)`,
                  mixBlendMode: "screen",
                  opacity: 0.5,
                  transition: "background .15s ease-out",
                }}
              />

              {/* Layer 3 — top hairline reflection */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  top: 0,
                  left: "10%",
                  right: "10%",
                  height: "1px",
                  background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Layer 4 — bottom counter-reflection */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  bottom: "1px",
                  left: "20%",
                  right: "20%",
                  height: "1px",
                  background: "linear-gradient(90deg, transparent 0%, rgba(0,40,90,0.06) 50%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Left Status Pill */}
              <div
                onClick={scrollToTop}
                className="flex items-center gap-1 sm:gap-1.5 md:gap-2 relative z-10 shrink-0 cursor-pointer"
              >
                <span
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0"
                  style={{
                    background: V2.coral,
                    boxShadow: `0 0 10px ${V2.coral}`,
                  }}
                />
                <span
                  className="font-bold text-[10.5px] sm:text-[12px] md:text-[13px] text-[#0F141A] tracking-tight leading-none"
                  style={{ textShadow: "0 1px 3px rgba(255,255,255,0.6)" }}
                >
                  LinkAssist
                </span>
              </div>

              <div
                className="w-[1px] h-3 sm:h-3.5 md:h-4 bg-[rgba(15,20,26,0.12)] relative z-10 shrink-0 mx-0.5"
              />

              {/* Middle Links (expands on scroll up for all screens) */}
              <AnimatePresence>
                {scrollingUp && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="flex items-center gap-1 sm:gap-3 md:gap-4 shrink-0 overflow-hidden whitespace-nowrap relative z-10"
                  >

                    <a href="#features"
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById("features");
                        if (el) {
                          if (typeof window !== "undefined") {
                            window.__isNavScrolling = true;
                            if (window.__navScrollTimeout) clearTimeout(window.__navScrollTimeout);
                            window.__navScrollTimeout = setTimeout(() => {
                              window.__isNavScrolling = false;
                            }, 1000);
                            if (window.location.hash) {
                              window.history.replaceState("", document.title, window.location.pathname + window.location.search);
                            }
                          }
                          const offset = window.innerWidth < 768 ? 160 : 100;
                          const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
                          window.scrollTo({ top: y, behavior: "smooth" });
                        }
                      }}
                      className="font-semibold text-[9.5px] sm:text-[11.5px] md:text-[12.5px] text-[#4B5563] no-underline transition-colors hover:text-[#FF6B50] shrink-0"
                      style={{ textShadow: "0 1px 2px rgba(255,255,255,0.5)" }}
                    >
                      Features
                    </a>


                    <a href="#how-it-works"
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById("how-it-works");
                        if (el) {
                          if (typeof window !== "undefined") {
                            window.__isNavScrolling = true;
                            if (window.__navScrollTimeout) clearTimeout(window.__navScrollTimeout);
                            window.__navScrollTimeout = setTimeout(() => {
                              window.__isNavScrolling = false;
                            }, 1000);
                            if (window.location.hash) {
                              window.history.replaceState("", document.title, window.location.pathname + window.location.search);
                            }
                          }
                          const offset = window.innerWidth < 768 ? 160 : 100;
                          const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
                          window.scrollTo({ top: y, behavior: "smooth" });
                        }
                      }}
                      className="font-semibold text-[9.5px] sm:text-[11.5px] md:text-[12.5px] text-[#4B5563] no-underline transition-colors hover:text-[#FF6B50] shrink-0"
                      style={{ textShadow: "0 1px 2px rgba(255,255,255,0.5)" }}
                    >
                      How it works
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Liquid Pill CTA Button */}

              <a href="https://app.linkassist.ai"
                onClick={(e) => {
                  e.preventDefault();
                  startFreeTrial("Floating dock");
                }}
                className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-1.5 sm:px-3 sm:py-2 md:px-4.5 md:py-2 rounded-full text-[#fff] font-semibold text-[10px] sm:text-[12px] md:text-[13px] leading-none no-underline border border-white/40 relative z-10 shrink-0 transition-transform active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${V2.coral} 0%, #1c83d3 100%)`,
                  boxShadow: `
                  0 6px 16px -4px rgba(0, 102, 178, 0.4),
                  inset 0 1px 1.5px rgba(255, 255, 255, 0.6)
                `,
                }}
              >
                <span>Get Started</span>
                <ArrowRight size={11} className="hidden sm:inline-block" />
              </a >

              {/* Back to top Liquid Glass Circle */}
              < button
                onClick={scrollToTop}
                title="Back to top"
                className="w-[26px] h-[26px] sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-[rgba(0,102,178,0.08)] border border-[rgba(0,102,178,0.14)] text-[#0F141A] flex items-center justify-center cursor-pointer relative z-10 shrink-0 transition-all hover:bg-[rgba(0,102,178,0.16)] active:scale-90"
                style={{
                  boxShadow: "inset 0 1px 1px rgba(247, 247, 249, 0.9)",
                }
                }
              >
                <ChevUp size={12} />
              </button >
            </GlassSurface>
          </motion.div >
        )}
      </AnimatePresence >
    </>
  );
}