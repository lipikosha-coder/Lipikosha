import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Zap, FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t-2 border-[#1E1E1E] mt-20">
      {/* Value Pillars Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b-2 border-dashed border-[#D4D4D4]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-[#1E1E1E]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF4FB] border-2 border-[#1E1E1E] shadow-[2px_2px_0px_#1E1E1E] flex items-center justify-center text-[#2B84C7] flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="font-heading font-bold text-[#1E1E1E]">Instant Direct PDF Delivery</p>
              <p className="text-sm text-[#525252]">No account creation or waiting required</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FDF1EE] border-2 border-[#1E1E1E] shadow-[2px_2px_0px_#1E1E1E] flex items-center justify-center text-[#E56B55] flex-shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="font-heading font-bold text-[#1E1E1E]">Frictionless Razorpay Checkout</p>
              <p className="text-sm text-[#525252]">Pay in seconds with GPay, PhonePe, Paytm or Cards</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF4FB] border-2 border-[#1E1E1E] shadow-[2px_2px_0px_#1E1E1E] flex items-center justify-center text-[#2B84C7] flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-heading font-bold text-[#1E1E1E]">100% Virus-Free &amp; Verified</p>
              <p className="text-sm text-[#525252]">Perpetual commercial &amp; personal license</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-base">
        {/* Left: Brand Logo & Copyright */}
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-9 rounded-lg overflow-hidden border-2 border-[#1E1E1E] bg-white p-0.5 flex-shrink-0 shadow-[2px_2px_0px_#2B84C7]">
            <Image
              src="/logo.jpg"
              alt="PaperPuff"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-[#525252]">
            <span className="font-cinzel font-bold">
              <span className="text-[#1E1E1E]">© Paper</span>
              <span className="text-[#2B84C7]">Puff</span>
            </span>
            {" · "}
            <span className="text-[#525252]">A little puff of knowledge.</span>
          </p>
        </div>

        {/* Right: Policy Links */}
        <div className="flex items-center gap-6 text-base text-[#525252]">
          <Link
            href="/policies?tab=terms"
            className="hover:text-[#2B84C7] hover:underline decoration-dashed transition-colors"
          >
            Terms
          </Link>
          <span className="text-[#E56B55] font-bold">•</span>
          <Link
            href="/policies?tab=refund"
            className="hover:text-[#2B84C7] hover:underline decoration-dashed transition-colors"
          >
            Refund Policy
          </Link>
          <span className="text-[#E56B55] font-bold">•</span>
          <Link
            href="/policies?tab=privacy"
            className="hover:text-[#2B84C7] hover:underline decoration-dashed transition-colors"
          >
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
