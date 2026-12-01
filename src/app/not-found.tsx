import React from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
      <div className="w-20 h-20 rounded-full bg-white border-2 border-[#141414] shadow-[3px_3px_0px_#141414] flex items-center justify-center mx-auto text-[#141414]">
        <Compass className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <h1 className="font-cinzel text-3xl font-bold text-[#141414]">
          404 — Page Not Found
        </h1>
        <p className="text-base text-[#4A4A4A]">
          The sketchbook page or resource you are looking for has been moved or does not exist.
        </p>
      </div>

      <div>
        <Link
          href="/resources"
          className="sketch-btn inline-flex items-center gap-2 px-6 py-3 bg-[#141414] text-white text-sm font-semibold"
        >
          <span>Return to All Resources</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
