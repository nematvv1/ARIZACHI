import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BackgroundScene from "@/components/BackgroundScene";
import Providers from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arizachi — Huquqiy hujjat tuzish yordamchisi",
  description:
    "Ariza, shikoyat, talabnoma va rasmiy murojaatlarni sun'iy intellekt yordamida tayyorlang.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-[#07060c] text-white">
        <BackgroundScene />
        <Providers>
          <div className="relative z-10 flex min-h-full flex-1 flex-col">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
