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
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 flex-shrink-0 border-2 border-[#1E1E1E] ${
              isActive
                ? "bg-[#2B84C7] text-white shadow-[2px_2px_0px_#1E1E1E]"
                : "bg-white text-[#1E1E1E] hover:bg-[#EAF4FB] shadow-[2px_2px_0px_#1E1E1E]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
