"use client";

import React from "react";
import { CATEGORIES, Category } from "@/lib/products";

interface CategoryFilterProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export function CategoryFilter({
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none py-1">
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 flex-shrink-0 border-2 border-[#141414] ${
              isActive
                ? "bg-[#141414] text-white shadow-[2px_2px_0px_#525252]"
                : "bg-white text-[#141414] hover:bg-[#F5F5F5] shadow-[2px_2px_0px_#141414]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
