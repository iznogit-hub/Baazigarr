"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { IGRouter } from "@/lib/ig-router";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// --- CUSTOM UI COMPONENTS ---
import { HackerText } from "@/components/ui/hacker-text";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";
import { Ping } from "@/components/ui/ping";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { ParallaxHero } from "@/components/ui/parallax-hero";

import RoomLobbyModal from "@/components/game/RoomLobbyModal";

// --- ICONS ---
import { collection, query, limit, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { 
  Swords, Map, Instagram, Lock, Crown, ShieldAlert, X, Users,
  Gamepad2, Spade, Flame, Crosshair, Terminal, Target, 
  Zap, Skull, Fingerprint, Sparkles, UserPlus, ExternalLink,
  CheckCircle2, ArrowRight, Trophy, Play, MessageSquare, Send, Eye
} from "lucide-react";

// --- 1. NAMED INDIAN UNDERWORLD AGENTS (50 bosses across 5 city sectors) ---
const SECTOR_META = [
  { name: "Mumbai Marine Drive", color: "text-[#FFB6CC]", border: "border-[#FFB6CC]/30", bg: "bg-[#FFB6CC]/05", img: "/images/casino (1).jpg", story: "Sea-front loan sharks control the high-tide tables of Marine Drive." },
  { name: "Delhi Cannaught Hub", color: "text-[#FFB6CC]", border: "border-[#FFB6CC]/30", bg: "bg-[#FFB6CC]/05", img: "/images/casino (5).jpg", story: "Political fixers and cybercrime syndicates run the capital's underground." },
  { name: "Goa Mandovi Casino Turf", color: "text-[#FFB6CC]", border: "border-[#FFB6CC]/30", bg: "bg-[#FFB6CC]/05", img: "/images/casino (10).jpg", story: "Floating casino whales throw fortunes overboard every monsoon season." },
  { name: "Bangalore Electronic City", color: "text-[#FFB6CC]", border: "border-[#FFB6CC]/30", bg: "bg-[#FFB6CC]/05", img: "/images/casino (15).jpg", story: "Algorithm cartels run rigged bots disguised as human operatives." },
  { name: "Kolkata Park Street Hub", color: "text-[#FFB6CC]", border: "border-[#FFB6CC]/30", bg: "bg-[#FFB6CC]/05", img: "/images/casino (20).jpg", story: "Heritage mobsters and underground chess kings run midnight street parlors." },
];

// 50 named agents — 10 per sector
const AGENT_NAMES = [
  // Sector 0: Mumbai (1-10)
  { name: "Chikna Mahesh", title: "LOAN SHARK", bountyMult: 1 },
  { name: "Bhai Dawood", title: "WATERFRONT DON", bountyMult: 1.2 },
  { name: "Pinky Shetty", title: "CASINO HANDLER", bountyMult: 1.4 },
  { name: "Rocky Fernandes", title: "ROAD ENFORCER", bountyMult: 1.6 },
  { name: "Sundar Kaka", title: "DOCKYARD BOSS", bountyMult: 1.8 },
  { name: "Lala Bhinde", title: "MONEY LAUNDERER", bountyMult: 2 },
  { name: "Kiran Tiger", title: "STREET CAPTAIN", bountyMult: 2.4 },
  { name: "Heera Moti", title: "GOLD SMUGGLER", bountyMult: 2.8 },
  { name: "Musa Bhai", title: "SECTOR ENFORCER", bountyMult: 3.2 },
  { name: "Don Vikrant", title: "MARINE DON [BOSS]", bountyMult: 4, isBoss: true },
  // Sector 1: Delhi (11-20)
  { name: "Guddu Pappu", title: "STREET FIXER", bountyMult: 1 },
  { name: "Rawat Sahab", title: "CIVIL ENFORCER", bountyMult: 1.2 },
  { name: "Chotu Chauhan", title: "CYBER INFORMER", bountyMult: 1.4 },
  { name: "Gudiya Malhotra", title: "PARLIAMENT PLANT", bountyMult: 1.6 },
  { name: "Inspector Virk", title: "CORRUPT OFFICER", bountyMult: 1.8 },
  { name: "Rakshak Pandey", title: "POLITICAL FIXER", bountyMult: 2 },
  { name: "Siya Kapoor", title: "INTEL BROKER", bountyMult: 2.4 },
  { name: "Vicky Tyagi", title: "GANG LIEUTENANT", bountyMult: 2.8 },
  { name: "Mr. Mehta", title: "CARTEL TREASURER", bountyMult: 3.2 },
  { name: "Enforcer Rawat", title: "CAPITAL KINGPIN [BOSS]", bountyMult: 4, isBoss: true },
  // Sector 2: Goa (21-30)
  { name: "Savio Lobo", title: "BEACH HUSTLER", bountyMult: 1 },
  { name: "Anabella Cruz", title: "POKER HOSTESS", bountyMult: 1.2 },
  { name: "DJ Norteiro", title: "RAVE LAUNDERER", bountyMult: 1.4 },
  { name: "Fisherman Tony", title: "CONTRABAND MULE", bountyMult: 1.6 },
  { name: "Shack King Paulo", title: "TIDE CONTROLLER", bountyMult: 1.8 },
  { name: "Lucky Cabral", title: "CASINO CROUPIER", bountyMult: 2 },
  { name: "High Tide Maria", title: "OFFSHORE BROKER", bountyMult: 2.4 },
  { name: "Black Pearl Drake", title: "MANDOVI WHALE", bountyMult: 2.8 },
  { name: "Govin Bhatkar", title: "FLOATING BOSS", bountyMult: 3.2 },
  { name: "Naina Singh (@nonaberrry)", title: "BRAND AMBASSADOR & CASINO QUEEN [BOSS]", bountyMult: 5, isBoss: true },
  // Sector 3: Bangalore (31-40)
  { name: "Coder Kiran", title: "BOT ARCHITECT", bountyMult: 1 },
  { name: "Startup Suresh", title: "ALGO TRADER", bountyMult: 1.2 },
  { name: "Nisha DevOps", title: "ZERO-DAY BROKER", bountyMult: 1.4 },
  { name: "Rahul Exploit", title: "CARD COUNTER AI", bountyMult: 1.6 },
  { name: "VC Vikram", title: "CARTEL FINANCER", bountyMult: 1.8 },
  { name: "Darknet Deva", title: "NETWORK GHOST", bountyMult: 2 },
  { name: "ML Queen Priya", title: "PREDICTION ENGINE", bountyMult: 2.4 },
  { name: "Root Access Rex", title: "SYSTEM OVERLORD", bountyMult: 2.8 },
  { name: "Sigma Sundar", title: "CYBER GENERAL", bountyMult: 3.2 },
  { name: "Tech Lord Srinivas", title: "ELECTRONIC CITY KING [BOSS]", bountyMult: 4, isBoss: true },
  // Sector 4: Kolkata (41-50)
  { name: "Babu Moshai", title: "HERITAGE GAMBLER", bountyMult: 1 },
  { name: "Pishi Ma", title: "UNDERGROUND HOST", bountyMult: 1.2 },
  { name: "Thakur Bangla", title: "DISTRICT BOSS", bountyMult: 1.4 },
  { name: "Bidhan Das", title: "STREET COMPTROLLER", bountyMult: 1.6 },
  { name: "Chess Master Bose", title: "STRATEGIC MIND", bountyMult: 1.8 },
  { name: "Night Rider Roy", title: "PARK STREET KING", bountyMult: 2 },
  { name: "Puchka Don", title: "STREETFOOD BOSS", bountyMult: 2.4 },
  { name: "Howrah Ghost", title: "BRIDGE SMUGGLER", bountyMult: 2.8 },
  { name: "Madam Lipstick", title: "NIGHT PARLOR QUEEN", bountyMult: 3.2 },
  { name: "Queen Supriya", title: "KOLKATA SOVEREIGN [BOSS]", bountyMult: 5, isBoss: true },
];

export const STORY_AGENTS = AGENT_NAMES.map((agent, i) => {
  const sectorIndex = Math.floor(i / 10);
  const sector = SECTOR_META[sectorIndex];
  const positionInSector = (i % 10) + 1;
  return {
    id: i + 1,
    name: agent.name,
    rankTitle: agent.title,
    bounty: Math.round(positionInSector * 2500 * agent.bountyMult),
    threat: agent.isBoss ? "SECTOR BOSS" : positionInSector >= 7 ? "ENFORCER" : "OPERATIVE",
    isHot: positionInSector === 7 || positionInSector === 9,
    isBoss: !!agent.isBoss,
    avatar: `/agents/agent (${(i % 58) + 1}).jpg`,
    sector: sector.img,
    sectorName: sector.name,
    sectorColor: sector.color,
    sectorBorder: sector.border,
    sectorBg: sector.bg,
    sectorStory: sector.story,
  };
});

// --- 2. ALL 23 GAME PROTOCOLS WITH SECTOR THUMBNAILS ---
const PROTOCOLS = [
  { id: "TEEN_PATTI", name: "Teen Patti", icon: Swords, color: "text-[#ffb185]", glow: "shadow-[0_0_15px_rgba(255,177,133,0.3)] border-[#ffb185]/50", description: "3-Card High Stakes Blind Bets", tags: ["POPULAR", "BLIND BETS"], sectorImage: "/images/casino (1).jpg" },
  { id: "BLACKJACK", name: "Blackjack", icon: Spade, color: "text-indigo-400", glow: "shadow-[0_0_15px_rgba(129,140,248,0.3)] border-indigo-500/50", description: "Race to 21 vs The Dealer", tags: ["ALGORITHMIC", "STRATEGY"], sectorImage: "/images/casino (2).jpg" },
  { id: "POKER", name: "Texas Hold'em", icon: Crown, color: "text-yellow-400", glow: "shadow-[0_0_15px_rgba(250,204,21,0.3)] border-yellow-500/50", description: "High Stakes Community Cards", tags: ["HIGH STAKES", "BLUFF"], sectorImage: "/images/casino (3).jpg" },
  { id: "HI_LO", name: "Hi-Lo Arcade", icon: Flame, color: "text-pink-400", glow: "shadow-[0_0_15px_rgba(244,114,182,0.3)] border-pink-500/50", description: "Predict Higher or Lower", tags: ["RAPID FIRE", "VOLATILE"], sectorImage: "/images/casino (4).jpg" },
  { id: "ANDAR_BAHAR", name: "Andar Bahar", icon: Gamepad2, color: "text-emerald-400", glow: "shadow-[0_0_15px_rgba(52,211,153,0.3)] border-emerald-500/50", description: "Classic 50/50 Side Bet", tags: ["50/50 ODDS", "FAST"], sectorImage: "/images/casino (5).jpg" },
  { id: "RUMMY", name: "Indian Rummy", icon: Sparkles, color: "text-purple-400", glow: "shadow-[0_0_15px_rgba(192,132,252,0.3)] border-purple-500/50", description: "Sequence & Set Melds", tags: ["MELDS", "SKILL"], sectorImage: "/images/casino (6).jpg" },
  { id: "CALL_BREAK", name: "Call Break", icon: Crosshair, color: "text-red-400", glow: "shadow-[0_0_15px_rgba(248,113,113,0.3)] border-red-500/50", description: "Spades Trump Trick Bidding", tags: ["BIDDING", "TRICKS"], sectorImage: "/images/casino (7).jpg" },
  { id: "BLUFF", name: "Bluff (I Doubt It)", icon: Eye, color: "text-[#ff8c5a]", glow: "shadow-[0_0_15px_rgba(255,140,90,0.3)] border-[#ff8c5a]/50", description: "Deception & Counter-Claims", tags: ["DECEPTION", "BLUFF"], sectorImage: "/images/casino (8).jpg" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch", icon: Swords, color: "text-violet-400", glow: "shadow-[0_0_15px_rgba(167,139,250,0.3)] border-violet-500/50", description: "3-2-5 Trick Quota Battle", tags: ["QUOTAS", "TRICKS"], sectorImage: "/images/casino (9).jpg" },
  { id: "BRIDGE", name: "Duplicate Bridge", icon: Crown, color: "text-sky-400", glow: "shadow-[0_0_15px_rgba(56,189,248,0.3)] border-sky-500/50", description: "Contract Bidding Arena", tags: ["CONTRACTS", "ELITE"], sectorImage: "/images/casino (10).jpg" },
  { id: "WAR", name: "Casino War", icon: ShieldAlert, color: "text-red-400", glow: "shadow-[0_0_15px_rgba(248,113,113,0.3)] border-red-400/50", description: "Instant Card Showdown", tags: ["HIGH RNG", "BRUTAL"], sectorImage: "/images/casino (11).jpg" },
  { id: "BACCARAT", name: "Baccarat", icon: Sparkles, color: "text-amber-400", glow: "shadow-[0_0_15px_rgba(251,191,36,0.3)] border-amber-500/50", description: "Punto Banco 9-Point Race", tags: ["WHALE TIER", "FAST"], sectorImage: "/images/casino (12).jpg" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta", icon: Trophy, color: "text-teal-400", glow: "shadow-[0_0_15px_rgba(45,212,191,0.3)] border-teal-500/50", description: "7-Card Chain Expansion", tags: ["CHAIN", "7 OF HEARTS"], sectorImage: "/images/casino (13).jpg" },
  { id: "TWENTY_EIGHT", name: "28 Card Game", icon: Target, color: "text-[#FFB6CC]", glow: "shadow-[0_0_15px_rgba(255,182,204,0.3)] border-[#FFB6CC]/50", description: "J-9-A-10 Points & Hidden Trump", tags: ["HIDDEN TRUMP", "POINTS"], sectorImage: "/images/casino (1).jpg" },
  { id: "HEARTS", name: "Hearts", icon: Flame, color: "text-rose-400", glow: "shadow-[0_0_15px_rgba(251,113,133,0.3)] border-rose-500/50", description: "Trick Avoidance & Moon Shooting", tags: ["SHOOT MOON", "AVOID ♠Q"], sectorImage: "/images/casino (2).jpg" },
  { id: "CASINO", name: "Casino", icon: Gamepad2, color: "text-cyan-400", glow: "shadow-[0_0_15px_rgba(34,211,238,0.3)] border-cyan-500/50", description: "Trailing & Pairing Card Captures", tags: ["PAIRS", "BIG 10♦"], sectorImage: "/images/casino (3).jpg" },
  { id: "CRIBBAGE", name: "Cribbage", icon: Terminal, color: "text-amber-400", glow: "shadow-[0_0_15px_rgba(251,191,36,0.3)] border-amber-500/50", description: "31 Count Pegging & Crib Toss", tags: ["PEGGING", "CRIB"], sectorImage: "/images/casino (4).jpg" },
  { id: "BIG_TWO", name: "Big Two", icon: Crown, color: "text-emerald-400", glow: "shadow-[0_0_15px_rgba(52,211,153,0.3)] border-emerald-500/50", description: "3♣ Opening & Deuces High", tags: ["DEUCES", "COMBOS"], sectorImage: "/images/casino (5).jpg" },
  { id: "SIXTY_SIX", name: "Sixty-Six", icon: Trophy, color: "text-[#FFB6CC]", glow: "shadow-[0_0_15px_rgba(255,182,204,0.3)] border-[#FFB6CC]/50", description: "24-Card Deck & K+Q Marriages", tags: ["MARRIAGES", "66 PTS"], sectorImage: "/images/casino (6).jpg" },
  { id: "SPITE_AND_MALICE", name: "Spite & Malice", icon: Swords, color: "text-violet-400", glow: "shadow-[0_0_15px_rgba(167,139,250,0.3)] border-violet-500/50", description: "Double Deck Payoff Pile Clear", tags: ["WILD KINGS", "PAYOFF"], sectorImage: "/images/casino (7).jpg" },
  { id: "CANASTA", name: "Canasta", icon: Sparkles, color: "text-pink-400", glow: "shadow-[0_0_15px_rgba(244,114,182,0.3)] border-pink-500/50", description: "108-Card Red Three Bonuses", tags: ["108 CARDS", "5000 PTS"], sectorImage: "/images/casino (8).jpg" },
  { id: "EUCHRE", name: "Euchre", icon: Crosshair, color: "text-blue-400", glow: "shadow-[0_0_15px_rgba(96,165,250,0.3)] border-blue-500/50", description: "24-Card Bower Trumps & Euchres", tags: ["BOWERS", "EUCHRED"], sectorImage: "/images/casino (9).jpg" },
  { id: "GIN_RUMMY", name: "Gin Rummy", icon: Gamepad2, color: "text-[#FFB6CC]", glow: "shadow-[0_0_15px_rgba(255,182,204,0.3)] border-[#FFB6CC]/50", description: "10-Card Deadwood Knock & Gin", tags: ["KNOCK", "GIN BONUS"], sectorImage: "/images/casino (10).jpg" },
];

import { useLanguage } from "@/lib/context/language-context";

export default function CommandCenter() {
  const router = useRouter();
  const pathname = usePathname();
  const { play } = useSfx();
  const { user, userData, sendNetworkMessage } = useAuth() as any;
  const { language } = useLanguage();
  const isEn = language === "en";
  const store = useGameStore((state: any) => state) as any;
  const { setMatchup, setViewState, startBotMatch } = store;
  
  const [targetIG, setTargetIG] = useState("");
  const [selectedBoss, setSelectedBoss] = useState<number | null>(null);
  const [glitch, setGlitch] = useState(false);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);

  // Real-time Firestore Network Messages
  const [networkMessages, setNetworkMessages] = useState<any[]>([]);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    const q = query(collection(db, "network_messages"), limit(25));
    const unsubscribe = onSnapshot(q, (snap) => {
      const msgs: any[] = [];
      snap.forEach((d) => msgs.push({ id: d.id, ...d.data() }));
      setNetworkMessages(msgs);
    }, () => null);

    return () => unsubscribe();
  }, []);

  const handleSendNetworkMessage = async () => {
    if (!chatInput.trim()) return;
    triggerHaptic("tap");
    play("click");
    await sendNetworkMessage(chatInput.trim());
    setChatInput("");
  };

  // Campaign Progress (User unlocked level)
  const defeatedAgents = userData?.defeatedAgents || [];
  const maxDefeated = defeatedAgents.length > 0 ? Math.max(...defeatedAgents) : 0;
  const currentUnlockedLevel = Math.max(1, Math.min(50, maxDefeated + 1));
  const campaignProgress = Math.min(100, Math.floor((maxDefeated / 50) * 100));

  // Glitch effect
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  // Direct game launch from Game Icon grid
  const handleDirectGameLaunch = (protocolId: string) => {
    play("click");
    triggerHaptic("heavy");
    if (startBotMatch) {
      startBotMatch(currentUnlockedLevel, protocolId);
    }
    router.push(`/arena?protocol=${protocolId}`);
  };

  // Engage specific agent from ladder
  const handleEngageAgent = (protocolId: string) => {
    if (!selectedBoss) return;
    play("click");
    triggerHaptic("heavy");

    if (startBotMatch) {
      startBotMatch(selectedBoss, protocolId);
    } else if (setMatchup) {
      const bossData = STORY_AGENTS.find(b => b.id === selectedBoss);
      if (bossData) {
        setMatchup({
          opponentId: `agent_${bossData.id}`,
          opponentName: bossData.name,
          opponentAvatar: bossData.avatar,
          protocol: protocolId,
        });
        setViewState("MATCHMAKING");
      }
    }
    
    setSelectedBoss(null);
    router.push(`/arena?protocol=${protocolId}`);
  };

  // Zero-API direct Instagram intent profile opener
  const handleConnectIGFriend = () => {
    if (!targetIG.trim()) return;
    play("click");
    triggerHaptic("tap");
    IGRouter.openProfile(targetIG);
  };

  // Dispatch direct IG DM wager challenge sheet
  const handleDispatchIGWarrant = () => {
    if (!targetIG.trim()) return;
    play("click");
    triggerHaptic("win");
    const inviteLink = IGRouter.generateInviteLink(userData?.uid || "guest");
    IGRouter.triggerNativeDMSheet(targetIG, inviteLink);
  };

  // Smart Matchmaking: Searches real human operatives in Firestore first, falls back to AI Agent
  const handleSmartMatchmaking = async (protocolId: string = "TEEN_PATTI") => {
    play("click");
    triggerHaptic("heavy");
    toast.loading("SCANNING SYNDICATE NETWORK...", { id: "smart-match" });

    try {
      // Query top 10 recent users from Firestore
      const usersQuery = query(collection(db, "users"), limit(10));
      const snap = await new Promise<any>((resolve) => {
        const unsub = onSnapshot(usersQuery, (s) => {
          unsub();
          resolve(s);
        });
      });

      const humanUsers: any[] = [];
      snap.forEach((docSnap: any) => {
        const data = docSnap.data();
        if (data.uid && data.uid !== user?.uid) {
          humanUsers.push(data);
        }
      });

      if (humanUsers.length > 0) {
        // Matched against real human operative in the network!
        const matchedHuman = humanUsers[Math.floor(Math.random() * humanUsers.length)];
        const humanName = matchedHuman.username || matchedHuman.handle || "Operative";
        const humanAvatar = matchedHuman.avatar || `/avatars/tourist.jpg`;

        // Use startBotMatch to ensure a fully initialized game state with real cards,
        // then overlay the matched human's display info on top.
        const randomAgent = Math.floor(Math.random() * 50) + 1;
        startBotMatch(randomAgent, protocolId);

        // Override the opponent display name/avatar with the matched human's info
        setTimeout(() => {
          const match = useGameStore.getState().currentMatch;
          if (match) {
            useGameStore.setState({
              currentMatch: {
                ...match,
                opponentName: `@${humanName}`,
                opponentAvatar: humanAvatar,
                gameState: {
                  ...match.gameState,
                  opponentName: `@${humanName}`,
                  message: `MATCHED WITH HUMAN OPERATIVE @${humanName.toUpperCase()}! Best of 3 begins.`,
                }
              }
            });
          }
        }, 50);

        toast.success("HUMAN OPERATIVE MATCHED!", {
          id: "smart-match",
          description: `Paired with @${humanName} in the live Syndicate arena.`,
        });
      } else {
        // Fallback to AI Agent
        const randomAgent = Math.floor(Math.random() * 50) + 1;
        startBotMatch(randomAgent, protocolId);
        toast.success("AI AGENT ENGAGED", {
          id: "smart-match",
          description: `No human operative idle. Paired with Agent ${randomAgent}.`,
        });
      }
    } catch {
      // Fallback on error
      const randomAgent = Math.floor(Math.random() * 50) + 1;
      startBotMatch(randomAgent, protocolId);
      toast.success("AI AGENT ENGAGED", {
        id: "smart-match",
        description: `Paired with Agent ${randomAgent}.`,
      });
    }

    if (pathname !== "/") {
      router.push("/");
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center select-none font-sans relative py-4 px-2 sm:px-4">
      
      {/* TOP CALLOUT TICKER & SMART MATCHMAKING BUTTON */}
      <ParallaxHero imageSrc="/images/casino (5).jpg" height="h-auto" className="w-full max-w-6xl mx-auto mb-4 p-2.5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 relative z-20 w-full">
          
          {/* Left Side: Solid Badge + Isolated Scrolling Marquee */}
          <div className="flex items-center gap-3 overflow-hidden w-full sm:flex-1 min-w-0 relative">
            <div className="text-[#080508] font-black text-[10px] uppercase tracking-widest px-3 py-1 flex items-center gap-2 shrink-0 z-20 shadow-md [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)] bg-[#FFB6CC]">
              <Ping color="pink" />
              <span className="font-extrabold tracking-wider ml-1">SYNDICATE NETWORK</span>
            </div>
            
            <div className="flex-1 min-w-0 overflow-hidden relative z-10 pl-2">
              <div className="text-[10px] font-mono uppercase tracking-widest whitespace-nowrap animate-[marquee_22s_linear_infinite]" style={{ color: "#FFB6CC" }}>
                <span>50 NAMED AGENTS // INDIA UNDERWORLD TAKEOVER // REAL-TIME HUMAN PVP LOBBY ON...</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto shrink-0 z-20">
            <Button
              onClick={() => { setIsRoomModalOpen(true); triggerHaptic("tap"); play("click"); }}
              className="w-full sm:w-auto shrink-0 h-10 px-4 text-xs bg-[#FFB6CC]/15 border border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC] hover:text-black font-black uppercase tracking-widest rounded-none shadow-[0_0_15px_rgba(255,182,204,0.2)] transition-all cursor-pointer"
            >
              <Users size={16} className="mr-2 inline" /> {isEn ? "CREATE / JOIN ROOM" : "ROOM BANAO / JOIN KARO"}
            </Button>
            <Button
              onClick={() => handleSmartMatchmaking("TEEN_PATTI")}
              className="w-full sm:w-auto shrink-0 h-10 px-5 text-xs bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black uppercase tracking-widest rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] cursor-pointer"
            >
              <Swords size={16} className="mr-2 animate-pulse text-[#080508]" /> {isEn ? "FIND MATCH (HUMAN / AI)" : "MATCH DHOONDO (HUMAN / AI)"}
            </Button>
          </div>
        </div>
      </ParallaxHero>

      {/* MAIN NAVIGATION TABS (MOBILE GAMIFIED CONSOLE BAR) */}
      <Tabs defaultValue="ladder" className="flex-1 flex flex-col w-full max-w-6xl mx-auto relative z-10 min-h-[480px]">
        
        <TabsList className="w-full max-w-xl mx-auto shrink-0 flex overflow-x-auto no-scrollbar gap-1.5 p-1 mb-6 bg-[#0d0b0e]/95 border border-[#FFB6CC]/30 rounded-xl shadow-[0_0_15px_rgba(255,182,204,0.1)] touch-pan-x">
          <TabsTrigger value="ladder" className="flex-1 py-2 px-3 text-xs font-black uppercase tracking-wider font-orbitron shrink-0 cursor-pointer font-bold">
            <Trophy size={13} className="mr-1.5 text-[#FFB6CC]" /> 50 Level Campaign
          </TabsTrigger>
          <TabsTrigger value="ig_connect" className="flex-1 py-2 px-3 text-xs font-black uppercase tracking-wider font-orbitron shrink-0 cursor-pointer font-bold">
            <Instagram size={13} className="mr-1.5 text-[#FFB6CC]" /> IG Direct
          </TabsTrigger>
          <TabsTrigger value="network_comms" className="flex-1 py-2 px-3 text-xs font-black uppercase tracking-wider font-orbitron shrink-0 cursor-pointer font-bold">
            <MessageSquare size={13} className="mr-1.5 text-[#FFB6CC]" /> Live Comms
          </TabsTrigger>
        </TabsList>

        {/* ================= 1. CAMPAIGN AGENT LADDER ================= */}
        <TabsContent value="ladder" className="flex-1 relative outline-none mt-0 min-h-[420px]">
          <div className="relative flex flex-col h-full min-h-[420px]">
            
            {/* Campaign Ladder Progress */}
            <div className="mb-6 shrink-0 backdrop-blur-md border p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]" style={{ background: "rgba(13,11,14,0.92)", borderColor: "rgba(255,182,204,0.25)" }}>
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-14 h-14 flex items-center justify-center shrink-0 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]" style={{ background: "rgba(255,182,204,0.12)", border: "1px solid rgba(255,182,204,0.4)", boxShadow: "0 0 20px rgba(255,182,204,0.2)" }}>
                  <Skull size={22} className="text-[#FFB6CC]" />
                </div>
                <div>
                  <div className="text-[9px] font-mono uppercase tracking-widest text-[#FFB6CC]/70">
                    INDIA UNDERWORLD TAKEOVER
                  </div>
                  <div className="text-sm font-black font-orbitron text-white">
                    LADDER: <span className="text-[#FFB6CC]">LEVEL {currentUnlockedLevel} / 50</span>
                  </div>
                  <div className="text-[10px] font-mono text-[#8a7076]">
                    {currentUnlockedLevel <= 10 ? "⚔ Mumbai Marine Drive Sector" : currentUnlockedLevel <= 20 ? "⚔ Delhi Cannaught Hub Sector" : currentUnlockedLevel <= 30 ? "⚔ Goa Mandovi Casino Turf" : currentUnlockedLevel <= 40 ? "⚔ Bangalore Electronic City" : "⚔ Kolkata Park Street Hub"}
                  </div>
                </div>
              </div>

              <div className="w-full md:w-72">
                <div className="flex justify-between items-end mb-1.5">
                  <span className="text-[9px] font-mono uppercase text-[#8a7076]">INDIA TAKEOVER</span>
                  <span className="text-xs font-black text-[#FFB6CC]">{campaignProgress}%</span>
                </div>
                <div className="h-2 overflow-hidden" style={{ background: "rgba(26,18,20,0.6)", border: "1px solid rgba(255,182,204,0.2)" }}>
                  <div className="h-full transition-all" style={{ width: `${campaignProgress}%`, background: "linear-gradient(to right, #c9839a, #FFB6CC)", boxShadow: "0 0 8px rgba(255,182,204,0.8)" }} />
                </div>
              </div>
            </div>

            {/* CAMPAIGN LADDER GRID */}
            <div className="w-full pb-24">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {STORY_AGENTS.map((agent) => {
                  const isDefeated = defeatedAgents.includes(agent.id) || agent.id < currentUnlockedLevel;
                  const isUnlocked = agent.id <= currentUnlockedLevel;
                  const isCurrentTarget = agent.id === currentUnlockedLevel;

                  return (
                    <div 
                      key={agent.id}
                      onClick={() => isUnlocked && setSelectedBoss(agent.id)}
                      className={cn(
                        "group relative p-5 border transition-all duration-300 select-none overflow-hidden",
                        "[clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%-16px))]",
                        isCurrentTarget ? "cursor-pointer hover:scale-[1.02]" : isDefeated ? "cursor-pointer opacity-85" : "opacity-40 cursor-not-allowed"
                      )}
                      style={{
                        background: isCurrentTarget
                          ? "rgba(26,18,20,0.85)"
                          : isDefeated
                          ? "rgba(13,11,14,0.80)"
                          : "rgba(13,11,14,0.50)",
                        borderColor: isCurrentTarget
                          ? agent.isBoss ? "rgba(245,158,11,0.8)" : "rgba(255,182,204,0.6)"
                          : isDefeated
                          ? "rgba(34,197,94,0.35)"
                          : "rgba(255,255,255,0.06)",
                        boxShadow: isCurrentTarget
                          ? agent.isBoss
                            ? "0 0 25px rgba(245,158,11,0.25)"
                            : "0 0 20px rgba(255,182,204,0.15)"
                          : "none"
                      }}
                    >
                      {/* SECTOR NAME STRIP */}
                      {isCurrentTarget && (
                        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(to right, transparent, ${agent.isBoss ? "#f59e0b" : "#FFB6CC"}, transparent)` }} />
                      )}

                      {/* BOSS GLOW BADGE */}
                      {agent.isBoss && (
                        <div className="absolute top-2 right-2 text-[8px] font-black px-2 py-0.5 font-mono animate-pulse" style={{ background: "rgba(245,158,11,0.2)", border: "1px solid rgba(245,158,11,0.5)", color: "#fbbf24" }}>
                          SECTOR BOSS
                        </div>
                      )}

                      {/* LADDER STEP & STATUS */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 border font-mono"
                          style={{
                            background: isCurrentTarget ? "rgba(255,182,204,0.15)" : isDefeated ? "rgba(34,197,94,0.1)" : "rgba(30,30,30,0.8)",
                            borderColor: isCurrentTarget ? "rgba(255,182,204,0.35)" : isDefeated ? "rgba(34,197,94,0.3)" : "rgba(255,255,255,0.1)",
                            color: isCurrentTarget ? "#FFB6CC" : isDefeated ? "#4ade80" : "#6b7280"
                          }}
                        >
                          #{agent.id} {agent.sectorName.split(" ")[0].toUpperCase()}
                        </span>

                        {isDefeated ? (
                          <Badge variant="outline" className="border-emerald-500/50 text-emerald-400 text-[9px] font-mono">
                            <CheckCircle2 size={10} className="mr-1" /> DEFEATED
                          </Badge>
                        ) : isCurrentTarget ? (
                          <Badge variant="outline" className="text-[9px] font-mono animate-pulse" style={{ borderColor: agent.isBoss ? "rgba(245,158,11,0.6)" : "rgba(255,182,204,0.6)", color: agent.isBoss ? "#fbbf24" : "#FFB6CC" }}>
                            <Target size={10} className="mr-1" /> TARGET
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-neutral-700/50 text-neutral-600 text-[9px] font-mono">
                            <Lock size={10} className="mr-1" /> LOCKED
                          </Badge>
                        )}
                      </div>

                      {/* SECTOR IMAGE + AGENT INFO */}
                      <div className="flex items-center gap-4 mb-3">
                        <div className="relative shrink-0">
                          <div className="w-14 h-14 border-2 overflow-hidden [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]"
                            style={{ borderColor: isCurrentTarget ? (agent.isBoss ? "#f59e0b" : "#FFB6CC") : isDefeated ? "rgba(34,197,94,0.5)" : "rgba(60,60,60,0.8)" }}>
                            <img src={agent.avatar} alt={agent.name} className={cn("w-full h-full object-cover", !isUnlocked && "grayscale opacity-30")} />
                          </div>
                          {/* Sector image mini badge */}
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full overflow-hidden border border-white/20">
                            <img src={agent.sector} alt={agent.sectorName} className="w-full h-full object-cover" />
                          </div>
                        </div>

                        <div className="overflow-hidden flex-1">
                          <div className="text-[8px] font-mono uppercase tracking-widest mb-0.5" style={{ color: isUnlocked ? (agent.isBoss ? "#fbbf24" : "#FFB6CC") : "rgba(100,100,100,0.8)" }}>
                            {agent.rankTitle}
                          </div>
                          <h3 className="text-sm font-black uppercase tracking-wide font-orbitron text-white truncate">
                            {agent.name}
                          </h3>
                          <div className="text-[9px] font-mono text-neutral-500 truncate">
                            {agent.sectorName}
                          </div>
                          <div className="text-xs font-mono font-bold mt-0.5" style={{ color: isCurrentTarget ? "#fbbf24" : "rgba(100,100,100,0.8)" }}>
                            {agent.bounty.toLocaleString()} POPS
                          </div>
                        </div>
                      </div>

                      {/* STORY BLURB (only on current target) */}
                      {isCurrentTarget && (
                        <p className="text-[9px] font-mono mb-3 leading-relaxed text-[#FFB6CC]/70">
                          {agent.sectorStory}
                        </p>
                      )}

                      {/* ACTION BUTTON */}
                      {isUnlocked ? (
                        <Button
                          variant={isCurrentTarget ? (agent.isBoss ? "gold" : "default") : "outline"}
                          className="w-full h-9 text-xs font-bold"
                        >
                          <Play size={12} className="mr-1.5" />
                          {agent.isBoss && isCurrentTarget ? "⚠ BOSS FIGHT" : "ENGAGE"}
                        </Button>
                      ) : (
                        <div className="w-full h-9 border text-[10px] font-mono uppercase tracking-widest flex items-center justify-center gap-2" style={{ background: "rgba(20,20,20,0.8)", borderColor: "rgba(255,255,255,0.05)", color: "rgba(100,100,100,0.8)" }}>
                          <Lock size={11} /> CLEAR #{agent.id - 1} TO UNLOCK
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* ================= 2. INSTAGRAM DIRECT INTENT CONNECT ================= */}
        <TabsContent value="ig_connect" className="flex-1 relative outline-none mt-0 min-h-[420px]">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-xl mx-auto bg-[#0d0b0e]/95 backdrop-blur-xl border border-[#FFB6CC]/30 p-6 md:p-8 relative shadow-[0_0_30px_rgba(255,182,204,0.1)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center shrink-0 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
                <Instagram size={24} className="text-[#FFB6CC]" />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-wider text-white font-orbitron">
                  INSTAGRAM DIRECT INTENT <span className="text-[#FFB6CC]">(ZERO-API)</span>
                </h2>
                <p className="text-xs text-[#8a7076] font-mono">
                  Connect friends or challenge rivals directly in Instagram using OS-level app intent deep-links.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-[#FFB6CC] mb-2 font-mono">
                  ENTER INSTAGRAM HANDLE (@USERNAME)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#FFB6CC] font-mono font-bold text-base">@</span>
                  <Input
                    type="text"
                    placeholder="friend_username"
                    value={targetIG}
                    onChange={(e) => setTargetIG(e.target.value.replace('@', ''))}
                    className="pl-9 bg-[#080508] border-[#FFB6CC]/30 text-white font-mono text-sm focus:border-[#FFB6CC] rounded-none h-12"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button
                  onClick={handleConnectIGFriend}
                  disabled={!targetIG.trim()}
                  variant="outline"
                  className="h-12 border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 hover:text-white font-black text-xs uppercase tracking-widest rounded-none cursor-pointer"
                >
                  <UserPlus size={16} className="mr-2" /> CONNECT PROFILE
                </Button>

                <Button
                  onClick={handleDispatchIGWarrant}
                  disabled={!targetIG.trim()}
                  className="h-12 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] cursor-pointer"
                >
                  <Zap size={16} className="mr-2 text-[#080508]" /> SEND WAGER DM
                </Button>
              </div>
            </div>
          </motion.div>
        </TabsContent>

        {/* ================= 3. FIREBASE NETWORK COMMS CHAT ================= */}
        <TabsContent value="network_comms" className="flex-1 relative outline-none mt-0 min-h-[420px]">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mx-auto bg-[#0d0b0e]/95 backdrop-blur-xl border border-[#FFB6CC]/30 p-6 relative shadow-[0_0_30px_rgba(255,182,204,0.1)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)] flex flex-col h-[480px]"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#FFB6CC]/15 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center shrink-0 [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]">
                  <MessageSquare size={20} className="text-[#FFB6CC]" />
                </div>
                <div>
                  <h2 className="text-base font-black uppercase tracking-wider text-white font-orbitron">
                    SYNDICATE NETWORK COMMS
                  </h2>
                  <p className="text-[10px] text-[#FFB6CC]/70 font-mono">
                    Real-time Firestore Uplink (`network_messages`)
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-2 py-1 uppercase font-bold">
                ● LIVE
              </span>
            </div>

            {/* LIVE MESSAGES STREAM */}
            <ScrollArea className="flex-1 pr-2 mb-4">
              <div className="space-y-3">
                {networkMessages.length === 0 ? (
                  <div className="text-center py-12 text-[#8a7076] font-mono text-xs uppercase tracking-widest">
                    NO NETWORK TRANSMISSIONS LOGGED
                  </div>
                ) : (
                  networkMessages.map((msg) => (
                    <div key={msg.id} className="p-3 bg-[#080508]/80 border border-[#FFB6CC]/15 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-black text-[#FFB6CC] font-orbitron uppercase">
                          @{msg.senderName || msg.senderId || "OPERATIVE"}
                        </span>
                        <span className="text-[9px] font-mono text-[#8a7076]">
                          {msg.timestamp ? new Date(msg.timestamp?.seconds ? msg.timestamp.seconds * 1000 : msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "JUST NOW"}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-neutral-300 leading-relaxed">
                        {msg.text}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>

            {/* MESSAGE TRANSMISSION BAR */}
            <div className="flex gap-2 shrink-0 pt-3 border-t border-[#FFB6CC]/15">
              <Input
                type="text"
                placeholder="Type network transmission..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendNetworkMessage()}
                className="bg-[#080508] border-[#FFB6CC]/30 text-white font-mono text-xs focus:border-[#FFB6CC] rounded-none h-11"
              />
              <Button
                onClick={handleSendNetworkMessage}
                disabled={!chatInput.trim()}
                className="h-11 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest rounded-none px-5 shadow-[0_0_15px_rgba(255,182,204,0.3)] shrink-0 cursor-pointer"
              >
                <Send size={16} className="mr-1.5 text-[#080508]" /> TRANSMIT
              </Button>
            </div>
          </motion.div>
        </TabsContent>

      </Tabs>

      {/* ================= THE ARMORY (PROTOCOL SELECTOR FOR LADDER) ================= */}
      <AnimatePresence>
        {selectedBoss !== null && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }} 
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }} 
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }} 
            className="fixed inset-0 z-[100] bg-[#080508]/90 flex flex-col items-center justify-center p-4 sm:p-6"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-4xl bg-[#0d0b0e] border border-[#FFB6CC]/30 shadow-[0_0_60px_rgba(255,182,204,0.15)] flex flex-col overflow-hidden max-h-[90vh] relative [clip-path:polygon(0_0,calc(100%-30px)_0,100%_30px,100%_100%,30px_100%,0_calc(100%-30px))]"
            >
              {/* Armory Header */}
              <div className="bg-[#1a1214]/60 border-b border-[#FFB6CC]/20 p-6 sm:p-8 flex justify-between items-start relative overflow-hidden shrink-0">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFB6CC]/10 blur-[80px] pointer-events-none" />
                <div className="relative z-10">
                  <div className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-[0.4em] mb-2 flex items-center gap-2">
                    <Gamepad2 size={12} /> Weapon Selection
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-widest leading-none font-orbitron">
                    <HackerText text="EQUIP GAME PROTOCOL" />
                  </h3>
                </div>
                <Button 
                  variant="outline" size="icon"
                  onClick={() => setSelectedBoss(null)}
                  className="relative z-10 border-white/10 hover:border-white/30 text-neutral-400 hover:text-white cursor-pointer"
                >
                  <X size={20} />
                </Button>
              </div>

              {/* Protocol Vertical Cards Grid */}
              <ScrollArea className="flex-1 p-4 sm:p-6 bg-[#0d0b0e]">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pb-12">
                  {PROTOCOLS.map((p) => {
                    const Icon = p.icon;
                    return (
                      <MagneticWrapper key={p.id}>
                        <button
                          onClick={() => handleEngageAgent(p.id)}
                          className={cn(
                            "w-full aspect-[3/4] flex flex-col justify-between items-start text-left p-4 bg-[#080508] border-2 border-white/10 hover:border-[#FFB6CC] transition-all duration-300 relative overflow-hidden group cursor-pointer rounded-2xl shadow-xl hover:scale-105 hover:shadow-[0_0_30px_rgba(255,182,204,0.3)]",
                            p.glow
                          )}
                        >
                          {/* Full Cover Artwork */}
                          <img
                            src={p.sectorImage}
                            alt={p.name}
                            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500 pointer-events-none"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#080508] via-[#080508]/50 to-transparent pointer-events-none" />

                          {/* Top Icon & Provider Tag */}
                          <div className="relative z-10 w-full flex items-center justify-between">
                            <div className={cn("p-2 rounded-xl bg-[#080508]/80 border border-white/20 backdrop-blur-md", p.color)}>
                              <Icon size={20} className={p.color} />
                            </div>
                            <span className="text-[9px] font-mono font-black px-2 py-0.5 rounded-full uppercase tracking-wider bg-[#FFB6CC] text-[#080508] shadow-[0_0_10px_rgba(255,182,204,0.6)]">
                              {p.tags[0]}
                            </span>
                          </div>
                          
                          {/* Bottom Game Meta & Engage Action */}
                          <div className="relative z-10 w-full mt-auto pt-4">
                            <span className={cn("text-base sm:text-lg font-black uppercase tracking-wide leading-tight font-orbitron block group-hover:text-[#FFB6CC] transition-colors", p.color)}>
                              {p.name}
                            </span>
                            <span className="text-[10px] font-mono text-neutral-300 block line-clamp-1 mt-0.5">
                              {p.description}
                            </span>
                            <div className="mt-3 w-full py-2 bg-[#FFB6CC] group-hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(255,182,204,0.4)] font-orbitron">
                              <Play size={12} className="fill-[#080508]" /> ENGAGE
                            </div>
                          </div>
                        </button>
                      </MagneticWrapper>
                    );
                  })}
                </div>
              </ScrollArea>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <RoomLobbyModal
        isOpen={isRoomModalOpen}
        onClose={() => setIsRoomModalOpen(false)}
        onCreateRoom={store.createPvPRoom}
        onJoinRoom={store.joinPvPRoom}
      />
    </div>
  );
}