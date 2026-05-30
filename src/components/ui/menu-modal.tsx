"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuModal({ isOpen, onClose }: MenuModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // ── iOS-safe body scroll lock ──────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen]);

  // ── Auto-focus close button on open ──────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => closeButtonRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // ── ESC to close + focus trap ─────────────────────────────────────────────
  // The only interactive element inside the modal is the close button, so the
  // focus trap simply keeps Tab from leaving the modal.
  useEffect(() => {
    if (!isOpen) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "Tab") {
        e.preventDefault();
        closeButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        /*
         * ── Scroll container ───────────────────────────────────────────────
         * overflow-y-auto + overscroll-contain: allows the modal content to
         * scroll natively (mouse wheel, trackpad, touch) while preventing
         * scroll chaining to the locked page behind it.
         *
         * onWheel stopPropagation: Lenis (global smooth scroll) attaches its
         * wheel listener to the document. If Lenis intercepts wheel events it
         * calls preventDefault(), which kills native scroll inside this
         * overflow-y-auto container. Stopping propagation here means Lenis
         * never sees the event — the browser handles it natively, scrolling
         * this container smoothly on mouse, trackpad, and touch.
         */
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="KAFA Full Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-lg overflow-y-auto overscroll-contain"
          style={{ WebkitOverflowScrolling: "touch" }}
          onClick={onClose}
          onWheel={(e) => e.stopPropagation()}
        >
          {/* Ambient glow — fixed so it doesn't scroll with content */}
          <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-500/10 blur-[120px] rounded-full" />

          {/*
           * ── Sticky close button ──────────────────────────────────────────
           * sticky top-4 inside an overflow-y-auto container: the button sticks
           * to 1rem from the top of the VISIBLE portion of the modal as the
           * user scrolls down — always reachable without scrolling back up.
           * pointer-events-none on the row so clicks on the dark area reach
           * the backdrop and trigger onClose; pointer-events-auto on the
           * button restores interactivity for the button itself.
           */}
          <div className="sticky top-4 z-20 flex justify-end px-4 sm:px-8 pointer-events-none">
            <button
              ref={closeButtonRef}
              onClick={(e) => { e.stopPropagation(); onClose(); }}
              aria-label="Close menu"
              className="pointer-events-auto w-10 h-10 rounded-full border border-white/15 bg-black/75 backdrop-blur-md flex items-center justify-center text-white/45 hover:text-white hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-400/50 transition duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/*
           * ── Image panel ─────────────────────────────────────────────────
           * Generous padding prevents the image from touching edges on any
           * screen size. stopPropagation means clicks on the image or its
           * surrounding padding don't bubble up to the backdrop onClose.
           * max-w-3xl (48rem / 768px) is comfortable on desktop without being
           * overwhelming; on mobile the image fills the available width.
           */}
          <div
            className="flex justify-center px-4 sm:px-8 pt-3 pb-14"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl"
            >
              {/* Decorative amber gradient ring */}
              <div className="absolute -inset-[1px] rounded-[22px] bg-gradient-to-b from-orange-500/20 via-white/5 to-transparent pointer-events-none z-10" />

              {/* Image wrapper — touch-action allows native pinch-zoom */}
              <div
                className="relative rounded-[20px] border border-white/10 shadow-[0_0_80px_rgba(255,120,0,0.1)] overflow-hidden"
                style={{ touchAction: "pan-y pinch-zoom" }}
              >
                <Image
                  src="/images/menu/full-menu.jpg"
                  alt="KAFA Cafe & Resto — Full Menu"
                  width={900}
                  height={1400}
                  className="w-full h-auto block select-none"
                  priority
                  draggable={false}
                />
              </div>

              <p className="mt-5 text-center text-white/25 text-xs tracking-widest uppercase">
                Pinch to zoom &nbsp;·&nbsp; Scroll to read
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
