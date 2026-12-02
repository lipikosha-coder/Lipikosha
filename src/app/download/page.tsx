"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart, UnlockedProductItem } from "@/context/CartContext";
import { Stepper } from "@/components/Stepper";
import { generateProductPdfBlob, triggerDownloadPdfBlob } from "@/lib/pdfGenerator";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  Download,
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
  Loader2,
  FileCheck,
} from "lucide-react";

export default function DownloadPage() {
  const router = useRouter();
  const { verifiedPayment } = useCart();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);
  const [autoDownloaded, setAutoDownloaded] = useState(false);

  useEffect(() => {
    if (!verifiedPayment || !verifiedPayment.items || verifiedPayment.items.length === 0) {
      router.replace("/resources");
    } else {
      try {
        confetti({
          particleCount: 85,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#2B84C7", "#E56B55", "#1E1E1E", "#FFFFFF"],
        });
      } catch (e) {}
    }
  }, [verifiedPayment, router]);

  useEffect(() => {
    if (
      verifiedPayment &&
      verifiedPayment.items &&
      verifiedPayment.items.length > 0 &&
      !autoDownloaded
    ) {
      setAutoDownloaded(true);
      const timer = setTimeout(() => {
        verifiedPayment.items.forEach((item, index) => {
          setTimeout(() => {
            triggerFileDownload(item);
          }, index * 800);
        });
      }, 700);

      return () => clearTimeout(timer);
    }
  }, [verifiedPayment, autoDownloaded]);

  if (!verifiedPayment || !verifiedPayment.items || verifiedPayment.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-sm text-[#525252]">
        Redirecting to PaperPuff...
      </div>
    );
  }

  const triggerFileDownload = (product: UnlockedProductItem) => {
    try {
      const targetUrl = product.downloadUrl || `/downloads/${encodeURIComponent(product.fileName)}`;
      const link = document.createElement("a");
      link.href = targetUrl;
      link.setAttribute("download", product.fileName);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadedIds((prev) => Array.from(new Set([...prev, product.id])));
    } catch (err) {
      console.warn("Direct link trigger fallback:", err);
      try {
        const blob = generateProductPdfBlob(product, verifiedPayment.orderId);
        triggerDownloadPdfBlob(blob, product.fileName);
      } catch (bErr) {
        window.open(product.downloadUrl || `/downloads/${encodeURIComponent(product.fileName)}`, "_blank");
      }
      setDownloadedIds((prev) => Array.from(new Set([...prev, product.id])));
    }
  };

  const handleDownload = async (product: UnlockedProductItem) => {
    setDownloadingId(product.id);
    try {
      triggerFileDownload(product);

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ["#2B84C7", "#E56B55", "#1E1E1E"],
        });
      } catch (e) {}
    } catch (err) {
      console.error("PDF Download error:", err);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDownloadAll = async () => {
    for (let i = 0; i < verifiedPayment.items.length; i++) {
      const item = verifiedPayment.items[i];
      setTimeout(() => {
        triggerFileDownload(item);
      }, i * 600);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Stepper at Step 3 */}
      <Stepper currentStep={3} />

      {/* Verified Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#2B84C7] text-white border-2 border-[#1E1E1E] shadow-[3px_3px_0px_#E56B55] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
        </div>

        <div className="space-y-1">
          <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#1E1E1E]">
            Payment <span className="text-[#2B84C7]">Verified</span>
          </h1>
          <p className="text-sm text-[#525252]">
            Order Ref: <span className="font-mono font-bold text-[#1E1E1E]">{verifiedPayment.orderId}</span>
            {" • "}
            Paid ₹{verifiedPayment.totalPaid} via {verifiedPayment.paymentMethod}
          </p>
        </div>

        {autoDownloaded && (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF4FB] border-2 border-[#1E1E1E] text-xs font-bold text-[#2B84C7] animate-pulse">
            <CheckCircle2 className="w-4 h-4" />
            <span>Direct PDF download initiated to your device</span>
          </div>
        )}
      </div>

      {/* Critical Ephemeral Session Warning Alert */}
      <div className="bg-[#FDF1EE] border-2 border-dashed border-[#1E1E1E] rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 shadow-[3px_3px_0px_#E56B55]">
        <AlertTriangle className="w-5 h-5 text-[#E56B55] flex-shrink-0 mt-0.5" />
        <div className="text-sm text-[#1E1E1E] leading-relaxed">
          <strong className="font-bold block text-[#E56B55] mb-0.5">
            Strictly Ephemeral Session Notice:
          </strong>
          Download your PDF now. Refreshing or closing this page will end your
          session and require paying again. No tokens or cookies are persisted on your device.
        </div>
      </div>

      {/* Purchased Items Download Cards */}
      <div className="space-y-6">
        {verifiedPayment.items.map((product) => {
          const isDownloaded = downloadedIds.includes(product.id);
          const isCurrentDownloading = downloadingId === product.id;

          return (
            <div
              key={product.id}
              className="sketch-card p-6 sm:p-8 space-y-6"
            >
              {/* Product Info Row */}
              <div className="flex items-center gap-4">
                <div className="relative w-16 sm:w-20 aspect-[3/4] rounded-xl overflow-hidden border-2 border-[#1E1E1E] shadow-[2px_2px_0px_#2B84C7] flex-shrink-0">
                  <Image
                    src={product.coverImage}
                    alt={product.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-1 flex-1 min-w-0">
                  <span className="text-xs font-bold text-[#2B84C7] bg-[#EAF4FB] border border-[#1E1E1E] px-2.5 py-0.5 rounded-full">
                    Unlocked &amp; Ready
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#1E1E1E] truncate">
                    {product.title}
                  </h3>
                  <p className="text-xs text-[#525252] truncate font-mono">
                    File: {product.fileName}
                  </p>
                </div>
              </div>

              {/* Download CTA Button */}
              <div>
                <button
                  onClick={() => handleDownload(product)}
                  disabled={isCurrentDownloading}
                  className="w-full sketch-btn flex items-center justify-center gap-2.5 bg-[#2B84C7] hover:bg-[#1F6CA6] text-white text-base sm:text-lg font-bold py-4 px-6"
                >
                  {isCurrentDownloading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Preparing Direct PDF Download...</span>
                    </>
                  ) : isDownloaded ? (
                    <>
                      <FileCheck className="w-5 h-5" />
                      <span>Download PDF Again ({product.fileName})</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5 stroke-[2.5]" />
                      <span>Download PDF Now</span>
                    </>
                  )}
                </button>
              </div>

              {/* Reassurance sub-copy */}
              <div className="pt-2 border-t-2 border-dashed border-[#D4D4D4] flex flex-col sm:flex-row items-center justify-between text-xs text-[#525252] gap-2">
                <span className="flex items-center gap-1.5 font-semibold text-[#1E1E1E]">
                  <ShieldCheck className="w-4 h-4 text-[#2B84C7]" />
                  <span>Verified Instant Access Document</span>
                </span>
                <span className="font-mono text-xs text-[#525252]">
                  License: {product.specs.license}
                </span>
              </div>
            </div>
          );
        })}

        {/* Download all button if multiple items */}
        {verifiedPayment.items.length > 1 && (
          <div className="text-center pt-2">
            <button
              onClick={handleDownloadAll}
              className="sketch-btn inline-flex items-center gap-2 px-6 py-3 bg-[#E56B55] hover:bg-[#C9543F] text-white text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>Download All ({verifiedPayment.items.length} PDFs)</span>
            </button>
          </div>
        )}
      </div>

      {/* Return Navigation */}
      <div className="text-center pt-8 border-t-2 border-dashed border-[#D4D4D4]">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-base font-bold text-[#2B84C7] hover:underline decoration-dashed transition-colors"
        >
          <span>Return to PaperPuff Library</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
