import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Image Converter - Free Online Image Format Converter",
  description: "Convert images between JPEG, PNG, WebP, GIF, and BMP formats instantly in your browser. Fast, secure, and 100% private.",
  keywords: ["image converter", "format converter", "JPEG to PNG", "WebP converter", "image format", "online converter"],
  authors: [{ name: "Image Converter" }],
  openGraph: {
    title: "Image Converter",
    description: "Convert images between formats instantly in your browser",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Image Converter",
    description: "Convert images between formats instantly in your browser",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
