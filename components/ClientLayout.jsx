"use client";

import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";

export default function ClientLayout({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      {children}
      <Footer />
    </div>
  );
}
