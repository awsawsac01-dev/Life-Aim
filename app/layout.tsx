import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { AuthProvider } from "./context/AuthContext";

import "./globals.css";

const _geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const _geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Life Aim",

  description:
    "Premium role-based dashboard platform for clients and administrators",

  generator: "v0.app",

  icons: {
    icon: [
      {
        url: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },

      {
        url: "/logo.png",
        sizes: "256x256",
        type: "image/png",
      },

      {
        url: "/logo.png",
        sizes: "192x192",
        type: "image/png",
      },

      {
        url: "/logo.png",
        sizes: "128x128",
        type: "image/png",
      },

      {
        url: "/logo.png",
        sizes: "64x64",
        type: "image/png",
      },

      {
        url: "/logo.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],

    shortcut: [
      {
        url: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],

    apple: [
      {
        url: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },

      {
        url: "/logo.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,

  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${_geist.variable} ${_geistMono.variable} dark bg-background scroll-smooth`}
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <AuthProvider>{children}</AuthProvider>

        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
