import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Curbsociety - Premium Streetwear Coming Soon",
  description: "Curbsociety - Premium streetwear coming soon. Be the first to know when we launch.",
  keywords: ["streetwear", "fashion", "urban", "Curbsociety", "coming soon"],
  authors: [{ name: "Curbsociety" }],
  openGraph: {
    title: "Curbsociety - Opening Soon",
    description: "Premium streetwear coming soon",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased bg-black text-white`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
