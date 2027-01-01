import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/custom_components/Navbar";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description: "Product Inventory Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Suspense fallback={<div>Loading Navbar...</div>}>
          <Navbar />
        </Suspense>

        {children}
      </body>
    </html>
  );
}