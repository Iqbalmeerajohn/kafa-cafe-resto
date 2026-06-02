import SmoothScroll from "@/components/ui/smooth-scroll";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // metadataBase makes all relative OG/Twitter/canonical URLs resolve to absolute.
  metadataBase: new URL(SITE_URL),
  title: "KAFA Cafe & Resto | Visakhapatnam",
  description:
    "KAFA Cafe & Resto in Visakhapatnam — specialty coffee, curated food, and a space designed to be worth your time. Open daily, 11 AM to 11 PM.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "KAFA Cafe & Resto | Visakhapatnam",
    description:
      "Specialty coffee, curated food, and an atmosphere worth staying in. Find us in Visakhapatnam — open daily, 11 AM to 11 PM.",
    type: "website",
    locale: "en_IN",
    siteName: "KAFA Cafe & Resto",
    url: "/",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "KAFA Cafe & Resto — Visakhapatnam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KAFA Cafe & Resto | Visakhapatnam",
    description:
      "Specialty coffee, curated food, and an atmosphere worth staying in. Open daily, 11 AM to 11 PM.",
    images: [OG_IMAGE],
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