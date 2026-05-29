"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import type { Product, Category } from "@/types";

interface MenuClientProps {
  products: Product[];
  categories: Category[];
}

export function MenuClient({ products, categories }: MenuClientProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "all" ||
        p.category === activeCategory ||
        (activeCategory === "vegan" && p.tags.includes("Vegan")) ||
        (activeCategory === "seasonal" && p.dietaryTags.includes("Seasonal"));

      return matchesSearch && matchesCategory;
    });
  }, [products, search, activeCategory]);

  const grouped = useMemo(() => {
    const pastries = filtered.filter((p) => p.category === "pastries");
    const cakes = filtered.filter((p) => p.category === "cakes");
    const cookies = filtered.filter((p) => p.category === "cookies");
    return { pastries, cakes, cookies };
  }, [filtered]);

  const showGrouped = activeCategory === "all" && !search;

  return (
    <div className="max-content px-margin-mobile">
      {/* Search & Filters */}
      <section className="mb-8 md:mb-12">
        <div className="relative mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search our menu..."
            className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 py-3 px-10 rounded-lg text-on-surface font-body-md placeholder:text-on-surface-variant/50"
          />
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
            search
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-label-lg whitespace-nowrap flex items-center gap-1 transition-colors ${
                activeCategory === cat.id
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container text-on-surface-variant border border-outline-variant"
              }`}
            >
              {cat.icon && (
                <span className="material-symbols-outlined text-[18px]">{cat.icon}</span>
              )}
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-5xl text-on-surface-variant/40 mb-4 block">
            search_off
          </span>
          <p className="font-headline-sm text-on-surface-variant">No items found</p>
        </div>
      )}

      {showGrouped ? (
        <>
          {grouped.pastries.length > 0 && (
            <section className="mb-12">
              <div className="flex items-baseline justify-between mb-4">
                <h2 className="font-headline-md text-primary">Pastries</h2>
                <span className="font-label-lg text-on-surface-variant/60 uppercase tracking-widest text-[10px]">
                  Hand-Laminated
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {grouped.pastries.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}

          {grouped.cakes.length > 0 && (
            <section className="mb-12">
              <h2 className="font-headline-md text-primary mb-4">Signature Cakes</h2>
              <div className="flex flex-col gap-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {grouped.cakes
                    .filter((p) => !p.featured)
                    .map((p) => (
                      <ProductCard key={p.id} product={p} variant="compact" />
                    ))}
                </div>
                {grouped.cakes
                  .filter((p) => p.featured)
                  .map((p) => (
                    <ProductCard key={p.id} product={p} variant="horizontal" />
                  ))}
              </div>
            </section>
          )}

          {grouped.cookies.length > 0 && (
            <section className="mb-8">
              <h2 className="font-headline-md text-primary mb-4">Small Batch Cookies</h2>
              <div className="flex gap-6 overflow-x-auto hide-scrollbar snap-x pb-2">
                {grouped.cookies.map((p) => (
                  <ProductCard key={p.id} product={p} variant="compact" />
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
