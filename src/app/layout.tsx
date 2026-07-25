import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export const metadata: Metadata = {
  title: "ElectroStore",
  description: "Premium Electronics Store built with Next.js 15",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-gray-900">
        <AuthProvider>
         <CartProvider>
          <ProtectedRoute>
            <Navbar />

            <main>{children}</main>

            <Footer />
          </ProtectedRoute>
        </CartProvider>
   </AuthProvider>
      </body>
    </html>
  );
}