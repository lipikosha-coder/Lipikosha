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

// Dynamic script loader for Razorpay checkout.js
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

  // --- Strict Official Razorpay Gateway Handler ---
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
          color: "#141414",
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
        <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#141414]">
          Pay Securely
        </h1>
        <p className="text-sm text-[#4A4A4A] mt-1">
          Instant digital delivery via Razorpay with UPI, QR, Cards, or NetBanking.
        </p>
      </div>

      {/* Stepper at Step 2 */}
      <Stepper currentStep={2} />

      {/* Error Notice Banner (strict B&W) */}
      {errorMessage && (
        <div className="bg-[#F5F5F5] border-2 border-[#141414] rounded-2xl p-4 flex items-start gap-3 shadow-[3px_3px_0px_#141414]">
          <AlertCircle className="w-5 h-5 text-[#141414] flex-shrink-0 mt-0.5" />
          <div className="text-sm text-[#141414] flex-1">
            <strong className="font-bold block mb-0.5">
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
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5F5F5] border border-[#141414] text-[#141414] text-xs font-bold tracking-wider uppercase mb-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Official Razorpay Payment Gateway</span>
                </div>
                <h2 className="font-heading text-xl font-bold text-[#141414]">
                  Select Payment Method
                </h2>
                <p className="text-xs text-[#525252] mt-0.5">
                  UPI, Instant Dynamic QR, Debit/Credit Card, or NetBanking
                </p>
              </div>
              <span className="hidden sm:inline-block text-xs font-mono font-bold text-[#141414] bg-[#F5F5F5] px-2.5 py-1 rounded-md border border-[#141414]">
                RBI Compliant
              </span>
            </div>

            {/* Interactive Payment Method / UPI Apps Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-[#141414] uppercase tracking-wider">
                  Choose Payment Method / UPI App
                </label>
                <span className="text-xs text-[#525252] italic">
                  Tap to pre-select in gateway
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {/* 1. Google Pay */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod("gpay")}
                  className={`p-3 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                    selectedMethod === "gpay"
                      ? "border-[#141414] bg-[#141414] text-white shadow-[2px_2px_0px_#525252]"
                      : "border-[#141414] bg-white text-[#141414] hover:bg-[#F5F5F5] shadow-[2px_2px_0px_#141414]"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 font-bold text-xs ${
                      selectedMethod === "gpay"
                        ? "bg-white text-[#141414] border-white"
                        : "bg-[#F5F5F5] text-[#141414] border-[#141414]"
                    }`}
                  >
                    GPay
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate">
                      Google Pay
                    </span>
                    <span
                      className={`text-[10px] ${
                        selectedMethod === "gpay" ? "text-[#D4D4D4]" : "text-[#525252]"
                      }`}
                    >
                      UPI Instant
                    </span>
                  </div>
                </button>

                {/* 2. PhonePe */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod("phonepe")}
                  className={`p-3 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                    selectedMethod === "phonepe"
                      ? "border-[#141414] bg-[#141414] text-white shadow-[2px_2px_0px_#525252]"
                      : "border-[#141414] bg-white text-[#141414] hover:bg-[#F5F5F5] shadow-[2px_2px_0px_#141414]"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 font-bold text-[10px] ${
                      selectedMethod === "phonepe"
                        ? "bg-white text-[#141414] border-white"
                        : "bg-[#F5F5F5] text-[#141414] border-[#141414]"
                    }`}
                  >
                    Pe
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate">
                      PhonePe
                    </span>
                    <span
                      className={`text-[10px] ${
                        selectedMethod === "phonepe" ? "text-[#D4D4D4]" : "text-[#525252]"
                      }`}
                    >
                      UPI Instant
                    </span>
                  </div>
                </button>

                {/* 3. Paytm */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod("paytm")}
                  className={`p-3 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                    selectedMethod === "paytm"
                      ? "border-[#141414] bg-[#141414] text-white shadow-[2px_2px_0px_#525252]"
                      : "border-[#141414] bg-white text-[#141414] hover:bg-[#F5F5F5] shadow-[2px_2px_0px_#141414]"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 font-bold text-[10px] ${
                      selectedMethod === "paytm"
                        ? "bg-white text-[#141414] border-white"
                        : "bg-[#F5F5F5] text-[#141414] border-[#141414]"
                    }`}
                  >
                    Paytm
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate">
                      Paytm
                    </span>
                    <span
                      className={`text-[10px] ${
                        selectedMethod === "paytm" ? "text-[#D4D4D4]" : "text-[#525252]"
                      }`}
                    >
                      UPI Instant
                    </span>
                  </div>
                </button>

                {/* 4. Instant Dynamic QR */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod("qr")}
                  className={`p-3 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                    selectedMethod === "qr"
                      ? "border-[#141414] bg-[#141414] text-white shadow-[2px_2px_0px_#525252]"
                      : "border-[#141414] bg-white text-[#141414] hover:bg-[#F5F5F5] shadow-[2px_2px_0px_#141414]"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${
                      selectedMethod === "qr"
                        ? "bg-white text-[#141414] border-white"
                        : "bg-[#F5F5F5] text-[#141414] border-[#141414]"
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate">
                      Scan QR Code
                    </span>
                    <span
                      className={`text-[10px] ${
                        selectedMethod === "qr" ? "text-[#D4D4D4]" : "text-[#525252]"
                      }`}
                    >
                      Any UPI App
                    </span>
                  </div>
                </button>

                {/* 5. All UPI Apps / BHIM / CRED */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod("upi")}
                  className={`p-3 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                    selectedMethod === "upi"
                      ? "border-[#141414] bg-[#141414] text-white shadow-[2px_2px_0px_#525252]"
                      : "border-[#141414] bg-white text-[#141414] hover:bg-[#F5F5F5] shadow-[2px_2px_0px_#141414]"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${
                      selectedMethod === "upi"
                        ? "bg-white text-[#141414] border-white"
                        : "bg-[#F5F5F5] text-[#141414] border-[#141414]"
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate">
                      BHIM / CRED / ID
                    </span>
                    <span
                      className={`text-[10px] ${
                        selectedMethod === "upi" ? "text-[#D4D4D4]" : "text-[#525252]"
                      }`}
                    >
                      Enter UPI ID
                    </span>
                  </div>
                </button>

                {/* 6. Cards & NetBanking */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod("cards")}
                  className={`p-3 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                    selectedMethod === "cards"
                      ? "border-[#141414] bg-[#141414] text-white shadow-[2px_2px_0px_#525252]"
                      : "border-[#141414] bg-white text-[#141414] hover:bg-[#F5F5F5] shadow-[2px_2px_0px_#141414]"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${
                      selectedMethod === "cards"
                        ? "bg-white text-[#141414] border-white"
                        : "bg-[#F5F5F5] text-[#141414] border-[#141414]"
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate">
                      Cards &amp; NetBanking
                    </span>
                    <span
                      className={`text-[10px] ${
                        selectedMethod === "cards" ? "text-[#D4D4D4]" : "text-[#525252]"
                      }`}
                    >
                      Visa, MC, 50+ Banks
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Customer Details (Optional) */}
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#141414] uppercase tracking-wider">
                    Full Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-2.5 bg-white border-2 border-[#141414] rounded-xl text-sm text-[#141414] placeholder-[#737373] focus:outline-none focus:bg-[#FAFAFA] transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#141414] uppercase tracking-wider">
                    Email for Invoice (Optional)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 bg-white border-2 border-[#141414] rounded-xl text-sm text-[#141414] placeholder-[#737373] focus:outline-none focus:bg-[#FAFAFA] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#141414] uppercase tracking-wider">
                  Mobile Number (Optional)
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full px-4 py-2.5 bg-white border-2 border-[#141414] rounded-xl text-sm text-[#141414] placeholder-[#737373] focus:outline-none focus:bg-[#FAFAFA] transition-colors"
                />
              </div>
            </div>

            {/* Official Razorpay Payment Trigger Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full sketch-btn flex items-center justify-center gap-2.5 bg-[#141414] hover:bg-[#2E2E2E] disabled:bg-[#525252] text-white text-base sm:text-lg font-bold py-4 px-6 cursor-pointer"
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
                <ShieldCheck className="w-4 h-4 text-[#141414]" />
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
              <h2 className="font-cinzel text-2xl font-bold text-[#141414]">
                Order Summary
              </h2>
              <span className="text-xs font-bold text-[#141414] bg-[#F5F5F5] border border-[#141414] px-2.5 py-0.5 rounded-full">
                {checkoutItems.length} {checkoutItems.length === 1 ? "Item" : "Items"}
              </span>
            </div>

            {/* Item list */}
            <div className="divide-y-2 divide-dashed divide-[#D4D4D4] max-h-72 overflow-y-auto pr-1">
              {checkoutItems.map((item) => (
                <div key={item.id} className="py-3 flex items-center gap-3">
                  <div className="relative w-12 aspect-[3/4] rounded-lg overflow-hidden border-2 border-[#141414] flex-shrink-0 shadow-[2px_2px_0px_#141414]">
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      className="object-cover grayscale contrast-125"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#141414] truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#525252]">
                      Verified PDF Resource
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold text-[#141414]">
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
                <div className="flex justify-between text-[#141414] font-bold">
                  <span>PaperPuff Special Discount</span>
                  <span className="font-mono">-₹{totalSavings}</span>
                </div>
              )}

              <div className="flex justify-between text-[#525252]">
                <span>Delivery &amp; Tax</span>
                <span className="text-[#141414] font-bold">₹0 (Instant Access)</span>
              </div>

              <div className="border-t-2 border-dashed border-[#D4D4D4] pt-3 flex justify-between items-baseline">
                <div>
                  <span className="font-heading font-bold text-lg text-[#141414] block">
                    Final Amount
                  </span>
                  <span className="text-xs text-[#525252]">
                    Inclusive of all taxes
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-3xl font-black text-[#141414]">
                    ₹{totalPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Security Guarantee */}
            <div className="bg-[#F5F5F5] border-2 border-[#141414] rounded-xl p-3.5 flex items-center gap-3 text-xs text-[#141414]">
              <CheckCircle2 className="w-5 h-5 text-[#141414] flex-shrink-0" />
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
