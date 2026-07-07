import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./providers";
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
  title: "Rockfield Engineering | Industrial Supply & Engineering Solutions",
  description:
    "Rockfield Engineering supplies industrial equipment, lifting solutions, bearings, power transmission products and technical support across Zimbabwe.",
  keywords: ["Rockfield Engineering", "industrial supply Zimbabwe", "bearings", "lifting equipment"],
  openGraph: {
    title: "Rockfield Engineering",
    description: "Industrial engineering partner for premium equipment, lifting solutions and technical support in Zimbabwe.",
    type: "website",
    url: "https://www.rockfield.co.zw",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rockfield Engineering",
    description: "Premium industrial engineering solutions in Zimbabwe.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
