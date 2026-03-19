"use client";

export interface RoastResult {
  id: string;
  score: number;
  label: string;
  roast: string;
  diagnosis: string;
  advice: string;
  category: string;
  timestamp: string;
}

export function getRoasts(): RoastResult[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("cooked_roasts") || "[]");
  } catch { return []; }
}

export function saveRoast(roast: RoastResult) {
  if (typeof window === "undefined") return;
  const roasts = getRoasts();
  roasts.unshift(roast);
  localStorage.setItem("cooked_roasts", JSON.stringify(roasts.slice(0, 100)));
}

export function getDailyCount(): number {
  if (typeof window === "undefined") return 0;
  const today = new Date().toDateString();
  const key = `cooked_count_${today}`;
  return parseInt(localStorage.getItem(key) || "0");
}

export function incrementDailyCount(): number {
  if (typeof window === "undefined") return 0;
  const today = new Date().toDateString();
  const key = `cooked_count_${today}`;
  const count = getDailyCount() + 1;
  localStorage.setItem(key, String(count));
  return count;
}

export function getLeaderboard(): RoastResult[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("cooked_leaderboard") || "[]");
  } catch { return []; }
}

export function addToLeaderboard(roast: RoastResult) {
  if (typeof window === "undefined") return;
  const board = getLeaderboard();
  board.push(roast);
  board.sort((a, b) => b.score - a.score);
  localStorage.setItem("cooked_leaderboard", JSON.stringify(board.slice(0, 50)));
}

export function getScoreLabel(score: number): string {
  if (score <= 20) return "You're Actually Fine";
  if (score <= 40) return "Slightly Toasted";
  if (score <= 60) return "Medium Rare";
  if (score <= 80) return "Well Done";
  return "FULLY COOKED 🔥";
}

export function getScoreColor(score: number): string {
  if (score <= 20) return "#22C55E";
  if (score <= 40) return "#84CC16";
  if (score <= 60) return "#EAB308";
  if (score <= 80) return "#F97316";
  return "#EF4444";
}
