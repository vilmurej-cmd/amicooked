"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4 text-center">
      <div>
        <span className="text-5xl mb-4 block">🔥</span>
        <h1 className="text-3xl font-black mb-2">404 — Page Not Found</h1>
        <p className="text-text-secondary mb-6">This page got fully cooked.</p>
        <Link href="/" className="px-6 py-2.5 rounded-xl fire-gradient text-white font-bold text-sm hover:opacity-90 transition-all inline-block">
          Go Home
        </Link>
      </div>
    </div>
  );
}
