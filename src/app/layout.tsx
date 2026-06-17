import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers/app-providers";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://e-aham-magazine.vercel.app"),
  title: {
    default: "E-Aham Digital Magazine",
    template: "%s | E-Aham"
  },
  description: "Modern digital magazine platform with premium editorial UI, CMS, analytics, and magazine reader.",
  openGraph: {
    title: "E-Aham Digital Magazine",
    description: "Premium online publication platform built with Next.js, Prisma, and PostgreSQL.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${manrope.variable} ${playfair.variable}`}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
