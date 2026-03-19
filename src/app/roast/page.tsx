"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Camera, Copy, Download, RefreshCw, Share2, Upload, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import CookedMeter from "@/components/CookedMeter";
import ShareCard from "@/components/ShareCard";
import { addToLeaderboard, getDailyCount, getScoreColor, getScoreLabel, incrementDailyCount, saveRoast, type RoastResult } from "@/lib/roast-store";

const categories = [
  { name: "Screen Time", icon: "📱" },
  { name: "Fridge", icon: "🧊" },
  { name: "Calendar", icon: "📅" },
  { name: "Closet", icon: "👔" },
  { name: "Dating Profile", icon: "💘" },
  { name: "Resume", icon: "📄" },
  { name: "Bank Statement", icon: "💸" },
  { name: "Spotify", icon: "🎵" },
  { name: "Search History", icon: "🔍" },
  { name: "Gym Stats", icon: "💪" },
  { name: "Other", icon: "🎲" },
];

const loadingMessages = [
  "Analyzing your life choices...",
  "This is... wow.",
  "Checking for signs of hope...",
  "Running the cooked algorithm...",
  "Calculating the damage...",
  "Preparing your destruction...",
];

type Phase = "category" | "upload" | "loading" | "result" | "paywall";

export default function RoastPage() {
  const [phase, setPhase] = useState<Phase>("category");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState(0);
  const [result, setResult] = useState<RoastResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [shaking, setShaking] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCategorySelect = (cat: string) => {
    // Check daily limit
    if (getDailyCount() >= 2) {
      setPhase("paywall");
      return;
    }
    setCategory(cat);
    setPhase("upload");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImage(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const startRoast = async () => {
    if (!image) return;
    setPhase("loading");
    setShaking(true);

    // Cycle through loading messages
    let msgIdx = 0;
    const msgInterval = setInterval(() => {
      msgIdx = (msgIdx + 1) % loadingMessages.length;
      setLoadingMsg(msgIdx);
    }, 1500);

    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image, category }),
      });
      const data = await res.json();

      const roastResult: RoastResult = {
        id: `roast-${Date.now()}`,
        score: data.score || 50,
        label: data.label || getScoreLabel(data.score || 50),
        roast: data.roast || "Something went wrong with the roast.",
        diagnosis: data.diagnosis || "Cooked status: uncertain.",
        advice: data.advice || "Try again.",
        category,
        timestamp: new Date().toISOString(),
      };

      saveRoast(roastResult);
      addToLeaderboard(roastResult);
      incrementDailyCount();
      setResult(roastResult);
      setPhase("result");
    } catch {
      setResult({
        id: `roast-${Date.now()}`,
        score: 55,
        label: "Medium Rare",
        roast: "The AI was so shocked by your upload it needed a moment. That alone should tell you something.",
        diagnosis: "Even robots need a break from your life.",
        advice: "Try again when the AI has recovered.",
        category,
        timestamp: new Date().toISOString(),
      });
      setPhase("result");
    } finally {
      clearInterval(msgInterval);
      setShaking(false);
    }
  };

  const reset = () => {
    setPhase("category");
    setCategory("");
    setImage(null);
    setResult(null);
  };

  const copyDiagnosis = () => {
    if (!result) return;
    navigator.clipboard.writeText(`AM I COOKED? Score: ${result.score}/100 — "${result.diagnosis}" 🔥`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`min-h-screen bg-[#0A0A0A] ${shaking ? "animate-shake" : ""}`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors text-sm">
          <ArrowLeft size={16} />
          Back
        </Link>
        <span className="text-xs text-text-secondary">{2 - getDailyCount()} roasts left today</span>
      </div>

      <div className="max-w-lg mx-auto px-4 pb-20">
        <AnimatePresence mode="wait">
          {/* PHASE: Category Select */}
          {phase === "category" && (
            <motion.div key="category" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <h1 className="text-2xl font-black text-center mb-2 mt-8">What are we roasting?</h1>
              <p className="text-text-secondary text-center text-sm mb-8">Pick a category. Brace yourself.</p>
              <div className="grid grid-cols-3 gap-3">
                {categories.map((cat) => (
                  <button key={cat.name} onClick={() => handleCategorySelect(cat.name)}
                    className="glass rounded-xl p-4 flex flex-col items-center gap-2 hover:border-[#FF6B3540] transition-all active:scale-95">
                    <span className="text-2xl">{cat.icon}</span>
                    <span className="text-xs font-medium">{cat.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* PHASE: Upload */}
          {phase === "upload" && (
            <motion.div key="upload" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="mt-8">
              <h1 className="text-2xl font-black text-center mb-2">
                Upload your <span className="fire-text">{category}</span>
              </h1>
              <p className="text-text-secondary text-center text-sm mb-8">Drop the evidence. We&apos;ll handle the rest.</p>

              {!image ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="glass rounded-2xl p-12 flex flex-col items-center gap-4 cursor-pointer hover:border-[#FF6B3540] transition-all group"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,107,53,0.1)" }}>
                    <Camera size={28} className="text-[#FF6B35] group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-sm text-text-secondary">Tap to upload a screenshot or photo</p>
                  <p className="text-xs text-text-secondary/50">PNG, JPG, or HEIC</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden border border-[#2A2A2A]">
                    <img src={image} alt="Upload preview" className="w-full max-h-[400px] object-contain bg-[#111]" />
                    <button onClick={() => setImage(null)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center hover:bg-black/80 transition-colors">
                      <X size={14} />
                    </button>
                  </div>
                  <button onClick={startRoast} className="w-full py-3.5 rounded-xl fire-gradient text-white font-bold text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2">
                    🔥 Roast Me
                  </button>
                </div>
              )}

              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />

              <button onClick={() => { setPhase("category"); setImage(null); }} className="w-full mt-4 py-2 text-sm text-text-secondary hover:text-white transition-colors">
                ← Change category
              </button>
            </motion.div>
          )}

          {/* PHASE: Loading */}
          {phase === "loading" && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
              {/* Fire animation */}
              <motion.div className="text-6xl" animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }} transition={{ duration: 0.8, repeat: Infinity }}>
                🔥
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.p key={loadingMsg} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="text-lg font-medium text-text-secondary text-center">
                  {loadingMessages[loadingMsg]}
                </motion.p>
              </AnimatePresence>

              {/* Progress bar */}
              <div className="w-48 h-1 rounded-full bg-[#1E1E1E] overflow-hidden">
                <motion.div className="h-full rounded-full fire-gradient" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 8 }} />
              </div>
            </motion.div>
          )}

          {/* PHASE: Result */}
          {phase === "result" && result && (
            <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 space-y-6">
              {/* Score */}
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", delay: 0.2 }} className="flex justify-center">
                <CookedMeter score={result.score} />
              </motion.div>

              {/* Diagnosis */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}
                className="text-center px-4">
                <p className="text-xs uppercase tracking-widest text-text-secondary mb-2">Your Diagnosis</p>
                <p className="text-lg font-bold italic" style={{ color: getScoreColor(result.score) }}>
                  &ldquo;{result.diagnosis}&rdquo;
                </p>
              </motion.div>

              {/* Roast Text */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }}
                className="glass rounded-2xl p-6">
                <p className="text-xs uppercase tracking-widest text-text-secondary mb-3">The Roast</p>
                {result.roast.split("\n").filter(Boolean).map((para, i) => (
                  <p key={i} className="text-sm text-gray-300 leading-relaxed mb-3 last:mb-0">{para}</p>
                ))}
              </motion.div>

              {/* Advice */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3 }}
                className="glass rounded-xl p-4 border-[#22C55E20]" style={{ borderColor: "rgba(34,197,94,0.2)" }}>
                <p className="text-xs uppercase tracking-widest text-[#22C55E] mb-1">Actually Helpful Advice</p>
                <p className="text-sm text-gray-400">{result.advice}</p>
              </motion.div>

              {/* Share Card Preview */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5 }} className="flex justify-center">
                <ShareCard score={result.score} category={result.category} diagnosis={result.diagnosis} />
              </motion.div>

              {/* Action Buttons */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.8 }} className="grid grid-cols-2 gap-3">
                <button onClick={copyDiagnosis} className="glass rounded-xl py-3 flex items-center justify-center gap-2 text-sm font-medium hover:border-[#FF6B3530] transition-all">
                  {copied ? "Copied!" : <><Copy size={14} /> Copy Score</>}
                </button>
                <button onClick={reset} className="fire-gradient rounded-xl py-3 flex items-center justify-center gap-2 text-sm font-bold text-white hover:opacity-90 transition-all">
                  <RefreshCw size={14} /> Roast Again
                </button>
              </motion.div>

              <Link href="/leaderboard" className="block text-center text-sm text-text-secondary hover:text-[#FF6B35] transition-colors">
                View Leaderboard →
              </Link>
            </motion.div>
          )}

          {/* PHASE: Paywall */}
          {phase === "paywall" && (
            <motion.div key="paywall" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6">
              <span className="text-5xl">😮‍💨</span>
              <h2 className="text-2xl font-black">You&apos;re out of roasts</h2>
              <p className="text-text-secondary max-w-xs">You&apos;ve used your 2 free roasts today. Come back tomorrow for more punishment.</p>
              <div className="glass rounded-xl p-6 w-full max-w-xs">
                <p className="font-bold mb-1">Want unlimited roasts?</p>
                <p className="text-sm text-text-secondary mb-4">Go Pro for $2.99/month</p>
                <button className="w-full py-2.5 rounded-lg fire-gradient text-white font-bold text-sm opacity-60 cursor-not-allowed">
                  Coming Soon
                </button>
              </div>
              <Link href="/" className="text-sm text-text-secondary hover:text-white transition-colors">← Back Home</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
