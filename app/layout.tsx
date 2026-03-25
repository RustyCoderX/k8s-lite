import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini Kubernetes Dashboard",
  description: "Advanced Docker container and job management dashboard for Kubernetes environments",
  keywords: ["kubernetes", "docker", "containers", "jobs", "dashboard"],
  authors: [{ name: "Mini Kub Team" }],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <head>
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className="bg-gray-50 antialiased">{children}</body>
    </html>
  );
}
