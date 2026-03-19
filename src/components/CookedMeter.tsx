"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getScoreColor, getScoreLabel } from "@/lib/roast-store";

export default function CookedMeter({ score, animate = true }: { score: number; animate?: boolean }) {
  const [displayScore, setDisplayScore] = useState(animate ? 0 : score);
  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  useEffect(() => {
    if (!animate) return;
    let current = 0;
    const step = score / 60;
    const interval = setInterval(() => {
      current += step;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(interval);
      } else {
        setDisplayScore(Math.round(current));
      }
    }, 16);
    return () => clearInterval(interval);
  }, [score, animate]);

  const circumference = 2 * Math.PI * 54;
  const fill = (displayScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-36 h-36">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          <circle cx="60" cy="60" r="54" fill="none" stroke="#1E1E1E" strokeWidth="8" />
          <motion.circle
            cx="60" cy="60" r="54" fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - fill}
            style={{ filter: `drop-shadow(0 0 8px ${color}60)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-4xl font-black tabular-nums"
            style={{ color }}
            animate={score >= 80 ? { scale: [1, 1.06, 1] } : undefined}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            {displayScore}
          </motion.span>
          <span className="text-[10px] text-text-secondary uppercase tracking-widest">/100</span>
        </div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-sm font-bold uppercase tracking-wider"
        style={{ color }}
      >
        {label}
      </motion.p>
    </div>
  );
}
