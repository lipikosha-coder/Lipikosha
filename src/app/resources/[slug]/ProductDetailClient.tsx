"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/ProductCard";
import {
  Lock,
  Check,
  ShoppingBag,
  ShieldCheck,
  FileText,
  ArrowRight,
  FolderOpen,
} from "lucide-react";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, isInCart, setDirectBuyProduct } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const inCart = isInCart(product.id);

  const handlePayAndDownload = () => {
    setDirectBuyProduct(product);
    router.push("/checkout");
  };

  const handleAddToCart = () => {
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2500);
  };

  return (
    <div className="space-y-16">
      {/* 2-Column Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Visual Preview + What's inside Checklist */}
        <div className="lg:col-span-7 space-y-8">
          {/* Main Visual Preview Box */}
          <div className="sketch-card relative w-full bg-[#EAF4FB]/40 pencil-hatch p-6 sm:p-8 flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#2B84C7_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />

            {/* Top row badges */}
            <div className="relative z-10 w-full flex items-center justify-between mb-6">
              {product.badge ? (
                <span className="bg-[#FDF1EE] border-2 border-[#1E1E1E] text-[#E56B55] text-xs font-bold px-3 py-1 rounded-full shadow-[2px_2px_0px_#1E1E1E]">
                  ★ {product.badge}
                </span>
              ) : (
                <div />
              )}
              <span className="bg-white border-2 border-[#1E1E1E] text-[#1E1E1E] text-xs font-mono px-2.5 py-1 rounded-md flex items-center gap-1">
                <span className="font-bold text-[#2B84C7]">PDF</span>
                <span>Document</span>
              </span>
            </div>

            {/* Cover Image in 3/4 aspect ratio */}
            <div className="relative z-10 w-48 sm:w-60 aspect-[3/4] rounded-xl overflow-hidden border-2 border-[#1E1E1E] shadow-[6px_8px_0px_#2B84C7] mb-6 flex-shrink-0">
              <Image
                src={product.coverImage}
                alt={product.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 640px) 192px, 240px"
              />
              <div className="absolute left-0 inset-y-0 w-3 bg-[#2B84C7] border-r border-black/30" />
            </div>

            {/* Bottom metadata strip */}
            <div className="relative z-10 w-full flex items-center justify-between text-xs text-[#525252] pt-4 border-t-2 border-dashed border-[#D4D4D4]">
              <span className="flex items-center gap-1.5 font-semibold text-[#1E1E1E]">
                <ShieldCheck className="w-4 h-4 text-[#2B84C7]" />
                <span>Verified Clean &amp; Instant Access</span>
              </span>
              <span className="font-mono text-[#1E1E1E] font-semibold">{product.fileName}</span>
            </div>
          </div>

          {/* What's inside Section */}
          <div className="sketch-card p-6 sm:p-8 space-y-6">
            <div className="border-b-2 border-dashed border-[#D4D4D4] pb-4 flex items-center justify-between">
              <h3 className="font-cinzel text-2xl font-bold text-[#1E1E1E]">
                What&apos;s inside
              </h3>
              <span className="text-xs font-bold text-[#2B84C7] bg-[#EAF4FB] border-2 border-[#1E1E1E] px-3 py-1 rounded-full">
                {product.deliverables.length} Deliverables
              </span>
            </div>

            {/* Checklist items */}
            <ul className="space-y-3.5">
              {product.deliverables.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-base text-[#1E1E1E]">
                  <div className="w-5 h-5 rounded-full bg-[#2B84C7] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="leading-relaxed font-medium">{item}</span>
                </li>
              ))}
            </ul>

            {/* PDF File Details */}
            <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#525252] mb-3 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5 text-[#2B84C7]" />
                Instant Download Deliverable
              </p>
              <div className="p-3 rounded-xl bg-[#EAF4FB]/60 border-2 border-[#1E1E1E] font-mono text-xs flex items-center justify-between">
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-4 h-4 text-[#2B84C7] flex-shrink-0" />
                  <span className="text-[#1E1E1E] font-semibold truncate">{product.fileName}</span>
                </div>
                <span className="text-[11px] font-bold text-white bg-[#2B84C7] px-2.5 py-0.5 rounded flex-shrink-0 ml-2">
                  Ready to Download
                </span>
              </div>
            </div>

            {/* Specifications Details */}
            <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 bg-[#F8FAFC] rounded-xl border-2 border-[#1E1E1E]">
                <span className="font-bold text-[#1E1E1E] block mb-1">Commercial License</span>
                <span className="text-[#525252]">{product.specs.license}</span>
              </div>
              <div className="p-3.5 bg-[#F8FAFC] rounded-xl border-2 border-[#1E1E1E]">
                <span className="font-bold text-[#1E1E1E] block mb-1">Compatibility</span>
                <span className="text-[#525252]">{product.specs.compatibility}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Purchase Panel */}
        <div className="lg:col-span-5 sticky top-28 space-y-6">
          <div className="sketch-card p-6 sm:p-8 space-y-6">
            {product.badge && (
              <div className="inline-block bg-[#FDF1EE] border-2 border-[#1E1E1E] text-[#E56B55] text-xs font-bold px-3 py-1 rounded-full">
                {product.badge}
              </div>
            )}

            <div>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1E1E1E] leading-tight">
                {product.title}
              </h1>
              <p className="text-xs font-semibold text-[#2B84C7] mt-2 tracking-wide">
                {product.category} · PDF • {product.formats || product.fileName}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {product.specPills?.map((pill, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 bg-[#F8FAFC] border border-[#1E1E1E] rounded-md text-xs font-medium text-[#1E1E1E]"
                >
                  {pill}
                </span>
              ))}
            </div>

            <p className="text-base text-[#525252] leading-relaxed">
              {product.description || product.hook}
            </p>

            {/* Pricing Section */}
            <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4]">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-4xl font-extrabold text-[#1E1E1E] tabular-price">
                  ₹{product.price}
                </span>
                <span className="text-lg text-[#737373] line-through tabular-price">
                  ₹{product.mrp}
                </span>
                <span className="text-xs font-bold text-[#E56B55] bg-[#FDF1EE] border border-[#1E1E1E] px-2.5 py-0.5 rounded-full">
                  Save ₹{product.mrp - product.price} (
                  {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF)
                </span>
              </div>
              <p className="text-xs text-[#525252] mt-1">
                Inclusive of all taxes. One-time payment, perpetual usage.
              </p>
            </div>

            {/* Primary & Secondary Action CTAs */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handlePayAndDownload}
                className="w-full sketch-btn flex items-center justify-center gap-2.5 bg-[#2B84C7] hover:bg-[#1F6CA6] text-white text-base font-semibold py-4 px-6"
              >
                <Lock className="w-5 h-5" />
                <span>Pay ₹{product.price} &amp; Download</span>
              </button>

              <button
                onClick={handleAddToCart}
                className={`w-full sketch-btn flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold ${
                  inCart || justAdded
                    ? "bg-[#E56B55] text-white"
                    : "bg-white hover:bg-[#FDF1EE] text-[#1E1E1E]"
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart!</span>
                  </>
                ) : inCart ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Already in Cart (View Cart)</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#E56B55]" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-2 text-center">
              <p className="text-xs font-semibold text-[#1E1E1E] flex items-center justify-center gap-2">
                <span>Instant PDF download</span>
                <span className="text-[#E56B55]">•</span>
                <span>Secure Razorpay payment</span>
              </p>
            </div>

            <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4] space-y-2 text-sm text-[#525252]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#2B84C7]" />
                <span>Direct browser PDF download immediately upon payment</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#2B84C7]" />
                <span>No account required • Ephemeral zero-friction checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#2B84C7]" />
                <span>Works on all UPI apps (GPay, PhonePe, Paytm, CRED)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More from PaperPuff */}
      <section className="pt-12 border-t-2 border-dashed border-[#D4D4D4] space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#1E1E1E]">
            More from PaperPuff
          </h2>
          <Link
            href="/resources"
            className="text-sm font-bold text-[#2B84C7] hover:underline decoration-dashed flex items-center gap-1 transition-colors"
          >
            <span>View all 12 resources</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
