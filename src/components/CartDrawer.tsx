"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { X, Trash2, ArrowRight, ShoppingBag, Zap } from "lucide-react";

export function CartDrawer() {
  const router = useRouter();
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cart,
    removeFromCart,
    subtotalMRP,
    totalPrice,
    totalSavings,
    availableAddons,
    addToCart,
    setDirectBuyProduct,
  } = useCart();

  if (!isCartDrawerOpen) return null;

  const handleCheckout = () => {
    setDirectBuyProduct(null);
    setIsCartDrawerOpen(false);
    router.push("/checkout");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity animate-in fade-in"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l-2 border-[#1E1E1E] shadow-[-6px_0px_0px_#2B84C7] flex flex-col animate-in slide-in-from-right duration-200">
          {/* Header */}
          <div className="p-5 bg-white border-b-2 border-[#1E1E1E] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#2B84C7]" />
              <h3 className="font-cinzel text-xl font-bold text-[#1E1E1E]">
                Your Sketchbook Cart ({cart.length})
              </h3>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-1.5 rounded-lg border-2 border-[#1E1E1E] hover:bg-[#FDF1EE] text-[#1E1E1E] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length > 0 ? (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-white border-2 border-[#1E1E1E] flex items-center justify-between gap-3 shadow-[2px_2px_0px_#1E1E1E]"
                  >
                    <div className="relative w-12 aspect-[3/4] rounded-md overflow-hidden border-2 border-[#1E1E1E] flex-shrink-0">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="truncate flex-1">
                      <h4 className="font-heading text-sm font-bold text-[#1E1E1E] truncate">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#525252] truncate font-mono">
                        {item.fileName}
                      </p>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="font-heading font-extrabold text-sm text-[#2B84C7] tabular-price">
                          ₹{item.price}
                        </span>
                        <span className="text-xs text-[#737373] line-through tabular-price">
                          ₹{item.mrp}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 text-[#E56B55] hover:bg-[#FDF1EE] border border-transparent hover:border-[#E56B55] rounded-md transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center space-y-3">
                <ShoppingBag className="w-10 h-10 text-[#2B84C7] mx-auto opacity-80" />
                <p className="font-heading text-base font-bold text-[#1E1E1E]">
                  Your cart is empty
                </p>
                <p className="text-sm text-[#525252] max-w-xs mx-auto">
                  Add instant-download PDF bundles to unlock secure checkout.
                </p>
              </div>
            )}

            {/* Instant 1-Click Add-on Chips */}
            {availableAddons.length > 0 && (
              <div className="pt-4 border-t-2 border-dashed border-[#D4D4D4] space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#E56B55]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E1E1E]">
                    1-Click Bundle Add-Ons
                  </span>
                </div>
                <div className="space-y-2">
                  {availableAddons.map((addon) => (
                    <button
                      key={addon.id}
                      onClick={() => addToCart(addon)}
                      className="w-full text-left p-2.5 rounded-xl bg-white border-2 border-[#1E1E1E] hover:bg-[#EAF4FB] flex items-center justify-between text-sm transition-all group shadow-[2px_2px_0px_#1E1E1E]"
                    >
                      <div className="truncate pr-2">
                        <p className="font-bold text-[#1E1E1E] truncate">
                          + {addon.title}
                        </p>
                        <p className="text-xs text-[#525252]">{addon.hook}</p>
                      </div>
                      <span className="font-bold text-[#2B84C7] bg-[#EAF4FB] px-2.5 py-1 rounded-md border border-[#1E1E1E] flex-shrink-0">
                        +₹{addon.price}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer with Live Savings Calculator */}
          {cart.length > 0 && (
            <div className="p-5 bg-white border-t-2 border-[#1E1E1E] space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#525252]">
                  <span>Subtotal</span>
                  <span className="tabular-price line-through text-[#737373]">
                    ₹{subtotalMRP}
                  </span>
                </div>
                <div className="flex justify-between text-[#E56B55] font-bold">
                  <span>You save</span>
                  <span className="tabular-price">-₹{totalSavings}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#1E1E1E] pt-2 border-t-2 border-dashed border-[#D4D4D4]">
                  <span>Total</span>
                  <span className="font-extrabold text-2xl text-[#2B84C7] tabular-price">
                    ₹{totalPrice}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full sketch-btn flex items-center justify-center gap-2 bg-[#2B84C7] hover:bg-[#1F6CA6] text-white text-base font-semibold py-3.5 px-4"
              >
                <span>Proceed to Pay</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-xs text-center text-[#525252]">
                Instant PDF unlock. Zero account needed.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
