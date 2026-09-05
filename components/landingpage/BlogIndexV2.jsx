"use client";

import { useMemo, useState } from "react";
import NavV2 from "./NavV2";
import {
  BlogHeroV2,
  CategoryRail,
  FeaturedPost,
  BlogGrid,
  NewsletterCard,
} from "./BlogSections";
import { CTAV2, FooterV2 } from "./SectionsD";

// Posts and categories come from the CMS only. There is deliberately no sample
// fallback: inventing articles under the brand is worse than an empty page.
export default function BlogIndexV2({ posts = [], categories = [] }) {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const source = posts;
  const cats = categories.length > 0 ? ["All", ...categories] : [];
  const featured = source.find((p) => p.featured);
  const rest = source.filter((p) => !p.featured);

  const filtered = useMemo(
    () =>
      rest
        .filter((p) => cat === "All" || p.category === cat)
        .filter(
          (p) =>
            !query ||
            (p.title + " " + p.excerpt).toLowerCase().includes(query.toLowerCase()),
        ),
    [rest, cat, query],
  );

  return (
    <div data-screen-label="LinkAssist · Blog">
      <NavV2 />
      <BlogHeroV2 query={query} setQuery={setQuery} />
      {cats.length > 1 && (
        <CategoryRail cats={cats} active={cat} onSelect={setCat} />
      )}
      {cat === "All" && !query && featured && <FeaturedPost post={featured} />}
      <BlogGrid posts={filtered} />
      <NewsletterCard />
      <CTAV2 />
      <FooterV2 />
    </div>
  );
}
