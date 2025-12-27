"use client";

import { useState, useEffect, useRef } from "react";
import { sendGTMEvent } from "@/lib/gtm";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Search, Loader2, X, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SearchBox({ className = "" }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const router = useRouter();

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length >= 2) {
        setIsLoading(true);
        try {
          const res = await fetch(
            `/api/search?q=${encodeURIComponent(query)}&limit=5`
          );
          const data = await res.json();
          setResults(data.results || []);
          setIsOpen(true);

          // Track search event
          sendGTMEvent({
            event: "blog_search",
            search_query: query,
            results_count: data.results?.length || 0,
          });
        } catch (error) {
          console.error("Search error:", error);
          setResults([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        setResults([]);
        setIsOpen(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen || results.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((prev) =>
          prev < results.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((prev) => (prev > 0 ? prev - 1 : prev));
        break;
      case "Enter":
        e.preventDefault();
        if (focusedIndex >= 0 && results[focusedIndex]) {
          router.push(`/blog/${results[focusedIndex].slug}`);
          setIsOpen(false);
          setQuery("");
        }
        break;
      case "Escape":
        setIsOpen(false);
        break;
    }
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          ref={inputRef}
          type="search"
          placeholder="Search articles..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 2 && setIsOpen(true)}
          className="pl-10 pr-10 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-[#0077B5] focus:ring-[#0077B5]/20 shadow-sm"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <X className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50 overflow-hidden">
          {results.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              {isLoading ? "Searching..." : "No results found"}
            </div>
          ) : (
            <div>
              {results.map((post, index) => (
                <Link
                  key={post._id}
                  href={`/blog/${post.slug}`}
                  onClick={() => {
                    // Track search result click
                    sendGTMEvent({
                      event: "blog_search_result_click",
                      search_query: query,
                      result_title: post.title,
                      result_position: index + 1,
                      result_id: post._id,
                    });
                    setIsOpen(false);
                    setQuery("");
                  }}
                  className={`flex items-start gap-3 p-3 hover:bg-gray-50 transition-colors ${
                    index === focusedIndex ? "bg-gray-100" : ""
                  }`}
                >
                  {post.featuredImage?.url && (
                    <img
                      src={post.featuredImage.url}
                      alt=""
                      className="w-12 h-12 rounded object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-gray-900 font-medium truncate">
                      {post.title}
                    </h4>
                    <p className="text-gray-500 text-sm truncate">
                      {post.excerpt || post.metaDescription || "No description"}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 flex-shrink-0 mt-1" />
                </Link>
              ))}

              {results.length > 0 && (
                <div className="p-2 border-t border-gray-100">
                  <button
                    onClick={() => {
                      // Could navigate to a full search results page
                      setIsOpen(false);
                    }}
                    className="w-full text-center text-sm text-[#0077B5] hover:text-[#005582] py-2"
                  >
                    View all results for "{query}"
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
