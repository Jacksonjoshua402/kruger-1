import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krugers Metal Fabrication | Custom Metal Design & Architectural Metalwork in Lusaka, Zambia",
  description:
    "Leading metal fabrication company in Lusaka, Zambia specializing in custom gates, architectural metalwork, structural steel, machinery parts, and welding. 6 years of precision-crafted solutions since 2020.",
  keywords: [
    "metal fabrication",
    "custom gates",
    "architectural metalwork",
    "structural steel",
    "welding",
    "Lusaka",
    "Zambia",
    "pergolas",
    "carports",
    "bespoke metalwork",
    "Krugers Metal Fabrication",
  ],
  authors: [{ name: "Krugers Metal Fabrication" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Krugers Metal Fabrication | Precision Metal Design & Engineering",
    description:
      "Custom metal fabrication, architectural metalwork, and precision engineering in Lusaka, Zambia. From concept to installation.",
    siteName: "Krugers Metal Fabrication",
    type: "website",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}