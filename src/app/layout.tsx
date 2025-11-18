import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "React Native Reusables Blocks - Premium Mobile Components",
    template: "%s | RNRBlocks",
  },
  description:
    "A premium library of beautiful, production-ready React Native components and blocks for mobile apps. Built with Expo, NativeWind, and React Native Reusables. Build stunning iOS and Android applications faster.",
  keywords: [
    "React Native",
    "React Native components",
    "Expo",
    "NativeWind",
    "mobile app components",
    "iOS components",
    "Android components",
    "React Native blocks",
    "mobile UI components",
    "TypeScript",
    "React Native library",
    "mobile development",
  ],
  authors: [{ name: "RNRBlocks" }],
  creator: "RNRBlocks",
  publisher: "RNRBlocks",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rnrblocks.com"
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "React Native Reusables Blocks - Premium Mobile Components",
    description:
      "A premium library of beautiful, production-ready React Native components and blocks for mobile apps. Built with Expo, NativeWind, and React Native Reusables.",
    siteName: "RNRBlocks",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "React Native Reusables Blocks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "React Native Reusables Blocks - Premium Mobile Components",
    description:
      "A premium library of beautiful, production-ready React Native blocks for mobile apps.",
    images: ["/og-image.png"],
    creator: "@rnrblocks",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Analytics />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
