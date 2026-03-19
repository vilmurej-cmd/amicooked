"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="max-w-lg mx-auto px-4 py-6">
        <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors text-sm mb-8">
          <ArrowLeft size={16} /> Back
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="text-center">
            <span className="text-5xl mb-4 block">🔥</span>
            <h1 className="text-3xl font-black mb-2">AM I COOKED?</h1>
            <p className="text-text-secondary">The AI that judges your life so you don&apos;t have to.</p>
          </div>

          <div className="glass rounded-2xl p-6 space-y-4">
            <p className="text-gray-300 leading-relaxed">
              Built by <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="text-[#FF6B35] hover:underline font-medium">Vilmure Ventures</a> — the company that brings AI to everything.
            </p>
            <p className="text-gray-400 leading-relaxed">
              We also build serious stuff. Enterprise AI platforms. Real estate intelligence systems. Life organizers for professionals. But sometimes you just need to know if you&apos;re cooked.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Upload your screen time, your fridge, your dating profile, your bank statement — anything. Our AI will analyze it, roast you mercilessly, and give you a Cooked Score from 1-100. Then share the damage with the world.
            </p>
            <p className="text-gray-500 text-sm italic">
              No data is stored on our servers. Your embarrassing photos stay between you and the AI. We promise.
            </p>
          </div>

          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-text-secondary mb-2">Built by</p>
            <p className="font-bold">Josh Vilmure</p>
            <p className="text-sm text-text-secondary">Founder, Vilmure Ventures LLC</p>
            <p className="text-xs text-text-secondary/50 mt-2">Stevensville, Michigan</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
