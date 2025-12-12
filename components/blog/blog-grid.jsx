"use client"

import { useState } from "react"
import { Search, LayoutGrid, List, ChevronDown, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { BlogCard } from "@/components/blog/blog-card"
import { Checkbox } from "@/components/ui/checkbox"
import { InlineNewsletter } from "@/components/blog/inline-newsletter"

const blogPosts = [
  {
    slug: "enterprises-building-ai-agents-2026",
    title: "How enterprises are building AI agents in 2026",
    excerpt: "Organizations are no longer asking whether to implement AI agents, but how to scale them effectively.",
    date: "Dec 9, 2025",
    category: "Enterprise",
    color: "blue",
    icon: "globe",
    readTime: "8",
    views: 12500,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    author: { name: "Sarah Chen", avatar: "/placeholder.svg?height=32&width=32" },
  },
  {
    slug: "legal-team-cut-review-times",
    title: "How our legal team cut review times from days to hours with AI",
    excerpt: "Contract review used to be one of the most time-consuming tasks. See how we transformed it.",
    date: "Dec 8, 2025",
    category: "Enterprise",
    color: "teal",
    icon: "scale",
    readTime: "6",
    views: 8900,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    author: { name: "Michael Torres", avatar: "/placeholder.svg?height=32&width=32" },
  },
  {
    slug: "linkassist-slack-integration",
    title: "LinkAssist and Slack Integration",
    excerpt: "Seamlessly connect your workflow with our new Slack integration.",
    date: "Dec 8, 2025",
    category: "Product Updates",
    color: "coral",
    icon: "code",
    readTime: "4",
    views: 6200,
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    author: { name: "LinkAssist Team", avatar: "/placeholder.svg?height=32&width=32" },
  },
  {
    slug: "building-skills-automation",
    title: "Building Skills for Automation: Automating your procedural knowledge",
    excerpt: "Skills represent a paradigm shift in how we think about AI automation.",
    date: "Dec 4, 2025",
    category: "Automation",
    color: "green",
    icon: "code",
    readTime: "10",
    views: 15200,
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    author: { name: "Alex Kim", avatar: "/placeholder.svg?height=32&width=32" },
  },
  {
    slug: "key-benefits-agentic-coding",
    title: "What are the key benefits of transitioning to agentic coding?",
    excerpt: "Explore how agentic coding is revolutionizing software development workflows.",
    date: "Dec 3, 2025",
    category: "Automation",
    color: "amber",
    icon: "none",
    readTime: "7",
    views: 4300,
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324ef6db?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    author: { name: "Jordan Lee", avatar: "/placeholder.svg?height=32&width=32" },
  },
  {
    slug: "customizing-linkassist-codebase",
    title: "Using config files: Customizing LinkAssist for your codebase",
    excerpt: "Learn how to tailor LinkAssist to your specific development environment.",
    date: "Dec 2, 2025",
    category: "Automation",
    color: "blue",
    icon: "terminal",
    readTime: "5",
    views: 3800,
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    author: { name: "Emma Wilson", avatar: "/placeholder.svg?height=32&width=32" },
  },
  {
    slug: "whats-new-thinking-partner",
    title: "What's new: Turning LinkAssist into your thinking partner",
    excerpt: "Discover the latest features that make LinkAssist your ideal AI companion.",
    date: "Nov 27, 2025",
    category: "Product Updates",
    color: "teal",
    icon: "sparkle",
    readTime: "6",
    views: 9100,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    author: { name: "LinkAssist Team", avatar: "/placeholder.svg?height=32&width=32" },
  },
  {
    slug: "how-to-use-skills",
    title: "How to use Skills: Key steps, limitations, and examples",
    excerpt: "A comprehensive guide to getting the most out of Skills in your workflow.",
    date: "Nov 18, 2025",
    category: "Automation",
    color: "coral",
    icon: "sparkle",
    readTime: "12",
    views: 7600,
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324ef6db?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    author: { name: "Chris Park", avatar: "/placeholder.svg?height=32&width=32" },
  },
  {
    slug: "startups-built-with-linkassist",
    title: "How three YC startups built their companies with LinkAssist",
    excerpt: "Real stories from founders who leveraged AI to accelerate their growth.",
    date: "Nov 17, 2025",
    category: "Enterprise",
    color: "green",
    icon: "code",
    readTime: "9",
    views: 11200,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    author: { name: "David Brown", avatar: "/placeholder.svg?height=32&width=32" },
  },
]

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "popular", label: "Most Popular" },
  { value: "a-z", label: "A to Z" },
]

const categories = ["AI Agents", "Automation", "Enterprise", "Product Updates"]

export function BlogGrid() {
  const [viewMode, setViewMode] = useState("grid")
  const [sortBy, setSortBy] = useState("newest")
  const [sortOpen, setSortOpen] = useState(false)
  const [categoryOpen, setCategoryOpen] = useState(true)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [searchQuery, setSearchQuery] = useState("")

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const filteredPosts = blogPosts
    .filter((post) => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(post.category)
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.date).getTime() - new Date(b.date).getTime()
        case "popular":
          return b.views - a.views
        case "a-z":
          return a.title.localeCompare(b.title)
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime()
      }
    })

  return (
    <section className="bg-gray-50 py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 lg:gap-8 lg:flex-row">
          {/* Sidebar - Hidden on small screens, sticky on larger screens */}
          <aside className="w-full shrink-0 lg:w-60">
            <div className="rounded-xl border border-gray-200 bg-white p-4 md:p-5 shadow-sm lg:sticky lg:top-24 animate-slideIn">
              <h2 className="mb-4 text-base md:text-lg font-bold text-gray-900">Filter and sort</h2>

              {/* Sort by */}
              <div>
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex w-full items-center justify-between py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                >
                  Sort by
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${sortOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {sortOpen && (
                  <div className="mt-2 space-y-1 rounded-lg border border-gray-100 bg-gray-50 p-2 animate-slideIn">
                    {sortOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setSortBy(option.value)
                        }}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-all duration-150 ${
                          sortBy === option.value
                            ? "bg-blue-50 text-blue-700 font-medium"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {option.label}
                        {sortBy === option.value && <Check className="h-4 w-4" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="my-4 h-px bg-gray-200" />

              {/* Category */}
              <div>
                <button
                  onClick={() => setCategoryOpen(!categoryOpen)}
                  className="flex w-full items-center justify-between py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                >
                  Category
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${categoryOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {categoryOpen && (
                  <div className="mt-2 space-y-2 animate-slideIn">
                    {categories.map((category) => (
                      <label
                        key={category}
                        className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <Checkbox
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                          className="border-gray-300 data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600"
                        />
                        {category}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Clear filters */}
              {selectedCategories.length > 0 && (
                <button
                  onClick={() => setSelectedCategories([])}
                  className="mt-4 w-full text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1">
            {/* Search and view toggle - Improved mobile layout */}
            <div className="mb-6 flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center animate-slideIn">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-gray-200 bg-white pl-11 py-2.5 md:py-5 text-gray-900 placeholder:text-gray-400 focus:border-blue-300 focus:ring-blue-200 rounded-full text-sm md:text-base transition-all duration-200"
                />
              </div>
              <div className="flex gap-1 rounded-full border border-gray-200 bg-white p-1 w-fit">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`gap-2 rounded-full text-sm transition-all duration-200 ${viewMode === "grid" ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:text-gray-900"}`}
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGrid className="h-4 w-4" />
                  <span className="hidden sm:inline">Grid</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`gap-2 rounded-full text-sm transition-all duration-200 ${viewMode === "list" ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:text-gray-900"}`}
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                  <span className="hidden sm:inline">List</span>
                </Button>
              </div>
            </div>

            {/* Results count */}
            <p className="mb-6 text-sm text-gray-500">
              Showing <span className="font-medium text-gray-900">{filteredPosts.length}</span> articles
            </p>

            {/* Blog posts */}
            {viewMode === "grid" ? (
              <div className="space-y-4 md:space-y-6">
                {filteredPosts.slice(0, 6).map((post, index) => (
                  <div key={post.slug} className="animate-fadeIn" style={{ animationDelay: `${index * 50}ms` }}>
                    <BlogCard {...post} />
                  </div>
                ))}

                {/* Inline Newsletter after 6 posts */}
                {filteredPosts.length > 6 && <InlineNewsletter />}

                {filteredPosts.slice(6).map((post, index) => (
                  <div key={post.slug} className="animate-fadeIn" style={{ animationDelay: `${(index + 6) * 50}ms` }}>
                    <BlogCard {...post} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm animate-slideIn">
                <div className="divide-y divide-gray-100">
                  {filteredPosts.map((post) => (
                    <a
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="block px-4 py-4 md:px-5 md:py-4 hover:bg-blue-50/50 transition-colors duration-150"
                    >
                      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 text-sm md:text-base hover:text-blue-600 transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <div className="flex flex-wrap gap-2 mt-2 md:gap-3">
                            <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                              {post.category}
                            </span>
                            <span className="text-xs text-gray-500 hidden md:inline">{post.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500 mt-2 md:mt-0 md:ml-4">
                          <span className="hidden lg:inline">
                            {post.views > 1000 ? `${(post.views / 1000).toFixed(1)}K` : post.views} views
                          </span>
                          <span className="hidden md:inline">{post.date}</span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Pagination - Fixed hover text contrast and added animations */}
            <div className="mt-8 md:mt-12 flex items-center justify-center gap-1 md:gap-2 animate-slideIn">
              <Button
                variant="outline"
                className="rounded-lg border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900 bg-transparent transition-all duration-200 text-sm md:text-base px-3 md:px-4 py-2 md:py-2.5"
              >
                ← Previous
              </Button>
              {[1, 2, 3].map((page) => (
                <Button
                  key={page}
                  variant="ghost"
                  className={`w-10 h-10 rounded-lg transition-all duration-200 text-sm md:text-base font-medium ${
                    page === 1
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
                      : "border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300"
                  }`}
                >
                  {page}
                </Button>
              ))}
              <span className="px-2 text-gray-400 text-sm md:text-base">...</span>
              <Button
                variant="ghost"
                className="w-10 h-10 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300 transition-all duration-200 text-sm md:text-base font-medium"
              >
                10
              </Button>
              <Button
                variant="outline"
                className="rounded-lg border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900 bg-transparent transition-all duration-200 text-sm md:text-base px-3 md:px-4 py-2 md:py-2.5"
              >
                Next →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
