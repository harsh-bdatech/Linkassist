import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import Navigation from "@/components/landingpage/Navigation";
import Footer from "@/components/landingpage/Footer";

export const metadata = {
  title: "Post Not Found | LinkAssist",
  description:
    "The blog post you&apos;re looking for doesn&apos;t exist or has been removed.",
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
              {/* 404 Icon */}
              <div className="mb-8">
                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100">
                  <Search className="h-10 w-10 text-blue-600" />
                </div>
              </div>

              {/* Heading */}
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Post Not Found
              </h1>

              {/* Subheading */}
              <p className="text-lg text-gray-600 mb-8">
                The blog post you&apos;re looking for doesn&apos;t exist or has
                been removed. Let&apos;s get you back on track.
              </p>

              {/* Description */}
              <p className="text-sm text-gray-500 mb-8">
                The page might have been deleted, moved, or the URL might be
                incorrect. Check the URL and try again, or browse our latest
                posts.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium rounded-lg hover:from-blue-700 hover:to-cyan-600 transition-all"
                >
                  View All Posts
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Go Home
                </Link>
              </div>

              {/* Help Text */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-4">
                  Looking for something specific?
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
