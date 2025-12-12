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
                          ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30"
                          : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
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
