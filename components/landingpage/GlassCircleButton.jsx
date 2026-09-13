"use client";
import React, { useId } from "react";

export function GlassCircleButton({
    size = 44,
    icon,
    onClick,
    style = {},
    className = "",
}) {
    const filterId = useId().replace(/:/g, "");

    return (
        <button
            onClick={onClick}
            className={className}
            style={{
                position: "relative",
                width: size,
                height: size,
                borderRadius: "9999px",
                border: "none",
                padding: 0,
                cursor: "pointer",
                isolation: "isolate",
                ...style,
            }}
        >
            {/* SVG filter - this is what creates the actual liquid distortion */}
            <svg width="0" height="0" style={{ position: "absolute" }}>
                <filter id={`glassDistort-${filterId}`}>
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.008 0.012"
                        numOctaves="2"
                        seed="7"
                        result="noise"
                    />
                    <feGaussianBlur in="noise" stdDeviation="2" result="blurred" />
                    <feDisplacementMap
                        in="SourceGraphic"
                        in2="blurred"
                        scale="18"
                        xChannelSelector="R"
                        yChannelSelector="G"
                    />
                </filter>
            </svg>

            {/* Layer 1 - the actual glass: blurs + distorts what's behind it */}
            <div style={{
                position: "absolute",
                inset: 0,
                borderRadius: "inherit",
                backdropFilter: `blur(6px) url(#glassDistort-${filterId}) saturate(1.6) brightness(1.06)`,
                WebkitBackdropFilter: `blur(6px) saturate(1.6) brightness(1.06)`,
                zIndex: 0,
            }} />

            {/* Layer 2 - subtle tint so glass has some body, not fully invisible */}
            <div style={{
                position: "absolute",
                inset: 0,
                borderRadius: "inherit",
                background: "linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.08) 100%)",
                zIndex: 1,
            }} />

            {/* Layer 3 - top specular highlight, the glassy sheen */}
            <div style={{
                position: "absolute",
                top: "6%",
                left: "12%",
                width: "45%",
                height: "35%",
                borderRadius: "9999px",
                background: "radial-gradient(ellipse at center, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 70%)",
                filter: "blur(1px)",
                zIndex: 2,
                pointerEvents: "none",
            }} />

            {/* Layer 4 - bottom rim shadow for depth/thickness illusion */}
            <div style={{
                position: "absolute",
                bottom: "4%",
                left: "20%",
                width: "60%",
                height: "18%",
                borderRadius: "9999px",
                background: "radial-gradient(ellipse at center, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 75%)",
                zIndex: 2,
                pointerEvents: "none",
            }} />

            {/* Layer 5 - border, thin bright ring like real glass edge */}
            <div style={{
                position: "absolute",
                inset: 0,
                borderRadius: "inherit",
                border: "1px solid rgba(255,255,255,0.5)",
                boxShadow: `
          0 8px 24px -4px rgba(0,0,0,0.25),
          inset 0 1px 1px rgba(255,255,255,0.6),
          inset 0 -1px 2px rgba(0,0,0,0.08)
        `,
                zIndex: 3,
                pointerEvents: "none",
            }} />

            {/* Icon content */}
            <div style={{
                position: "relative",
                zIndex: 4,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#0A66C2",
            }}>
                {icon}
            </div>
        </button>
    );
}