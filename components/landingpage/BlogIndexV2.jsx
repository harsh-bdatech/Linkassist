"use client";

import { useMemo, useState } from "react";
import { PageNav } from "./PageNav";
import {
  BLOG_POSTS,
  BlogHeroV2,
  CategoryRail,
  FeaturedPost,
  BlogGrid,
  NewsletterCard,
} from "./BlogSections";
import { CTAV2, FooterV2 } from "./SectionsD";

const FALLBACK_CATS = ["All", "Strategy", "Hooks", "Tactics", "Playbook", "AI", "Outreach"];

export default function BlogIndexV2({ posts = [], categories = [] }) {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const source = posts.length > 0 ? posts : BLOG_POSTS;
  const cats = categories.length > 0 ? ["All", ...categories] : FALLBACK_CATS;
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
      <PageNav active="blog" />
      <BlogHeroV2 query={query} setQuery={setQuery} />
      <CategoryRail cats={cats} active={cat} onSelect={setCat} />
      {cat === "All" && !query && featured && <FeaturedPost post={featured} />}
      <BlogGrid posts={filtered} />
      <NewsletterCard />
      <CTAV2 />
      <FooterV2 />
    </div>
  );
}
