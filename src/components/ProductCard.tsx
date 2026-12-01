"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import {
  Lock,
  Check,
  ShoppingBag,
  Sparkles,
  BookOpen,
} from "lucide-react";

interface ProductCardProps {
  product: Product;
  isSpotlighted?: boolean;
}

export function ProductCard({ product, isSpotlighted = false }: ProductCardProps) {
  const router = useRouter();
  const { addToCart, isInCart, setDirectBuyProduct, setPeekProduct } = useCart();
  const inCart = isInCart(product.id);

  // 3D Card / Book Tilt State
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rX = ((y - centerY) / centerY) * -7;
    const rY = ((x - centerX) / centerX) * 7;
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const handleDirectBuy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDirectBuyProduct(product);
    router.push("/checkout");
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handlePeekInside = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPeekProduct(product);
  };

  return (
    <div
      id={`product-${product.id}`}
      className={`group relative flex flex-col justify-between bg-white rounded-2xl border-2 border-[#141414] transition-all duration-200 overflow-hidden ${
        isSpotlighted
          ? "ring-2 ring-[#141414] spotlight-active"
          : "shadow-[3px_3px_0px_#141414] hover:shadow-[6px_6px_0px_#141414] hover:-translate-y-0.5"
      }`}
    >
      {/* Top Banner if Spotlighted */}
      {isSpotlighted && (
        <div className="bg-[#141414] text-white text-xs font-bold text-center py-1 tracking-wider uppercase flex items-center justify-center gap-1.5">
          <Sparkles className="w-3 h-3" /> Selected Spotlight Item
        </div>
      )}

      {/* Clickable Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Interactive 3D Book-Cover Preview Box */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full h-56 rounded-xl bg-[#FAFAFA] pencil-hatch border-2 border-[#141414] p-4 mb-4 flex items-center justify-center overflow-hidden cursor-pointer"
          onClick={() => router.push(`/resources/${product.slug}`)}
          style={{
            perspective: "800px",
          }}
        >
          {/* Subtle pencil dot grid */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#141414_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* 3D Book Cover in B&W monochrome */}
          <div
            className="relative w-36 h-48 aspect-[3/4] rounded-r-lg rounded-l-xs overflow-hidden border-2 border-[#141414] transition-transform duration-100 ease-out select-none flex-shrink-0"
            style={{
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`,
              boxShadow: "5px 8px 0px rgba(20, 20, 20, 0.85)",
            }}
          >
            <Image
              src={product.coverImage}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 144px, 144px"
              className="object-cover grayscale contrast-125"
              priority={product.isFeatured}
            />

            {/* Book Spine Pencil Accent */}
            <div className="absolute left-0 inset-y-0 w-2.5 bg-gradient-to-r from-[#141414] via-[#404040] to-[#141414] border-r border-black/40" />
          </div>

          {/* Badge top-left */}
          {product.badge && (
            <div className="absolute top-3 left-3 bg-white border-2 border-[#141414] text-[#141414] text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-[2px_2px_0px_#141414]">
              ★ {product.badge}
            </div>
          )}

          {/* Quick Peek Inside overlay button */}
          <button
            onClick={handlePeekInside}
            className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-white hover:bg-[#F5F5F5] text-[#141414] border-2 border-[#141414] text-xs font-semibold flex items-center gap-1 shadow-[2px_2px_0px_#141414] transition-all"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Peek Inside</span>
          </button>
        </div>

        {/* Category Header */}
        <p className="text-xs font-bold uppercase tracking-wider text-[#525252] mb-1">
          {product.category}
        </p>

        {/* Product Title */}
        <Link
          href={`/resources/${product.slug}`}
          className="font-heading text-lg font-bold text-[#141414] hover:underline decoration-dashed transition-colors leading-snug line-clamp-1 mb-1.5"
        >
          {product.title}
        </Link>

        {/* Short Hook */}
        <p className="text-sm text-[#4A4A4A] line-clamp-2 leading-relaxed mb-3">
          {product.hook}
        </p>

        {/* 3 Visual Spec Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.specPills.map((pill, idx) => (
            <span
              key={idx}
              className="text-xs font-medium text-[#141414] bg-[#F5F5F5] border border-[#141414] px-2 py-0.5 rounded-md"
            >
              {pill}
            </span>
          ))}
        </div>

        {/* Price & MRP Row */}
        <div className="mt-auto pt-3 border-t-2 border-dashed border-[#D4D4D4] flex items-baseline gap-2">
          <span className="font-heading text-2xl font-extrabold text-[#141414] tabular-price">
            ₹{product.price}
          </span>
          <span className="text-sm text-[#737373] line-through tabular-price">
            ₹{product.mrp}
          </span>
          <span className="text-xs font-bold text-[#141414] bg-[#F5F5F5] border border-[#141414] px-2 py-0.5 rounded-full ml-auto">
            {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF
          </span>
        </div>
      </div>

      {/* 3 CTAs */}
      <div className="px-5 pb-5 pt-1 space-y-2">
        <button
          onClick={handleDirectBuy}
          className="w-full sketch-btn flex items-center justify-center gap-1.5 bg-[#141414] hover:bg-[#2E2E2E] text-white text-sm font-semibold py-2.5 px-3"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Pay ₹{product.price} &amp; Download</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handlePeekInside}
            className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-white hover:bg-[#F5F5F5] text-[#141414] border-2 border-[#141414] text-xs font-semibold transition-all"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Peek Inside</span>
          </button>

          <button
            onClick={handleAddToCart}
            className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg border-2 text-xs font-semibold transition-all ${
              inCart
                ? "bg-[#141414] text-white border-[#141414]"
                : "bg-white hover:bg-[#F5F5F5] text-[#141414] border-[#141414]"
            }`}
          >
            {inCart ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>In Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>+ Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
