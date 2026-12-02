"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Stepper } from "@/components/Stepper";
import { Trash2, ArrowRight, ShoppingBag, ShieldCheck, Zap } from "lucide-react";

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    removeFromCart,
    clearCart,
    subtotalMRP,
    totalPrice,
    totalSavings,
    setDirectBuyProduct,
  } = useCart();

  const handleProceedToPay = () => {
    setDirectBuyProduct(null);
    router.push("/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title */}
      <div className="text-center sm:text-left">
        <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#1E1E1E]">
          Your <span className="text-[#2B84C7]">Cart</span>
        </h1>
        <p className="text-sm text-[#525252] mt-1">
          Review your selected PDF bundles before entering secure checkout.
        </p>
      </div>

      {/* Stepper at Step 1 */}
      <Stepper currentStep={1} />

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b-2 border-dashed border-[#D4D4D4]">
              <span className="text-base font-bold text-[#1E1E1E]">
                Items in Cart ({cart.length})
              </span>
              <button
                onClick={clearCart}
                className="text-sm font-semibold text-[#E56B55] hover:underline transition-colors"
              >
                Clear all
              </button>
            </div>

            {cart.map((item) => (
              <div
                key={item.id}
                className="sketch-card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                {/* Thumbnail & Info */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="relative w-14 sm:w-16 aspect-[3/4] rounded-lg overflow-hidden border-2 border-[#1E1E1E] shadow-[2px_2px_0px_#2B84C7] flex-shrink-0">
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-1">
                    <Link
                      href={`/resources/${item.slug}`}
                      className="font-heading text-lg font-bold text-[#1E1E1E] hover:text-[#2B84C7] hover:underline decoration-dashed transition-colors leading-snug line-clamp-1"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-[#525252]">
                      PDF • {item.formats || item.fileSize}
                    </p>
                    <span className="inline-block text-xs font-mono text-[#1E1E1E] bg-[#EAF4FB] px-2 py-0.5 rounded border border-[#1E1E1E]">
                      {item.fileName}
                    </span>
                  </div>
                </div>

                {/* Price & Remove button */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 pt-2 sm:pt-0 border-t-2 sm:border-t-0 border-dashed border-[#D4D4D4]">
                  <div className="text-left sm:text-right">
                    <div className="font-heading text-xl font-bold text-[#2B84C7] tabular-price">
                      ₹{item.price}
                    </div>
                    <div className="text-xs text-[#737373] line-through tabular-price">
                      ₹{item.mrp}
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-[#E56B55] hover:underline flex items-center gap-1 font-semibold transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#2B84C7] hover:underline decoration-dashed transition-colors"
              >
                <span>← Continue exploring PaperPuff</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Order Summary Card */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="sketch-card p-6 sm:p-8 space-y-6">
              <h2 className="font-cinzel text-2xl font-bold text-[#1E1E1E] border-b-2 border-dashed border-[#D4D4D4] pb-4">
                Order Summary
              </h2>

              <div className="space-y-3 text-base">
                <div className="flex justify-between text-[#525252]">
                  <span>Subtotal</span>
                  <span className="tabular-price text-[#737373] line-through">
                    ₹{subtotalMRP}
                  </span>
                </div>

                <div className="flex justify-between text-[#E56B55] font-bold">
                  <span>You save</span>
                  <span className="tabular-price">-₹{totalSavings}</span>
                </div>

                <div className="pt-3 border-t-2 border-dashed border-[#D4D4D4] flex justify-between items-baseline">
                  <span className="font-heading text-lg font-bold text-[#1E1E1E]">
                    Total
                  </span>
                  <span className="font-heading text-3xl font-extrabold text-[#2B84C7] tabular-price">
                    ₹{totalPrice}
                  </span>
                </div>
              </div>

              {/* Proceed to Pay CTA */}
              <button
                onClick={handleProceedToPay}
                className="w-full sketch-btn flex items-center justify-center gap-2.5 bg-[#2B84C7] hover:bg-[#1F6CA6] text-white text-base font-semibold py-4 px-6"
              >
                <span>Proceed to Pay</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Notice line */}
              <p className="text-xs text-center text-[#525252] leading-relaxed">
                Instant PDF download after payment. No account needed.
              </p>

              {/* Mini trust points */}
              <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4] space-y-2 text-xs text-[#525252]">
                <div className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-[#E56B55]" />
                  <span>Supports GPay, PhonePe, Paytm, CRED, Cards &amp; BHIM</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2B84C7]" />
                  <span>Encrypted Razorpay signature verification</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="sketch-card p-12 sm:p-20 text-center max-w-2xl mx-auto space-y-6">
          <div className="w-20 h-20 rounded-full bg-[#EAF4FB] border-2 border-[#1E1E1E] shadow-[2px_2px_0px_#E56B55] flex items-center justify-center mx-auto text-[#2B84C7]">
            <ShoppingBag className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="font-cinzel text-2xl font-bold text-[#1E1E1E]">
              Your cart is empty
            </h2>
            <p className="text-base text-[#525252] max-w-md mx-auto">
              You haven&apos;t added any digital PDF bundles to your cart yet. Discover
              our master bundles, ChatGPT prompt collections, and marketing databases.
            </p>
          </div>

          <div>
            <Link
              href="/resources"
              className="sketch-btn inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#2B84C7] hover:bg-[#1F6CA6] text-white font-semibold text-base"
            >
              <span>Browse PaperPuff</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
