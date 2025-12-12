import { Button } from "@/components/ui/button";
import { Search, FileText, Users, RefreshCw } from "lucide-react";
import Link from "next/link";

export function BlogHero({ totalPosts = 500, totalReaders = "1M+" }) {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 text-white py-20 overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            The LinkAssist Blog
          </h1>

          {/* Subheading */}
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
            Proven strategies, data-driven insights, and expert tips to grow
            your LinkedIn presence and turn connections into clients.
          </p>

          {/* Quick Stats - centered */}
          {/* <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              <span className="text-blue-50">{totalPosts}+ Articles</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span className="text-blue-50">{totalReaders} Readers</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5" />
              <span className="text-blue-50">Weekly Updates</span>
            </div>
          </div> */}

          {/* Search Bar - centered */}
          <form
            action="/blog"
            method="get"
            className="relative max-w-xl mx-auto"
          >
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="search"
              name="search"
              placeholder="Search articles, topics, guides..."
              className="w-full pl-14 pr-28 py-4 rounded-full bg-white/95 backdrop-blur-sm text-gray-900 
                       placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white shadow-lg"
            />
            <Button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white 
                             px-6 py-2 rounded-full hover:bg-blue-700 transition"
            >
              Search
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
