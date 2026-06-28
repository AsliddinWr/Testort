import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Testora — IELTS Practice Platform",
  description: "IELTS va English practice uchun zamonaviy online test platforma.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Testora — IELTS Practice Platform",
    description: "Vercel-ready IELTS test platform.",
    images: ["/og-image.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
