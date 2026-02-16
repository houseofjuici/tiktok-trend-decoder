import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";
import PostHogProvider from "@/components/PostHogProvider";
import "./globals.css";
import "./accessibility.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TikTok Trend Decoder - Early Trend Detection",
  description: "Discover emerging TikTok trends before they go viral. Track hashtags, audio, and challenges with real-time growth analytics.",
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
        <PostHogProvider />
        <ServiceWorkerRegistration />
        {children}
      </body>
    </html>
  );
}
