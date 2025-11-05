"use client";

import { Headphones, Briefcase, Handshake } from "lucide-react";
import Link from "next/link";

const ICONS = {
  support: Headphones,
  sales: Briefcase,
  partners: Handshake,
};

const defaultCards = [
  {
    title: "Support",
    description: "Account, billing, or product questions.",
    email: "support@linkassist.in",
    icon: "support",
  },
  {
    title: "Sales",
    description: "Plans, pricing, and deployment options.",
    email: "support@linkassist.in",
    icon: "sales",
  },
  {
    title: "Partnerships",
    description: "Co-marketing, integrations, affiliates.",
    email: "support@linkassist.in",
    icon: "partners",
  },
];

export function ContactCards({ cards = defaultCards }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {cards.map((c, idx) => {
        const Icon = ICONS[c.icon ?? "support"];
        return (
          <div
            key={idx}
            className="group relative flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-sky-100 p-3 text-[#0A66C2]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-600">{c.description}</p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <a
                href={`mailto:${c.email}`}
                className="text-sm font-medium text-[#0A66C2] hover:underline"
              >
                {c.email}
              </a>
              <Link
                href="#contact-form"
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50"
              >
                Message us
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
