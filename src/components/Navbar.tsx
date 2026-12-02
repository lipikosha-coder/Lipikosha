"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Menu, X } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, setIsCartDrawerOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "All Resources", href: "/resources" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-[#1E1E1E] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-3.5 group focus:outline-none"
        >
          <div className="relative w-14 h-12 flex-shrink-0 rounded-xl overflow-hidden border-2 border-[#1E1E1E] bg-white p-0.5 shadow-[2px_2px_0px_#2B84C7] group-hover:shadow-[3px_3px_0px_#E56B55] transition-all">
            <Image
              src="/logo.jpg"
              alt="PaperPuff Mascot"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-cinzel text-2xl sm:text-3xl font-bold tracking-wide leading-none">
              <span className="text-[#1E1E1E]">Paper</span>
              <span className="text-[#2B84C7]">Puff</span>
            </span>
            <span className="text-xs sm:text-sm text-[#525252] tracking-wide mt-0.5 hidden sm:inline border-b-2 border-[#E56B55]/60 pb-0.5 w-fit">
              A little puff of knowledge.
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-base font-medium transition-colors ${
                isActive(link.href)
                  ? "text-[#2B84C7] font-bold border-b-2 border-dashed border-[#E56B55] pb-1"
                  : "text-[#525252] hover:text-[#2B84C7]"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Cart Button with Slide-over Drawer Trigger */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="sketch-btn flex items-center gap-2 px-4 py-2 bg-[#EAF4FB] hover:bg-[#2B84C7] text-[#1E1E1E] hover:text-white text-base font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart ({cartCount})</span>
            {cartCount > 0 && (
              <span className="w-2.5 h-2.5 rounded-full bg-[#E56B55] animate-pulse" />
            )}
          </button>
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="sketch-btn flex items-center gap-1.5 px-3 py-1.5 bg-[#EAF4FB] text-[#1E1E1E] text-sm font-semibold"
          >
            <ShoppingBag className="w-4 h-4 text-[#2B84C7]" />
            <span>({cartCount})</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border-2 border-[#1E1E1E] bg-white text-[#1E1E1E] hover:bg-[#EAF4FB] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b-2 border-[#1E1E1E] bg-white px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-150">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-base font-medium border-2 ${
                isActive(link.href)
                  ? "bg-[#2B84C7] text-white border-[#1E1E1E]"
                  : "text-[#1E1E1E] border-transparent hover:border-[#1E1E1E] hover:bg-[#EAF4FB]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setIsCartDrawerOpen(true);
            }}
            className="w-full sketch-btn flex items-center justify-between px-3 py-2.5 bg-[#EAF4FB] text-[#1E1E1E] font-medium text-left"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#2B84C7]" />
              <span>Your Cart</span>
            </div>
            <span className="bg-[#E56B55] text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
              {cartCount} items
            </span>
          </button>
        </div>
      )}
    </header>
  );
}
