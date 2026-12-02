"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, Category, CATEGORIES } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { Search, Sparkles, Filter } from "lucide-react";

function ResourcesContent() {
  const searchParams = useSearchParams();
  const spotlightItemId = searchParams.get("item");
  const initialCategoryParam = searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState<Category>(() => {
    if (initialCategoryParam && CATEGORIES.includes(initialCategoryParam as Category)) {
      return initialCategoryParam as Category;
    }
    return "All (12)";
  });

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (spotlightItemId) {
      const element = document.getElementById(`product-${spotlightItemId}`);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 150);
      }
    }
  }, [spotlightItemId]);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "All (12)" || product.category === activeCategory;

    const matchesSearch =
      searchQuery.trim() === "" ||
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.hook.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title & Intro */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#1E1E1E]">
              All <span className="text-[#2B84C7]">Resources</span>
            </h1>
            <p className="text-base text-[#525252] mt-1">
              Explore our curated collection of digital bundles, ChatGPT prompt libraries,
              marketing databases, and creator suites.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2B84C7]" />
            <input
              type="text"
              placeholder="Search bundles, files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border-2 border-[#1E1E1E] rounded-full shadow-[2px_2px_0px_#2B84C7] focus:outline-none focus:bg-[#EAF4FB]/30 transition-colors placeholder:text-[#737373]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#E56B55] hover:text-[#1E1E1E]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category filter pills */}
        <div className="pt-2">
          <CategoryFilter
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </div>
      </div>

      {/* Spotlight notice banner */}
      {spotlightItemId && (
        <div className="flex items-center gap-2 p-3 bg-[#FDF1EE] border-2 border-[#1E1E1E] rounded-xl text-sm text-[#1E1E1E] font-medium shadow-[2px_2px_0px_#E56B55] animate-in fade-in">
          <Sparkles className="w-4 h-4 text-[#E56B55] flex-shrink-0" />
          <span>
            Highlighting requested resource:{" "}
            <strong>{PRODUCTS.find((p) => p.id === spotlightItemId)?.title || spotlightItemId}</strong>
          </span>
        </div>
      )}

      {/* 3-column responsive product grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isSpotlighted={product.id === spotlightItemId}
            />
          ))}
        </div>
      ) : (
        <div className="sketch-card p-12 text-center space-y-4">
          <Filter className="w-10 h-10 text-[#2B84C7] mx-auto opacity-80" />
          <h3 className="font-heading text-xl font-bold text-[#1E1E1E]">
            No resources found
          </h3>
          <p className="text-sm text-[#525252] max-w-sm mx-auto">
            We couldn&apos;t find any assets matching your search &ldquo;{searchQuery}&rdquo; in {activeCategory}.
          </p>
          <button
            onClick={() => {
              setActiveCategory("All (12)");
              setSearchQuery("");
            }}
            className="sketch-btn px-5 py-2 bg-[#2B84C7] text-white text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Counter */}
      <div className="pt-8 pb-4 text-center border-t-2 border-dashed border-[#D4D4D4]">
        <p className="text-base font-medium text-[#525252]">
          Showing {filteredProducts.length} of {PRODUCTS.length} resources
        </p>
      </div>
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-[#525252]">
          Loading PaperPuff Resources...
        </div>
      }
    >
      <ResourcesContent />
    </Suspense>
  );
}
