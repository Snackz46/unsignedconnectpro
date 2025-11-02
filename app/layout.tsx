// Fix: Import React to use React types like React.ReactNode.
import * as React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Unsigned Connect Pro",
  description: "Tools for the modern independent artist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Header />
        <main className="container py-8">
          {children}
        </main>
      </body>
    </html>
  );
}