"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Copy, Check, Users, Shield, Zap, Sparkles, Key, Play, RefreshCw 
} from "lucide-react";
import { toast } from "sonner";
import { GameType } from "@/lib/engine-types";
import { triggerHaptic } from "@/lib/haptics";

const ALL_GAMES: { id: GameType; name: string; tag: string }[] = [
  { id: "TEEN_PATTI", name: "Teen Patti", tag: "3-Card Classic" },
  { id: "BLACKJACK", name: "Blackjack 21", tag: "6-Deck Shoe" },
  { id: "POKER", name: "Texas Hold'em", tag: "7-Card No Limit" },
  { id: "RUMMY", name: "Indian Rummy", tag: "13-Card Melds" },
  { id: "ANDAR_BAHAR", name: "Andar Bahar", tag: "Pure 50:50 Odds" },
  { id: "CALL_BREAK", name: "Call Break", tag: "Trick Bidding" },
  { id: "BLUFF", name: "Bluff Master", tag: "Card Counting AI" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta", tag: "7♥ Suit Chain" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch", tag: "3-Player 8-5-3" },
  { id: "BRIDGE", name: "Contract Bridge", tag: "4-Seat Bidding" },
  { id: "HI_LO", name: "Hi-Lo Arcade", tag: "True Odds Multiplier" },
  { id: "WAR", name: "Casino War", tag: "6-Burn Battles" },
  { id: "BACCARAT", name: "Baccarat 9", tag: "Punto Banco" },
  { id: "TWENTY_EIGHT", name: "28 Card Game", tag: "J-9-A-10 Points" },
  { id: "HEARTS", name: "Hearts", tag: "Shoot the Moon" },
  { id: "CASINO", name: "Casino", tag: "Big 10♦ & Little 2♠" },
  { id: "CRIBBAGE", name: "Cribbage", tag: "31 Pegging Count" },
  { id: "BIG_TWO", name: "Big Two", tag: "3♣ Lead & Deuces" },
  { id: "SIXTY_SIX", name: "Sixty-Six", tag: "K+Q Marriages" },
  { id: "SPITE_AND_MALICE", name: "Spite & Malice", tag: "Wild Kings Payoff" },
  { id: "CANASTA", name: "Canasta", tag: "108-Card Red Threes" },
  { id: "EUCHRE", name: "Euchre", tag: "Bower Trumps" },
  { id: "GIN_RUMMY", name: "Gin Rummy", tag: "10-Card Deadwood" }
];

interface RoomLobbyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateRoom: (gameType: GameType, tier: string) => Promise<{ code: string } | null>;
  onJoinRoom: (code: string) => Promise<boolean>;
}

import { useGameStore } from "@/store/gameStore";

export default function RoomLobbyModal({
  isOpen, onClose, onCreateRoom, onJoinRoom
}: RoomLobbyModalProps) {
  const [activeTab, setActiveTab] = useState<"CREATE" | "JOIN">("CREATE");
  const [selectedGame, setSelectedGame] = useState<GameType>("TEEN_PATTI");
  const [selectedTier, setSelectedTier] = useState<string>("beach");
  const [joinCode, setJoinCode] = useState<string>("");
  const [createdCode, setCreatedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const currentMatch = useGameStore((state: any) => state.currentMatch);

  // Auto-close when room match becomes active
  React.useEffect(() => {
    if (isOpen && currentMatch?.isPvP && currentMatch?.gameState?.status === "ACTIVE") {
      toast.success("RIVAL CONNECTED!", {
        description: `${currentMatch.opponentName || "Rival"} has joined. Launching Arena!`,
      });
      onClose();
    }
  }, [isOpen, currentMatch, onClose]);

  if (!isOpen) return null;

  const handleCreate = async () => {
    setIsLoading(true);
    triggerHaptic("heavy");
    const res = await onCreateRoom(selectedGame, selectedTier);
    setIsLoading(false);
    if (res?.code) {
      setCreatedCode(res.code);
      toast.success("ROOM CREATED!", { description: `Room Code: ${res.code}. Share with your rival.` });
    }
  };

  const handleJoin = async () => {
    if (joinCode.length !== 6) {
      toast.error("INVALID CODE", { description: "Please enter a valid 6-digit room code." });
      return;
    }
    setIsLoading(true);
    triggerHaptic("heavy");
    const success = await onJoinRoom(joinCode);
    setIsLoading(false);
    if (success) {
      toast.success("CONNECTED!", { description: "Entered PvP Lobby. Match starting!" });
      onClose();
    } else {
      toast.error("ROOM NOT FOUND", { description: "No active room found with this code." });
    }
  };

  const copyCodeToClipboard = () => {
    if (!createdCode) return;
    navigator.clipboard.writeText(createdCode);
    setCopied(true);
    triggerHaptic("tap");
    toast.success("COPIED!", { description: `Room code ${createdCode} copied to clipboard.` });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-[#0d0a0f] border-2 border-[#FFB6CC]/30 rounded-2xl p-4 sm:p-6 shadow-[0_0_50px_rgba(255,182,204,0.15)] text-white overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Users className="text-[#FFB6CC]" size={20} />
              <h2 className="text-sm sm:text-base font-mono font-black uppercase tracking-widest text-[#FFB6CC]">
                PvP Private Room Arena
              </h2>
            </div>
            <button 
              onClick={onClose}
              className="p-1 text-neutral-400 hover:text-white hover:bg-white/10 transition-all rounded"
            >
              <X size={18} />
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="flex w-full mt-4 bg-black/60 p-1 border border-white/10">
            <button
              onClick={() => { setActiveTab("CREATE"); triggerHaptic("tap"); }}
              className={`flex-1 py-2 font-mono font-black text-xs uppercase tracking-wider transition-all ${
                activeTab === "CREATE" 
                  ? "bg-[#FFB6CC] text-black shadow-[0_0_15px_rgba(255,182,204,0.4)]" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Create Room
            </button>
            <button
              onClick={() => { setActiveTab("JOIN"); triggerHaptic("tap"); }}
              className={`flex-1 py-2 font-mono font-black text-xs uppercase tracking-wider transition-all ${
                activeTab === "JOIN" 
                  ? "bg-[#FFB6CC] text-black shadow-[0_0_15px_rgba(255,182,204,0.4)]" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Join Room
            </button>
          </div>

          {/* TAB 1: CREATE ROOM */}
          {activeTab === "CREATE" && (
            <div className="mt-4 flex flex-col gap-4">
              {!createdCode ? (
                <>
                  <div>
                    <label className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-widest block mb-1.5">
                      Select Game Protocol (23 Games Available):
                    </label>
                    <div className="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-1">
                      {ALL_GAMES.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setSelectedGame(g.id)}
                          className={`p-2 border text-left transition-all ${
                            selectedGame === g.id
                              ? "bg-[#FFB6CC]/20 border-[#FFB6CC] text-[#FFB6CC]"
                              : "bg-black/40 border-white/10 text-neutral-400 hover:border-white/30"
                          }`}
                        >
                          <div className="font-mono font-black text-xs">{g.name}</div>
                          <div className="text-[9px] text-neutral-500 font-mono">{g.tag}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-widest block mb-1.5">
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
                          className={`flex-1 p-2 border text-center font-mono transition-all ${
                            selectedTier === t.id
                              ? "bg-[#FFB6CC] text-black font-black border-[#FFB6CC]"
                              : "bg-black/40 border-white/10 text-neutral-400 hover:text-white"
                          }`}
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
                    className="w-full py-3 mt-2 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-black font-black font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,182,204,0.4)] active:scale-95 transition-all cursor-pointer"
                  >
                    {isLoading ? <RefreshCw className="animate-spin" size={16} /> : <Sparkles size={16} />}
                    Generate 6-Digit Room Code
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center gap-4 py-4 text-center">
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                    Your Private Room Code
                  </span>
                  
                  <div className="flex items-center gap-2 bg-black px-6 py-3 border-2 border-[#FFB6CC] shadow-[0_0_25px_rgba(255,182,204,0.3)]">
                    <span className="text-3xl font-mono font-black text-[#FFB6CC] tracking-[0.25em]">
                      {createdCode}
                    </span>
                    <button
                      onClick={copyCodeToClipboard}
                      className="p-2 text-[#FFB6CC] hover:bg-[#FFB6CC]/20 transition-all rounded"
                    >
                      {copied ? <Check size={20} /> : <Copy size={20} />}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 bg-black/60 px-4 py-2 border border-white/10">
                    <RefreshCw className="animate-spin text-[#FFB6CC]" size={14} />
                    <span>Waiting for rival to enter code and connect...</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: JOIN ROOM */}
          {activeTab === "JOIN" && (
            <div className="mt-6 flex flex-col gap-4">
              <div>
                <label className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-widest block mb-2">
                  Enter 6-Digit Inviter Code:
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 849201"
                  className="w-full py-3 px-4 bg-black border-2 border-[#FFB6CC]/50 focus:border-[#FFB6CC] text-center font-mono font-black text-2xl tracking-[0.3em] text-[#FFB6CC] outline-none transition-all placeholder:text-neutral-700 placeholder:tracking-normal"
                />
              </div>

              <button
                onClick={handleJoin}
                disabled={isLoading || joinCode.length !== 6}
                className="w-full py-3 bg-[#FFB6CC] hover:bg-[#ffc5d6] disabled:opacity-40 text-black font-black font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,182,204,0.4)] active:scale-95 transition-all cursor-pointer"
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
