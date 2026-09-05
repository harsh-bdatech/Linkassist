"use client";

import { useEffect, useState } from "react";

export default function ScoreCard({ score, label, size = "lg" }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  const getScoreColor = (s) => {
    if (s >= 80) return { stroke: "#1B7F4B", text: "#1B7F4B", bg: "#E8F6EE" };
    if (s >= 60) return { stroke: "#96650B", text: "#96650B", bg: "#FFF6E3" };
    if (s >= 40) return { stroke: "#A8500F", text: "#A8500F", bg: "#FFEFE4" };
    return { stroke: "#B3261E", text: "#B3261E", bg: "#FDECEC" };
  };

  const getScoreLabel = (s) => {
    if (s >= 80) return "Excellent";
    if (s >= 60) return "Good";
    if (s >= 40) return "Needs Work";
    return "Critical";
  };

  const colors = getScoreColor(animatedScore);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const sizeClasses = {
    lg: { container: "w-32 h-32", text: "text-3xl", label: "text-sm" },
    md: { container: "w-24 h-24", text: "text-2xl", label: "text-xs" },
    sm: { container: "w-16 h-16", text: "text-lg", label: "text-xs" },
  };

  const sizeClass = sizeClasses[size] || sizeClasses.lg;

  return (
    <div className="flex flex-col items-center">
      <div className={`relative ${sizeClass.container}`}>
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#E5F1FB"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            stroke={colors.stroke}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset,
              transition: "stroke-dashoffset 1s ease-out",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={sizeClass.text}
            style={{
              fontFamily: "var(--font-sans-brand), sans-serif",
              fontWeight: 800,
              color: colors.text,
              letterSpacing: "-0.02em",
            }}
          >
            {animatedScore}
          </span>
          {size === "lg" && (
            <span style={{ font: "500 11px/1 var(--font-sans-brand), sans-serif", color: "#525B66", marginTop: 2 }}>
              /100
            </span>
          )}
        </div>
      </div>
      {label && (
        <p
          className="mt-3"
          style={{ font: "600 12.5px/1 var(--font-sans-brand), sans-serif", color: "#0F141A" }}
        >
          {label}
        </p>
      )}
      {size === "lg" && (
        <span
          className="mt-2"
          style={{
            background: colors.bg,
            color: colors.text,
            padding: "5px 12px",
            borderRadius: 9999,
            font: "600 11.5px/1 var(--font-sans-brand), sans-serif",
          }}
        >
          {getScoreLabel(animatedScore)}
        </span>
      )}
    </div>
  );
}
