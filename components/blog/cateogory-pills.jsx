"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function CategoryPills({
  categories = [],
  activeCategory = null,
  totalPosts = 0,
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleCategoryChange = (slug) => {
    if (slug === "all") {
      router.push("/blog");
    } else {
      router.push(`/blog?category=${slug}`);
    }
  };

  // Build category list with "All Posts" as first item
  const allCategories = [
    { name: "All Posts", slug: "all", count: totalPosts },
    ...categories.map((cat) => ({
      name: cat.name,
      slug: cat.slug,
      count: cat.postCount || 0,
    })),
  ];

  return (
    <section className="container mx-auto px-6 mb-8">
      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {allCategories.map((category) => (
          <button
            key={category.slug}
            onClick={() => handleCategoryChange(category.slug)}
            className={`px-6 py-2.5 rounded-full font-medium transition whitespace-nowrap
                      ${
                        (category.slug === "all" && !activeCategory) ||
                        activeCategory === category.slug
                          ? "bg-linear-to-r from-[#0066B2] to-[#004D8A] text-white shadow-lg shadow-[#0066B2]/30"
                          : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-[#0066B2] dark:hover:border-[#0066B2] hover:bg-[#0066B2]/5 dark:hover:bg-[#0066B2]/10"
                      }`}
          >
            {category.name}
            {category.count > 0 && (
              <span className="ml-2 text-xs opacity-75">
                ({category.count})
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
