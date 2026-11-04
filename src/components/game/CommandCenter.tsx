"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Swords, ShieldAlert, Users, Flame, Crosshair, Zap, Skull, 
  Sparkles, CheckCircle2, ArrowRight, Trophy, Play, MapPin, 
  Layers, Volume2, Crown, RefreshCw, Activity, Target
} from "lucide-react";

import RoomLobbyModal from "@/components/game/RoomLobbyModal";

// =========================================================================
// 1. 50 GLOBAL OCCULT AGENTS & ROGUE SHIKIGAMI (5 GLOBAL SECTORS)
// =========================================================================
export const SECTOR_META = [
  { name: "Seoul Gangnam Grid", color: "text-[#FCEE0A]", border: "border-[#FCEE0A]/40", bg: "bg-[#FCEE0A]/05", img: "/images/casino (1).jpg", story: "K-Pop agency towers infested with high-speed trainee demons and shadow idols." },
  { name: "Neo-Tokyo Akihabara Hub", color: "text-[#00F0FF]", border: "border-[#00F0FF]/40", bg: "bg-[#00F0FF]/05", img: "/images/casino (2).jpg", story: "Cursed cyber-samurais and rogue android shikigami haunting neon alleys." },
  { name: "London Underground Arcana", color: "text-[#FF2A4D]", border: "border-[#FF2A4D]/40", bg: "bg-[#FF2A4D]/05", img: "/images/casino (3).jpg", story: "Occult Victorian catacombs where rogue high-priestesses summon ancient hexes." },
  { name: "New York Shadow District", color: "text-[#39FF14]", border: "border-[#39FF14]/40", bg: "bg-[#39FF14]/05", img: "/images/casino (4).jpg", story: "Wall Street curse brokers financing illegal Apex-tier demon gladiators." },
  { name: "Dubai Skyscraper Spire", color: "text-[#FF7700]", border: "border-[#FF7700]/40", bg: "bg-[#FF7700]/05", img: "/images/casino (5).jpg", story: "High-altitude cloud palaces guarded by colossal Sultan-grade Archdemons." },
];

const AGENT_NAMES = [
  // Sector 0: Seoul (1-10)
  { name: "Min-Jun", title: "GANGNAM TRAINEE", bountyMult: 1 },
  { name: "Cha-Eun", title: "SYNTH-VOICE ROGUE", bountyMult: 1.2 },
  { name: "Ji-Woo", title: "BLADE DANCER", bountyMult: 1.4 },
  { name: "Hyun-Bin", title: "OCCULT RAPPER", bountyMult: 1.6 },
  { name: "Soo-Jin", title: "HEX PRODUCER", bountyMult: 1.8 },
  { name: "Tae-Min", title: "SHADOW IDOL", bountyMult: 2 },
  { name: "Yu-Jin", title: "GANGNAM EXEC", bountyMult: 2.4 },
  { name: "Dae-Sung", title: "AGENCY ENFORCER", bountyMult: 2.8 },
  { name: "Sora", title: "CURSED DEBUTANTE", bountyMult: 3.2 },
  { name: "Overlord Min-Jun", title: "SEOUL SPECIAL GRADE [BOSS]", bountyMult: 4, isBoss: true },
  
  // Sector 1: Neo-Tokyo (11-20)
  { name: "Ren", title: "GLITCH SAMURAI", bountyMult: 1 },
  { name: "Kaito", title: "SYNTH CASTER", bountyMult: 1.2 },
  { name: "Aoi", title: "CYBER KITSUNE", bountyMult: 1.4 },
  { name: "Tetsuo", title: "NEO RONIN", bountyMult: 1.6 },
  { name: "Hana", title: "MECHA MAIDEN", bountyMult: 1.8 },
  { name: "Shin", title: "CORRUPT SENSEI", bountyMult: 2 },
  { name: "Rin", title: "PULSE BLADER", bountyMult: 2.4 },
  { name: "Kenji", title: "DATA REAPER", bountyMult: 2.8 },
  { name: "Akane", title: "BLOOD PHANTOM", bountyMult: 3.2 },
  { name: "Shogun Ryu", title: "AKIHABARA ARCH-SHOGUN [BOSS]", bountyMult: 4, isBoss: true },

  // Sector 2: London (21-30)
  { name: "Arthur", title: "CATACOMB REVENANT", bountyMult: 1 },
  { name: "Victoria", title: "VICTORIAN SHADE", bountyMult: 1.2 },
  { name: "Edward", title: "CLOCKWORK HEXER", bountyMult: 1.4 },
  { name: "Eleanor", title: "CHELSEA WITCH", bountyMult: 1.6 },
  { name: "Gideon", title: "SOUL ALCHEMIST", bountyMult: 1.8 },
  { name: "Penelope", title: "BLOOD COUNTESS", bountyMult: 2 },
  { name: "Sterling", title: "IRON PALADIN", bountyMult: 2.4 },
  { name: "Mortimer", title: "CRYPT WARDEN", bountyMult: 2.8 },
  { name: "Gwendolyn", title: "RAVEN PRIESTESS", bountyMult: 3.2 },
  { name: "Lord Blackwood", title: "UNDERGROUND OVERLORD [BOSS]", bountyMult: 5, isBoss: true },

  // Sector 3: New York (31-40)
  { name: "Vance", title: "WALL STREET BROKER", bountyMult: 1 },
  { name: "Morgan", title: "SHADOW TRADER", bountyMult: 1.2 },
  { name: "Drake", title: "HUDSON BRUISER", bountyMult: 1.4 },
  { name: "Chloe", title: "MANHATTAN SIREN", bountyMult: 1.6 },
  { name: "Goliath", title: "BRONX TITAN", bountyMult: 1.8 },
  { name: "Lexi", title: "SUBWAY SPECTRE", bountyMult: 2 },
  { name: "Mason", title: "ERIDIUM SMUGGLER", bountyMult: 2.4 },
  { name: "Damian", title: "BLOOD ARBITER", bountyMult: 2.8 },
  { name: "Serena", title: "APEX HANDLER", bountyMult: 3.2 },
  { name: "Archon Vance", title: "MANHATTAN CURSE TYCOON [BOSS]", bountyMult: 4, isBoss: true },

  // Sector 4: Dubai (41-50)
  { name: "Tariq", title: "SAND VANGUARD", bountyMult: 1 },
  { name: "Layla", title: "MIRAGE ASSASSIN", bountyMult: 1.2 },
  { name: "Farooq", title: "GOLDEN GOLEM", bountyMult: 1.4 },
  { name: "Zayn", title: "SKYLINE STRIKER", bountyMult: 1.6 },
  { name: "Yasmin", title: "DUNE CONDUIT", bountyMult: 1.8 },
  { name: "Kareem", title: "SPIRE SENTINEL", bountyMult: 2 },
  { name: "Samira", title: "BLOOD FALCONER", bountyMult: 2.4 },
  { name: "Rashid", title: "SUN EMPEROR", bountyMult: 2.8 },
  { name: "Noor", title: "CELESTIAL EMPRESS", bountyMult: 3.2 },
  { name: "Sultan Azazel", title: "SPIRE ARCHDEMON [WORLD BOSS]", bountyMult: 5, isBoss: true },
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
    threat: agent.isBoss ? "SECTOR BOSS" : positionInSector >= 7 ? "ENFORCER" : "CURSED OPERATIVE",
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

// Kai interactive speech lines
const KAI_VOICE_LINES = [
  "My daggers are tuned to 128 BPM, Commander. Ready when you are.",
  "Point me at the curse. I will carve a clean path.",
  "Domain Expansion is primed and pre-warmed for the stage.",
  "Black Flash on deck. Let's make this showdown unforgettable.",
  "That curse thought they had stage presence? Watch this.",
  "Army's locked in formation. Give the word, Commander!"
];

export default function CommandCenter() {
  const router = useRouter();
  const { userData } = useAuth() as any;
  const { play } = useSfx();
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const createPvPRoom = useGameStore((state: any) => state.createPvPRoom);
  const joinPvPRoom = useGameStore((state: any) => state.joinPvPRoom);

  const [activeKaiState, setActiveKaiState] = useState<string>("kai_idle.gif");
  const [speechBubble, setSpeechBubble] = useState<string>(KAI_VOICE_LINES[0]);
  const [isPvPModalOpen, setIsPvPModalOpen] = useState(false);
  const [selectedGameMode, setSelectedGameMode] = useState<"1v1" | "3v3" | "RAID">("1v1");

  const currentSector = SECTOR_META[0];
  const targetBoss = STORY_AGENTS[0];

  // Interact with Kai
  const handleTapKai = () => {
    triggerHaptic("heavy");
    play("click");
    
    // Cycle voice lines
    const nextLine = KAI_VOICE_LINES[Math.floor(Math.random() * KAI_VOICE_LINES.length)];
    setSpeechBubble(nextLine);
    
    // Trigger quick attack or dodge reaction
    const reactions = ["kai_attack.gif", "kai_dodge.gif", "kai_sprint.gif"];
    const reaction = reactions[Math.floor(Math.random() * reactions.length)];
    setActiveKaiState(reaction);

    setTimeout(() => {
      setActiveKaiState("kai_idle.gif");
    }, 1800);
  };

  // Launch Showdown Arena
  const handleDeployShowdown = () => {
    triggerHaptic("win");
    play("win");
    if (startBotMatch) {
      startBotMatch(1, "SHOWDOWN");
    }
    router.push("/demon-idol");
  };

  // Handle PvP 3v3 / Friend Clash
  const handleHostPvP = async () => {
    triggerHaptic("heavy");
    play("click");
    if (createPvPRoom) {
      const res = await createPvPRoom("SHOWDOWN", "cyber_stadium");
      if (res?.code) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(res.code);
        }
        toast.success("OCCULT PACT CODE CREATED!", {
          description: `Code: ${res.code} copied! Send to an ally for live 3v3 clash!`,
        });
        setIsPvPModalOpen(true);
      }
    } else {
      setIsPvPModalOpen(true);
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between p-3 sm:p-6 text-foreground select-none relative min-h-full">
      
      {/* =========================================================================
          TOP COMMAND BRIDGE INTEL BAR
          ========================================================================= */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        
        {/* CONSOLE 1: SECTOR CORRUPTION INTEL */}
        <div 
          className="bg-[#10121A] border-2 border-black p-3 shadow-[3px_3px_0px_#000] relative overflow-hidden"
          style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[9px] font-mono font-black text-[#FCEE0A] flex items-center gap-1.5 uppercase">
              <MapPin size={12} className="text-[#FCEE0A]" /> ACTIVE SECTOR
            </span>
            <span className="text-[8px] font-mono px-1.5 py-0.2 bg-[#FF2A4D] text-white font-black border border-black">
              CORRUPTION: 45%
            </span>
          </div>
          <div className="font-mono font-black text-sm text-white tracking-tight">
            {currentSector.name}
          </div>
          <p className="text-[10px] font-mono text-zinc-400 mt-1 line-clamp-1">
            {currentSector.story}
          </p>
        </div>

        {/* CONSOLE 2: TARGET ROGUE SHIKIGAMI */}
        <div 
          className="bg-[#10121A] border-2 border-black p-3 shadow-[3px_3px_0px_#000] relative overflow-hidden"
          style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[9px] font-mono font-black text-[#00F0FF] flex items-center gap-1.5 uppercase">
              <Crosshair size={12} className="text-[#00F0FF]" /> TARGET EXORCISM
            </span>
            <span className="text-[8px] font-mono px-1.5 py-0.2 bg-[#FCEE0A] text-black font-black border border-black">
              SPECIAL GRADE
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <img src={targetBoss.avatar} alt={targetBoss.name} className="w-8 h-8 border border-black object-cover" />
            <div>
              <div className="font-mono font-black text-xs text-white">{targetBoss.name}</div>
              <div className="text-[9px] font-mono text-[#00F0FF]">{targetBoss.rankTitle}</div>
            </div>
            <div className="ml-auto text-right">
              <div className="text-[8px] font-mono text-zinc-400">BOUNTY</div>
              <div className="text-[11px] font-mono font-black text-[#FCEE0A]">{targetBoss.bounty.toLocaleString()} 🪙</div>
            </div>
          </div>
        </div>

        {/* CONSOLE 3: OCCULT SQUAD COMBAT POWER */}
        <div 
          className="bg-[#10121A] border-2 border-black p-3 shadow-[3px_3px_0px_#000] relative overflow-hidden"
          style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[9px] font-mono font-black text-[#39FF14] flex items-center gap-1.5 uppercase">
              <ShieldAlert size={12} className="text-[#39FF14]" /> SQUAD COMBAT POWER
            </span>
            <span className="text-[8px] font-mono px-1.5 py-0.2 bg-[#39FF14] text-black font-black border border-black">
              5 TIERS ACTIVE
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="font-mono font-black text-lg text-white tracking-tight">
              84,200 <span className="text-xs text-[#39FF14]">CP</span>
            </div>
            <div className="text-[9px] font-mono text-zinc-400 text-right">
              VANGUARD: <span className="text-[#FCEE0A] font-black">KAI (ARCANA 0)</span>
            </div>
          </div>
          {/* Quick squad tier dots */}
          <div className="flex items-center gap-1 mt-2">
            <span className="text-[8px] font-mono text-zinc-400">ROSTER:</span>
            <span className="px-1 py-0.2 bg-zinc-800 text-[8px] font-mono text-zinc-300">450 Swarm</span>
            <span className="px-1 py-0.2 bg-zinc-800 text-[8px] font-mono text-zinc-300">120 Trainees</span>
            <span className="px-1 py-0.2 bg-zinc-800 text-[8px] font-mono text-zinc-300">45 Ciphers</span>
            <span className="px-1 py-0.2 bg-zinc-800 text-[8px] font-mono text-zinc-300">12 Titans</span>
            <span className="px-1 py-0.2 bg-[#FF2A4D] text-[8px] font-mono text-white font-black">1 Apex</span>
          </div>
        </div>

      </div>

      {/* =========================================================================
          CENTER STAGE: KAI INTERACTIVE CHARACTER HOLO-PEDESTAL
          ========================================================================= */}
      <div className="relative flex-1 flex flex-col items-center justify-center my-2 sm:my-4">
        
        {/* Holographic Summoning Circle on Ground */}
        <div className="absolute bottom-2 sm:bottom-4 w-72 sm:w-96 h-20 sm:h-24 bg-gradient-to-r from-transparent via-[#FCEE0A]/15 to-transparent rounded-[100%] border-t-2 border-[#FCEE0A]/40 blur-xs animate-pulse pointer-events-none" />
        <div className="absolute bottom-1 sm:bottom-3 w-56 sm:w-80 h-14 sm:h-16 bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent rounded-[100%] pointer-events-none" />

        {/* Kai Speech Bubble Toast */}
        <motion.div 
          key={speechBubble}
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="relative z-20 mb-2 max-w-sm px-3.5 py-1.5 bg-[#14161F] border-2 border-black text-center shadow-[3px_3px_0px_#000]"
          style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))" }}
        >
          <div className="text-[8px] font-mono text-[#FCEE0A] font-black uppercase tracking-wider mb-0.5">
            ✦ KAI // THE FOOL (ARCANA 0) ✦
          </div>
          <p className="text-xs font-mono font-medium text-zinc-100">
            &ldquo;{speechBubble}&rdquo;
          </p>
        </motion.div>

        {/* Kai Character Sprite Node (Interactive) */}
        <div 
          onClick={handleTapKai}
          className="relative z-10 cursor-pointer group flex flex-col items-center select-none"
          title="Click Kai to interact!"
        >
          {/* Animated Kai GIF Sprite */}
          <div className="w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center transition-transform group-hover:scale-105 active:scale-95">
            <img 
              src={`/kaigif/${activeKaiState}`}
              alt="Kai The Fool" 
              className="w-full h-full object-contain filter drop-shadow-[0_10px_25px_rgba(252,238,10,0.25)]"
            />
          </div>

          <div className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-widest mt-1 opacity-80 group-hover:opacity-100 flex items-center gap-1.5">
            <Sparkles size={11} className="text-[#FCEE0A]" />
            TAP KAI TO INTERACT // 11 EMOTION MATRIX
          </div>
        </div>

        {/* Emotion Matrix Quick Trigger Buttons */}
        <div className="flex items-center gap-1.5 mt-3 z-20 flex-wrap justify-center">
          {[
            { label: "ATTACK", file: "kai_attack.gif" },
            { label: "DODGE", file: "kai_dodge.gif" },
            { label: "SPRINT", file: "kai_sprint.gif" },
            { label: "HEAVY HIT", file: "kai_heavy_hit.gif" },
            { label: "VICTORY", file: "kai_victory.gif" },
          ].map((act) => (
            <button
              key={act.label}
              onClick={() => {
                triggerHaptic("tap");
                setActiveKaiState(act.file);
                setTimeout(() => setActiveKaiState("kai_idle.gif"), 2000);
              }}
              className="px-2 py-1 bg-[#10121A] hover:bg-[#FCEE0A] hover:text-black text-zinc-300 font-mono font-bold text-[8px] uppercase border border-black shadow-[1px_1px_0px_#000] transition-colors"
            >
              {act.label}
            </button>
          ))}
        </div>

      </div>

      {/* =========================================================================
          BOTTOM COMMAND ACTIONS & MASSIVE DEPLOY TRIGGER
          ========================================================================= */}
      <div className="w-full flex flex-col items-center gap-3 mt-3 z-30">
        
        {/* Game Mode Selector Pill */}
        <div className="flex items-center gap-1.5 p-1 bg-[#10121A] border-2 border-black shadow-[2px_2px_0px_#000]">
          <button
            onClick={() => {
              triggerHaptic("tap");
              setSelectedGameMode("1v1");
            }}
            className={cn(
              "px-3 py-1 text-[10px] font-mono font-black uppercase transition-all",
              selectedGameMode === "1v1" 
                ? "bg-[#FCEE0A] text-black border border-black shadow-[1px_1px_0px_#000]" 
                : "text-zinc-400 hover:text-white"
            )}
          >
            ⚡ 1v1 BEAT CLASH
          </button>

          <button
            onClick={() => {
              triggerHaptic("tap");
              setSelectedGameMode("3v3");
            }}
            className={cn(
              "px-3 py-1 text-[10px] font-mono font-black uppercase transition-all",
              selectedGameMode === "3v3" 
                ? "bg-[#00F0FF] text-black border border-black shadow-[1px_1px_0px_#000]" 
                : "text-zinc-400 hover:text-white"
            )}
          >
            ⚔️ 3v3 SQUAD WAR
          </button>

          <button
            onClick={() => {
              triggerHaptic("tap");
              setSelectedGameMode("RAID");
            }}
            className={cn(
              "px-3 py-1 text-[10px] font-mono font-black uppercase transition-all",
              selectedGameMode === "RAID" 
                ? "bg-[#FF2A4D] text-white border border-black shadow-[1px_1px_0px_#000]" 
                : "text-zinc-400 hover:text-white"
            )}
          >
            👹 APEX RAID
          </button>
        </div>

        {/* THE MASSIVE CENTRAL DEPLOY BUTTON (BEAT-DROP SHOWDOWN) */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xl">
          
          <button
            onClick={handleDeployShowdown}
            className="flex-1 w-full h-14 sm:h-16 bg-[#FCEE0A] hover:bg-yellow-300 text-black border-2 border-black font-mono font-black text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-3 shadow-[5px_5px_0px_#000] active:translate-x-1 active:translate-y-1 transition-all"
            style={{ clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))" }}
          >
            <Swords size={22} className="animate-bounce text-black" />
            <div className="flex flex-col text-left leading-none">
              <span className="text-[9px] text-black/70 font-mono tracking-widest">
                [ 128 BPM RHYTHM COMBAT ]
              </span>
              <span className="text-sm sm:text-lg font-black tracking-tight">
                DEPLOY SHOWDOWN // BEAT-DROP
              </span>
            </div>
            <ArrowRight size={20} className="ml-2" />
          </button>

          {/* Quick PvP Friend Challenge Button */}
          <button
            onClick={handleHostPvP}
            className="w-full sm:w-auto h-14 sm:h-16 px-4 bg-[#14161F] hover:bg-[#1B1E2B] text-white border-2 border-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[4px_4px_0px_#000] active:translate-x-1 active:translate-y-1 transition-all"
            style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
          >
            <Users size={16} className="text-[#00F0FF]" />
            <div className="flex flex-col text-left leading-none">
              <span className="text-[7px] text-zinc-400 font-mono">VS ALLY</span>
              <span className="text-xs font-black">3v3 PACT</span>
            </div>
          </button>

        </div>

      </div>

      {/* FRIEND / PVP ROOM MODAL */}
      <RoomLobbyModal
        isOpen={isPvPModalOpen}
        onClose={() => setIsPvPModalOpen(false)}
        onCreateRoom={createPvPRoom}
        onJoinRoom={joinPvPRoom}
      />

    </div>
  );
}
