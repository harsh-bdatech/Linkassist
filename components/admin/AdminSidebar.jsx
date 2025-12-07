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
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

export default function AdminSidebar({ isOpen, setIsOpen }) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState(["Posts"]);

  const toggleExpand = (title) => {
    setExpandedItems(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 z-50 h-full w-64 bg-zinc-900 border-r border-zinc-800 transition-transform duration-300 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Logo */}
        <div className="flex h-16 items-center border-b border-zinc-800 px-6">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              LinkAssist
            </span>
            <span className="text-xs bg-zinc-700 px-2 py-0.5 rounded text-zinc-300">
              Admin
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const isExpanded = expandedItems.includes(item.title);
            const Icon = item.icon;

            return (
              <div key={item.title}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => toggleExpand(item.title)}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive 
                          ? "bg-zinc-800 text-white" 
                          : "text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5" />
                        {item.title}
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
                                ? "text-white bg-zinc-800"
                                : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                            )}
                            onClick={() => setIsOpen(false)}
                          >
                            {child.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive 
                        ? "bg-zinc-800 text-white" 
                        : "text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="h-5 w-5" />
                    {item.title}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        {/* Quick Action */}
        <div className="absolute bottom-4 left-4 right-4">
          <Link href="/admin/posts/new">
            <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Post
            </Button>
          </Link>
        </div>
      </aside>
    </>
  );
}
