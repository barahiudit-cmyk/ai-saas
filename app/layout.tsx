import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import { AosProvider } from "@/components/common/AOS";
import { LiquidCursor } from "@/components/common/LiquidCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Virexa AI",
  description: "AI-powered content generation platform",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      
      <body>
        <AosProvider />

        {/* HIDE CURSOR ON MOBILE */}
          <div className="hidden md:block">
            <LiquidCursor />
          </div>

        {children}
      </body>
    </html>
  );
}