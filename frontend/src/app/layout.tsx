import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const viewport: Viewport = {
  themeColor: "#10b981", // Stage 1 Emerald
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Yatra AI | Personalized Indian Travel Planning",
  description: "Plan your perfect Indian journey with real-time AI analysis of weather, safety, and local festivals. Support for 6+ languages and hierarchical town selection.",
  keywords: ["Yatra AI", "Travel Planning India", "Indian Tourism", "Itinerary Generator", "PWA Travel"],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Yatra AI",
  },
  openGraph: {
    type: "website",
    siteName: "Yatra AI",
    title: "Yatra AI - Smart Travel Planning",
    description: "Personalized itineraries with real-time safety and weather checks.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yatra AI - Smart Travel Planning",
    description: "Personalized itineraries with real-time safety and weather checks.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
