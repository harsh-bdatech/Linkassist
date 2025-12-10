"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

// Mapping of path segments to readable names
const pathNames = {
  admin: "Admin",
  dashboard: "Dashboard",
  posts: "Posts",
  new: "New Post",
  edit: "Edit",
  media: "Media Library",
  categories: "Categories",
  users: "Users",
  redirects: "Redirects",
  "seo-settings": "SEO Settings",
};

export default function Breadcrumbs() {
  const pathname = usePathname();
  
  // Split path and filter empty segments
  const segments = pathname.split("/").filter(Boolean);
  
  // Don't show breadcrumbs on login page
  if (pathname === "/admin/login") {
    return null;
  }
  
  // Build breadcrumb items
  const breadcrumbs = segments.map((segment, index) => {
    const path = "/" + segments.slice(0, index + 1).join("/");
    const isLast = index === segments.length - 1;
    
    // Get readable name or use segment with first letter capitalized
    let name = pathNames[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
    
    // Handle dynamic segments like [id]
    if (segment.match(/^[a-f0-9]{24}$/)) {
      name = "Edit Post";
    }
    
    return {
      name,
      path,
      isLast,
    };
  });

  return (
    <nav className="flex items-center text-sm text-muted-foreground mb-4">
      <Link 
        href="/admin/dashboard" 
        className="flex items-center hover:text-foreground transition-colors"
      >
        <Home className="h-4 w-4" />
      </Link>
      
      {breadcrumbs.map((crumb, index) => (
        <span key={crumb.path} className="flex items-center">
          <ChevronRight className="h-4 w-4 mx-2" />
          {crumb.isLast ? (
            <span className="text-foreground font-medium">{crumb.name}</span>
          ) : (
            <Link 
              href={crumb.path}
              className="hover:text-foreground transition-colors"
            >
              {crumb.name}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
