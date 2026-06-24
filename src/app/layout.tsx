import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BackgroundEffects } from "@/components/ui/BackgroundEffects";
import { BackgroundMusic } from "@/components/ui/BackgroundMusic";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Happy Birthday Aeroplane",
  description: "A premium birthday celebration for a special friend.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased selection:bg-sky-blue/30 selection:text-sky-blue">
        <BackgroundEffects />
        <BackgroundMusic />
        {children}
      </body>
    </html>
  );
}
