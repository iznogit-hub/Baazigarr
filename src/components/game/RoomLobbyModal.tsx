"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Copy, Check, Users, Shield, Zap, Sparkles, Key, Play, RefreshCw,
  Share2, MessageCircle, Send, Radio, UserPlus, Flame, Crown, Swords
} from "lucide-react";
import { toast } from "sonner";
import { GameType } from "@/lib/engine-types";
import { triggerHaptic } from "@/lib/haptics";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";
import { db } from "@/lib/firebase";
import { collection, query, limit, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import { STORY_AGENTS } from "@/components/game/CommandCenter";
import { cn } from "@/lib/utils";

const ALL_GAMES: { id: GameType; name: string; tag: string }[] = [
  { id: "TEEN_PATTI", name: "Tactical Blade Duel", tag: "3-Beat Rhythm Combo" },
  { id: "BLACKJACK", name: "128 BPM Rhythm Assault", tag: "Limit Break 21" },
  { id: "POKER", name: "Occult Army Clash", tag: "5-Tier Squad Formations" },
  { id: "RUMMY", name: "Shikigami Domain Purge", tag: "13-Arcana Purge" },
  { id: "ANDAR_BAHAR", name: "Void Stance Shift", tag: "Assault vs Counter" },
  { id: "CALL_BREAK", name: "Soul Break Execution", tag: "Over-Trump Cleave" },
  { id: "BLUFF", name: "Arcana Deception", tag: "Feint & Counter AI" },
  { id: "SATTE_PE_SATTA", name: "Sector 7 Purge", tag: "Frequency Chain" },
  { id: "TEEN_DO_PAANCH", name: "Pentagram Seal", tag: "3-Operative Clash" },
  { id: "BRIDGE", name: "Apex Idol Coronation", tag: "Major Arcana Raid" },
  { id: "HI_LO", name: "Kinetic Drift QTE", tag: "High/Low Burst QTE" },
  { id: "WAR", name: "Frontline Meatgrinder", tag: "Continuous Clash" },
  { id: "BACCARAT", name: "Kinetic Counter Strike", tag: "Vanguard Focus" },
  { id: "TWENTY_EIGHT", name: "28-Point Overdrive", tag: "Point Threshold Raid" },
  { id: "HEARTS", name: "Black Maria Purge", tag: "Anti-Heal Curse" },
  { id: "CASINO", name: "Neon District Clashes", tag: "Sector Sweep" },
  { id: "CRIBBAGE", name: "31-Frequency Pegging", tag: "Harmonic Lock" },
  { id: "BIG_TWO", name: "Akihabara Boss Gauntlet", tag: "Apex Hierarchy" },
  { id: "SIXTY_SIX", name: "Sixty-Six Overdrive", tag: "Marriage Synchro" },
  { id: "SPITE_AND_MALICE", name: "Demon Spite Arena", tag: "Reversal Counter" },
  { id: "CANASTA", name: "108-Seal Red Resonance", tag: "Apex Melds" },
  { id: "EUCHRE", name: "Occult Bower Clash", tag: "Bower Trumps" },
  { id: "GIN_RUMMY", name: "Arcana Counter Meld", tag: "Deadwood Void Purge" }
];

interface LiveOperative {
  id: string;
  name: string;
  avatar: string;
  tier: string;
  bounty: number;
  isRealUser: boolean;
}

interface RoomLobbyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateRoom?: (gameType: GameType, tier: string) => Promise<{ code: string } | null>;
  onJoinRoom?: (code: string) => Promise<boolean>;
}

export default function RoomLobbyModal({
  isOpen, onClose, onCreateRoom, onJoinRoom
}: RoomLobbyModalProps) {
  const [activeTab, setActiveTab] = useState<"CREATE" | "JOIN">("CREATE");
  const [selectedGame, setSelectedGame] = useState<GameType>("TEEN_PATTI");
  const [selectedTier, setSelectedTier] = useState<string>("beach");
  const [joinCode, setJoinCode] = useState<string>("");
  const [createdCode, setCreatedCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [liveUsers, setLiveUsers] = useState<LiveOperative[]>([]);
  const [invitedUsers, setInvitedUsers] = useState<Record<string, boolean>>({});

  const { userData, user } = useAuth() as any;
  const currentMatch = useGameStore((state: any) => state.currentMatch);
  const storeCreateRoom = useGameStore((state: any) => state.createPvPRoom);
  const storeJoinRoom = useGameStore((state: any) => state.joinPvPRoom);

  // Auto-close when room match becomes active
  useEffect(() => {
    if (isOpen && currentMatch?.isPvP && currentMatch?.id) {
      toast.success("RIVAL CONNECTED!", {
        description: `${currentMatch.opponentName || "Rival"} connected! Launching Live Arena!`,
      });
      onClose();
    }
  }, [isOpen, currentMatch, onClose]);

  // Fetch live online operatives from Firestore + Story roster
  useEffect(() => {
    if (!isOpen) return;

    try {
      const q = query(collection(db, "users"), limit(10));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const list: LiveOperative[] = [];
        snapshot.forEach((docSnap) => {
          const d = docSnap.data();
          if (d.uid !== user?.uid) {
            list.push({
              id: docSnap.id,
              name: d.username || d.handle || "Operative",
              avatar: d.avatar || "/agents/agent (1).jpg",
              tier: (d.membership?.tier || "HUSTLER").toUpperCase(),
              bounty: d.wallet?.popCoins || 2500,
              isRealUser: true,
            });
          }
        });

        // Fill with official underworld operatives
        const bots: LiveOperative[] = STORY_AGENTS.slice(0, 8).map((ag) => ({
          id: `bot_${ag.id}`,
          name: ag.name,
          avatar: `/agents/agent (${ag.id}).jpg`,
          tier: ag.isBoss ? "KINGPIN" : ag.isHot ? "BOSS" : "HUSTLER",
          bounty: ag.bounty,
          isRealUser: false,
        }));

        setLiveUsers([...list, ...bots]);
      }, (err) => {
        console.warn("Live operatives snapshot notice:", err);
        // Fallback to official operatives
        const bots: LiveOperative[] = STORY_AGENTS.slice(0, 10).map((ag) => ({
          id: `bot_${ag.id}`,
          name: ag.name,
          avatar: `/agents/agent (${ag.id}).jpg`,
          tier: ag.isBoss ? "KINGPIN" : ag.isHot ? "BOSS" : "HUSTLER",
          bounty: ag.bounty,
          isRealUser: false,
        }));
        setLiveUsers(bots);
      });

      return () => unsubscribe();
    } catch {
      // Fallback
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const originUrl = typeof window !== "undefined" ? window.location.origin : "https://famous-society.app";
  const shareableJoinLink = createdCode
    ? `${originUrl}/arena?joinCode=${createdCode}&protocol=${selectedGame}`
    : "";

  const handleCreate = async () => {
    const createFn = onCreateRoom || storeCreateRoom;
    if (!createFn) return;
    setIsLoading(true);
    triggerHaptic("heavy");
    const res = await createFn(selectedGame, selectedTier);
    setIsLoading(false);
    if (res?.code) {
      setCreatedCode(res.code);
      toast.success("ROOM CREATED!", { description: `Room Code: ${res.code}. Invite rivals below!` });
    }
  };

  const handleJoin = async () => {
    if (joinCode.length !== 6) {
      toast.error("INVALID CODE", { description: "Please enter a valid 6-digit room code." });
      return;
    }
    const joinFn = onJoinRoom || storeJoinRoom;
    if (!joinFn) return;
    setIsLoading(true);
    triggerHaptic("heavy");
    const success = await joinFn(joinCode);
    setIsLoading(false);
    if (success) {
      toast.success("CONNECTED!", { description: "Entered PvP Lobby. Match starting!" });
      onClose();
    } else {
      toast.error("ROOM NOT FOUND", { description: "No active room found with this code." });
    }
  };

  const copyCodeOnly = () => {
    if (!createdCode) return;
    navigator.clipboard.writeText(createdCode);
    setCopiedCode(true);
    triggerHaptic("tap");
    toast.success("ROOM CODE COPIED!", { description: `Code ${createdCode} ready to paste.` });
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const copyDirectLink = () => {
    if (!shareableJoinLink) return;
    navigator.clipboard.writeText(shareableJoinLink);
    setCopiedLink(true);
    triggerHaptic("tap");
    toast.success("DIRECT 1-CLICK LINK COPIED!", { description: "Rival clicks the link to join instantly." });
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const shareToWhatsApp = () => {
    if (!createdCode) return;
    const gameName = ALL_GAMES.find(g => g.id === selectedGame)?.name || "Cards";
    const text = `🃏 *Direct PvP Challenge on Famous Society!*\nJoin my private *${gameName}* table instantly:\n👉 ${shareableJoinLink}\n(Room Code: *${createdCode}*)`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
    triggerHaptic("tap");
  };

  const shareToTelegram = () => {
    if (!createdCode) return;
    const gameName = ALL_GAMES.find(g => g.id === selectedGame)?.name || "Cards";
    const text = `⚔️ PvP Challenge: Play ${gameName} on Famous Society! Direct link: ${shareableJoinLink} (Code: ${createdCode})`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent(shareableJoinLink)}&text=${encodeURIComponent(text)}`, "_blank");
    triggerHaptic("tap");
  };

  const handleInviteOperative = async (op: LiveOperative) => {
    triggerHaptic("tap");
    setInvitedUsers(prev => ({ ...prev, [op.id]: true }));

    // Copy link to clipboard for convenience
    if (shareableJoinLink) {
      navigator.clipboard.writeText(shareableJoinLink);
    }

    // Broadcast challenge to Firestore /network_messages so players in live chat see it!
    try {
      const senderName = userData?.username || "Operative";
      const gameName = ALL_GAMES.find(g => g.id === selectedGame)?.name || "Cards";
      await addDoc(collection(db, "network_messages"), {
        senderId: user?.uid || "host",
        senderName,
        senderAvatar: userData?.avatar || "/avatars/tourist.jpg",
        content: `⚔️ CHALLENGE: @${senderName} has created a private ${gameName} room! Click to join (Code: ${createdCode})`,
        roomCode: createdCode,
        joinUrl: shareableJoinLink,
        targetUser: op.name,
        type: "PVP_INVITE",
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      console.warn("Network invite broadcast:", e);
    }

    toast.success(`INVITATION SENT TO ${op.name.toUpperCase()}!`, {
      description: `Warrant dispatched & direct link copied to your clipboard.`,
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-[#0C1017] border-2 border-[#00F0FF]/30 rounded-2xl p-4 sm:p-6 shadow-[0_0_50px_rgba(0,240,255,0.15)] text-white max-h-[90dvh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Swords className="text-[#00F0FF]" size={20} />
              <h2 className="text-sm sm:text-base font-mono font-black uppercase tracking-widest text-[#00F0FF]">
                PvP Matchmaker & Private Room
              </h2>
            </div>
            <button 
              onClick={onClose}
              className="p-1 text-neutral-400 hover:text-white hover:bg-white/10 transition-all rounded cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="flex w-full mt-4 bg-black/60 p-1 border border-white/10">
            <button
              onClick={() => { setActiveTab("CREATE"); triggerHaptic("tap"); }}
              className={cn(
                "flex-1 py-2 font-mono font-black text-xs uppercase tracking-wider transition-all cursor-pointer",
                activeTab === "CREATE" 
                  ? "bg-[#00F0FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]" 
                  : "text-neutral-400 hover:text-white"
              )}
            >
              Create Room & Invite
            </button>
            <button
              onClick={() => { setActiveTab("JOIN"); triggerHaptic("tap"); }}
              className={cn(
                "flex-1 py-2 font-mono font-black text-xs uppercase tracking-wider transition-all cursor-pointer",
                activeTab === "JOIN" 
                  ? "bg-[#00F0FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]" 
                  : "text-neutral-400 hover:text-white"
              )}
            >
              Join Room Code
            </button>
          </div>

          {/* TAB 1: CREATE ROOM & INVITE USERS */}
          {activeTab === "CREATE" && (
            <div className="mt-4 flex flex-col gap-4">
              {!createdCode ? (
                <>
                  <div>
                    <label className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-widest block mb-1.5">
                      Select Game Protocol (23 Available):
                    </label>
                    <div className="grid grid-cols-2 gap-1.5 max-h-40 overflow-y-auto pr-1">
                      {ALL_GAMES.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setSelectedGame(g.id)}
                          className={cn(
                            "p-2 border text-left transition-all cursor-pointer",
                            selectedGame === g.id
                              ? "bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF]"
                              : "bg-black/40 border-white/10 text-neutral-400 hover:border-white/30"
                          )}
                        >
                          <div className="font-mono font-black text-xs">{g.name}</div>
                          <div className="text-[9px] text-neutral-500 font-mono">{g.tag}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-widest block mb-1.5">
                      Select Stake Tier:
                    </label>
                    <div className="flex gap-2">
                      {[
                        { id: "beach", label: "BEACH", stake: "5,000 PTS" },
                        { id: "cabana", label: "CABANA", stake: "25,000 PTS" },
                        { id: "yacht", label: "YACHT VIP", stake: "100,000 PTS" }
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedTier(t.id)}
                          className={cn(
                            "flex-1 p-2 border text-center font-mono transition-all cursor-pointer",
                            selectedTier === t.id
                              ? "bg-[#00F0FF] text-black font-black border-[#00F0FF]"
                              : "bg-black/40 border-white/10 text-neutral-400 hover:text-white"
                          )}
                        >
                          <div className="text-xs font-black">{t.label}</div>
                          <div className="text-[9px] opacity-75">{t.stake}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleCreate}
                    disabled={isLoading}
                    className="w-full py-3.5 mt-2 bg-[#00F0FF] hover:bg-[#38bdf8] text-black font-black font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] active:scale-95 transition-all cursor-pointer"
                  >
                    {isLoading ? <RefreshCw className="animate-spin" size={16} /> : <Sparkles size={16} />}
                    Generate Room & Invite Operatives
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-4 py-2">
                  
                  {/* ROOM CODE & DIRECT LINK BLOCK */}
                  <div className="bg-black/80 p-4 border border-[#00F0FF]/40 flex flex-col items-center gap-3">
                    <span className="text-[10px] font-mono text-[#94a3b8] uppercase tracking-widest">
                      PRIVATE ARENA READY // 6-DIGIT CODE
                    </span>

                    <div className="flex items-center gap-3 bg-black px-6 py-2 border-2 border-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.3)]">
                      <span className="text-3xl font-mono font-black text-[#00F0FF] tracking-[0.25em]">
                        {createdCode}
                      </span>
                      <button
                        onClick={copyCodeOnly}
                        className="p-1.5 text-[#00F0FF] hover:bg-[#00F0FF]/20 transition-all rounded cursor-pointer"
                        title="Copy Code"
                      >
                        {copiedCode ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                    </div>

                    {/* 1-CLICK SHARE ACTIONS */}
                    <div className="flex items-center gap-2 w-full mt-1">
                      <button
                        onClick={copyDirectLink}
                        className="flex-1 py-2 px-3 bg-[#00F0FF]/15 hover:bg-[#00F0FF]/30 border border-[#00F0FF]/40 text-[#00F0FF] text-[10px] font-mono font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        {copiedLink ? <Check size={13} /> : <Share2 size={13} />}
                        {copiedLink ? "LINK COPIED!" : "COPY 1-CLICK JOIN LINK"}
                      </button>

                      <button
                        onClick={shareToWhatsApp}
                        className="py-2 px-3 bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/50 text-emerald-300 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                        title="Share directly on WhatsApp"
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </button>

                      <button
                        onClick={shareToTelegram}
                        className="py-2 px-3 bg-sky-600/20 hover:bg-sky-600/40 border border-sky-500/50 text-sky-300 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                        title="Share on Telegram"
                      >
                        <Send size={14} /> Telegram
                      </button>
                    </div>
                  </div>

                  {/* LIVE ONLINE OPERATIVES DIRECTORY */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#00F0FF] uppercase tracking-widest">
                        <Radio size={12} className="text-emerald-400 animate-pulse" />
                        <span>LIVE ONLINE OPERATIVES ({liveUsers.length}):</span>
                      </div>
                      <span className="text-[9px] font-mono text-[#94a3b8]">1-Click Challenge</span>
                    </div>

                    <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1">
                      {liveUsers.map((op) => {
                        const isInvited = invitedUsers[op.id];
                        return (
                          <div
                            key={op.id}
                            className="flex items-center justify-between bg-black/60 border border-white/10 hover:border-[#00F0FF]/40 p-2 rounded transition-all"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-8 h-8 rounded bg-[#131923] border border-[#00F0FF]/30 overflow-hidden shrink-0">
                                <img src={op.avatar} alt={op.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-black text-white truncate flex items-center gap-1">
                                  <span>{op.name}</span>
                                  {op.tier === "KINGPIN" && <Crown size={10} className="text-yellow-400 shrink-0" />}
                                </div>
                                <div className="text-[9px] font-mono text-[#94a3b8] truncate">
                                  {op.tier} • {op.bounty.toLocaleString()} POPS
                                </div>
                              </div>
                            </div>

                            <button
                              onClick={() => handleInviteOperative(op)}
                              className={cn(
                                "px-3 py-1 text-[9px] font-mono font-black uppercase tracking-wider flex items-center gap-1 transition-all shrink-0 cursor-pointer",
                                isInvited
                                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-400/50"
                                  : "bg-[#00F0FF] hover:bg-[#38bdf8] text-[#080508]"
                              )}
                            >
                              {isInvited ? <><Check size={10} /> INVITED</> : <><UserPlus size={10} /> INVITE</>}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* WAITING TICKER */}
                  <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#94a3b8] bg-black/60 px-4 py-2 border border-white/10">
                    <RefreshCw className="animate-spin text-[#00F0FF]" size={14} />
                    <span>Waiting for rival connection... Arena launches instantly!</span>
                  </div>

                </div>
              )}
            </div>
          )}

          {/* TAB 2: JOIN ROOM */}
          {activeTab === "JOIN" && (
            <div className="mt-6 flex flex-col gap-4">
              <div>
                <label className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-widest block mb-2">
                  Enter 6-Digit Inviter Code:
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 849201"
                  className="w-full py-3 px-4 bg-black border-2 border-[#00F0FF]/50 focus:border-[#00F0FF] text-center font-mono font-black text-2xl tracking-[0.3em] text-[#00F0FF] outline-none transition-all placeholder:text-neutral-700 placeholder:tracking-normal"
                />
              </div>

              <button
                onClick={handleJoin}
                disabled={isLoading || joinCode.length !== 6}
                className="w-full py-3.5 bg-[#00F0FF] hover:bg-[#38bdf8] disabled:opacity-40 text-black font-black font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] active:scale-95 transition-all cursor-pointer"
              >
                {isLoading ? <RefreshCw className="animate-spin" size={16} /> : <Play size={16} />}
                Join Private Arena Lobby
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
