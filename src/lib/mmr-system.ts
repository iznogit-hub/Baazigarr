export interface MmrRankInfo {
  id: string;
  name: string;
  minMmr: number;
  maxMmr: number;
  badgeColor: string;
  icon: string;
  description: string;
}

export const MMR_RANKS: MmrRankInfo[] = [
  {
    id: "GULLY_GAMBLER",
    name: "Gully Gambler",
    minMmr: 0,
    maxMmr: 499,
    badgeColor: "#a3a3a3",
    icon: "🎲",
    description: "Street corner Teen Patti player building underground rep.",
  },
  {
    id: "CHOR_BAZAAR_HUSTLER",
    name: "Chor Bazaar Hustler",
    minMmr: 500,
    maxMmr: 1199,
    badgeColor: "#38bdf8",
    icon: "⚔️",
    description: "Known in the back alleys for swift card bluffs and quick escapes.",
  },
  {
    id: "DELHI_OPERATOR",
    name: "Delhi Cyber Operator",
    minMmr: 1200,
    maxMmr: 1999,
    badgeColor: "#f59e0b",
    icon: "⚡",
    description: "Running high-tech private card hubs in Connaught Place.",
  },
  {
    id: "MUMBAI_MATKA_DON",
    name: "Mumbai Matka Don",
    minMmr: 2000,
    maxMmr: 2999,
    badgeColor: "#ec4899",
    icon: "👑",
    description: "Ruling Marine Drive high-stakes tables with an iron grip.",
  },
  {
    id: "GOA_KINGPIN",
    name: "Goa Cruise Kingpin",
    minMmr: 3000,
    maxMmr: 4499,
    badgeColor: "#a855f7",
    icon: "🍾",
    description: "Master of offshore Mandovi casino ships and high-roller pots.",
  },
  {
    id: "SOVEREIGN_LEGEND",
    name: "Sovereign Syndicate Legend",
    minMmr: 4500,
    maxMmr: 99999,
    badgeColor: "#00F0FF",
    icon: "🔥",
    description: "Top 0.1% apex boss of Famous Society. Unrivaled underworld legend.",
  },
];

export function getRankFromMmr(mmr: number = 1000): MmrRankInfo {
  const currentMmr = Math.max(0, mmr);
  return (
    MMR_RANKS.find(
      (r) => currentMmr >= r.minMmr && currentMmr <= r.maxMmr
    ) || MMR_RANKS[0]
  );
}

export function calculateMmrDelta(
  isWin: boolean,
  playerMmr: number = 1000,
  opponentMmr: number = 1000
): number {
  const kFactor = 32;
  const expectedScore = 1 / (1 + Math.pow(10, (opponentMmr - playerMmr) / 400));
  const actualScore = isWin ? 1 : 0;
  const delta = Math.round(kFactor * (actualScore - expectedScore));
  return delta !== 0 ? delta : isWin ? 15 : -15;
}
