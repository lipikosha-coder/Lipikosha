"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Stepper } from "@/components/Stepper";
import {
  Lock,
  ShieldCheck,
  Loader2,
  Sparkles,
  CreditCard,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  QrCode,
} from "lucide-react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const router = useRouter();
  const {
    checkoutItems,
    subtotalMRP,
    totalPrice,
    totalSavings,
    completePayment,
    verifiedPayment,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedMethod, setSelectedMethod] = useState<
    "upi" | "gpay" | "phonepe" | "paytm" | "qr" | "cards"
  >("upi");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStatus, setProcessingStatus] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (checkoutItems.length === 0 && !isProcessing && !verifiedPayment) {
      router.replace("/resources");
    }
  }, [checkoutItems.length, isProcessing, verifiedPayment, router]);

  useEffect(() => {
    loadRazorpayScript();
  }, []);

  if (checkoutItems.length === 0 && !isProcessing && !verifiedPayment) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-sm text-[#525252]">
        Redirecting to PaperPuff...
      </div>
    );
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsProcessing(true);
    setProcessingStatus("Initializing secure checkout...");

    try {
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded || typeof window.Razorpay === "undefined") {
        throw new Error(
          "Could not load Razorpay payment gateway SDK. Please check your internet connection."
        );
      }

      setProcessingStatus("Generating order on Razorpay...");
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Math.round(totalPrice * 100),
          currency: "INR",
          productIds: checkoutItems.map((item) => item.id),
        }),
      });

      const orderData = await res.json();

      if (!res.ok || !orderData.success) {
        throw new Error(
          orderData.error || "Failed to initialize payment order with gateway"
        );
      }

      setProcessingStatus("Opening payment gateway...");

      const customBlocks: Record<string, any> = {
        preferred_upi: {
          name: "UPI Apps & Dynamic QR",
          instruments: [
            {
              method: "upi",
              apps:
                selectedMethod === "gpay"
                  ? ["google_pay", "phonepe", "paytm", "bhim"]
                  : selectedMethod === "phonepe"
                  ? ["phonepe", "google_pay", "paytm", "bhim"]
                  : selectedMethod === "paytm"
                  ? ["paytm", "phonepe", "google_pay", "bhim"]
                  : ["google_pay", "phonepe", "paytm", "bhim", "cred"],
              flows:
                selectedMethod === "qr"
                  ? ["qr", "intent", "collect"]
                  : ["intent", "qr", "collect"],
            },
          ],
        },
        cards: {
          name: "Debit & Credit Cards",
          instruments: [{ method: "card" }],
        },
        netbanking: {
          name: "NetBanking & Wallets",
          instruments: [{ method: "netbanking" }, { method: "wallet" }],
        },
      };

      const sequence =
        selectedMethod === "cards"
          ? ["block.cards", "block.preferred_upi", "block.netbanking"]
          : ["block.preferred_upi", "block.cards", "block.netbanking"];

      const displayConfig = {
        blocks: customBlocks,
        sequence: sequence,
        preferences: {
          show_default_blocks: true,
        },
      };

      const options = {
        key: orderData.key_id || orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "PaperPuff",
        description: "PaperPuff Digital Resource Package",
        image: "/logo.jpg",
        order_id: orderData.order_id || orderData.orderId,
        prefill: {
          name: customerName.trim() || undefined,
          email: customerEmail.trim() || undefined,
          contact: customerPhone.trim() || undefined,
          method: selectedMethod === "cards" ? "card" : "upi",
        },
        method: {
          upi: true,
          card: true,
          netbanking: true,
          wallet: true,
        },
        config: {
          display: displayConfig,
        },
        display: displayConfig,
        theme: {
          color: "#2B84C7",
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
            setProcessingStatus("");
          },
        },
        handler: async function (response: any) {
          setProcessingStatus("Verifying transaction credentials with bank...");

          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                order_id: response.razorpay_order_id,
                payment_id: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                productIds: checkoutItems.map((item) => item.id),
              }),
            });

            const verifyData = await verifyRes.json();

            if (!verifyRes.ok || !verifyData.success) {
              throw new Error(
                verifyData.error ||
                  "Payment signature verification failed. Please contact support."
              );
            }

            setProcessingStatus("Payment verified! Unlocking instant downloads...");

            setTimeout(() => {
              completePayment(
                "Razorpay",
                response.razorpay_payment_id,
                verifyData.unlockedFiles
              );
              router.push("/download");
            }, 600);
          } catch (vErr: any) {
            console.error("Payment verification failure:", vErr);
            setIsProcessing(false);
            setProcessingStatus("");
            setErrorMessage(
              vErr.message ||
                "Payment verification failed. If money was deducted, please contact support with your Payment ID."
            );
          }
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", function (resp: any) {
        console.error("Razorpay payment failed:", resp.error);
        setIsProcessing(false);
        setProcessingStatus("");
        setErrorMessage(
          resp.error?.description ||
            "Payment transaction was declined or failed. Please try another method."
        );
      });

      rzp.open();
    } catch (err: any) {
      console.error("Checkout initiation error:", err);
      setIsProcessing(false);
      setProcessingStatus("");
      setErrorMessage(
        err.message ||
          "Unable to start checkout. Please verify your internet connection or try again."
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Razorpay Standard Checkout SDK */}
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      {/* Page Heading */}
      <div className="text-center sm:text-left">
        <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#1E1E1E]">
          Pay <span className="text-[#2B84C7]">Securely</span>
        </h1>
        <p className="text-sm text-[#525252] mt-1">
          Instant digital delivery via Razorpay with UPI, QR, Cards, or NetBanking.
        </p>
      </div>

      {/* Stepper at Step 2 */}
      <Stepper currentStep={2} />

      {/* Error Notice Banner (using logo coral peach) */}
      {errorMessage && (
        <div className="bg-[#FDF1EE] border-2 border-[#1E1E1E] rounded-2xl p-4 flex items-start gap-3 shadow-[3px_3px_0px_#E56B55]">
          <AlertCircle className="w-5 h-5 text-[#E56B55] flex-shrink-0 mt-0.5" />
          <div className="text-sm text-[#1E1E1E] flex-1">
            <strong className="font-bold block text-[#E56B55] mb-0.5">
              Payment Error:
            </strong>
            {errorMessage}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Official Gateway Payment Form */}
        <div className="lg:col-span-7 space-y-6">
          <form
            onSubmit={handlePayment}
            className="sketch-card p-6 sm:p-8 space-y-6"
          >
            {/* Header Badge */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-[#D4D4D4] pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAF4FB] border border-[#1E1E1E] text-[#2B84C7] text-xs font-bold tracking-wider uppercase mb-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Official Razorpay Payment Gateway</span>
                </div>
                <h2 className="font-heading text-xl font-bold text-[#1E1E1E]">
                  Select Payment Method
                </h2>
                <p className="text-xs text-[#525252] mt-0.5">
                  UPI, Instant Dynamic QR, Debit/Credit Card, or NetBanking
                </p>
              </div>
              <span className="hidden sm:inline-block text-xs font-mono font-bold text-[#E56B55] bg-[#FDF1EE] px-2.5 py-1 rounded-md border border-[#1E1E1E]">
                RBI Compliant
              </span>
            </div>

            {/* Interactive Payment Method / UPI Apps Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-[#1E1E1E] uppercase tracking-wider">
                  Choose Payment Method / UPI App
                </label>
                <span className="text-xs text-[#525252] italic">
                  Tap to pre-select in gateway
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: "gpay", badge: "GPay", label: "Google Pay", sub: "UPI Instant", icon: null },
                  { id: "phonepe", badge: "Pe", label: "PhonePe", sub: "UPI Instant", icon: null },
                  { id: "paytm", badge: "Paytm", label: "Paytm", sub: "UPI Instant", icon: null },
                  { id: "qr", badge: "", label: "Scan QR Code", sub: "Any UPI App", icon: <QrCode className="w-4 h-4" /> },
                  { id: "upi", badge: "", label: "BHIM / CRED / ID", sub: "Enter UPI ID", icon: <Smartphone className="w-4 h-4" /> },
                  { id: "cards", badge: "", label: "Cards & NetBanking", sub: "Visa, MC, 50+ Banks", icon: <CreditCard className="w-4 h-4" /> },
                ].map((opt) => {
                  const isSelected = selectedMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedMethod(opt.id as any)}
                      className={`p-3 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                        isSelected
                          ? "border-[#1E1E1E] bg-[#2B84C7] text-white shadow-[2px_2px_0px_#1E1E1E]"
                          : "border-[#1E1E1E] bg-white text-[#1E1E1E] hover:bg-[#EAF4FB] shadow-[2px_2px_0px_#1E1E1E]"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 font-bold text-[10px] ${
                          isSelected
                            ? "bg-white text-[#2B84C7] border-[#1E1E1E]"
                            : "bg-[#EAF4FB] text-[#2B84C7] border-[#1E1E1E]"
                        }`}
                      >
                        {opt.icon || opt.badge}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold block truncate">
                          {opt.label}
                        </span>
                        <span
                          className={`text-[10px] ${
                            isSelected ? "text-[#EAF4FB]" : "text-[#525252]"
                          }`}
                        >
                          {opt.sub}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Customer Details (Optional) */}
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#1E1E1E] uppercase tracking-wider">
                    Full Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-2.5 bg-white border-2 border-[#1E1E1E] rounded-xl text-sm text-[#1E1E1E] placeholder-[#737373] focus:outline-none focus:bg-[#EAF4FB]/30 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#1E1E1E] uppercase tracking-wider">
                    Email for Invoice (Optional)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 bg-white border-2 border-[#1E1E1E] rounded-xl text-sm text-[#1E1E1E] placeholder-[#737373] focus:outline-none focus:bg-[#EAF4FB]/30 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#1E1E1E] uppercase tracking-wider">
                  Mobile Number (Optional)
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full px-4 py-2.5 bg-white border-2 border-[#1E1E1E] rounded-xl text-sm text-[#1E1E1E] placeholder-[#737373] focus:outline-none focus:bg-[#EAF4FB]/30 transition-colors"
                />
              </div>
            </div>

            {/* Official Razorpay Payment Trigger Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full sketch-btn flex items-center justify-center gap-2.5 bg-[#2B84C7] hover:bg-[#1F6CA6] disabled:bg-[#525252] text-white text-base sm:text-lg font-bold py-4 px-6 cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{processingStatus}</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    <span>
                      {selectedMethod === "gpay"
                        ? `Pay ₹${totalPrice} with Google Pay`
                        : selectedMethod === "phonepe"
                        ? `Pay ₹${totalPrice} with PhonePe`
                        : selectedMethod === "paytm"
                        ? `Pay ₹${totalPrice} with Paytm`
                        : selectedMethod === "qr"
                        ? `Pay ₹${totalPrice} via Dynamic QR`
                        : selectedMethod === "cards"
                        ? `Pay ₹${totalPrice} via Card / NetBanking`
                        : `Pay ₹${totalPrice} via UPI / Razorpay`}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Trust Footnote */}
            <div className="pt-2 border-t-2 border-dashed border-[#D4D4D4] flex flex-col sm:flex-row items-center justify-between text-xs text-[#525252] gap-2">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2B84C7]" />
                <span>256-bit SSL encrypted &bull; Zero storage of card/UPI credentials</span>
              </span>
              <span className="font-mono text-[11px] text-[#525252]">
                Immediate download unlock upon payment confirmation
              </span>
            </div>
          </form>
        </div>

        {/* Right Column: Order Summary Card */}
        <div className="lg:col-span-5 sticky top-28 space-y-6">
          <div className="sketch-card p-6 sm:p-8 space-y-6">
            <div className="border-b-2 border-dashed border-[#D4D4D4] pb-4 flex items-center justify-between">
              <h2 className="font-cinzel text-2xl font-bold text-[#1E1E1E]">
                Order Summary
              </h2>
              <span className="text-xs font-bold text-[#2B84C7] bg-[#EAF4FB] border border-[#1E1E1E] px-2.5 py-0.5 rounded-full">
                {checkoutItems.length} {checkoutItems.length === 1 ? "Item" : "Items"}
              </span>
            </div>

            {/* Item list */}
            <div className="divide-y-2 divide-dashed divide-[#D4D4D4] max-h-72 overflow-y-auto pr-1">
              {checkoutItems.map((item) => (
                <div key={item.id} className="py-3 flex items-center gap-3">
                  <div className="relative w-12 aspect-[3/4] rounded-lg overflow-hidden border-2 border-[#1E1E1E] flex-shrink-0 shadow-[2px_2px_0px_#2B84C7]">
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#1E1E1E] truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#525252]">
                      Verified PDF Resource
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold text-[#2B84C7]">
                      ₹{item.price}
                    </span>
                    <span className="text-xs text-[#737373] line-through block">
                      ₹{item.mrp}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="border-t-2 border-dashed border-[#D4D4D4] pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-[#525252]">
                <span>Total Catalog MRP</span>
                <span className="line-through font-mono">₹{subtotalMRP}</span>
              </div>

              {totalSavings > 0 && (
                <div className="flex justify-between text-[#E56B55] font-bold">
                  <span>PaperPuff Special Discount</span>
                  <span className="font-mono">-₹{totalSavings}</span>
                </div>
              )}

              <div className="flex justify-between text-[#525252]">
                <span>Delivery &amp; Tax</span>
                <span className="text-[#2B84C7] font-bold">₹0 (Instant Access)</span>
              </div>

              <div className="border-t-2 border-dashed border-[#D4D4D4] pt-3 flex justify-between items-baseline">
                <div>
                  <span className="font-heading font-bold text-lg text-[#1E1E1E] block">
                    Final Amount
                  </span>
                  <span className="text-xs text-[#525252]">
                    Inclusive of all taxes
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-3xl font-black text-[#2B84C7]">
                    ₹{totalPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Security Guarantee */}
            <div className="bg-[#EAF4FB] border-2 border-[#1E1E1E] rounded-xl p-3.5 flex items-center gap-3 text-xs text-[#1E1E1E]">
              <CheckCircle2 className="w-5 h-5 text-[#2B84C7] flex-shrink-0" />
              <span>
                100% Secure Transaction. Real-time bank confirmation with instant PDF delivery.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
