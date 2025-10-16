import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Comfortaa } from "next/font/google";
import { Raleway } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const comfortaa = Comfortaa({
  subsets: ["latin"],
  variable: "--font-comfortaa",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Nomoctet |  A Marketplace for Digital Products and E-learning platform",
  description:
    "Nomoctet is a diverse marketplace that sells digital products and e-learning courses. Find new and revolutionary software solutions, imaginative templates, technology-based courses for professionals and laypeople alike, as well as those in business, design amongst others. Be part of a community that you can rely on in terms of content creation for the purpose of learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "relative h-full font-sans antialiased",
        inter.variable,
        comfortaa.variable,
        raleway.variable
      )}
    >
      <body className={cn("relative h-full antialiased font-comfortaa")}>
        <main className="relative flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow flex-1">{children}</div>
        </main>
        <Toaster position="top-center" richColors/>
      </body>
    </html>
  );
}
