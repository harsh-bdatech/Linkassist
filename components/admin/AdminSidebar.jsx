"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { 
  LayoutDashboard, 
  FileText, 
  Image, 
  Settings, 
  Users, 
  ArrowLeftRight,
  PlusCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const sidebarItems = [
  { 
    title: "Dashboard", 
    href: "/admin/dashboard", 
    icon: LayoutDashboard 
  },
  { 
    title: "Posts", 
    href: "/admin/posts", 
    icon: FileText,
    children: [
      { title: "All Posts", href: "/admin/posts" },
      { title: "New Post", href: "/admin/posts/new" },
      { title: "Categories", href: "/admin/categories" },
    ]
  },
  { 
    title: "Media", 
    href: "/admin/media", 
    icon: Image 
  },
  { 
    title: "SEO Settings", 
    href: "/admin/seo-settings", 
    icon: Settings 
  },
  { 
    title: "Redirects", 
    href: "/admin/redirects", 
    icon: ArrowLeftRight 
  },
  { 
    title: "Users", 
    href: "/admin/users", 
    icon: Users 
  },
];

export default function AdminSidebar({ isOpen, setIsOpen, isCollapsed, setIsCollapsed }) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState(["Posts"]);

  const toggleExpand = (title) => {
    setExpandedItems(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const handleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <TooltipProvider delayDuration={0}>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 z-50 h-full bg-card border-r border-border transition-all duration-300",
        isCollapsed ? "lg:w-16" : "lg:w-64",
        "w-64", // Mobile always full width
        isOpen ? "translate-x-0" : "-translate-x-full",
        "lg:translate-x-0" // Desktop always visible
      )}>
        {/* Logo */}
        <div className={cn(
          "flex h-16 items-center border-b border-border",
          isCollapsed ? "lg:justify-center lg:px-2" : "justify-between px-6"
        )}>
          <Link href="/admin/dashboard" className={cn(
            "flex items-center gap-2",
            isCollapsed && "lg:justify-center"
          )}>
            <span>
              <img src="/LinkAssistLogo/2.png" className={cn(
                "transition-all duration-300",
                isCollapsed ? "lg:w-8 lg:h-8 w-12 h-12" : "w-12 h-12"
              )} alt="LinkAssist" /> 
            </span>
            <span className={cn(
              "text-xs bg-muted px-2 py-0.5 rounded text-muted-foreground transition-opacity duration-300",
              isCollapsed && "lg:hidden"
            )}>
              Admin
            </span>
          </Link>
          
          {/* Mobile Close Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="h-8 w-8 lg:hidden"
            title="Close sidebar"
          >
            <PanelLeftClose className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Desktop Toggle Button - positioned at edge */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCollapse}
          className="absolute -right-3 top-20 h-6 w-6 rounded-full border border-border bg-card shadow-sm hidden lg:flex items-center justify-center z-50 hover:bg-accent"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>

        {/* Navigation */}
        <nav className={cn(
          "p-4 space-y-1",
          isCollapsed && "lg:p-2"
        )}>
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const isExpanded = expandedItems.includes(item.title);
            const Icon = item.icon;

            return (
              <div key={item.title}>
                {item.children ? (
                  <>
                    {/* Expandable item with children */}
                    {isCollapsed ? (
                      // Collapsed: show tooltip with children
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Link
                            href={item.href}
                            className={cn(
                              "flex items-center justify-center rounded-lg p-2.5 text-sm font-medium transition-colors lg:justify-center",
                              isActive 
                                ? "bg-accent text-accent-foreground" 
                                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right" className="flex flex-col gap-1">
                          <p className="font-semibold">{item.title}</p>
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "text-sm py-1 px-2 rounded hover:bg-accent/50",
                                pathname === child.href && "bg-accent"
                              )}
                            >
                              {child.title}
                            </Link>
                          ))}
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      // Expanded: show full menu
                      <>
                        <button
                          onClick={() => toggleExpand(item.title)}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                            isActive 
                              ? "bg-accent text-accent-foreground" 
                              : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="h-5 w-5" />
                            <span>{item.title}</span>
                          </div>
                          <ChevronDown className={cn(
                            "h-4 w-4 transition-transform",
                            isExpanded && "rotate-180"
                          )} />
                        </button>
                        {isExpanded && (
                          <div className="ml-8 mt-1 space-y-1">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={cn(
                                  "block rounded-lg px-3 py-2 text-sm transition-colors",
                                  pathname === child.href
                                    ? "text-foreground bg-accent"
                                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                                )}
                                onClick={() => setIsOpen(false)}
                              >
                                {child.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </>
                ) : (
                  // Single item (no children)
                  isCollapsed ? (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center justify-center rounded-lg p-2.5 text-sm font-medium transition-colors",
                            isActive 
                              ? "bg-accent text-accent-foreground" 
                              : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                          )}
                          onClick={() => setIsOpen(false)}
                        >
                          <Icon className="h-5 w-5" />
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="right">
                        {item.title}
                      </TooltipContent>
                    </Tooltip>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive 
                          ? "bg-accent text-accent-foreground" 
                          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  )
                )}
              </div>
            );
          })}
        </nav>

        {/* Quick Action */}
        <div className={cn(
          "absolute bottom-4 left-4 right-4",
          isCollapsed && "lg:left-2 lg:right-2"
        )}>
          <Link href="/admin/posts/new">
            {isCollapsed ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white lg:p-2">
                    <PlusCircle className="h-5 w-5 lg:mr-0 mr-2" />
                    <span className="lg:hidden">New Post</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  New Post
                </TooltipContent>
              </Tooltip>
            ) : (
              <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Post
              </Button>
            )}
          </Link>
        </div>
      </aside>
    </TooltipProvider>
  );
}
