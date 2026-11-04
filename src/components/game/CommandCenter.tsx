"use client";

import React, { useState, useRef, useEffect } from "react";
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
import { 
  LOBBY_AVATARS, 
  LobbyAvatar, 
  KAI_VIDEO_ACTIONS, 
  CharacterAnimationState 
} from "@/lib/rpg/assets-manifest";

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

  // Active Lobby Avatar (Full Screen Background)
  const [selectedAvatar, setSelectedAvatar] = useState<LobbyAvatar>(LOBBY_AVATARS[0]);
  const [activeKaiAction, setActiveKaiAction] = useState<CharacterAnimationState>("idle");
  const [speechBubble, setSpeechBubble] = useState<string>(LOBBY_AVATARS[0].voiceLine);
  const [isPvPModalOpen, setIsPvPModalOpen] = useState(false);
  const [selectedGameMode, setSelectedGameMode] = useState<"1v1" | "3v3" | "RAID">("1v1");

  const currentSector = SECTOR_META[0];
  const targetBoss = STORY_AGENTS[0];

  // Current Video Source calculation
  const isKai = selectedAvatar.id === "kai";
  const currentVideo = isKai && activeKaiAction !== "idle"
    ? KAI_VIDEO_ACTIONS[activeKaiAction]
    : { hd1080p: selectedAvatar.hd1080p, fallback720p: selectedAvatar.fallback720p };

  // Switch Active Lobby Avatar
  const handleSelectAvatar = (avatar: LobbyAvatar) => {
    triggerHaptic("heavy");
    play("click");
    setSelectedAvatar(avatar);
    setActiveKaiAction("idle");
    setSpeechBubble(avatar.voiceLine);
    toast.success(`ACTIVE AVATAR: ${avatar.name.toUpperCase()}`, {
      description: `${avatar.title} • ${avatar.cp}`,
    });
  };

  // Trigger Kai Action Emote
  const handleTriggerAction = (action: CharacterAnimationState) => {
    triggerHaptic("tap");
    play("click");
    setActiveKaiAction(action);
    if (action === "attack") {
      setSpeechBubble("Throwing kinetic blades on the 4th beat!");
    } else if (action === "dodge") {
      setSpeechBubble("Too slow. Slipstream evasion complete.");
    } else if (action === "victory") {
      setSpeechBubble("Stage cleared. Spotlights are ours.");
    } else if (action === "sprint") {
      setSpeechBubble("Infiltrating sector perimeter now!");
    }
    setTimeout(() => {
      setActiveKaiAction("idle");
    }, 2800);
  };

  // Interact with Screen / Character
  const handleTapScreen = () => {
    triggerHaptic("heavy");
    play("click");
    if (isKai) {
      const actions: CharacterAnimationState[] = ["attack", "dodge", "sprint", "victory"];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      handleTriggerAction(randomAction);
    } else {
      setSpeechBubble(selectedAvatar.voiceLine);
    }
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
    <div className="relative w-full h-full min-h-[calc(100dvh-7.5rem)] flex flex-col justify-between p-3 sm:p-5 text-foreground select-none overflow-hidden">
      
      {/* =========================================================================
          1. FULL-SCREEN IN-GAME LOBBY VIDEO (1080P HD WITH 720P FALLBACK)
          ========================================================================= */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none select-none">
        <video
          key={`${selectedAvatar.id}_${activeKaiAction}`}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 transition-opacity duration-700"
        >
          {/* 1080p Desktop/Tablet HD Source */}
          <source 
            src={currentVideo.hd1080p} 
            media="(min-width: 768px)" 
            type="video/mp4" 
          />
          {/* 720p Mobile Fallback */}
          <source 
            src={currentVideo.fallback720p || currentVideo.hd1080p} 
            type="video/mp4" 
          />
        </video>

        {/* Cinematic Lobby Lighting & Contrast Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D12] via-[#0C0D12]/30 to-[#0C0D12]/70 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0D12]/70 via-transparent to-[#0C0D12]/70 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />

        {/* Holographic Pedestal Aura */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[500px] h-[120px] bg-gradient-to-t from-[#FCEE0A]/20 via-transparent to-transparent rounded-[100%] blur-md pointer-events-none" />
      </div>

      {/* =========================================================================
          2. TOP COMMAND BRIDGE INTEL RIBBON
          ========================================================================= */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-2.5 relative z-20">
        
        {/* CONSOLE 1: SECTOR CORRUPTION INTEL */}
        <div 
          className="bg-[#10121A]/85 backdrop-blur-md border-2 border-black p-2.5 sm:p-3 shadow-[3px_3px_0px_#000]"
          style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[9px] font-mono font-black text-[#FCEE0A] flex items-center gap-1.5 uppercase">
              <MapPin size={12} className="text-[#FCEE0A]" /> ACTIVE SECTOR
            </span>
            <span className="text-[8px] font-mono px-1.5 py-0.2 bg-[#FF2A4D] text-white font-black border border-black">
              CORRUPTION: 45%
            </span>
          </div>
          <div className="font-mono font-black text-xs sm:text-sm text-white tracking-tight truncate">
            {currentSector.name}
          </div>
          <p className="text-[9px] font-mono text-zinc-400 mt-0.5 line-clamp-1">
            {currentSector.story}
          </p>
        </div>

        {/* CONSOLE 2: TARGET ROGUE SHIKIGAMI */}
        <div 
          className="bg-[#10121A]/85 backdrop-blur-md border-2 border-black p-2.5 sm:p-3 shadow-[3px_3px_0px_#000]"
          style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[9px] font-mono font-black text-[#00F0FF] flex items-center gap-1.5 uppercase">
              <Crosshair size={12} className="text-[#00F0FF]" /> TARGET EXORCISM
            </span>
            <span className="text-[8px] font-mono px-1.5 py-0.2 bg-[#FCEE0A] text-black font-black border border-black">
              SPECIAL GRADE
            </span>
          </div>
          <div className="flex items-center gap-2">
            <img src={targetBoss.avatar} alt={targetBoss.name} className="w-7 h-7 border border-black object-cover" />
            <div className="truncate">
              <div className="font-mono font-black text-xs text-white truncate">{targetBoss.name}</div>
              <div className="text-[8px] font-mono text-[#00F0FF] truncate">{targetBoss.rankTitle}</div>
            </div>
            <div className="ml-auto text-right shrink-0">
              <div className="text-[7px] font-mono text-zinc-400">BOUNTY</div>
              <div className="text-[10px] sm:text-xs font-mono font-black text-[#FCEE0A]">{targetBoss.bounty.toLocaleString()} 🪙</div>
            </div>
          </div>
        </div>

        {/* CONSOLE 3: ACTIVE AVATAR POWER & RARITY */}
        <div 
          className="bg-[#10121A]/85 backdrop-blur-md border-2 border-black p-2.5 sm:p-3 shadow-[3px_3px_0px_#000]"
          style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[9px] font-mono font-black text-[#39FF14] flex items-center gap-1.5 uppercase">
              <ShieldAlert size={12} className="text-[#39FF14]" /> VANGUARD POWER
            </span>
            <span className="text-[8px] font-mono px-1.5 py-0.2 bg-[#FCEE0A] text-black font-black border border-black">
              {selectedAvatar.rarity} ★★★★★
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="font-mono font-black text-sm sm:text-base text-white tracking-tight">
              {selectedAvatar.cp}
            </div>
            <div className="text-[9px] font-mono text-zinc-300 text-right">
              ROLE: <span className="text-[#00F0FF] font-black">{selectedAvatar.role}</span>
            </div>
          </div>
          <div className="text-[8px] font-mono text-zinc-400 truncate mt-0.5">
            {selectedAvatar.title}
          </div>
        </div>

      </div>

      {/* =========================================================================
          3. CENTER STAGE: INTERACTIVE VOICE BUBBLE & CLICK AREA
          ========================================================================= */}
      <div 
        onClick={handleTapScreen}
        className="relative z-20 flex-1 flex flex-col items-center justify-center my-auto cursor-pointer"
        title="Tap avatar to trigger dialogue and animations!"
      >
        {/* Animated Speech Bubble */}
        <motion.div 
          key={speechBubble}
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="max-w-md px-4 py-2 bg-[#10121A]/90 border-2 border-black text-center shadow-[4px_4px_0px_#000] backdrop-blur-md"
          style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
        >
          <div className="text-[8px] font-mono text-[#FCEE0A] font-black uppercase tracking-wider mb-0.5 flex items-center justify-center gap-1.5">
            <Sparkles size={11} className="text-[#00F0FF]" />
            {selectedAvatar.name.toUpperCase()} // LIVE LOBBY
          </div>
          <p className="text-xs sm:text-sm font-mono font-bold text-white drop-shadow-md">
            &ldquo;{speechBubble}&rdquo;
          </p>
        </motion.div>

        {/* Emote Quick Bar (Only for Kai who has 11 distinct animation states) */}
        {isKai && (
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="flex items-center gap-1.5 mt-4 flex-wrap justify-center bg-black/60 p-1.5 border border-black/80 backdrop-blur-md"
          >
            {[
              { label: "ATTACK (BLADES)", act: "attack" as CharacterAnimationState },
              { label: "DODGE (ROLL)", act: "dodge" as CharacterAnimationState },
              { label: "SPRINT (RUSH)", act: "sprint" as CharacterAnimationState },
              { label: "VICTORY (SWAGGER)", act: "victory" as CharacterAnimationState },
            ].map((b) => (
              <button
                key={b.label}
                onClick={() => handleTriggerAction(b.act)}
                className={cn(
                  "px-2.5 py-1 text-[8px] sm:text-[9px] font-mono font-black uppercase border border-black shadow-[1px_1px_0px_#000] transition-all",
                  activeKaiAction === b.act 
                    ? "bg-[#FCEE0A] text-black" 
                    : "bg-[#14161F] text-zinc-300 hover:text-white hover:bg-zinc-800"
                )}
              >
                {b.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* =========================================================================
          4. LOBBY AVATAR SWITCHER CAROUSEL (SWITCH ACTIVE BACKGROUND VIDEO)
          ========================================================================= */}
      <div className="relative z-20 w-full mb-3">
        <div className="flex items-center justify-between mb-1.5 px-1">
          <span className="text-[9px] font-mono font-black text-zinc-300 uppercase flex items-center gap-1.5">
            <Users size={12} className="text-[#00F0FF]" /> SELECT LOBBY AVATAR // FULL-SCREEN HD VIDEO
          </span>
          <span className="text-[8px] font-mono text-[#FCEE0A] font-bold">
            720P / 1080P ACTIVE
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {LOBBY_AVATARS.map((av) => {
            const isSelected = selectedAvatar.id === av.id;
            return (
              <button
                key={av.id}
                onClick={() => handleSelectAvatar(av)}
                className={cn(
                  "shrink-0 px-3 py-1.5 border-2 transition-all flex items-center gap-2 font-mono text-left shadow-[2px_2px_0px_#000] backdrop-blur-md",
                  isSelected
                    ? "bg-[#FCEE0A] text-black border-black font-black shadow-[3px_3px_0px_#000] -translate-y-0.5"
                    : "bg-[#10121A]/85 text-zinc-300 border-black hover:border-zinc-500 hover:bg-[#1B1E2B]"
                )}
                style={{ clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))" }}
              >
                <div className="flex flex-col leading-none">
                  <span className="text-[9px] font-black uppercase truncate max-w-[120px]">
                    {av.name}
                  </span>
                  <span className={cn(
                    "text-[7px] uppercase tracking-wider mt-0.5",
                    isSelected ? "text-black/70" : "text-zinc-500"
                  )}>
                    {av.role}
                  </span>
                </div>
                <span className={cn(
                  "text-[8px] font-black px-1 py-0.2 border",
                  isSelected ? "bg-black text-[#FCEE0A] border-black" : "bg-black/60 text-zinc-400 border-zinc-700"
                )}>
                  {av.rarity}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          5. BOTTOM COMMAND ACTIONS & MASSIVE DEPLOY TRIGGER
          ========================================================================= */}
      <div className="relative z-20 w-full flex flex-col items-center gap-2.5">
        
        {/* Game Mode Selector */}
        <div className="flex items-center gap-1.5 p-1 bg-[#10121A]/90 border-2 border-black shadow-[2px_2px_0px_#000] backdrop-blur-md">
          <button
            onClick={() => {
              triggerHaptic("tap");
              setSelectedGameMode("1v1");
            }}
            className={cn(
              "px-3 py-1 text-[9px] sm:text-[10px] font-mono font-black uppercase transition-all",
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
              "px-3 py-1 text-[9px] sm:text-[10px] font-mono font-black uppercase transition-all",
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
              "px-3 py-1 text-[9px] sm:text-[10px] font-mono font-black uppercase transition-all",
              selectedGameMode === "RAID" 
                ? "bg-[#FF2A4D] text-white border border-black shadow-[1px_1px_0px_#000]" 
                : "text-zinc-400 hover:text-white"
            )}
          >
            👹 APEX RAID
          </button>
        </div>

        {/* THE MASSIVE CENTRAL DEPLOY BUTTON (BEAT-DROP SHOWDOWN) */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full max-w-xl">
          
          <button
            onClick={handleDeployShowdown}
            className="flex-1 w-full h-13 sm:h-15 bg-[#FCEE0A] hover:bg-yellow-300 text-black border-2 border-black font-mono font-black text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-3 shadow-[5px_5px_0px_#000] active:translate-x-1 active:translate-y-1 transition-all"
            style={{ clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))" }}
          >
            <Swords size={20} className="animate-bounce text-black" />
            <div className="flex flex-col text-left leading-none">
              <span className="text-[8px] text-black/70 font-mono tracking-widest">
                [ 128 BPM RHYTHM COMBAT ]
              </span>
              <span className="text-sm sm:text-base font-black tracking-tight">
                DEPLOY SHOWDOWN // BEAT-DROP
              </span>
            </div>
            <ArrowRight size={18} className="ml-2" />
          </button>

          {/* Quick PvP Friend Challenge Button */}
          <button
            onClick={handleHostPvP}
            className="w-full sm:w-auto h-13 sm:h-15 px-4 bg-[#14161F]/90 hover:bg-[#1B1E2B] text-white border-2 border-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[4px_4px_0px_#000] backdrop-blur-md active:translate-x-1 active:translate-y-1 transition-all"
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
