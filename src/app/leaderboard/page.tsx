"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Crown, Flame, Trophy } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getLeaderboard, getScoreColor, type RoastResult } from "@/lib/roast-store";

const demoBoard: RoastResult[] = [
  { id: "d1", score: 97, label: "FULLY COOKED 🔥", roast: "", diagnosis: "12 hours screen time. 0 texts from real humans.", advice: "", category: "Screen Time", timestamp: "" },
  { id: "d2", score: 94, label: "FULLY COOKED 🔥", roast: "", diagnosis: "Your fridge has more condiments than food groups.", advice: "", category: "Fridge", timestamp: "" },
  { id: "d3", score: 91, label: "FULLY COOKED 🔥", roast: "", diagnosis: "Bio says 'gym rat.' Last gym visit: 2023.", advice: "", category: "Dating Profile", timestamp: "" },
  { id: "d4", score: 88, label: "FULLY COOKED 🔥", roast: "", diagnosis: "Your calendar blocked 'lunch' but not 'therapy.'", advice: "", category: "Calendar", timestamp: "" },
  { id: "d5", score: 85, label: "FULLY COOKED 🔥", roast: "", diagnosis: "44 Uber Eats charges. Stove has never been on.", advice: "", category: "Bank Statement", timestamp: "" },
  { id: "d6", score: 82, label: "FULLY COOKED 🔥", roast: "", diagnosis: "Top artist is a breakup playlist. For 9 months.", advice: "", category: "Spotify", timestamp: "" },
  { id: "d7", score: 78, label: "Well Done", roast: "", diagnosis: "Skills: Microsoft Word. That's literally it.", advice: "", category: "Resume", timestamp: "" },
  { id: "d8", score: 73, label: "Well Done", roast: "", diagnosis: "You own 6 pairs of the same gray sweatpants.", advice: "", category: "Closet", timestamp: "" },
];

export default function LeaderboardPage() {
  const [board, setBoard] = useState<RoastResult[]>(demoBoard);

  useEffect(() => {
    const local = getLeaderboard();
    if (local.length > 0) {
      const merged = [...local, ...demoBoard].sort((a, b) => b.score - a.score).slice(0, 20);
      setBoard(merged);
    }
  }, []);

  const hallOfShame = board.filter((r) => r.score >= 90);
  const regular = board.filter((r) => r.score < 90);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="max-w-lg mx-auto px-4 py-6">
        <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors text-sm mb-6">
          <ArrowLeft size={16} /> Back
        </Link>

        <div className="text-center mb-8">
          <Trophy size={32} className="text-[#FF6B35] mx-auto mb-3" />
          <h1 className="text-3xl font-black">Leaderboard</h1>
          <p className="text-text-secondary text-sm mt-1">The most cooked individuals on the internet</p>
        </div>

        {/* Hall of Shame */}
        {hallOfShame.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Crown size={16} className="text-[#EF4444]" />
              <h2 className="font-black text-[#EF4444]">Hall of Shame</h2>
              <span className="text-xs text-text-secondary">(90+ Score)</span>
            </div>
            <div className="space-y-2">
              {hallOfShame.map((entry, i) => (
                <motion.div key={entry.id + i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  className="glass rounded-xl p-4 flex items-center gap-4 border-[#EF444420]" style={{ borderColor: "rgba(239,68,68,0.15)" }}>
                  <span className="text-lg font-black tabular-nums w-8 text-center" style={{ color: "#EF4444" }}>#{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">&ldquo;{entry.diagnosis}&rdquo;</p>
                    <p className="text-xs text-text-secondary">{entry.category}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xl font-black tabular-nums" style={{ color: getScoreColor(entry.score) }}>{entry.score}</span>
                    <Flame size={14} className="text-[#EF4444]" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Regular Board */}
        <div>
          <h2 className="font-bold text-sm text-text-secondary mb-3 uppercase tracking-wider">All Scores</h2>
          <div className="space-y-2">
            {regular.map((entry, i) => (
              <motion.div key={entry.id + i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                className="glass rounded-xl p-4 flex items-center gap-4">
                <span className="text-sm font-bold tabular-nums w-8 text-center text-text-secondary">#{hallOfShame.length + i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">&ldquo;{entry.diagnosis}&rdquo;</p>
                  <p className="text-xs text-text-secondary">{entry.category}</p>
                </div>
                <span className="text-lg font-black tabular-nums" style={{ color: getScoreColor(entry.score) }}>{entry.score}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link href="/roast" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl fire-gradient text-white font-bold hover:opacity-90 transition-all">
            🔥 Think you can do worse?
          </Link>
        </div>
      </div>
    </div>
  );
}
