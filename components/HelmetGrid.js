"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import HelmetCard from "./HelmetCard";
import { helmets, categories } from "@/data/helmets";
import { useEnquiry } from "@/contexts/EnquiryContext";

export default function HelmetGrid({
  limit,
  showFilters = true,
  showSort = false,
  initialCategory = "All",
  title = "The Catalog",
  eyebrow = "The Catalog",
  id = "catalog",
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sort, setSort] = useState("featured");
  const { openEnquiry } = useEnquiry();

  const filtered = useMemo(() => {
    let list = activeCategory === "All" ? helmets : helmets.filter((h) => h.category === activeCategory);

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return limit ? list.slice(0, limit) : list;
  }, [activeCategory, sort, limit]);

  return (
    <section id={id} className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-28">
      <div className="text-center mb-14">
        <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">{eyebrow}</p>
        <h2 className="font-display text-3xl md:text-4xl text-ink">{title}</h2>
      </div>

      {showFilters && (
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-line py-5 mb-14 relative">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] tracking-widest2 uppercase pb-1 border-b transition-colors ${
                activeCategory === cat
                  ? "border-accent text-accent"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}

          {showSort && (
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="md:absolute md:right-0 text-[11px] tracking-widest2 uppercase text-muted bg-transparent border-b border-transparent hover:text-ink focus-visible:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          )}
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
        {filtered.map((helmet) => (
          <HelmetCard key={helmet.id} helmet={helmet} onEnquire={openEnquiry} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted text-center py-16">No helmets in this category yet.</p>
      )}

      {limit && helmets.length > limit && (
        <div className="text-center mt-16">
          <Link
            href="/catalog"
            className="text-[11px] tracking-widest2 uppercase text-ink border-b border-ink pb-1 hover:text-muted hover:border-muted transition-colors"
          >
            View Full Catalog ({helmets.length} models)
          </Link>
        </div>
      )}
    </section>
  );
}
