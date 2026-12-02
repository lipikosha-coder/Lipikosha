"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { X, Lock, Check, ShoppingBag, BookOpen, Layers } from "lucide-react";

export function PeekInsideDrawer() {
  const router = useRouter();
  const { peekProduct, setPeekProduct, addToCart, isInCart, setDirectBuyProduct } = useCart();

  if (!peekProduct) return null;

  const inCart = isInCart(peekProduct.id);

  const handleDirectBuy = () => {
    setDirectBuyProduct(peekProduct);
    setPeekProduct(null);
    router.push("/checkout");
  };

  const handleAddToCart = () => {
    addToCart(peekProduct);
    setPeekProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setPeekProduct(null)}
        className="absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity animate-in fade-in"
      />

      {/* Slide-over panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l-2 border-[#1E1E1E] shadow-[-6px_0px_0px_#E56B55] flex flex-col animate-in slide-in-from-right duration-200">
          {/* Header */}
          <div className="p-6 bg-white border-b-2 border-[#1E1E1E] flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#1E1E1E]">
              <BookOpen className="w-5 h-5 text-[#2B84C7]" />
              <h3 className="font-cinzel text-xl font-bold text-[#1E1E1E]">
                Inside the PDF
              </h3>
            </div>
            <button
              onClick={() => setPeekProduct(null)}
              className="p-1.5 rounded-lg border-2 border-[#1E1E1E] hover:bg-[#FDF1EE] text-[#1E1E1E] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Title & Category with Cover Image */}
            <div className="flex gap-4 items-start">
              <div className="relative w-20 aspect-[3/4] rounded-lg overflow-hidden border-2 border-[#1E1E1E] shadow-[3px_3px_0px_#2B84C7] flex-shrink-0">
                <Image
                  src={peekProduct.coverImage}
                  alt={peekProduct.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-1.5 flex-1 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2B84C7] bg-[#EAF4FB] border border-[#1E1E1E] px-2.5 py-0.5 rounded-full inline-block">
                  {peekProduct.category}
                </span>
                <h2 className="font-heading text-lg font-bold text-[#1E1E1E] leading-snug">
                  {peekProduct.title}
                </h2>
                <p className="text-sm text-[#525252]">{peekProduct.hook}</p>
              </div>
            </div>

            {/* Spec Pills */}
            <div className="flex flex-wrap gap-2">
              {peekProduct.specPills.map((pill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-[#F8FAFC] border border-[#1E1E1E] rounded-md text-xs font-medium text-[#1E1E1E]"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Visual Table-of-Contents Drawer */}
            <div className="space-y-3 pt-3 border-t-2 border-dashed border-[#D4D4D4]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1E1E1E] flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#2B84C7]" />
                <span>Modules &amp; Table of Contents</span>
              </h4>

              <div className="space-y-3">
                {peekProduct.modules.map((mod, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white border-2 border-[#1E1E1E] shadow-[2px_2px_0px_#1E1E1E] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-sm font-bold text-[#1E1E1E]">
                        {mod.title}
                      </span>
                      <span className="text-[11px] font-bold text-[#E56B55] bg-[#FDF1EE] border border-[#1E1E1E] px-2 py-0.5 rounded-full flex-shrink-0">
                        {mod.itemCount}
                      </span>
                    </div>
                    <p className="text-sm text-[#525252] leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables Checklist */}
            <div className="space-y-2.5 pt-3 border-t-2 border-dashed border-[#D4D4D4]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1E1E1E]">
                Included Deliverables:
              </h4>
              <ul className="space-y-2">
                {peekProduct.deliverables.map((deliv, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#1E1E1E]">
                    <Check className="w-4 h-4 text-[#2B84C7] flex-shrink-0 mt-0.5" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="p-6 bg-white border-t-2 border-[#1E1E1E] space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="font-heading text-2xl font-extrabold text-[#1E1E1E] tabular-price">
                  ₹{peekProduct.price}
                </span>
                <span className="text-sm text-[#737373] line-through tabular-price ml-2">
                  ₹{peekProduct.mrp}
                </span>
              </div>
              <span className="text-xs font-bold text-[#E56B55] bg-[#FDF1EE] border border-[#1E1E1E] px-2.5 py-0.5 rounded-full">
                Instant PDF Unlock
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={handleDirectBuy}
                className="sketch-btn flex items-center justify-center gap-1.5 bg-[#2B84C7] hover:bg-[#1F6CA6] text-white text-sm font-semibold py-3 px-4"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Pay ₹{peekProduct.price}</span>
              </button>

              <button
                onClick={handleAddToCart}
                className="sketch-btn flex items-center justify-center gap-1.5 bg-white hover:bg-[#EAF4FB] text-[#1E1E1E] text-sm font-semibold py-3 px-4"
              >
                {inCart ? (
                  <>
                    <Check className="w-4 h-4 text-[#2B84C7]" />
                    <span>In Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>+ Cart</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
