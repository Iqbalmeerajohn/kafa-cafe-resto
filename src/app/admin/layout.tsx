import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { LogoutButton } from "@/components/admin/logout-button";

export const metadata: Metadata = {
  title: "Admin — KAFA Cafe & Resto",
  // Keep the admin area out of search engine indexes
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* ── Admin header ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-xl">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8 py-3.5 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-[-4px] bg-orange-500/15 blur-md rounded-full pointer-events-none" />
              <Image
                src="/kafa-logo.png"
                alt="KAFA"
                width={34}
                height={34}
                className="relative object-contain drop-shadow-[0_0_8px_rgba(255,140,0,0.4)]"
                priority
              />
            </div>
            <div>
              <p className="font-bold text-sm leading-tight tracking-wide">
                KAFA Cafe & Resto
              </p>
              <p className="text-[10px] text-orange-400/80 uppercase tracking-[0.22em] font-medium">
                Admin Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs text-white/40 hover:text-orange-400 transition-colors duration-200"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                />
              </svg>
              Back to Site
            </Link>
            <div className="w-px h-4 bg-white/10" />
            <LogoutButton />
          </div>

        </div>
      </header>

      {/* ── Page content ─────────────────────────────────────────────────── */}
      <div className="max-w-[1600px] mx-auto px-5 md:px-8 py-8">
        {children}
      </div>

    </div>
  );
}
