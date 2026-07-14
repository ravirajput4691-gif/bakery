"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

interface ProductFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: string;
  onCategoryChange: (value: string) => void;
  sortOption: SortOption;
  onSortChange: (value: SortOption) => void;
  resultCount: number;
}

export function ProductFilter({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  sortOption,
  onSortChange,
  resultCount,
}: ProductFilterProps) {
  return (
    <div className="mb-8 space-y-5">
      <div className="flex flex-col md:flex-row gap-3 md:items-center">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-choc-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products…"
            aria-label="Search products"
            className="w-full rounded-full border border-beige-dark bg-warm-white pl-11 pr-4 py-3 text-choc-900 placeholder:text-choc-500/70 focus:outline-none focus:border-choc-600 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-choc-600" aria-hidden="true" />
          <label htmlFor="sort-select" className="sr-only">
            Sort products
          </label>
          <select
            id="sort-select"
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="rounded-full border border-beige-dark bg-warm-white px-4 py-3 text-sm text-choc-900 focus:outline-none focus:border-choc-600 transition-colors cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        <button
          type="button"
          onClick={() => onCategoryChange("all")}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition-colors border",
            activeCategory === "all"
              ? "bg-choc-800 text-warm-white border-choc-800"
              : "bg-warm-white text-choc-700 border-beige-dark hover:border-choc-500"
          )}
          aria-pressed={activeCategory === "all"}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => onCategoryChange(cat.slug)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors border",
              activeCategory === cat.slug
                ? "bg-choc-800 text-warm-white border-choc-800"
                : "bg-warm-white text-choc-700 border-beige-dark hover:border-choc-500"
            )}
            aria-pressed={activeCategory === cat.slug}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <p className="text-sm text-choc-600" aria-live="polite">
        {resultCount} {resultCount === 1 ? "product" : "products"} found
      </p>
    </div>
  );
}
