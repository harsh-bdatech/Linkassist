"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ToolCard({ title, description, href, icon: Icon, badge }) {
  return (
    <Link href={href} className="block group">
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md hover:border-[#0066B2]/50 transition-all duration-200 h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-[#0066B2]/10 text-[#0066B2] rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6" />
          </div>
          {badge && (
            <span className="text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded-full">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-[#0066B2] transition-colors">
          {title}
        </h3>

        <p className="text-muted-foreground text-sm mb-4">{description}</p>

        <div className="flex items-center text-[#0066B2] text-sm font-medium">
          Try it free
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
