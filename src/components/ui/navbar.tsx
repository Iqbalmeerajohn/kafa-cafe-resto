"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const links = [
  { name: "Home", href: "#" },
  { name: "Menu", href: "#" },
  { name: "Gallery", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50"
    >
      <div className="container-custom">
        <div className="mt-5 flex items-center justify-between rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4">
          
          <Link
            href="/"
            className="text-xl font-bold tracking-wide"
          >
            KAFA
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-white/70 hover:text-white transition"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button className="rounded-full bg-[#f5a524] px-5 py-2 text-sm font-medium text-black hover:scale-105 transition">
            Reserve
          </button>
        </div>
      </div>
    </motion.nav>
  );
}