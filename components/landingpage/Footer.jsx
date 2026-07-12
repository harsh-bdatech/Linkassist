"use client";

import { Linkedin, Mail } from "lucide-react";
import Logo from "@/components/ui/logo";

// Pricing lives on the app now — link straight there in a new tab.
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.linkassist.ai";

const footerSections = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/#features" },
      { name: "Pricing", href: `${APP_URL}/pricing`, newTab: true },
      {
        name: "Integrations",
        href: "/coming-soon?title=Integrations&description=Connect with your favorite tools and platforms. More integrations coming soon.&date=Q1 2026",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        name: "Free Tools",
        href: "/tools",
      },
      {
        name: "Guides",
        href: "/coming-soon?title=User Guides&description=Step-by-step guides to master LinkedIn automation and grow your presence.&date=Q2 2026",
      },
      {
        name: "Blog",
        href: "/blog",
      },
    ],
  },
  {
    title: "Company",
    links: [
      {
        name: "About",
        href: "/about",
      },
      {
        name: "Contact Us",
        href: "/contact",
      },
      {
        name: "Partners",
        href: "/coming-soon?title=Partners&description=Partnership opportunities and our ecosystem of trusted partners.&date=Q2 2026",
      },
    ],
  },
  {
    title: "Legal",
    links: [
      {
        name: "Privacy",
        href: "/privacy",
      },
      {
        name: "Terms",
        href: "/terms",
      },
      {
        name: "Refund",
        href: "/refund",
      },
    ],
  },
];

const socialLinks = [
  // { name: "Twitter", href: "#", icon: "twitter" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/linkassist",
    icon: "linkedin",
  },
  // { name: "Facebook", href: "#", icon: "facebook" },
  // { name: "Instagram", href: "#", icon: "instagram" },
  { name: "Mail", href: "mailto:support@linkassist.ai", icon: "Mail" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        {/* Brand Section */}
        <div className="mb-12">
          <div className="-mb-15 flex items-center -ml-4">
            <Logo />
          </div>
          <p className="text-gray-600 dark:text-gray-400 max-w-md">
            The most advanced LinkedIn platform-built for leaders who want to
            grow their influence effortlessly.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wider uppercase">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      {...(link.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-base text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col md:flex-row justify-between">
          {/* Social Links */}
          <div className="flex space-x-6 md:order-2">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors duration-200"
                aria-label={social.name}
              >
                <span className="sr-only">{social.name}</span>
                {social.icon === "linkedin" && <Linkedin className="h-6 w-6" />}
                {social.icon === "Mail" && <Mail className="h-6 w-6" />}
                {social.icon === "twitter" && (
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                )}
                {social.icon === "facebook" && (
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
                {social.icon === "instagram" && (
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.017 0C8.396 0 7.929.01 7.102.048 6.273.088 5.718.222 5.238.42a5.893 5.893 0 00-2.134 1.384A5.893 5.893 0 00.42 5.238C.222 5.718.087 6.273.048 7.102.01 7.929 0 8.396 0 12.017c0 3.624.01 4.09.048 4.918.039.828.174 1.383.372 1.863.204.777.548 1.44 1.384 2.134A5.893 5.893 0 005.238 23.58c.48.198 1.035.333 1.864.372.827.04 1.294.048 4.917.048 3.624 0 4.09-.01 4.918-.048.828-.04 1.383-.174 1.863-.372a5.893 5.893 0 002.134-1.384 5.893 5.893 0 001.384-2.134c.198-.48.333-1.035.372-1.864.04-.827.048-1.293.048-4.917 0-3.624-.01-4.09-.048-4.918-.04-.828-.174-1.383-.372-1.863a5.893 5.893 0 00-1.384-2.134A5.893 5.893 0 0018.762.42C18.282.222 17.727.087 16.898.048 16.071.01 15.604 0 12.017 0zm0 1.982c3.573 0 3.995.01 5.408.048.768.037 1.25.142 1.544.237.388.151.664.332.955.623.29.29.472.567.623.955.095.293.2.775.237 1.544.038 1.413.047 1.835.047 5.408 0 3.573-.01 3.995-.047 5.408-.037.768-.142 1.25-.237 1.544-.151.388-.332.664-.623.955-.29.29-.567.472-.955.623-.293.095-.775.2-1.544.237-1.413.038-1.835.047-5.408.047-3.573 0-3.995-.01-5.408-.047-.768-.037-1.25-.142-1.544-.237a2.59 2.59 0 01-.955-.623 2.59 2.59 0 01-.623-.955c-.095-.293-.2-.775-.237-1.544-.038-1.413-.047-1.835-.047-5.408 0-3.573.01-3.995.047-5.408.037-.768.142-1.25.237-1.544.151-.388.332-.664.623-.955.29-.29.567-.472.955-.623.293-.095.775-.2 1.544-.237 1.413-.038 1.835-.047 5.408-.047z"
                      clipRule="evenodd"
                    />
                    <path d="M12.017 5.838a6.18 6.18 0 100 12.36 6.18 6.18 0 000-12.36zM12.017 16a4 4 0 110-8 4 4 0 010 8zM19.846 5.595a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
                  </svg>
                )}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="mt-8 md:mt-0 md:order-1 text-base text-gray-500 dark:text-gray-400">
            &copy; 2026 LinkAssist. All rights reserved.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            Disclaimer: LinkAssist is not endorsed by or affiliated with the
            LinkedIn Corporation, registered in the U.S. and other countries.
            LinkedIn is a trademark of the LinkedIn Corporation.
          </p>
        </div>
      </div>
    </footer>
  );
}
