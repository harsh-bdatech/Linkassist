import { Button } from "@/components/ui/button";
import { Search, FileText, Users, RefreshCw } from "lucide-react";
import Link from "next/link";

export function BlogHero({ totalPosts = 500, totalReaders = "1M+" }) {
  return (
    <section className="relative bg-linear-to-r from-[#0077B5] to-[#005582] text-white py-20 overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#0077B5]/50 rounded-full blur-3xl"></div>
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
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
            <input
              type="subscribe"
              name="subscribe"
              placeholder="Subscribe our Newsletter !"
              className="w-full pl-14 pr-[110px] sm:pr-28 py-4 rounded-full bg-white/95 backdrop-blur-sm text-gray-900 
                       placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white shadow-lg text-[13px] sm:text-base overflow-visible"
              style={{ textOverflow: "clip" }}
            />
            <Button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-linear-to-r from-[#0077B5] to-[#005582] text-white px-3 sm:px-6 py-2 rounded-full hover:from-[#005582] hover:to-[#004466] transition-all duration-200 shadow-lg hover:shadow-xl text-xs sm:text-base whitespace-nowrap z-10"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
