// PricingSections - standalone /pricing page. Real plan data mirrors the
// webapp's single source of truth (linkedin-autopilot/lib/plans.js +
// lib/chargebeeCatalog.js) so the numbers shown here match checkout.
"use client";

import React, { useState } from 'react';
import { motion, useMotionValue, useScroll, useTransform, useSpring } from 'motion/react';
import { V2 } from './Tokens';
import { ArrowRight } from './Icons';
import { ShineButton } from './SectionsA';
import { useRouter } from "next/navigation";
import { redirectTo, redirectToApp } from "@/lib/redirect";

// Reusable hook: fires a new "replayKey" every time the observed element
// enters the viewport - including re-entering after scrolling away and back UP or DOWN.
function useScrollReplay(threshold = 0.2) {
  const ref = React.useRef(null);
  const [replayKey, setReplayKey] = useState(0);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let wasVisible = false;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisible) {
          wasVisible = true;
          setReplayKey((k) => k + 1);
        } else if (!entry.isIntersecting) {
          wasVisible = false;
        }
      },
      { threshold }
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, replayKey];
}

const BILLING_MONTHS = { monthly: 1, quarterly: 3, yearly: 12 };

// Amounts in paise, tax-exclusive - mirrors ITEM_PRICE_MAP in
// linkedin-autopilot/lib/chargebeeCatalog.js. Update both places together.
const PLANS = [
  {
    id: "free",
    name: "Free",
    desc: "Keep a steady LinkedIn presence with the essentials, at no cost.",
    pricing: { monthly: 0, quarterly: 0, yearly: 0 },
    cta: "Get started",
    popular: false,
    free: true,
    trial: "No card charge, ever",
    features: [
      "5 posts / month",
      "AI Post Writer",
      "AI image generation (2 / mo)",
      "User DNA",
      "Post scheduling",
      "Chrome extension with Swipe Post",
      "AI support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    desc: "For professionals scaling their LinkedIn presence with campaigns and AI strategy.",
    pricing: { monthly: 249900, quarterly: 674900, yearly: 2499000 },
    cta: "Go Growth",
    popular: false,
    trial: "7-day free trial included",
    inherits: "Free",
    features: [
      "50 posts / month",
      "Unlimited content ideas",
      "Unlimited AI commenting",
      "Advanced AI Post Writer",
      "AI Strategy",
      "5 campaigns",
      "AI image generation (30 / mo)",
      "Custom image avatar (10 / mo)",
      "MCP server for ChatGPT, Claude & Cursor",
      "Advanced scheduling & analytics",
      "Email / WhatsApp support",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    desc: "For one leader who wants LinkedIn done for them, with a dedicated account manager.",
    pricing: { monthly: 1999900, quarterly: 5399900, yearly: 19999000 },
    cta: "Go Premium",
    popular: true,
    badge: "DONE FOR YOU",
    trial: "7-day free trial included",
    inherits: "Growth",
    features: [
      "Dedicated account manager",
      "Your LinkedIn account taken care of by our team",
    ],
  },
];

// Off the main pricing page; sold only through the unlisted /starter page.
export const STARTER_PLAN = {
  id: "starter",
  name: "Starter",
  desc: "Everything you need to build a consistent LinkedIn presence.",
  pricing: { monthly: 149900, quarterly: 404900, yearly: 1499000 },
  cta: "Start with Starter",
  popular: true,
  badge: "GREAT AS A GIFT",
  trial: "7-day free trial included",
  inherits: "Free",
  features: [
    "30 posts / month",
    "100 content ideas",
    "500 AI comments / month",
    "AI image generation (7 / mo)",
    "MCP server for ChatGPT, Claude & Cursor",
    "Analytics",
    "Email support",
  ],
};

const ENTERPRISE = {
  name: "Enterprise",
  desc: "For companies whose marketing team runs LinkedIn for founders, CXOs, and leaders.",
  cta: "Contact sales",
  features: [
    "Central billing and administration",
    "Brand style matching per leader",
    "Company profile management",
    "CXOs & team profile management",
    "One-tap approval link for CXOs",
    "Custom onboarding",
    "Dedicated account manager",
    "Everything in Growth, for every profile",
  ],
};

const fmtINR = (paise) =>
  `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;

function monthlyEquivalent(plan, billing) {
  if (!plan.pricing) return null;
  const amount = plan.pricing[billing];
  if (typeof amount !== "number") return null;
  if (billing === "monthly") return fmtINR(amount);
  return fmtINR(amount / BILLING_MONTHS[billing]);
}

// --- Isometric 3D Stacked Deck → Scroll-Driven Fan-Out ----------------------
// Reference design: cards stacked at rotateX(52deg) rotateZ(-34deg) with
// translateZ layering. On scroll the rotation flattens and cards fan out.
const withLivePricing = (plan, livePlans) => {
  const live = livePlans[plan.id];
  if (!live?.pricing) return plan;
  return { ...plan, pricing: { ...plan.pricing, ...live.pricing } };
};

function useCheckout(billing) {
  const [redirecting, setRedirecting] = useState(null);
  const [error, setError] = useState(null);

  const handleSelect = async (plan) => {
    if (plan.free) {
      redirectToApp("/consent");
      return;
    }
    try {
      setError(null);
      setRedirecting(plan.id);
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: plan.id, billing }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setError(data.error || "Could not start checkout");
        setRedirecting(null);
        return;
      }
      redirectTo(data.url);
    } catch {
      setError("Could not start checkout");
      setRedirecting(null);
    }
  };

  return { handleSelect, redirecting, error };
}

function BillingToggle({ billing, onChange }) {
  return (
    <div className="flex justify-center mb-10">
      <div className="inline-flex items-center p-1 rounded-full bg-white border border-slate-200 shadow-sm">
        {["monthly", "quarterly", "yearly"].map((type) => {
          const active = billing === type;
          const label = type === "monthly" ? "Monthly" : type === "quarterly" ? "Quarterly (-10%)" : "Yearly (2 months free)";
          return (
            <button
              key={type}
              onClick={() => onChange(type)}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${active
                ? "bg-[#0066B2] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
                }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PricingStack3D({ plans: livePlans = {} }) {
  const router = useRouter();
  const [billing, setBilling] = useState("monthly");
  const sectionRef = React.useRef(null);
  const plans = PLANS.map((p) => withLivePricing(p, livePlans));
  const { handleSelect, redirecting, error } = useCheckout(billing);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 65%", "start 15%"],
  });

  // Spring for smooth, natural-feeling scroll response
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 18,
    restDelta: 0.001,
  });

  // ── Stack container rotation ──────────────────────────────────────────────
  // Isometric: rotateX(52deg) rotateZ(-34deg) → flat: rotateX(0) rotateZ(0)
  const stackRotateX = useTransform(smoothProgress, [0, 1], [52, 0]);
  const stackRotateZ = useTransform(smoothProgress, [0, 1], [-34, 0]);

  // ── Card 0 (FREE) - highest Z = front-most card in isometric view ─────
  // Fans out to the LEFT on scroll (X: 0 → -394px ≈ card_width + gap)
  const card0X = useTransform(smoothProgress, [0, 1], [0, -394]);
  const card0Y = useTransform(smoothProgress, [0, 1], [0, 0]);
  const card0Z = useTransform(smoothProgress, [0, 1], [36, 0]);
  const card0Shadow = useTransform(
    smoothProgress, [0, 1],
    ["0 36px 60px rgba(0,0,0,0.35)", "0 16px 36px -8px rgba(34,42,53,0.18), 0 6px 16px -4px rgba(0,0,0,0.08)"]
  );

  // ── Card 1 (GROWTH) - middle Z = center card, stays in place ────────────
  const card1Z = useTransform(smoothProgress, [0, 1], [24, 0]);
  const card1Shadow = useTransform(
    smoothProgress, [0, 1],
    ["0 36px 60px rgba(0,0,0,0.35)", "0 24px 50px -12px rgba(10,102,194,0.55), 0 8px 20px -4px rgba(0,0,0,0.15)"]
  );

  // ── Card 2 (PREMIUM) - lowest Z = back-most card in isometric view ───
  // Fans out to the RIGHT on scroll (X: 0 → +394px)
  const card2X = useTransform(smoothProgress, [0, 1], [0, 394]);
  const card2Y = useTransform(smoothProgress, [0, 1], [0, 0]);
  const card2Z = useTransform(smoothProgress, [0, 1], [12, 0]);
  const card2Shadow = useTransform(
    smoothProgress, [0, 1],
    ["0 36px 60px rgba(0,0,0,0.35)", "0 16px 36px -8px rgba(34,42,53,0.18), 0 6px 16px -4px rgba(0,0,0,0.08)"]
  );

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="py-4 md:py-12 relative"
      style={{ background: V2.cream, overflow: "visible" }}
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">

        <BillingToggle billing={billing} onChange={setBilling} />

        {/* ── Desktop: Isometric 3D Stack → Fan-out on Scroll ── */}
        <div
          className="hidden md:flex items-center justify-center"
          style={{ minHeight: 680, perspective: "1400px" }}
        >
          {/* The rotating stack container - mirrors .scd-31__stack */}
          <motion.div
            style={{
              position: "relative",
              width: 370,
              height: 620,
              transformStyle: "preserve-3d",
              rotateX: stackRotateX,
              rotateZ: stackRotateZ,
            }}
          >
            <motion.div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 370,
                height: 620,
                x: card2X,
                y: card2Y,
                z: card2Z,
                zIndex: 10,
                borderRadius: 18,
                boxShadow: card2Shadow,
              }}
            >
              <PricingCard plan={plans[2]} billing={billing} index={2} onSelect={handleSelect} busy={redirecting === plans[2].id} />
            </motion.div>

            <motion.div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 370,
                height: 620,
                x: 0,
                z: card1Z,
                zIndex: 20,
                borderRadius: 18,
                boxShadow: card1Shadow,
              }}
            >
              <PricingCard plan={plans[1]} billing={billing} index={1} onSelect={handleSelect} busy={redirecting === plans[1].id} />
            </motion.div>

            <motion.div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 370,
                height: 620,
                x: card0X,
                y: card0Y,
                z: card0Z,
                zIndex: 30,
                borderRadius: 18,
                boxShadow: card0Shadow,
              }}
            >
              <PricingCard plan={plans[0]} billing={billing} index={0} onSelect={handleSelect} busy={redirecting === plans[0].id} />
            </motion.div>
          </motion.div>
        </div>

        {/* ── Mobile: regular single-column stack ── */}
        <div className="md:hidden flex flex-col gap-3.5 py-3">
          {plans.map((p, idx) => (
            <PricingCard key={p.id} plan={p} billing={billing} index={idx} onSelect={handleSelect} busy={redirecting === p.id} />
          ))}
        </div>

        <EnterpriseCard onContact={() => router.push("/contact")} />

        <div className="text-center mt-4">
          {error && (
            <p className="mb-3 text-sm text-red-600">{error}</p>
          )}
        </div>

      </div>
    </section>
  );
}

// -------------------------------------------------------------------------

export function PricingHero({
  eyebrow = "Simple, transparent pricing",
  title = <>One plan that pays for itself in <span style={{ color: V2.coral }}>one client.</span></>,
  subtitle = "Grow your LinkedIn presence on autopilot. Pay monthly, quarterly, or save more with a yearly plan - cancel anytime.",
}) {
  return (
    <section className="relative overflow-hidden"
      style={{ background: V2.cream, paddingTop: 96, paddingBottom: 56 }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", top: -120, right: -80, width: 520, height: 520,
          background: "radial-gradient(closest-side, rgba(0,102,178,0.18), transparent 70%)",
          filter: "blur(8px)"
        }} />
      </div>
      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-10 text-center">
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "6px 14px", borderRadius: 9999,
          background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
          font: "500 12.5px/1 var(--font-sans-brand)", color: "#525B66",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral }} />
          {eyebrow}
        </div>

        <h1 style={{
          marginTop: 22,
          font: "800 clamp(2.2rem, 5vw, 3.6rem)/1.05 var(--font-sans-brand)",
          color: V2.ink, letterSpacing: "-0.03em",
          textWrap: "balance", maxWidth: 760, marginLeft: "auto", marginRight: "auto",
        }}>
          {title}
        </h1>
        <p style={{
          marginTop: 16, font: "400 17px/1.55 var(--font-sans-brand)", color: "#525B66",
          maxWidth: 560, marginLeft: "auto", marginRight: "auto", textWrap: "pretty",
        }}>
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function StarterOffer({ plans: livePlans = {} }) {
  const [billing, setBilling] = useState("monthly");
  const plan = withLivePricing(STARTER_PLAN, livePlans);
  const { handleSelect, redirecting, error } = useCheckout(billing);

  return (
    <section className="pb-16 md:pb-24" style={{ background: V2.cream }}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <BillingToggle billing={billing} onChange={setBilling} />
        <div className="mx-auto" style={{ maxWidth: 400 }}>
          <PricingCard plan={plan} billing={billing} onSelect={handleSelect} busy={redirecting === plan.id} />
        </div>
        {error && <p className="mt-4 text-center text-sm text-red-600">{error}</p>}
      </div>
    </section>
  );
}

const TILT_SPRING = { stiffness: 300, damping: 30 };

function PricingCard({ plan, billing, index = 0, onSelect, busy = false }) {
  const [isHovering, setIsHovering] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, TILT_SPRING);
  const y = useSpring(pointerY, TILT_SPRING);
  const innerX = useTransform(x, [-40, 40], [20, -20]);
  const innerY = useTransform(y, [-40, 40], [20, -20]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - (rect.left + rect.width / 2)) / 12);
    pointerY.set((event.clientY - (rect.top + rect.height / 2)) / 12);
  };

  const p = plan;
  const price = monthlyEquivalent(p, billing);
  const isPopular = !!p.popular;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.45,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ height: "100%" }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          pointerX.set(0);
          pointerY.set(0);
        }}
        whileHover={{ scale: 1.015 }}
        transition={{ type: "spring", bounce: 0, visualDuration: 0.3 }}
        style={{
          x,
          y,
          position: "relative",
          height: "100%",
          background: isPopular ? V2.coral : "#fff",
          color: isPopular ? "#fff" : V2.ink,
          border: isPopular ? `1px solid ${V2.coral}` : "1px solid rgba(15,20,26,0.08)",
          borderRadius: 18,
          boxShadow: isHovering
            ? (isPopular ? "0 28px 56px -12px rgba(10,102,194,0.65), 0 10px 24px -4px rgba(0,0,0,0.2)" : "0 22px 46px -10px rgba(15,20,26,0.2), 0 8px 20px -4px rgba(0,0,0,0.1)")
            : (isPopular ? "0 22px 46px -15px rgba(10,102,194,0.52), 0 8px 20px -4px rgba(0,0,0,0.15)" : "0 12px 32px -8px rgba(34,42,53,0.12), 0 4px 12px -2px rgba(0,0,0,0.06)"),
          overflow: "hidden",
          transition: "box-shadow 0.3s ease",
          willChange: "transform",
        }}
      >
        {/* inner content moves opposite the outer tilt, for parallax depth */}
        <motion.div
          style={{
            x: innerX,
            y: innerY,
            padding: "30px 26px",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
          }}
        >
          <div>
            {isPopular && (
              <span style={{
                position: "absolute", top: 20, right: 20,
                background: "#fff", color: V2.coral,
                padding: "5px 12px", borderRadius: 9999,
                font: "600 10px/1 var(--font-sans-brand)", letterSpacing: ".08em",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
              }}>{p.badge || "MOST POPULAR"}</span>
            )}
            <div style={{
              font: "600 13px/1 var(--font-sans-brand)", letterSpacing: ".08em", textTransform: "uppercase",
              color: isPopular ? "#fff" : V2.coralPress
            }}>{p.name}</div>
            <div style={{
              marginTop: 12, font: "400 13.5px/1.45 var(--font-sans-brand)",
              color: isPopular ? "rgba(255,255,255,0.85)" : "#525B66",
              minHeight: 38
            }}>{p.desc}</div>

            <div style={{ marginTop: 16, display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ font: "800 42px/1 var(--font-sans-brand)", letterSpacing: "-0.03em" }}>{price}</span>
              <span style={{ font: "500 12.5px/1 var(--font-sans-brand)", color: isPopular ? "rgba(255,255,255,0.6)" : "#8B95A1" }}>{p.free ? "/ mo" : "/ mo excl. GST"}</span>
            </div>
            <div style={{ font: "400 11.5px/1.3 var(--font-sans-brand)", color: isPopular ? "rgba(255,255,255,0.5)" : "#8B95A1", marginTop: 5 }}>
              {p.free ? "free forever" :
                billing === "monthly" ? "billed monthly" :
                  billing === "quarterly" ? `${fmtINR(p.pricing.quarterly)} billed every 3 months` :
                    `${fmtINR(p.pricing.yearly)} billed yearly`}
            </div>

            <ShineButton
              disabled={busy}
              onClick={() => onSelect?.(p)}
              tone={isPopular ? "onDark" : "light"}
              compact
              style={{ marginTop: 18, width: "100%", border: isPopular ? "2px solid #ffffff" : 0 }}
            >
              {busy ? "Redirecting…" : p.cta}
            </ShineButton>
            {p.trial && (
              <p style={{ marginTop: 7, textAlign: "center", font: "400 11.5px/1 var(--font-sans-brand)", color: isPopular ? "rgba(255,255,255,0.6)" : "#8B95A1" }}>
                {p.trial}
              </p>
            )}

            <div style={{
              marginTop: 18, font: "600 11.5px/1 var(--font-sans-brand)", letterSpacing: ".08em",
              textTransform: "uppercase", color: isPopular ? "rgba(255,255,255,0.7)" : "#8B95A1"
            }}>{p.inherits ? `Everything in ${p.inherits}, plus` : "What's included"}</div>
            <ul style={{ marginTop: 12, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 9 }}>
              {p.features.map((f) => (
                <li key={f} style={{
                  display: "flex", gap: 9, alignItems: "flex-start",
                  font: "400 13px/1.45 var(--font-sans-brand)",
                  color: isPopular ? "rgba(255,255,255,0.85)" : "#374151"
                }}>
                  <CheckDot onDark={isPopular} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function CheckDot({ onDark = false }) {
  return (
    <span style={{
      flexShrink: 0, marginTop: 3, width: 14, height: 14, borderRadius: 9999,
      background: onDark ? "rgba(255,255,255,0.22)" : V2.coralTint,
      color: onDark ? "#fff" : V2.coralPress,
      display: "inline-flex", alignItems: "center", justifyContent: "center"
    }}>
      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" /></svg>
    </span>
  );
}

function EnterpriseCard({ onContact }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mt-6 md:mt-10 mx-auto flex flex-col md:flex-row overflow-hidden"
      style={{
        maxWidth: 1158,
        background: "#fff",
        border: "1px solid rgba(15,20,26,0.08)",
        borderRadius: 18,
        boxShadow: "0 12px 32px -8px rgba(34,42,53,0.12), 0 4px 12px -2px rgba(0,0,0,0.06)",
      }}
    >
      <div className="md:w-2/5" style={{ padding: "30px 26px", background: V2.coralBg }}>
        <div style={{
          font: "600 13px/1 var(--font-sans-brand)", letterSpacing: ".08em",
          textTransform: "uppercase", color: V2.coralPress
        }}>{ENTERPRISE.name}</div>
        <div style={{ marginTop: 12, font: "400 13.5px/1.45 var(--font-sans-brand)", color: "#525B66" }}>
          {ENTERPRISE.desc}
        </div>
        <div style={{ marginTop: 16, font: "800 42px/1 var(--font-sans-brand)", letterSpacing: "-0.03em", color: V2.ink }}>
          {"Let's talk"}
        </div>
        <div style={{ font: "400 11.5px/1.3 var(--font-sans-brand)", color: "#8B95A1", marginTop: 5 }}>
          Custom pricing, tailored to your team size
        </div>
        <ShineButton onClick={onContact} tone="light" compact style={{ marginTop: 18, width: "100%" }}>
          {ENTERPRISE.cta}
        </ShineButton>
      </div>
      <div className="flex-1" style={{ padding: "30px 26px" }}>
        <div style={{
          font: "600 11.5px/1 var(--font-sans-brand)", letterSpacing: ".08em",
          textTransform: "uppercase", color: "#8B95A1"
        }}>Everything in Growth, plus</div>
        <ul className="grid sm:grid-cols-2" style={{ marginTop: 18, padding: 0, listStyle: "none", columnGap: 24, rowGap: 11 }}>
          {ENTERPRISE.features.map((f) => (
            <li key={f} style={{
              display: "flex", gap: 9, alignItems: "flex-start",
              font: "400 13px/1.45 var(--font-sans-brand)", color: "#374151"
            }}>
              <CheckDot />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
