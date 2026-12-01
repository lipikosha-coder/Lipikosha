import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { PeekInsideDrawer } from "@/components/PeekInsideDrawer";

export const metadata: Metadata = {
  title: "PaperPuff — A little puff of knowledge.",
  description:
    "Curated vault of 12 digital bundles, ChatGPT prompt engineering collections, B2B databases, and creative assets. Instant PDF downloads via Razorpay.",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Architects+Daughter&family=Patrick+Hand&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#141414] antialiased flex flex-col min-h-screen">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <PeekInsideDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
