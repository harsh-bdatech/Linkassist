"use client";

import { useState, useEffect } from "react";
import { sendGTMEvent } from "@/lib/gtm";
import { redirectToApp, openAppInNewTab } from "@/lib/redirect";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Logo from "@/components/ui/logo";
import { useRouter, usePathname } from "next/navigation";

const navigationItems = [
  { href: "features", label: "Features" },
  { href: "how-it-works", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/tools", label: "Tools" },
  { href: "/blog", label: "Blog" },
];

export default function Navigation() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Track active section based on scroll position (for homepage sections)
  useEffect(() => {
    if (pathname !== "/") return;

    const handleScroll = () => {
      const sections = navigationItems
        .filter((item) => !item.href.startsWith("/"))
        .map((item) => item.href);

      let currentSection = "";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Check if a nav item is active
  const isActive = (href) => {
    if (href.startsWith("/")) {
      // For page routes like /pricing, /blog
      return pathname === href || pathname.startsWith(href + "/");
    } else {
      // For homepage sections
      return pathname === "/" && activeSection === href;
    }
  };

  const handleNavigation = (href) => {
    setIsOpen(false);
    // Pricing lives on the app now — send people straight there in a new
    // tab instead of a local page.
    if (href === "/pricing") {
      openAppInNewTab("/pricing");
    } else if (href.startsWith("/")) {
      router.push(href);
    } else {
      if (window.location.pathname !== "/") {
        router.push(`/#${href}`);
      } else {
        const element = document.getElementById(href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  const handleGetStarted = () => {
    // Track navigation to app
    sendGTMEvent({
      event: "navigation_to_app",
      location: "navigation_bar",
    });
    redirectToApp();
  };

  return (
    <nav
      className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b"
      style={{ position: "sticky", top: 0, zIndex: 50 }}
      suppressHydrationWarning
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16" suppressHydrationWarning>
          <div className="flex items-center">
            <div className="shrink-0 flex items-center">
              <button
                onClick={() => router.push("/")}
                className="cursor-pointer"
              >
                <Logo />
              </button>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div
            className="hidden md:ml-6 md:flex md:items-center md:space-x-8"
            suppressHydrationWarning
          >
            {navigationItems.map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  // Track navigation
                  sendGTMEvent({
                    event: "navigation_click",
                    nav_item: item.label,
                    nav_href: item.href,
                  });
                  handleNavigation(item.href);
                }}
                className={`px-3 py-2 text-sm font-medium transition-colors relative ${isActive(item.href)
                  ? "text-[#0066B2] font-semibold"
                  : "text-gray-500 hover:text-gray-700"
                  }`}
                suppressHydrationWarning
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0066B2] rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              onClick={handleGetStarted}
              className="bg-linear-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70]"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center" suppressHydrationWarning>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" suppressHydrationWarning>
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[350px] p-0">
                <div className="flex flex-col h-full">
                  <SheetHeader className="px-6 py-4 border-b">
                    <SheetTitle className="text-left">Menu</SheetTitle>
                    <SheetDescription className="sr-only">
                      Navigation menu
                    </SheetDescription>
                  </SheetHeader>
                  <div className="flex-1 px-6 py-6">
                    <div className="flex flex-col space-y-2">
                      {navigationItems.map((item) => (
                        <button
                          key={item.href}
                          onClick={() => {
                            // Track navigation
                            sendGTMEvent({
                              event: "navigation_click",
                              nav_item: item.label,
                              nav_href: item.href,
                            });
                            setIsOpen(false);
                            handleNavigation(item.href);
                          }}
                          className={`w-full px-4 py-3 text-base font-medium text-left rounded-lg transition-all duration-200 ${isActive(item.href)
                            ? "text-[#0066B2] bg-[#0066B2]/10 font-semibold shadow-sm"
                            : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                            }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <div className="mt-8 pt-6 border-t">
                      <Button
                        onClick={() => {
                          setIsOpen(false);
                          handleGetStarted();
                        }}
                        className="w-full bg-linear-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70] py-3 text-base font-semibold"
                      >
                        Get Started
                      </Button>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
