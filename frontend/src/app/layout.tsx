import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";
import { Analytics } from "./analytics";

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
    default: "Riyadvi Software Technologies",
    template: "%s | Riyadvi Software Technologies",
  },
  description: "Premium software development, design, and growth services for ambitious teams.",
  keywords: ["web development", "app development", "ui ux design", "digital solutions", "software company"],
  openGraph: {
    title: "Riyadvi Software Technologies",
    description: "Premium software development, design, and growth services for ambitious teams.",
    type: "website",
    siteName: "Riyadvi Software Technologies",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black text-slate-100">
        <Analytics />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
