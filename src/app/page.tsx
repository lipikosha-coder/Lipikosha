"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { PRODUCTS, Category, getProductById } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { useCart } from "@/context/CartContext";
import {
  ArrowRight,
  Sparkles,
  Lock,
  BookOpen,
} from "lucide-react";

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const spotlightSlug = searchParams.get("item");
  const spotlightProduct = spotlightSlug ? getProductById(spotlightSlug) : null;

  const { setDirectBuyProduct, setPeekProduct } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<Category>("All (12)");

  const filteredProducts = PRODUCTS.filter((product) => {
    if (selectedCategory === "All (12)") return product.isFeatured;
    return product.category === selectedCategory;
  }).slice(0, 3);

  const scrollToHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("how-it-works");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSpotlightBuy = () => {
    if (!spotlightProduct) return;
    setDirectBuyProduct(spotlightProduct);
    router.push("/checkout");
  };

  return (
    <div className="space-y-14 sm:space-y-20 py-6 sm:py-10">
      {/* Ad-Landing Spotlight Mode (/?item=<slug>) */}
      {spotlightProduct && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sketch-card p-6 sm:p-10 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center gap-8 justify-between">
              <div className="flex flex-col sm:flex-row items-center gap-6 max-w-2xl">
                <div className="relative w-36 sm:w-44 aspect-[3/4] rounded-xl overflow-hidden border-2 border-[#1E1E1E] shadow-[4px_4px_0px_#2B84C7] flex-shrink-0">
                  <Image
                    src={spotlightProduct.coverImage}
                    alt={spotlightProduct.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute left-0 inset-y-0 w-2.5 bg-[#2B84C7] border-r border-black/30" />
                </div>
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FDF1EE] border-2 border-[#1E1E1E] rounded-full text-xs font-bold text-[#E56B55]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Spotlight Ad Access • 1-Click Unlock</span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1E1E1E] leading-tight">
                    {spotlightProduct.title}
                  </h2>
                  <p className="text-base text-[#525252] leading-relaxed">
                    {spotlightProduct.hook}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {spotlightProduct.specPills.map((pill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-[#EAF4FB] border border-[#1E1E1E] rounded-md text-xs font-medium text-[#1E1E1E]"
                      >
                        ✓ {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & CTA Action */}
              <div className="bg-white p-6 rounded-2xl border-2 border-[#1E1E1E] shadow-[3px_3px_0px_#E56B55] text-center min-w-[280px] space-y-4">
                <div>
                  <span className="font-heading text-4xl font-extrabold text-[#1E1E1E] tabular-price">
                    ₹{spotlightProduct.price}
                  </span>
                  <span className="text-base text-[#737373] line-through tabular-price ml-2">
                    ₹{spotlightProduct.mrp}
                  </span>
                  <p className="text-xs text-[#2B84C7] font-bold mt-1">
                    Instant PDF Unlock • Zero Login
                  </p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={handleSpotlightBuy}
                    className="w-full sketch-btn flex items-center justify-center gap-2 bg-[#2B84C7] hover:bg-[#1F6CA6] text-white text-sm font-semibold py-3.5 px-4"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Pay ₹{spotlightProduct.price} &amp; Unlock PDF</span>
                  </button>

                  <button
                    onClick={() => setPeekProduct(spotlightProduct)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-[#1E1E1E] hover:bg-[#EAF4FB] rounded-lg transition-colors border-2 border-transparent hover:border-[#1E1E1E]"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#2B84C7]" />
                    <span>Peek Inside the PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDF1EE] border-2 border-[#1E1E1E] text-[#1E1E1E] text-sm font-bold tracking-wide shadow-[2px_2px_0px_#E56B55]">
              <span className="text-[#E56B55]">✎</span>
              <span>Instant PDF Unlock • No Login</span>
            </div>

            {/* Headline */}
            <h1 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1E1E1E] tracking-tight leading-[1.15]">
              Pay Once. Unlock Your{" "}
              <span className="text-[#2B84C7] underline decoration-[#E56B55] decoration-wavy underline-offset-4">
                Digital
              </span>{" "}
              Sketchbook.
            </h1>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-[#525252] leading-relaxed max-w-2xl">
              Curated AI prompt vaults, 8,000+ cartoon videos, databases &amp; templates—delivered
              the second payment clears.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/resources"
                className="sketch-btn flex items-center justify-center gap-2 px-7 py-3.5 bg-[#2B84C7] hover:bg-[#1F6CA6] text-white font-semibold text-base group"
              >
                <span>Browse Library</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <button
                onClick={scrollToHowItWorks}
                className="sketch-btn flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FDF1EE] hover:bg-[#E56B55] text-[#1E1E1E] hover:text-white font-semibold text-base"
              >
                <span>How It Works</span>
              </button>
            </div>
          </div>

          {/* Right Column: PaperPuff Colored Pencil Mascot Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="sketch-card relative w-full max-w-sm aspect-square p-6 flex flex-col items-center justify-center text-center overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(#2B84C7_1px,transparent_1px)] [background-size:20px_20px] opacity-15" />

              <div className="relative z-10 w-full h-64 rounded-2xl bg-white border-2 border-dashed border-[#2B84C7] p-3 mb-3 group-hover:scale-[1.02] transition-transform duration-300">
                <div className="relative w-full h-full">
                  <Image
                    src="/logo.jpg"
                    alt="PaperPuff — A little puff of knowledge."
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              <div className="relative z-10 space-y-0.5">
                <p className="font-cinzel text-2xl font-bold">
                  <span className="text-[#1E1E1E]">Paper</span>
                  <span className="text-[#2B84C7]">Puff</span>
                </p>
                <p className="text-sm text-[#525252] font-medium tracking-wide border-b-2 border-[#E56B55] pb-0.5 inline-block">
                  A little puff of knowledge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Browse by category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b-2 border-dashed border-[#2B84C7] pb-4">
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#1E1E1E] mb-4">
            Browse Categories
          </h2>
          <CategoryFilter
            activeCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>
      </section>

      {/* 3. Featured bundles (3-card grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E56B55]">
              Hand-Picked Collections
            </span>
            <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#1E1E1E] mt-1">
              Featured Bundles
            </h2>
          </div>
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-base font-bold text-[#2B84C7] hover:text-[#1F6CA6] hover:underline decoration-dashed transition-colors"
          >
            <span>View all 12 resources</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. How It Works (3 Visual Steps) */}
      <section
        id="how-it-works"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8"
      >
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E56B55]">
            Zero Contact • Immediate Fulfillment
          </span>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#1E1E1E]">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="sketch-card p-6 space-y-3">
            <span className="font-cinzel text-3xl font-bold text-[#2B84C7] border-b-2 border-dashed border-[#E56B55] pb-1 inline-block">
              01
            </span>
            <h3 className="font-heading text-xl font-bold text-[#1E1E1E]">
              Pick a Bundle
            </h3>
            <p className="text-base text-[#525252] leading-relaxed">
              Choose from 12 curated PDF bundles starting at ₹49.
            </p>
          </div>

          {/* Step 2 */}
          <div className="sketch-card p-6 space-y-3">
            <span className="font-cinzel text-3xl font-bold text-[#E56B55] border-b-2 border-dashed border-[#2B84C7] pb-1 inline-block">
              02
            </span>
            <h3 className="font-heading text-xl font-bold text-[#1E1E1E]">
              Pay via Razorpay
            </h3>
            <p className="text-base text-[#525252] leading-relaxed">
              One-tap checkout via GPay, PhonePe, Paytm, QR, or Cards—no signup.
            </p>
          </div>

          {/* Step 3 */}
          <div className="sketch-card p-6 space-y-3">
            <span className="font-cinzel text-3xl font-bold text-[#2B84C7] border-b-2 border-dashed border-[#E56B55] pb-1 inline-block">
              03
            </span>
            <h3 className="font-heading text-xl font-bold text-[#1E1E1E]">
              Download Now
            </h3>
            <p className="text-base text-[#525252] leading-relaxed">
              Your PDF unlocks immediately on screen. Save it right away.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Bottom Bar for Spotlight mode on mobile */}
      {spotlightProduct && (
        <div className="fixed bottom-0 inset-x-0 z-40 p-3 bg-white border-t-2 border-[#1E1E1E] flex items-center justify-between sm:hidden shadow-lg animate-in slide-in-from-bottom duration-200">
          <div>
            <p className="font-bold text-xs text-[#1E1E1E] truncate max-w-[180px]">
              {spotlightProduct.title}
            </p>
            <p className="font-extrabold text-sm text-[#2B84C7]">
              ₹{spotlightProduct.price}
            </p>
          </div>
          <button
            onClick={handleSpotlightBuy}
            className="sketch-btn px-5 py-2.5 bg-[#2B84C7] text-white text-xs font-bold"
          >
            Pay ₹{spotlightProduct.price} &amp; Unlock PDF
          </button>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-[#525252]">Loading PaperPuff...</div>}>
      <HomeContent />
    </Suspense>
  );
}
