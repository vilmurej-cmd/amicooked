"use client";

import { motion } from "framer-motion";
import { ArrowRight, Flame, Upload, Share2 } from "lucide-react";
import Link from "next/link";

const sampleRoasts = [
  { score: 87, category: "Screen Time", diagnosis: "11 hours of screen time and zero hours of grass time.", color: "#EF4444" },
  { score: 42, category: "Fridge", diagnosis: "3 condiments and a prayer. Bold survival strategy.", color: "#EAB308" },
  { score: 73, category: "Calendar", diagnosis: "Your calendar has more meetings than your life has meaning.", color: "#F97316" },
  { score: 91, category: "Dating Profile", diagnosis: "Your bio says 'adventurous.' Your photos say 'couch.'", color: "#EF4444" },
  { score: 34, category: "Resume", diagnosis: "Actually not bad. That's the scariest part.", color: "#84CC16" },
  { score: 68, category: "Bank Statement", diagnosis: "DoorDash is winning. Your savings account is not.", color: "#F97316" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{ left: `${15 + Math.random() * 70}%`, bottom: `${Math.random() * 30}%`, backgroundColor: "#FF6B35" }}
              animate={{ y: [0, -150 - Math.random() * 100], opacity: [0.7, 0], scale: [1, 0] }}
              transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 3, ease: "easeOut" }}
            />
          ))}
        </div>

        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[100px]" style={{ backgroundColor: "rgba(255,107,53,0.08)" }} />
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 text-center max-w-lg">
          <motion.div className="text-7xl mb-6 inline-block" animate={{ scale: [1, 1.1, 1], rotate: [0, 3, -3, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            🔥
          </motion.div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4">
            AM I <span className="fire-text">COOKED</span>?
          </h1>
          <p className="text-lg sm:text-xl text-text-secondary mb-10 max-w-md mx-auto">
            Upload anything from your life. AI decides if you&apos;re cooked.
          </p>
          <Link href="/roast" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl fire-gradient text-white font-bold text-lg hover:opacity-90 transition-all hover:shadow-lg hover:shadow-[#FF6B3530] group">
            Find Out
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-8">
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-5 h-8 rounded-full border-2 border-white/10 flex items-start justify-center pt-1.5">
            <div className="w-1 h-1.5 rounded-full bg-white/20" />
          </motion.div>
        </motion.div>
      </section>

      {/* Sample Roasts */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl sm:text-3xl font-black text-center mb-3">
            Recent <span className="fire-text">Victims</span>
          </motion.h2>
          <p className="text-text-secondary text-center mb-10">Real roasts. Real scores. Real tears.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sampleRoasts.map((roast, i) => (
              <motion.div key={roast.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-5 hover:border-[#FF6B3530] transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: `${roast.color}20`, color: roast.color }}>{roast.category}</span>
                  <span className="text-2xl font-black tabular-nums" style={{ color: roast.color }}>{roast.score}</span>
                </div>
                <p className="text-sm text-gray-400 italic">&ldquo;{roast.diagnosis}&rdquo;</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4" style={{ backgroundColor: "rgba(22,22,22,0.5)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-black mb-12">How It <span className="fire-text">Works</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: Upload, title: "1. Upload", desc: "Screenshot your screen time, fridge, calendar, dating profile — anything." },
              { icon: Flame, title: "2. Get Roasted", desc: "AI analyzes your life choices and delivers a personalized, devastating roast." },
              { icon: Share2, title: "3. Share the Damage", desc: "Get your Cooked Score card and share it with the world." },
            ].map((step, i) => (
              <motion.div key={step.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-xl fire-gradient flex items-center justify-center mb-2">
                  <step.icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-lg">{step.title}</h3>
                <p className="text-sm text-text-secondary max-w-xs">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-black mb-4">Ready to find out if you&apos;re <span className="fire-text">cooked</span>?</h2>
        <p className="text-text-secondary mb-8">Two free roasts per day. Unlimited humiliation.</p>
        <Link href="/roast" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl fire-gradient text-white font-bold text-lg hover:opacity-90 transition-all group">
          Roast Me <Flame size={20} className="group-hover:scale-110 transition-transform" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2A2A2A] py-8 px-4 text-center">
        <p className="text-xs text-text-secondary">
          A <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B35] transition-colors">Vilmure Ventures</a> App
        </p>
        <div className="flex items-center justify-center gap-4 mt-3">
          <Link href="/leaderboard" className="text-xs text-text-secondary hover:text-white transition-colors">Leaderboard</Link>
          <Link href="/about" className="text-xs text-text-secondary hover:text-white transition-colors">About</Link>
        </div>
      </footer>
    </div>
  );
}
