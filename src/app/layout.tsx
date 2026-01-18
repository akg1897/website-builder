import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WebCraft - Professional Website Design & Development Services",
  description: "Transform your online presence with stunning, high-performance websites. Custom web design and development starting from $299. Modern, responsive, and SEO-optimized solutions.",
  keywords: ["web design", "web development", "website design", "responsive design", "SEO", "custom websites"],
  authors: [{ name: "WebCraft" }],
  openGraph: {
    title: "WebCraft - Professional Website Design & Development",
    description: "Transform your online presence with stunning, high-performance websites starting from $299.",
    type: "website",
    locale: "en_US",
    siteName: "WebCraft",
  },
  twitter: {
    card: "summary_large_image",
    title: "WebCraft - Professional Website Design & Development",
    description: "Transform your online presence with stunning, high-performance websites starting from $299.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
