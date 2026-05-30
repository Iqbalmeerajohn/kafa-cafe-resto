"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black px-6 py-20 text-white overflow-hidden">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,140,0,0.12),transparent_45%)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 md:grid-cols-4">

        <div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-3xl font-black tracking-[0.12em] bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              KAFA
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/40">
              Cafe & Resto
            </p>
          </motion.div>
          <p className="mt-5 text-sm leading-relaxed text-white/55">
            Specialty coffee, curated food, and an atmosphere
            you will keep coming back to.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-orange-400">
            Navigate
          </h3>
          <div className="flex flex-col gap-3 text-white/55 text-sm hover:[&>a]:text-white [&>a]:transition [&>a]:duration-200">
            <Link href="#home">Home</Link>
            <Link href="#menu">Menu</Link>
            <Link href="#gallery">Gallery</Link>
            <Link href="#contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-orange-400">
            Contact
          </h3>
          <div className="space-y-3 text-white/55 text-sm">
            <p>KAFA Cafe & Resto</p>
            <p>Visakhapatnam, Andhra Pradesh</p>
            <a href="tel:06305467896" className="hover:text-orange-400 transition-colors duration-200 block">063054 67896</a>
            <a href="https://www.instagram.com/thekafacafeandrestro?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors duration-200 block">@thekafacafeandresto</a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-orange-400">
            Socials & Hours
          </h3>
          <div className="space-y-3 text-sm text-white/55">
            <a href="https://www.instagram.com/thekafacafeandrestro?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors duration-200 block">Instagram: @thekafacafeandresto</a>
            <p>Open Daily: 11 AM – 11 PM</p>
            <p>Specialty coffee. Premium experience.</p>
          </div>
        </div>

      </div>

      <div className="relative z-10 mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/30 md:flex-row">
        <p>© 2026 KAFA Cafe & Resto. All rights reserved.</p>
        <p>Visakhapatnam, India</p>
      </div>

    </footer>
  );
}
