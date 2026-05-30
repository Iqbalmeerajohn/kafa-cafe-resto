import SmoothScroll from "@/components/ui/smooth-scroll";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KAFA Cafe & Resto | Visakhapatnam",
  description:
    "KAFA Cafe & Resto in Visakhapatnam — specialty coffee, curated food, and a space designed to be worth your time. Open daily, 11 AM to 11 PM.",
  openGraph: {
    title: "KAFA Cafe & Resto | Visakhapatnam",
    description:
      "Specialty coffee, curated food, and an atmosphere worth staying in. Find us in Visakhapatnam — open daily, 11 AM to 11 PM.",
    type: "website",
    locale: "en_IN",
    siteName: "KAFA Cafe & Resto",
  },
  twitter: {
    card: "summary_large_image",
    title: "KAFA Cafe & Resto | Visakhapatnam",
    description:
      "Specialty coffee, curated food, and an atmosphere worth staying in. Open daily, 11 AM to 11 PM.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} dark`}>
      <body className="bg-black text-white antialiased overflow-x-hidden">

        <SmoothScroll />

        {children}

      </body>
    </html>
  );
}