import Link from "next/link"
import Image from "next/image"
import { Star, Clock, Eye, ArrowRight } from "lucide-react"

const featuredPost = {
  slug: "enterprises-building-ai-agents-2026",
  title: "How enterprises are building AI agents in 2026",
  excerpt:
    "The landscape of enterprise AI has fundamentally shifted. Organizations are no longer asking whether to implement AI agents, but how to scale them effectively across their operations. Discover the strategies that leading enterprises are using.",
  category: "Enterprise",
  date: "Dec 9, 2025",
  readTime: "8 min",
  views: "12.5K",
  author: {
    name: "LinkAssist Team",
    avatar: "/placeholder.svg?height=48&width=48",
  },
  image: "/placeholder.svg?height=400&width=600",
}

export function FeaturedPost() {
  return (
    <section className="container mx-auto px-6 -mt-16 mb-12 relative z-20">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Left: Image */}
          <div className="relative h-64 md:h-auto min-h-[300px]">
            <image
              src={featuredPost.image || "/placeholder.svg"}
              alt={featuredPost.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

            {/* Featured Badge */}
            <div className="absolute top-4 left-4">
              <span
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 
                             text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
              >
                <Star className="w-4 h-4" /> Featured
              </span>
            </div>
          </div>

          {/* Right: Content */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            {/* Category Badge */}
            <span
              className="inline-flex w-fit items-center px-3 py-1 rounded-full text-xs font-medium
                           bg-blue-100 text-blue-700 mb-4"
            >
              {featuredPost.category}
            </span>

            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">{featuredPost.title}</h2>

            {/* Excerpt */}
            <p className="text-gray-600 text-lg mb-6 line-clamp-3">{featuredPost.excerpt}</p>

            {/* Meta Info */}
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" /> {featuredPost.readTime} read
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" /> {featuredPost.views} views
              </span>
              <span>{featuredPost.date}</span>
            </div>

            {/* Author & CTA */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={featuredPost.author.avatar || "/placeholder.svg"}
                  alt={featuredPost.author.name}
                  className="w-10 h-10 rounded-full border-2 border-blue-100"
                />
                <span className="text-sm font-medium text-gray-700">{featuredPost.author.name}</span>
              </div>

              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 
                         rounded-full font-semibold hover:bg-blue-700 transition group"
              >
                Read Full Article
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
