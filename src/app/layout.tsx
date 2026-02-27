import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "istekamera.com | Güvenlik Kamera • Bakım & Onarım • Yangın Alarm",
  description: "istekamera.com — Güvenlik kamerası montajı, bakım & onarım ve yangın alarm sistemleri. Keşif, kurulum ve destek.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
