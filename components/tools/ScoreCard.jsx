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
    if (s >= 80) return { ring: "stroke-green-500", text: "text-green-600", bg: "bg-green-50" };
    if (s >= 60) return { ring: "stroke-yellow-500", text: "text-yellow-600", bg: "bg-yellow-50" };
    if (s >= 40) return { ring: "stroke-orange-500", text: "text-orange-600", bg: "bg-orange-50" };
    return { ring: "stroke-red-500", text: "text-red-600", bg: "bg-red-50" };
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
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted/30"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            className={colors.ring}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset,
              transition: "stroke-dashoffset 1s ease-out",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-bold ${sizeClass.text} ${colors.text}`}>
            {animatedScore}
          </span>
          {size === "lg" && (
            <span className="text-xs text-muted-foreground">/100</span>
          )}
        </div>
      </div>
      {label && (
        <p className={`mt-2 font-medium text-foreground ${sizeClass.label}`}>
          {label}
        </p>
      )}
      {size === "lg" && (
        <span className={`mt-1 text-xs font-medium px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
          {getScoreLabel(animatedScore)}
        </span>
      )}
    </div>
  );
}
