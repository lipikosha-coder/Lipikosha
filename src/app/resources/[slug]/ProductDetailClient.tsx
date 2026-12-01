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
          <div className="sketch-card relative w-full pencil-hatch p-6 sm:p-8 flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#141414_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />

            {/* Top row badges */}
            <div className="relative z-10 w-full flex items-center justify-between mb-6">
              {product.badge ? (
                <span className="bg-white border-2 border-[#141414] text-[#141414] text-xs font-bold px-3 py-1 rounded-full shadow-[2px_2px_0px_#141414]">
                  ★ {product.badge}
                </span>
              ) : (
                <div />
              )}
              <span className="bg-white border-2 border-[#141414] text-[#141414] text-xs font-mono px-2.5 py-1 rounded-md flex items-center gap-1">
                <span className="font-bold">PDF</span>
                <span>Document</span>
              </span>
            </div>

            {/* Cover Image in 3/4 aspect ratio */}
            <div className="relative z-10 w-48 sm:w-60 aspect-[3/4] rounded-xl overflow-hidden border-2 border-[#141414] shadow-[6px_8px_0px_#141414] mb-6 flex-shrink-0">
              <Image
                src={product.coverImage}
                alt={product.title}
                fill
                priority
                className="object-cover grayscale contrast-125"
                sizes="(max-width: 640px) 192px, 240px"
              />
              <div className="absolute left-0 inset-y-0 w-3 bg-[#141414] border-r border-black/40" />
            </div>

            {/* Bottom metadata strip */}
            <div className="relative z-10 w-full flex items-center justify-between text-xs text-[#4A4A4A] pt-4 border-t-2 border-dashed border-[#D4D4D4]">
              <span className="flex items-center gap-1.5 font-semibold text-[#141414]">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Clean &amp; Instant Access</span>
              </span>
              <span className="font-mono text-[#141414] font-semibold">{product.fileName}</span>
            </div>
          </div>

          {/* What's inside Section */}
          <div className="sketch-card p-6 sm:p-8 space-y-6">
            <div className="border-b-2 border-dashed border-[#D4D4D4] pb-4 flex items-center justify-between">
              <h3 className="font-cinzel text-2xl font-bold text-[#141414]">
                What&apos;s inside
              </h3>
              <span className="text-xs font-bold text-[#141414] bg-[#F5F5F5] border-2 border-[#141414] px-3 py-1 rounded-full">
                {product.deliverables.length} Deliverables
              </span>
            </div>

            {/* Checklist items */}
            <ul className="space-y-3.5">
              {product.deliverables.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-base text-[#141414]">
                  <div className="w-5 h-5 rounded-full bg-[#141414] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="leading-relaxed font-medium">{item}</span>
                </li>
              ))}
            </ul>

            {/* PDF File Details */}
            <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#525252] mb-3 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5 text-[#141414]" />
                Instant Download Deliverable
              </p>
              <div className="p-3 rounded-xl bg-[#F5F5F5] border-2 border-[#141414] font-mono text-xs flex items-center justify-between">
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-4 h-4 text-[#141414] flex-shrink-0" />
                  <span className="text-[#141414] font-semibold truncate">{product.fileName}</span>
                </div>
                <span className="text-[11px] font-bold text-white bg-[#141414] px-2.5 py-0.5 rounded flex-shrink-0 ml-2">
                  Ready to Download
                </span>
              </div>
            </div>

            {/* Specifications Details */}
            <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 bg-[#FAFAFA] rounded-xl border-2 border-[#141414]">
                <span className="font-bold text-[#141414] block mb-1">Commercial License</span>
                <span className="text-[#4A4A4A]">{product.specs.license}</span>
              </div>
              <div className="p-3.5 bg-[#FAFAFA] rounded-xl border-2 border-[#141414]">
                <span className="font-bold text-[#141414] block mb-1">Compatibility</span>
                <span className="text-[#4A4A4A]">{product.specs.compatibility}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Purchase Panel */}
        <div className="lg:col-span-5 sticky top-28 space-y-6">
          <div className="sketch-card p-6 sm:p-8 space-y-6">
            {product.badge && (
              <div className="inline-block bg-[#F5F5F5] border-2 border-[#141414] text-[#141414] text-xs font-bold px-3 py-1 rounded-full">
                {product.badge}
              </div>
            )}

            <div>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#141414] leading-tight">
                {product.title}
              </h1>
              <p className="text-xs font-semibold text-[#525252] mt-2 tracking-wide">
                {product.category} · PDF • {product.formats || product.fileName}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {product.specPills?.map((pill, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 bg-[#F5F5F5] border border-[#141414] rounded-md text-xs font-medium text-[#141414]"
                >
                  {pill}
                </span>
              ))}
            </div>

            <p className="text-base text-[#4A4A4A] leading-relaxed">
              {product.description || product.hook}
            </p>

            {/* Pricing Section */}
            <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4]">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-4xl font-extrabold text-[#141414] tabular-price">
                  ₹{product.price}
                </span>
                <span className="text-lg text-[#737373] line-through tabular-price">
                  ₹{product.mrp}
                </span>
                <span className="text-xs font-bold text-[#141414] bg-[#F5F5F5] border border-[#141414] px-2.5 py-0.5 rounded-full">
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
                className="w-full sketch-btn flex items-center justify-center gap-2.5 bg-[#141414] hover:bg-[#2E2E2E] text-white text-base font-semibold py-4 px-6"
              >
                <Lock className="w-5 h-5" />
                <span>Pay ₹{product.price} &amp; Download</span>
              </button>

              <button
                onClick={handleAddToCart}
                className={`w-full sketch-btn flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold ${
                  inCart || justAdded
                    ? "bg-[#141414] text-white"
                    : "bg-white hover:bg-[#F5F5F5] text-[#141414]"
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
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-2 text-center">
              <p className="text-xs font-semibold text-[#141414] flex items-center justify-center gap-2">
                <span>Instant PDF download</span>
                <span>•</span>
                <span>Secure Razorpay payment</span>
              </p>
            </div>

            <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4] space-y-2 text-sm text-[#4A4A4A]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#141414]" />
                <span>Direct browser PDF download immediately upon payment</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#141414]" />
                <span>No account required • Ephemeral zero-friction checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#141414]" />
                <span>Works on all UPI apps (GPay, PhonePe, Paytm, CRED)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More from PaperPuff */}
      <section className="pt-12 border-t-2 border-dashed border-[#D4D4D4] space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#141414]">
            More from PaperPuff
          </h2>
          <Link
            href="/resources"
            className="text-sm font-bold text-[#141414] hover:underline decoration-dashed flex items-center gap-1 transition-colors"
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
