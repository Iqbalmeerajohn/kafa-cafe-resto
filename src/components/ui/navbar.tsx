"use client";

import Image from "next/image";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";

interface NavbarProps {
  onReserveOpen: () => void;
}

const navLinks = ["Home", "Menu", "Gallery", "Contact"];

export default function Navbar({ onReserveOpen }: NavbarProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (previous !== undefined) {
      if (latest > previous && latest > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
    }
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const y = window.scrollY;
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${y}px`;
    document.body.style.width = "100%";
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      window.scrollTo(0, y);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -120, opacity: 0 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.4 }}
        className="
          fixed top-4 md:top-5 left-1/2 -translate-x-1/2
          z-50
          w-[94%] max-w-7xl
          px-4 md:px-7 py-2 md:py-3
          rounded-full
          border border-white/10
          bg-black/50
          backdrop-blur-2xl
          shadow-[0_0_40px_rgba(255,120,0,0.07)]
        "
      >
        <div className="flex items-center justify-between">

          {/* Logo with ambient glow */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="relative flex items-center"
            aria-label="KAFA Cafe & Resto — scroll to top"
          >
            <div className="absolute inset-[-6px] bg-orange-500/20 blur-lg rounded-full pointer-events-none" />
            <Image
              src="/kafa-logo.png"
              alt="KAFA Cafe & Resto"
              width={48}
              height={48}
              className="relative object-contain drop-shadow-[0_0_12px_rgba(255,140,0,0.5)]"
              priority
            />
          </motion.a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-10 text-white/70 font-medium">
            {navLinks.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.08, color: "#ff7a00" }}
                className="transition"
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Desktop reserve button */}
          <motion.button
            onClick={onReserveOpen}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,120,0,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block px-8 py-3 rounded-full bg-orange-500 text-black font-semibold"
          >
            Reserve
          </motion.button>

          {/* Premium hamburger (mobile only) */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="group md:hidden flex flex-col items-center justify-center w-9 h-9 gap-[5px] rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-sm hover:border-orange-400/40 hover:bg-orange-500/10 transition duration-200"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block w-5 h-[1.5px] bg-white/80 group-hover:bg-orange-300 rounded-full origin-center transition-colors duration-200"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block w-[14px] h-[1.5px] bg-white/80 group-hover:bg-orange-300 rounded-full transition-colors duration-200"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block w-5 h-[1.5px] bg-white/80 group-hover:bg-orange-300 rounded-full origin-center transition-colors duration-200"
            />
          </button>

        </div>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/96 backdrop-blur-xl md:hidden"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center gap-8">
              {navLinks.map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.07, duration: 0.35 }}
                  onClick={() => setMobileOpen(false)}
                  className="text-3xl font-bold text-white/80 hover:text-orange-400 transition duration-200"
                >
                  {item}
                </motion.a>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: navLinks.length * 0.07, duration: 0.35 }}
                onClick={() => {
                  setMobileOpen(false);
                  onReserveOpen();
                }}
                className="mt-4 px-10 py-4 rounded-full bg-orange-500 text-black font-bold text-lg shadow-[0_0_40px_rgba(255,120,0,0.3)]"
              >
                Reserve Table
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
