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
  Layers, Volume2, VolumeX, Crown, RefreshCw, Activity, Target,
  Gift, ShoppingBag, Settings, Radio, Calendar, Shield, Mail, Award
} from "lucide-react";

import RoomLobbyModal from "@/components/game/RoomLobbyModal";
import { PinballButton } from "@/components/ui/3d/PinballButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { GtaMugshotOnboardingModal } from "@/components/onboarding/GtaMugshotOnboardingModal";
import { BountyPanel } from "@/components/panels/BountyPanel";
import { SurvivorsRosterScreen, SurvivorOperative } from "@/components/panels/SurvivorsRosterScreen";
import { BlackMarketPanel } from "@/components/panels/BlackMarketPanel";
import { ClanPvpPanel } from "@/components/panels/ClanPvpPanel";
import { CampaignSectorMapScreen, MapDistrictNode } from "@/components/panels/CampaignSectorMapScreen";
import { DailyLoginBonusModal } from "@/components/panels/DailyLoginBonusModal";
import { AuditionGachaScreen } from "@/components/panels/AuditionGachaScreen";
import { EquipmentArmoryScreen } from "@/components/panels/EquipmentArmoryScreen";
import { MissionsScreen } from "@/components/panels/MissionsScreen";
import { ArcadeRankingScreen } from "@/components/panels/ArcadeRankingScreen";
import { DailyRouletteModal } from "@/components/panels/DailyRouletteModal";
import { MysteryChestModal } from "@/components/panels/MysteryChestModal";
import { AgencyTransportUpgradeModal } from "@/components/panels/AgencyTransportUpgradeModal";
import { KaiCharacterShowcaseModal } from "@/components/fighter/KaiCharacterShowcaseModal";
import { InboxModal } from "@/components/panels/InboxModal";
import { GameSettingsModal } from "@/components/panels/GameSettingsModal";
import { SystemDialogsModal, SystemDialogType } from "@/components/panels/SystemDialogsModal";
import { CyberToastBanner, showCyberAlert } from "@/components/ui/CyberToastBanner";
import { ThemeToggle } from "@/components/theme-toggle";
import { usePerformance } from "@/lib/performance/PerformanceContext";
import { MediaDirector } from "@/lib/media/MediaDirector";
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

export default function CommandCenter() {
  const router = useRouter();
  const { userData } = useAuth() as any;
  const { play } = useSfx();
  const { isPotato } = usePerformance();
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const createPvPRoom = useGameStore((state: any) => state.createPvPRoom);
  const joinPvPRoom = useGameStore((state: any) => state.joinPvPRoom);

  // Active Lobby Avatar (Full Screen Background Video)
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [selectedAvatar, setSelectedAvatar] = useState<LobbyAvatar>(LOBBY_AVATARS[0]);
  const [activeKaiAction, setActiveKaiAction] = useState<CharacterAnimationState>("idle");
  const [speechBubble, setSpeechBubble] = useState<string>(LOBBY_AVATARS[0].voiceLine);
  
  // Docked Panel Drawers State
  const [isBountyPanelOpen, setIsBountyPanelOpen] = useState(false);
  const [isRosterPanelOpen, setIsRosterPanelOpen] = useState(false);
  const [isMarketPanelOpen, setIsMarketPanelOpen] = useState(false);
  const [isClanPanelOpen, setIsClanPanelOpen] = useState(false);
  const [isCampaignMapOpen, setIsCampaignMapOpen] = useState(false);
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
  const [isAuditionGachaOpen, setIsAuditionGachaOpen] = useState(false);
  const [isArmoryOpen, setIsArmoryOpen] = useState(false);
  const [isMissionsOpen, setIsMissionsOpen] = useState(false);
  const [isArcadeRankingOpen, setIsArcadeRankingOpen] = useState(false);
  const [isRouletteOpen, setIsRouletteOpen] = useState(false);
  const [isMysteryChestOpen, setIsMysteryChestOpen] = useState(false);
  const [isCarUpgradeOpen, setIsCarUpgradeOpen] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isKaiShowcaseOpen, setIsKaiShowcaseOpen] = useState(false);
  const [systemDialog, setSystemDialog] = useState<SystemDialogType | null>(null);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [hasHarvestedAfk, setHasHarvestedAfk] = useState(false);

  const currentSector = SECTOR_META[0];
  const targetBoss = STORY_AGENTS[0];

  // Register with Media Director to enforce Single-Video rule
  useEffect(() => {
    if (videoRef.current) {
      const cleanup = MediaDirector.register(videoRef.current);
      return cleanup;
    }
  }, [selectedAvatar, activeKaiAction]);

  // Current Video Source calculation
  const isKai = selectedAvatar.id === "kai";
  const currentVideo = isKai && activeKaiAction !== "idle"
    ? KAI_VIDEO_ACTIONS[activeKaiAction]
    : { hd1080p: selectedAvatar.hd1080p, fallback720p: selectedAvatar.fallback720p };

  // Switch Active Lobby Avatar from Survivors Roster
  const handleDeploySurvivor = (survivor: SurvivorOperative) => {
    triggerHaptic("heavy");
    play("click");
    const matchingAvatar = LOBBY_AVATARS.find(a => a.id === survivor.id) || {
      id: survivor.id,
      name: survivor.name,
      title: survivor.codename,
      cp: `${survivor.powerScore.toLocaleString()} CP`,
      role: survivor.role,
      voiceLine: "Stage locked. Let's run the clock.",
      hd1080p: survivor.video || "/kaivid/kai_idle_1080p.mp4",
      fallback720p: survivor.video || "/kaivid/kai_idle_1080p.mp4",
      gif: survivor.gif || "/kaigif/kai_idle.gif",
      avatar: survivor.avatar,
    };
    setSelectedAvatar(matchingAvatar as LobbyAvatar);
    setActiveKaiAction("idle");
    setSpeechBubble(matchingAvatar.voiceLine);
    setIsRosterPanelOpen(false);
    toast.success(`DEPLOYED: ${survivor.name.toUpperCase()}`, {
      description: `${survivor.codename} • ${survivor.powerScore.toLocaleString()} CP`,
    });
  };

  const handleSelectAvatar = (avatar: LobbyAvatar) => {
    triggerHaptic("heavy");
    play("click");
    setSelectedAvatar(avatar);
    setActiveKaiAction("idle");
    setSpeechBubble(avatar.voiceLine);
    setIsRosterPanelOpen(false);
    toast.success(`DEPLOYED: ${avatar.name.toUpperCase()}`, {
      description: `${avatar.title} • ${avatar.cp}`,
    });
  };

  // Trigger Kai Action Emote
  const handleTriggerAction = (action: CharacterAnimationState) => {
    triggerHaptic("heavy");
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

  // Claim AFK Patrol Harvest
  const handleClaimAfk = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasHarvestedAfk) return;
    triggerHaptic("win");
    play("win");
    setHasHarvestedAfk(true);
    toast.success("AFK HARVEST CLAIMED: +8,950 🪙", {
      description: "Patrol rewards deposited into your agency vault.",
    });
  };

  return (
    <div className="relative w-full h-[100dvh] max-h-[100dvh] flex flex-col justify-between p-2 sm:p-4 text-foreground select-none overflow-hidden font-mono">
      
      {/* =========================================================================
          1. FULL-SCREEN IN-GAME LOBBY VIDEO (UNOBSTRUCTED HERO VIEWPORT)
          ========================================================================= */}
      <div 
        onClick={handleTapScreen}
        className="absolute inset-0 w-full h-full overflow-hidden z-0 cursor-pointer"
      >
        <video
          ref={videoRef}
          key={`${selectedAvatar.id}_${activeKaiAction}`}
          autoPlay
          loop
          muted
          playsInline
          className={cn(
            "w-full h-full object-cover scale-105 transition-opacity duration-700",
            isPotato && "blur-none contrast-100"
          )}
        >
          {/* 1080p Desktop/Tablet Source */}
          {!isPotato && (
            <source 
              src={currentVideo.hd1080p} 
              media="(min-width: 768px)" 
              type="video/mp4" 
            />
          )}
          {/* 720p Mobile Fallback */}
          <source 
            src={currentVideo.fallback720p || currentVideo.hd1080p} 
            type="video/mp4" 
          />
        </video>

        {/* Cinematic Ambient Lighting (Light Vignette - Kai's Face is 100% Clear) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/70 pointer-events-none" />
      </div>

      {/* =========================================================================
          2. SLIM PERIMETER TOP BAR (36PX COMPACT STATUS)
          ========================================================================= */}
      <div className="relative z-30 flex items-center justify-between gap-2 px-3 py-1.5 rounded-full bg-black/70 border border-white/10 backdrop-blur-md shadow-lg">
        {/* Left: Operative Codename & Level */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-[10px] font-black text-emerald-300">
            1
          </div>
          <div className="text-xs font-black text-white tracking-wide uppercase truncate max-w-[120px] sm:max-w-none">
            {userData?.name || "OPERATIVE_KAI"}
          </div>
          <span className="hidden sm:inline text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-zinc-400 font-bold uppercase">
            GRADE 1 HUNTER
          </span>
        </div>

        {/* Right: Currency Vault + Inbox + Settings + Fidelity Switch */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1 text-[11px] font-black text-[#FCEE0A]">
            <span>2,500</span>
            <span className="text-[9px]">🪙</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-black text-[#00F0FF]">
            <span>1,250</span>
            <span className="text-[9px]">💎</span>
          </div>

          {/* Inbox Dispatch Button with Notification Pip */}
          <button
            onClick={() => {
              play("click");
              triggerHaptic("tap");
              setIsInboxOpen(true);
            }}
            className="relative p-1.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          </button>

          {/* System Settings Button */}
          <button
            onClick={() => {
              play("click");
              triggerHaptic("tap");
              setIsSettingsOpen(true);
            }}
            className="p-1.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
          
          {/* POTATO 2D vs SAKUGA HD SWITCH */}
          <ThemeToggle />
        </div>
      </div>

      {/* =========================================================================
          3. FLOATING TOP-LEFT IDOL COMMANDER CAPSULE (CORNER ANCHORED)
          ========================================================================= */}
      <div className="relative z-30 flex items-center gap-2 self-start mt-2 flex-wrap max-w-[90vw]">
        {/* Miniature Commander Headshot */}
        <div 
          onClick={() => {
            play("click");
            toast("IDOL OVERWATCH // SOVEREIGN AOI", {
              description: "5 Cities Patrol Sync: 100%. Ready for stage clash.",
            });
          }}
          className="relative group cursor-pointer flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/80 border border-[#00F0FF]/40 backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.15)]"
        >
          <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#00F0FF]">
            <img src="/avatars/tourist.jpg" alt="Aoi" className="w-full h-full object-cover" />
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-400 border border-black animate-ping" />
          </div>
          <div className="text-left">
            <div className="text-[10px] font-black text-[#00F0FF] uppercase leading-none">
              AOI [LIVE]
            </div>
            <div className="text-[8px] text-zinc-400 font-mono">128 BPM SYNC</div>
          </div>
        </div>

        {/* Claimable AFK Bounty Pip */}
        {!hasHarvestedAfk && (
          <button
            onClick={handleClaimAfk}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-[10px] shadow-[0_0_15px_rgba(252,238,10,0.6)] animate-bounce cursor-pointer active:scale-95 transition-all"
          >
            <Gift className="w-3.5 h-3.5" />
            <span>+8,950 🪙</span>
          </button>
        )}

        {/* 28-Day Attendance Calendar Button */}
        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsAttendanceModalOpen(true);
          }}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 border border-[#00F0FF]/50 text-[#00F0FF] font-black text-[10px] shadow-[0_0_12px_rgba(0,240,255,0.2)] hover:border-[#00F0FF] cursor-pointer active:scale-95 transition-all"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">DAY 4</span>
          <span>🎁</span>
        </button>

        {/* Daily Free Roulette Button (f722996e) */}
        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsRouletteOpen(true);
          }}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 border border-amber-400/50 text-amber-300 font-black text-[10px] shadow hover:border-amber-400 cursor-pointer active:scale-95 transition-all"
        >
          <span>🎡 SPIN</span>
        </button>

        {/* Mystery Chest Minigame Button (27f6bc34) */}
        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsMysteryChestOpen(true);
          }}
          className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 border border-purple-400/50 text-purple-300 font-black text-[10px] shadow hover:border-purple-400 cursor-pointer active:scale-95 transition-all"
        >
          <span>📦 CRATE</span>
        </button>

        {/* Agency Armored Car Upgrade Button (e0251fba) */}
        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsCarUpgradeOpen(true);
          }}
          className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 border border-emerald-400/50 text-emerald-300 font-black text-[10px] shadow hover:border-emerald-400 cursor-pointer active:scale-95 transition-all"
        >
          <span>🚗 SUV</span>
        </button>
      </div>

      {/* =========================================================================
          4. FLOATING RIGHT-EDGE 3D PINBALL EMOTE DOCK (UNOBSTRUCTED BODY)
          ========================================================================= */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2.5">
        <PinballButton
          colorVariant="gold"
          sizeVariant="md"
          icon={<Swords className="w-4 h-4" />}
          label="ATK"
          onClick={() => handleTriggerAction("attack")}
        />
        <PinballButton
          colorVariant="cyan"
          sizeVariant="md"
          icon={<Zap className="w-4 h-4" />}
          label="DODGE"
          onClick={() => handleTriggerAction("dodge")}
        />
        <PinballButton
          colorVariant="emerald"
          sizeVariant="md"
          icon={<Activity className="w-4 h-4" />}
          label="RUSH"
          onClick={() => handleTriggerAction("sprint")}
        />
        <PinballButton
          colorVariant="rose"
          sizeVariant="md"
          icon={<Crown className="w-4 h-4" />}
          label="WIN"
          onClick={() => handleTriggerAction("victory")}
        />
      </div>

      {/* =========================================================================
          5. SUBTITLE DIALOGUE PILL (FLOATING TRANSLUCENT)
          ========================================================================= */}
      <div className="relative z-20 self-center max-w-md px-4 py-1.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-center text-xs font-mono font-bold text-white/90 shadow-lg drop-shadow-md mb-2">
        <span className="text-[#FCEE0A] mr-1.5">💬</span>
        <span>&quot;{speechBubble}&quot;</span>
      </div>

      {/* =========================================================================
          6. COMPACT 1-LINE TACTICAL TICKER (DOCK TOPPED)
          ========================================================================= */}
      <div 
        onClick={() => {
          play("click");
          setIsBountyPanelOpen(true);
        }}
        className="relative z-30 w-full max-w-xl mx-auto px-3.5 py-1.5 rounded-xl bg-black/85 border border-[#FCEE0A]/40 backdrop-blur-md flex items-center justify-between text-[10px] font-mono font-bold cursor-pointer hover:border-[#FCEE0A] transition-colors shadow-md mb-2"
      >
        <div className="flex items-center gap-1.5 text-zinc-300 truncate">
          <MapPin className="w-3.5 h-3.5 text-[#FCEE0A] shrink-0" />
          <span className="text-[#FCEE0A] uppercase">{currentSector.name.split(" ")[0]}</span>
          <span className="text-zinc-500">|</span>
          <span className="text-zinc-400">CORRUPTION: 45%</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-rose-400 uppercase">🎯 {targetBoss.name}</span>
          <span className="px-1.5 py-0.2 rounded bg-[#FCEE0A] text-black font-black text-[9px]">
            {targetBoss.bounty.toLocaleString()} 🪙
          </span>
        </div>
      </div>

      {/* =========================================================================
          7. TACTICAL QUICK ACTION PILLS (IN-GAME HUD CHIPS)
          ========================================================================= */}
      <div className="relative z-30 flex items-center justify-center gap-1.5 sm:gap-2 px-2 flex-wrap mb-1">
        <button
          onClick={() => {
            play("click");
            triggerHaptic("heavy");
            setIsKaiShowcaseOpen(true);
          }}
          className="px-2.5 py-1 rounded-lg bg-cyan-950/80 hover:bg-cyan-900/90 border border-[#00F0FF]/60 hover:border-[#00F0FF] text-[#00F0FF] font-mono font-bold text-[9px] sm:text-[10px] tracking-wider uppercase backdrop-blur-md transition-all flex items-center gap-1 shadow-[0_0_10px_rgba(0,240,255,0.25)] active:scale-95 cursor-pointer"
        >
          <Sparkles className="w-3 h-3 text-[#00F0FF]" />
          <span>🥋 KAI SPRITE LAB</span>
        </button>

        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsMissionsOpen(true);
          }}
          className="px-2.5 py-1 rounded-lg bg-black/75 hover:bg-black/95 border border-amber-400/40 hover:border-amber-400 text-amber-300 font-mono font-bold text-[9px] sm:text-[10px] tracking-wider uppercase backdrop-blur-md transition-all flex items-center gap-1 shadow-sm active:scale-95 cursor-pointer"
        >
          <Award className="w-3 h-3 text-amber-400" />
          <span>MISSIONS</span>
        </button>

        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsBountyPanelOpen(true);
          }}
          className="px-2.5 py-1 rounded-lg bg-black/75 hover:bg-black/95 border border-rose-500/40 hover:border-rose-500 text-rose-300 font-mono font-bold text-[9px] sm:text-[10px] tracking-wider uppercase backdrop-blur-md transition-all flex items-center gap-1 shadow-sm active:scale-95 cursor-pointer"
        >
          <Crosshair className="w-3 h-3 text-rose-400" />
          <span>BOUNTIES</span>
        </button>

        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsArcadeRankingOpen(true);
          }}
          className="px-2.5 py-1 rounded-lg bg-black/75 hover:bg-black/95 border border-[#FCEE0A]/40 hover:border-[#FCEE0A] text-[#FCEE0A] font-mono font-bold text-[9px] sm:text-[10px] tracking-wider uppercase backdrop-blur-md transition-all flex items-center gap-1 shadow-sm active:scale-95 cursor-pointer"
        >
          <Trophy className="w-3 h-3 text-[#FCEE0A]" />
          <span>RANKING</span>
        </button>

        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsClanPanelOpen(true);
          }}
          className="px-2.5 py-1 rounded-lg bg-black/75 hover:bg-black/95 border border-purple-400/40 hover:border-purple-400 text-purple-300 font-mono font-bold text-[9px] sm:text-[10px] tracking-wider uppercase backdrop-blur-md transition-all flex items-center gap-1 shadow-sm active:scale-95 cursor-pointer"
        >
          <Radio className="w-3 h-3 text-purple-400" />
          <span>CLAN</span>
        </button>

        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsArmoryOpen(true);
          }}
          className="px-2.5 py-1 rounded-lg bg-black/75 hover:bg-black/95 border border-emerald-400/40 hover:border-emerald-400 text-emerald-300 font-mono font-bold text-[9px] sm:text-[10px] tracking-wider uppercase backdrop-blur-md transition-all flex items-center gap-1 shadow-sm active:scale-95 cursor-pointer"
        >
          <Shield className="w-3 h-3 text-emerald-400" />
          <span>ARMORY</span>
        </button>

        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsMarketPanelOpen(true);
          }}
          className="px-2.5 py-1 rounded-lg bg-black/75 hover:bg-black/95 border border-[#39FF14]/40 hover:border-[#39FF14] text-[#39FF14] font-mono font-bold text-[9px] sm:text-[10px] tracking-wider uppercase backdrop-blur-md transition-all flex items-center gap-1 shadow-sm active:scale-95 cursor-pointer"
        >
          <ShoppingBag className="w-3 h-3 text-[#39FF14]" />
          <span>STORE</span>
        </button>

        <button
          onClick={() => {
            play("click");
            triggerHaptic("tap");
            setIsRosterPanelOpen(true);
          }}
          className="px-2.5 py-1 rounded-lg bg-black/75 hover:bg-black/95 border border-cyan-400/40 hover:border-cyan-400 text-cyan-300 font-mono font-bold text-[9px] sm:text-[10px] tracking-wider uppercase backdrop-blur-md transition-all flex items-center gap-1 shadow-sm active:scale-95 cursor-pointer"
        >
          <Users className="w-3 h-3 text-cyan-400" />
          <span>ROSTER</span>
        </button>
      </div>

      {/* =========================================================================
          8. ALL DOCKED SCREENS & MODALS (MATCHING 100% OF UI-REF SPECIFICATIONS)
          ========================================================================= */}
      <CampaignSectorMapScreen
        isOpen={isCampaignMapOpen}
        onClose={() => setIsCampaignMapOpen(false)}
        onDeployClash={(node) => {
          setIsCampaignMapOpen(false);
          handleDeployShowdown();
        }}
      />

      <SurvivorsRosterScreen
        isOpen={isRosterPanelOpen}
        onClose={() => setIsRosterPanelOpen(false)}
        onDeploySurvivor={handleDeploySurvivor}
      />

      <EquipmentArmoryScreen
        isOpen={isArmoryOpen}
        onClose={() => setIsArmoryOpen(false)}
      />

      <MissionsScreen
        isOpen={isMissionsOpen}
        onClose={() => setIsMissionsOpen(false)}
      />

      <ArcadeRankingScreen
        isOpen={isArcadeRankingOpen}
        onClose={() => setIsArcadeRankingOpen(false)}
        onLaunchArcadeMatch={() => {
          setIsArcadeRankingOpen(false);
          handleDeployShowdown();
        }}
      />

      <AuditionGachaScreen
        isOpen={isAuditionGachaOpen}
        onClose={() => setIsAuditionGachaOpen(false)}
      />

      <DailyLoginBonusModal
        isOpen={isAttendanceModalOpen}
        onClose={() => setIsAttendanceModalOpen(false)}
      />

      <DailyRouletteModal
        isOpen={isRouletteOpen}
        onClose={() => setIsRouletteOpen(false)}
      />

      <MysteryChestModal
        isOpen={isMysteryChestOpen}
        onClose={() => setIsMysteryChestOpen(false)}
      />

      <AgencyTransportUpgradeModal
        isOpen={isCarUpgradeOpen}
        onClose={() => setIsCarUpgradeOpen(false)}
      />

      <InboxModal
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
      />

      <GameSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <SystemDialogsModal
        dialogType={systemDialog}
        onClose={() => setSystemDialog(null)}
      />

      {/* Kai 16-Action Sprite Showcase Modal */}
      <KaiCharacterShowcaseModal
        isOpen={isKaiShowcaseOpen}
        onClose={() => setIsKaiShowcaseOpen(false)}
      />

      <CyberToastBanner />

      <BountyPanel
        isOpen={isBountyPanelOpen}
        onClose={() => setIsBountyPanelOpen(false)}
        onSelectTarget={(agent) => {
          setIsBountyPanelOpen(false);
          handleDeployShowdown();
        }}
      />

      <BlackMarketPanel
        isOpen={isMarketPanelOpen}
        onClose={() => setIsMarketPanelOpen(false)}
      />

      <ClanPvpPanel
        isOpen={isClanPanelOpen}
        onClose={() => setIsClanPanelOpen(false)}
        onLaunchPvp={(roomCode) => {
          setIsClanPanelOpen(false);
          handleDeployShowdown();
        }}
      />

      <GtaMugshotOnboardingModal
        isOpen={isOnboardingOpen}
        onComplete={(newAvatar, newCodename) => {
          setSelectedAvatar(newAvatar);
          setIsOnboardingOpen(false);
        }}
      />
    </div>
  );
}
