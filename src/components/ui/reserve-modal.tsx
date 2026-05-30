"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface ReserveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const emptyForm = {
  name: "",
  mobile: "",
  date: "",
  time: "",
  guests: "",
  seating: "",
  requests: "",
};

const SEATING_OPTIONS = ["Regular Table", "Pool Table", "Both Tables"] as const;

export default function ReserveModal({ isOpen, onClose }: ReserveModalProps) {
  const [loading, setLoading]         = useState(false);
  const [success, setSuccess]         = useState(false);
  const [form, setForm]               = useState(emptyForm);
  const [errors, setErrors]           = useState<Record<string, string>>({});
  const [seatingOpen, setSeatingOpen] = useState(false);
  const [serverError, setServerError] = useState("");

  // ─── Body scroll lock (iOS-safe) ─────────────────────────────────────────
  // overflow:hidden alone does NOT stop rubber-band scrolling on iOS Safari.
  // position:fixed is required. We save scrollY so the page doesn't jump
  // when the modal closes.
  useEffect(() => {
    if (!isOpen) return;
    const y = window.scrollY;
    document.body.style.overflow  = "hidden";
    document.body.style.position  = "fixed";
    document.body.style.top       = `-${y}px`;
    document.body.style.width     = "100%";
    return () => {
      document.body.style.overflow  = "";
      document.body.style.position  = "";
      document.body.style.top       = "";
      document.body.style.width     = "";
      window.scrollTo(0, y);
    };
  }, [isOpen]);

  // ─── Escape key ──────────────────────────────────────────────────────────
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (seatingOpen) { setSeatingOpen(false); return; }
        onClose();
      }
    };
    if (isOpen) window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [isOpen, onClose, seatingOpen]);

  // ─── Form handlers ────────────────────────────────────────────────────────
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: "" }));
    if (serverError) setServerError("");
  };

  const selectSeating = (opt: string) => {
    setForm(p => ({ ...p, seating: opt }));
    setSeatingOpen(false);
  };

  const validate = () => {
    const n: Record<string, string> = {};
    if (!form.name.trim())                    n.name   = "Full name is required";
    if (!form.mobile || form.mobile.length < 10) n.mobile = "Enter a valid 10-digit number";
    if (!form.date)                           n.date   = "Please select a date";
    if (!form.time)                           n.time   = "Please select a time";
    if (!form.guests || Number(form.guests) < 1) n.guests = "Number of guests is required";
    return n;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Client-side validation gate
    const n = validate();
    if (Object.keys(n).length) { setErrors(n); return; }

    setErrors({});
    setServerError("");
    setLoading(true);

    try {
      const res = await fetch("/api/reserve", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(form),
      });

      const data: {
        success: boolean;
        errors?: Record<string, string>;
        message?: string;
      } = await res.json();

      if (!res.ok || !data.success) {
        // Server returned field-level errors — surface them inline
        if (data.errors) {
          setErrors(data.errors);
        } else {
          // Server returned a general error message
          setServerError(data.message ?? "Something went wrong. Please try again.");
        }
        setLoading(false);
        return;
      }

      // Success path — same UX as before (checkmark → auto-close)
      setLoading(false);
      setSuccess(true);
      setForm(emptyForm);
      setSeatingOpen(false);
      setTimeout(() => { setSuccess(false); onClose(); }, 2500);

    } catch {
      setServerError("Connection error. Please check your internet and try again.");
      setLoading(false);
    }
  };

  // ─── Shared input className ───────────────────────────────────────────────
  const field =
    "w-full bg-white/[0.04] border rounded-2xl px-5 py-4 outline-none transition-colors duration-200 placeholder-white/30 text-white text-base";
  const fieldOk  = `${field} border-white/10 focus:border-orange-400`;
  const fieldErr = `${field} border-red-500/60 focus:border-red-400`;

  const cls = (f: string) => (errors[f] ? fieldErr : fieldOk);
  const err = (f: string) =>
    errors[f] ? <p className="mt-1.5 text-xs text-red-400 pl-1">{errors[f]}</p> : null;

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <AnimatePresence>
      {isOpen && (
        /* ── Backdrop ────────────────────────────────────────────────────────
         * Fixed, full-screen, flex-centered. The backdrop itself has NO
         * overflow — it is purely a click-to-close surface + visual blur.
         *
         * p-3 on mobile: keeps a thin gap between modal and screen edge.
         * sm:p-5: comfortable gap on tablet/desktop.
         */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-5"
          onClick={onClose}
        >
          {/* ── Modal panel ──────────────────────────────────────────────────
           * flex flex-col          → close button + content stacked vertically
           * max-h-[90vh]           → never taller than 90% of the viewport
           * overflow-hidden        → panel clips anything that overflows
           *
           * The scroll lives inside the content div below, NOT on this panel.
           * iOS Safari scrolls non-fixed elements reliably; this panel itself
           * is not fixed — it is a flex child of the fixed backdrop.
           */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Reserve a table at KAFA"
            initial={{ opacity: 0, scale: 0.93, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 16 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={e => e.stopPropagation()}
            className="
              relative w-full max-w-2xl flex flex-col
              max-h-[90vh]
              overflow-hidden
              rounded-[22px] md:rounded-[32px]
              border border-white/10 bg-[#0c0c0c]
              shadow-[0_0_80px_rgba(255,120,0,0.14)]
            "
          >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[480px] h-[260px] bg-orange-500/10 blur-[80px] rounded-full" />

            {/* ── Close button row ─────────────────────────────────────────
             * shrink-0 → this row NEVER shrinks or scrolls away.
             * It always occupies its natural height at the top of the panel.
             */}
            <div className="shrink-0 flex justify-end px-4 pt-4 sm:px-6 sm:pt-5 z-20">
              <button
                onClick={onClose}
                aria-label="Close reservation form"
                className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/40 hover:text-white hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-orange-400/50 transition duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* ── Scrollable content ───────────────────────────────────────
             * flex-1        → fills remaining height below the close row
             * min-h-0       → THE CRITICAL FIX.
             *                  Without this, flex items have min-height:auto
             *                  which means this div reports its minimum size
             *                  as its CONTENT size. That prevents the div from
             *                  shrinking below content height, so the panel
             *                  clips via overflow-hidden instead of this div
             *                  scrolling via overflow-y-auto.
             *                  min-h-0 allows flex to shrink this div to fit
             *                  the available space, activating overflow-y-auto.
             * overflow-y-auto   → native scroll once min-h-0 enables shrinking
             * overscroll-contain → stops scroll chaining to the page
             */}
            <div
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain scroll-smooth touch-pan-y px-4 pb-7 sm:px-6 sm:pb-8 md:px-8 md:pb-10"
              style={{ WebkitOverflowScrolling: "touch" }}
            >

              {/* ── Success ── */}
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-14 text-center"
                >
                  <div className="mb-5 w-[68px] h-[68px] rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                    <svg className="w-7 h-7 text-orange-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-3">Table Reserved</h2>
                  <p className="text-white/55 max-w-xs text-sm sm:text-base leading-relaxed">
                    Your reservation is confirmed. The KAFA team will be in touch shortly.
                  </p>
                </motion.div>

              ) : (
                <>
                  {/* ── Header ── */}
                  <div className="mb-6 mt-1">
                    <p className="uppercase tracking-[0.28em] text-orange-400 text-xs mb-2.5">
                      Reserve Your Spot
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-[2rem] font-bold mb-2 leading-tight">
                      Book a Table at KAFA
                    </h2>
                    <p className="text-white/40 text-sm leading-relaxed">
                      Fill in the details and we will take care of the rest.
                    </p>
                  </div>

                  {/* ── Form ── */}
                  <form onSubmit={handleSubmit} className="space-y-3">

                    {/* Name + Mobile */}
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <input type="text" name="name" value={form.name} onChange={handleChange}
                          placeholder="Full Name" autoComplete="name" autoFocus className={cls("name")} />
                        {err("name")}
                      </div>
                      <div>
                        <input type="tel" name="mobile" value={form.mobile} onChange={handleChange}
                          placeholder="Mobile Number" autoComplete="tel" className={cls("mobile")} />
                        {err("mobile")}
                      </div>
                    </div>

                    {/* Date + Time */}
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <input type="date" name="date" value={form.date} onChange={handleChange}
                          className={`${cls("date")} [color-scheme:dark]`} />
                        {err("date")}
                      </div>
                      <div>
                        <input type="time" name="time" value={form.time} onChange={handleChange}
                          className={`${cls("time")} [color-scheme:dark]`} />
                        {err("time")}
                      </div>
                    </div>

                    {/* Guests */}
                    <div>
                      <input type="number" name="guests" value={form.guests} onChange={handleChange}
                        placeholder="Number of Guests" min={1} className={cls("guests")} />
                      {err("guests")}
                    </div>

                    {/* ── Seating Preference — fully custom dropdown ────────
                     * We do NOT use a native <select>.
                     * Native <select> options are OS-rendered and cannot be
                     * themed. This custom component renders styled option rows
                     * as inline DOM elements — they stay in the scroll flow
                     * and are not clipped by overflow containers.
                     */}
                    <div>
                      {/* Trigger button */}
                      <button
                        type="button"
                        onClick={() => setSeatingOpen(v => !v)}
                        aria-haspopup="listbox"
                        aria-expanded={seatingOpen}
                        className={`${fieldOk} flex items-center justify-between text-left cursor-pointer`}
                      >
                        <span className={form.seating ? "text-white" : "text-white/30"}>
                          {form.seating || "Seating Preference (optional)"}
                        </span>
                        <motion.svg
                          animate={{ rotate: seatingOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="w-4 h-4 text-white/35 shrink-0 ml-2"
                          fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </motion.svg>
                      </button>

                      {/* Options — inline, not absolutely positioned.
                       * Being in normal flow means they push content below
                       * them and are always reachable by scrolling. They are
                       * never clipped by overflow-hidden parent containers. */}
                      <AnimatePresence>
                        {seatingOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                            role="listbox"
                            aria-label="Seating preference options"
                            className="mt-1.5 rounded-2xl border border-white/10 bg-[#141414] overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
                          >
                            {SEATING_OPTIONS.map(opt => {
                              const active = form.seating === opt;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  role="option"
                                  aria-selected={active}
                                  onClick={() => selectSeating(opt)}
                                  className={`
                                    w-full text-left px-5 py-4 text-sm flex items-center gap-3
                                    border-b border-white/[0.05] last:border-0
                                    transition-colors duration-150
                                    ${active
                                      ? "text-orange-400 bg-orange-500/10"
                                      : "text-white/65 hover:text-white hover:bg-white/[0.05]"}
                                  `}
                                >
                                  <span className="flex items-center justify-center w-4 h-4 shrink-0">
                                    {active ? (
                                      <svg className="w-3.5 h-3.5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                      </svg>
                                    ) : (
                                      <span className="w-3.5 h-3.5 rounded-full border border-white/15" />
                                    )}
                                  </span>
                                  {opt}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Special Requests */}
                    <textarea
                      name="requests" value={form.requests} onChange={handleChange}
                      placeholder="Special Requests (optional)" rows={3}
                      className={`${fieldOk} resize-none`}
                    />

                    {/* Server error — shown only when the API returns a general failure */}
                    {serverError && (
                      <p className="text-red-400 text-sm text-center py-1.5 px-1">
                        {serverError}
                      </p>
                    )}

                    {/* Action buttons */}
                    <div className="flex items-center justify-end gap-3 pt-1.5 pb-1">
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-3 rounded-full border border-white/10 text-white/55 hover:border-white/25 hover:text-white transition duration-200 text-sm"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="px-7 py-3 rounded-full bg-orange-500 text-black font-semibold hover:scale-[1.03] active:scale-[0.97] transition duration-200 shadow-[0_0_28px_rgba(255,120,0,0.3)] disabled:opacity-50 disabled:scale-100 text-sm"
                      >
                        {loading ? "Reserving…" : "Reserve Now"}
                      </button>
                    </div>

                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
