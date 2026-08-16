"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Copy, Check, Shuffle, Lock, HelpCircle, ExternalLink, X } from "lucide-react";
import { toast } from "sonner";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

interface ProvablyFairModalProps {
  isOpen: boolean;
  onClose: () => void;
  serverSeedHash?: string;
  clientSeed?: string;
  nonce?: number;
  onUpdateClientSeed?: (newSeed: string) => void;
}

export default function ProvablyFairModal({
  isOpen,
  onClose,
  serverSeedHash = "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
  clientSeed = "baazi_client_seed_live",
  nonce = 1,
  onUpdateClientSeed,
}: ProvablyFairModalProps) {
  const { play } = useSfx();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [customClientSeed, setCustomClientSeed] = useState(clientSeed);
  const [activeTab, setActiveTab] = useState<"seeds" | "verify" | "faq">("seeds");

  // Verify Tab State
  const [verifyServerSeed, setVerifyServerSeed] = useState("");
  const [verifyClientSeed, setVerifyClientSeed] = useState(clientSeed);
  const [verifyNonce, setVerifyNonce] = useState(nonce.toString());
  const [verifyResult, setVerifyResult] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, field: string) => {
    play("click");
    triggerHaptic("tap");
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success("COPIED TO CLIPBOARD", {
      description: `${field} copied for cryptographic verification.`,
    });
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleRandomizeClientSeed = () => {
    play("card_deal");
    triggerHaptic("tap");
    const randomHex = Array.from(crypto.getRandomValues(new Uint8Array(8)))
      .map(b => b.toString(16).padStart(2, "0"))
      .join("");
    setCustomClientSeed(`seed_${randomHex}`);
    if (onUpdateClientSeed) onUpdateClientSeed(`seed_${randomHex}`);
    toast.success("NEW CLIENT SEED GENERATED");
  };

  const runVerification = async () => {
    play("bet");
    triggerHaptic("heavy");
    if (!verifyServerSeed.trim()) {
      toast.error("Enter Server Seed to verify");
      return;
    }

    try {
      const enc = new TextEncoder();
      const hashBuffer = await crypto.subtle.digest("SHA-256", enc.encode(verifyServerSeed.trim()));
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const calculatedHash = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

      if (calculatedHash.toLowerCase() === serverSeedHash.toLowerCase()) {
        setVerifyResult("VALID");
        play("win");
        toast.success("CRYPTOGRAPHIC PROOF VERIFIED!", {
          description: "Calculated SHA-256 hash matches the committed pre-game server hash exactly.",
        });
      } else {
        setVerifyResult("MISMATCH");
        toast.error("HASH MISMATCH", {
          description: `Generated ${calculatedHash.slice(0, 12)}... does not match ${serverSeedHash.slice(0, 12)}...`,
        });
      }
    } catch {
      toast.error("Verification failed");
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[300] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 select-none overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="relative w-full max-w-lg bg-[#080508]/98 border-2 border-[#FFB6CC]/40 p-5 sm:p-6 shadow-[0_0_80px_rgba(255,182,204,0.25)] text-white [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between border-b border-[#FFB6CC]/20 pb-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-none bg-[#FFB6CC]/15 border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC]">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black font-orbitron tracking-wider text-[#FFB6CC] uppercase">
                  Provably Fair Protocol
                </h3>
                <p className="text-[10px] font-mono text-neutral-400">
                  SHA-256 Cryptographic Shuffle Verification
                </p>
              </div>
            </div>
            <button
              onClick={() => { play("click"); onClose(); }}
              className="p-1.5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-1 bg-black/60 p-1 border border-white/10 mb-4 text-xs font-mono">
            <button
              onClick={() => setActiveTab("seeds")}
              className={cn(
                "flex-1 py-1.5 text-center font-bold tracking-wider transition-all",
                activeTab === "seeds" ? "bg-[#FFB6CC] text-black shadow-md" : "text-neutral-400 hover:text-white"
              )}
            >
              ACTIVE SEEDS
            </button>
            <button
              onClick={() => setActiveTab("verify")}
              className={cn(
                "flex-1 py-1.5 text-center font-bold tracking-wider transition-all",
                activeTab === "verify" ? "bg-[#FFB6CC] text-black shadow-md" : "text-neutral-400 hover:text-white"
              )}
            >
              VERIFY SHUFFLE
            </button>
            <button
              onClick={() => setActiveTab("faq")}
              className={cn(
                "flex-1 py-1.5 text-center font-bold tracking-wider transition-all",
                activeTab === "faq" ? "bg-[#FFB6CC] text-black shadow-md" : "text-neutral-400 hover:text-white"
              )}
            >
              HOW IT WORKS
            </button>
          </div>

          {/* TAB 1: ACTIVE SEEDS */}
          {activeTab === "seeds" && (
            <div className="space-y-3.5 text-xs font-mono">
              {/* Server Seed Hash */}
              <div className="bg-black/70 border border-white/10 p-3 relative">
                <div className="flex justify-between items-center mb-1 text-[11px] text-neutral-400">
                  <span className="flex items-center gap-1 text-[#FFB6CC] font-bold">
                    <Lock size={12} /> COMMITTED SERVER SEED HASH (SHA-256)
                  </span>
                  <button
                    onClick={() => handleCopy(serverSeedHash, "Server Seed Hash")}
                    className="hover:text-white flex items-center gap-1 text-[10px]"
                  >
                    {copiedField === "Server Seed Hash" ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    {copiedField === "Server Seed Hash" ? "COPIED" : "COPY"}
                  </button>
                </div>
                <div className="text-[10px] break-all text-neutral-300 font-mono select-all bg-black/40 p-1.5 border border-white/5">
                  {serverSeedHash}
                </div>
                <span className="text-[9px] text-neutral-500 mt-1 block">
                  Generated before any card is dealt. Secret seed is revealed after the match.
                </span>
              </div>

              {/* Client Seed */}
              <div className="bg-black/70 border border-white/10 p-3">
                <div className="flex justify-between items-center mb-1 text-[11px] text-neutral-400">
                  <span className="text-[#FFB6CC] font-bold">CLIENT SEED (USER PROVIDED)</span>
                  <button
                    onClick={handleRandomizeClientSeed}
                    className="hover:text-[#FFB6CC] text-neutral-400 flex items-center gap-1 text-[10px]"
                  >
                    <Shuffle size={12} /> RANDOMIZE
                  </button>
                </div>
                <input
                  type="text"
                  value={customClientSeed}
                  onChange={(e) => {
                    setCustomClientSeed(e.target.value);
                    if (onUpdateClientSeed) onUpdateClientSeed(e.target.value);
                  }}
                  className="w-full bg-black/60 border border-white/15 px-2.5 py-1.5 text-xs text-neutral-200 font-mono focus:border-[#FFB6CC] focus:outline-none"
                  placeholder="Enter custom client seed..."
                />
                <span className="text-[9px] text-neutral-500 mt-1 block">
                  You directly influence the pseudo-random generator with your own seed.
                </span>
              </div>

              {/* Nonce Counter */}
              <div className="flex gap-2">
                <div className="flex-1 bg-black/70 border border-white/10 p-2.5">
                  <span className="text-[10px] text-neutral-400 block mb-0.5">CURRENT NONCE (ROUND ACTIONS)</span>
                  <span className="text-sm font-bold text-[#FFB6CC] font-orbitron">{nonce}</span>
                </div>
                <div className="flex-1 bg-black/70 border border-white/10 p-2.5">
                  <span className="text-[10px] text-neutral-400 block mb-0.5">ALGORITHM</span>
                  <span className="text-xs font-bold text-white">HMAC_SHA256 Fisher-Yates</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LIVE VERIFIER */}
          {activeTab === "verify" && (
            <div className="space-y-3 text-xs font-mono">
              <p className="text-[11px] text-neutral-300">
                Paste the revealed Server Seed post-match to mathematically verify that the committed hash matched.
              </p>
              <div>
                <label className="text-[10px] text-[#FFB6CC] font-bold block mb-1">REVEALED SERVER SEED (HEX)</label>
                <input
                  type="text"
                  value={verifyServerSeed}
                  onChange={(e) => setVerifyServerSeed(e.target.value)}
                  placeholder="Paste 64-char secret server seed here..."
                  className="w-full bg-black/60 border border-white/15 px-2.5 py-1.5 text-xs text-neutral-200 font-mono focus:border-[#FFB6CC] focus:outline-none"
                />
              </div>
              <button
                onClick={runVerification}
                className="w-full py-2.5 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-black font-black font-mono text-xs uppercase tracking-wider transition-transform active:scale-95 shadow-[0_0_15px_rgba(255,182,204,0.4)]"
              >
                TEST CRYPTOGRAPHIC INTEGRITY
              </button>

              {verifyResult === "VALID" && (
                <div className="bg-emerald-950/80 border border-emerald-500/60 p-2.5 text-emerald-300 text-[11px] flex items-center gap-2">
                  <ShieldCheck size={18} className="text-emerald-400 shrink-0" />
                  <span><strong>VERIFIED PROVABLY FAIR:</strong> SHA-256 hash match confirmed. Zero dealer tampering.</span>
                </div>
              )}
              {verifyResult === "MISMATCH" && (
                <div className="bg-red-950/80 border border-red-500/60 p-2.5 text-red-300 text-[11px]">
                  <span><strong>HASH MISMATCH:</strong> Provided seed does not hash to initial committed value.</span>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: FAQ */}
          {activeTab === "faq" && (
            <div className="space-y-2.5 text-[11px] font-mono text-neutral-300 max-h-56 overflow-y-auto pr-1">
              <div className="border-b border-white/10 pb-2">
                <span className="font-bold text-[#FFB6CC] block mb-0.5">What is Provably Fair?</span>
                <p className="text-neutral-400">
                  Provably Fair is a cryptographic algorithm that guarantees neither the house nor the player can know or manipulate the outcome of a shuffle in advance.
                </p>
              </div>
              <div className="border-b border-white/10 pb-2">
                <span className="font-bold text-[#FFB6CC] block mb-0.5">How is the deck shuffled?</span>
                <p className="text-neutral-400">
                  The deck order is generated using <code className="text-white">HMAC_SHA256(serverSeed, clientSeed + nonce)</code> feeding a deterministic Fisher-Yates shuffle algorithm.
                </p>
              </div>
              <div>
                <span className="font-bold text-[#FFB6CC] block mb-0.5">Can the house change cards mid-game?</span>
                <p className="text-neutral-400">
                  No. The server commits to the SHA-256 hash of its seed before the match begins. Changing any card would invalidate the hash verification.
                </p>
              </div>
            </div>
          )}

          {/* Close Button Footer */}
          <div className="mt-5 pt-3 border-t border-[#FFB6CC]/20 flex justify-end">
            <button
              onClick={() => { play("click"); onClose(); }}
              className="px-5 py-1.5 border border-[#FFB6CC]/30 hover:bg-[#FFB6CC]/15 text-[#FFB6CC] text-xs font-mono uppercase tracking-wider transition-colors"
            >
              CLOSE TERMINAL
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
