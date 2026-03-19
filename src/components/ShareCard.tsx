"use client";

import { getScoreColor, getScoreLabel } from "@/lib/roast-store";

export default function ShareCard({ score, category, diagnosis }: { score: number; category: string; diagnosis: string }) {
  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  return (
    <div
      id="share-card"
      className="w-[340px] rounded-2xl overflow-hidden"
      style={{
        background: `linear-gradient(160deg, #0A0A0A 0%, ${color}15 50%, #0A0A0A 100%)`,
        border: `1px solid ${color}40`,
      }}
    >
      <div className="p-6 text-center">
        {/* Logo */}
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-text-secondary mb-4">
          AM I COOKED?
        </p>

        {/* Score */}
        <div className="relative inline-block mb-3">
          <div
            className="text-7xl font-black tabular-nums"
            style={{ color }}
          >
            {score}
          </div>
          <div className="text-xs text-text-secondary uppercase tracking-widest">/100</div>
        </div>

        {/* Label */}
        <p className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color }}>
          {label}
        </p>

        {/* Category */}
        <div className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
          style={{ backgroundColor: `${color}20`, color }}>
          {category}
        </div>

        {/* Diagnosis */}
        <p className="text-sm text-gray-300 italic leading-relaxed px-2">
          &ldquo;{diagnosis}&rdquo;
        </p>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-white/5">
          <p className="text-[10px] text-text-secondary">
            amicooked.app &bull; A Vilmure Ventures App
          </p>
        </div>
      </div>
    </div>
  );
}
