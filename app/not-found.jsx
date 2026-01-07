import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";

export const metadata = {
  title: "Page Not Found | LinkAssist",
  description:
    "The page you&apos;re looking for doesn&apos;t exist or has been removed.",
};

export default function NotFound() {
  return (
    <>
      <div className="min-h-screen bg-gray-50 text-gray-900 overflow-x-hidden">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b">
          <Navigation />
        </div>

        <div className="pt-16">
          <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
            <div className="max-w-md w-full text-center">
              {/* 404 Number */}
              <div className="mb-8">
                <h2 className="text-9xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  404
                </h2>
              </div>

              {/* Heading */}
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Page Not Found
              </h1>

              {/* Subheading */}
              <p className="text-lg text-gray-600 mb-8">
                Sorry, the page you&apos;re looking for doesn&apos;t exist or
                has been removed.
              </p>

              {/* Description */}
              <p className="text-sm text-gray-500 mb-8">
                The page might have been deleted, moved, or the URL might be
                incorrect. Check the URL and try again.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium rounded-lg hover:from-blue-700 hover:to-cyan-600 transition-all"
                >
                  <Home className="h-4 w-4" />
                  Go Home
                </Link>

                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all"
                >
                  <ArrowLeft className="h-4 w-4" />
                  View Blog
                </Link>
              </div>

              {/* Help Text */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-4">
                  Need help finding something?
                </p>
                <Link
                  href="/contact"
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  Contact us for help →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
