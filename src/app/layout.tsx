import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
// Baris import ini sudah benar!
import N8nChatWidget from "@/components/N8nChatWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
// ... (Metadata Anda) ...
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        
        {/* 🎯 [PENYESUAIAN DI SINI] Panggil widget chatbot agar muncul secara global */}
        <N8nChatWidget />
        
        <Toaster />
      </body>
    </html>
  );
}