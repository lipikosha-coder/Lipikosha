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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-[#141414] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-3.5 group focus:outline-none"
        >
          <div className="relative w-14 h-12 flex-shrink-0 rounded-xl overflow-hidden border-2 border-[#141414] bg-white p-0.5 shadow-[2px_2px_0px_#141414] group-hover:shadow-[3px_3px_0px_#141414] transition-all">
            <Image
              src="/logo.jpg"
              alt="PaperPuff Mascot"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-cinzel text-2xl sm:text-3xl font-bold tracking-wide text-[#141414] leading-none">
              PaperPuff
            </span>
            <span className="text-xs sm:text-sm text-[#4A4A4A] tracking-wide mt-0.5 hidden sm:inline">
              — A little puff of knowledge. —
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
                  ? "text-[#141414] font-bold border-b-2 border-dashed border-[#141414] pb-1"
                  : "text-[#525252] hover:text-[#141414]"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Cart Button with Slide-over Drawer Trigger */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="sketch-btn flex items-center gap-2 px-4 py-2 bg-white text-[#141414] text-base font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart ({cartCount})</span>
            {cartCount > 0 && (
              <span className="w-2.5 h-2.5 rounded-full bg-[#141414] animate-pulse" />
            )}
          </button>
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="sketch-btn flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#141414] text-sm font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>({cartCount})</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border-2 border-[#141414] bg-white text-[#141414] hover:bg-[#F5F5F5] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b-2 border-[#141414] bg-white px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-150">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-base font-medium border-2 ${
                isActive(link.href)
                  ? "bg-[#141414] text-white border-[#141414]"
                  : "text-[#141414] border-transparent hover:border-[#141414] hover:bg-[#F5F5F5]"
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
            className="w-full sketch-btn flex items-center justify-between px-3 py-2.5 bg-white text-[#141414] font-medium text-left"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Your Cart</span>
            </div>
            <span className="bg-[#141414] text-white text-xs px-2.5 py-0.5 rounded-full">
              {cartCount} items
            </span>
          </button>
        </div>
      )}
    </header>
  );
}
