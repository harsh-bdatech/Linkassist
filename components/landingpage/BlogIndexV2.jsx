"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import NavV2 from "./NavV2";
import {
  BlogHeroV2,
  CategoryRail,
  FeaturedPost,
  BlogGrid,
  BlogPagination,
  NewsletterCard,
} from "./BlogSections";
import { CTAV2, FooterV2 } from "./SectionsD";

const ALL = "All";

// Posts come from the Blog Desk CMS only; an empty page is the honest failure, never sample data.
export default function BlogIndexV2({
  posts = [],
  categories = [],
  activeCategory = null,
  page = 1,
  totalPages = 1,
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const activeName = categories.find((c) => c.slug === activeCategory)?.name || ALL;
  const cats = categories.length > 0 ? [ALL, ...categories.map((c) => c.name)] : [];
  const featured = posts.find((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  const filtered = useMemo(
    () =>
      rest.filter(
        (p) => !query || (p.title + " " + p.excerpt).toLowerCase().includes(query.toLowerCase()),
      ),
    [rest, query],
  );

  const selectCategory = (name) => {
    const slug = categories.find((c) => c.name === name)?.slug;
    router.push(slug ? `/blog?category=${encodeURIComponent(slug)}` : "/blog");
  };

  const pageHref = (n) => {
    const qs = new URLSearchParams();
    if (activeCategory) qs.set("category", activeCategory);
    if (n > 1) qs.set("page", String(n));
    const s = qs.toString();
    return s ? `/blog?${s}` : "/blog";
  };

  return (
    <div data-screen-label="LinkAssist · Blog">
      <NavV2 />
      <BlogHeroV2 query={query} setQuery={setQuery} />
      {cats.length > 1 && (
        <CategoryRail cats={cats} active={activeName} onSelect={selectCategory} />
      )}
      {!query && featured && <FeaturedPost post={featured} />}
      <BlogGrid posts={filtered} />
      {!query && <BlogPagination page={page} totalPages={totalPages} hrefFor={pageHref} />}
      <NewsletterCard />
      <CTAV2 />
      <FooterV2 />
    </div>
  );
}
