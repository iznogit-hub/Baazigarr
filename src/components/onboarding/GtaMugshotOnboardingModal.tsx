"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ShieldAlert, Check, Sparkles, User, Crosshair, ArrowRight } from "lucide-react";
import { PinballButton } from "@/components/ui/3d/PinballButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { LOBBY_AVATARS, LobbyAvatar } from "@/lib/rpg/assets-manifest";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { MediaDirector } from "@/lib/media/MediaDirector";
import { usePerformance } from "@/lib/performance/PerformanceContext";

interface GtaMugshotOnboardingModalProps {
  isOpen: boolean;
  onComplete: (selectedAvatar: LobbyAvatar, codename: string) => void;
}

export function GtaMugshotOnboardingModal({
  isOpen,
  onComplete,
}: GtaMugshotOnboardingModalProps) {
  const { play } = useSfx();
  const { isPotato } = usePerformance();
  const [step, setStep] = useState<"INTRO_CUTSCENE" | "MUGSHOT_LINEUP" | "CONTRACT_SEAL">("INTRO_CUTSCENE");
  const [selectedAvatar, setSelectedAvatar] = useState<LobbyAvatar>(LOBBY_AVATARS[0]);
  const [codename, setCodename] = useState<string>("OPERATIVE_KAI");
  const [isStamped, setIsStamped] = useState(false);
  const [isCameraFlash, setIsCameraFlash] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (isOpen && video && !isPotato) {
      const cleanup = MediaDirector.register(video);
      video.play().catch(() => {});
      return () => {
        cleanup();
        MediaDirector.unregister(video);
      };
    }
  }, [isOpen, step, selectedAvatar.id, isPotato]);

  if (!isOpen) return null;

  // Transition from Cutscene to Lineup
  const handleProceedToLineup = () => {
    play("click");
    triggerHaptic("heavy");
    setIsCameraFlash(true);
    setTimeout(() => {
      setIsCameraFlash(false);
      setStep("MUGSHOT_LINEUP");
    }, 200);
  };

  // Stamp Contract & Complete Onboarding
  const handleStampContract = () => {
    if (!codename.trim()) {
      toast.error("PLEASE ENTER AN OPERATIVE CODENAME");
      return;
    }

    triggerHaptic("heavy");
    setIsStamped(true);
    play("win");

    setTimeout(() => {
      toast.success("CONTRACT SEALED // CITIZEN RECLASSIFIED TO OPERATIVE!", {
        description: `Welcome to the District, ${codename.toUpperCase()}.`,
      });
      onComplete(selectedAvatar, codename);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 select-none font-mono overflow-hidden">
      
      {/* CAMERA SHUTTER WHITE FLASH FX */}
      <AnimatePresence>
        {isCameraFlash && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-white z-[100] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* ========================================================
          STEP 1: GTA CINEMATIC COLD OPEN (WIDESCREEN VIDEO)
         ======================================================== */}
      {step === "INTRO_CUTSCENE" && (
        <div className="relative w-full h-full flex flex-col justify-between items-center p-6 text-center">
          {/* Top Widescreen Cinematic Letterbox Bar */}
          <div className="w-full h-16 sm:h-24 bg-black flex items-center justify-between px-6 z-20">
            <span className="text-xs font-black tracking-widest text-[#FCEE0A] uppercase">
              METROPOLITAN OCCULT BUREAU // DOSSIER #00
            </span>
            <span className="text-[10px] text-zinc-500">CLASSIFIED // EYES ONLY</span>
          </div>

          {/* Central Video Viewport with Dark Vignette */}
          <div className="relative w-full max-w-4xl aspect-[16/9] rounded-2xl overflow-hidden border-2 border-white/20 shadow-[0_0_60px_rgba(0,0,0,0.9)]">
            {!isPotato ? (
              <video
                ref={videoRef}
                src="/kaivid/kai_domain_1080p.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src="/avatars/tourist.jpg"
                alt="Kai Domain"
                className="w-full h-full object-cover"
              />
            )}
            {/* Dark Vignette & CRT Scanlines */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black/90 pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.4)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50" />

            {/* GTA Bold Typography Title Card */}
            <div className="absolute bottom-6 left-6 text-left z-20">
              <div className="text-[10px] font-black tracking-widest text-[#00F0FF] uppercase mb-1">
                SECTOR 01 // SEOUL GANGNAM DISTRICT
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white font-orbitron tracking-tight drop-shadow-[0_2px_10px_black]">
                MY DEMON IDOL: IRON LEGACY
              </h1>
              <p className="text-xs text-zinc-400 mt-1 max-w-md">
                K-Pop agency towers overrun by rogue Shikigami demons. The agency has issued a total bounty harvest warrant.
              </p>
            </div>
          </div>

          {/* Bottom Widescreen Bar with Proceed Button */}
          <div className="w-full h-20 sm:h-28 bg-black flex items-center justify-center z-20">
            <PinballButton
              colorVariant="gold"
              sizeVariant="lg"
              icon={<ArrowRight className="w-6 h-6" />}
              label="ENTER LINEUP // SIGN PACT"
              onClick={handleProceedToLineup}
            />
          </div>
        </div>
      )}

      {/* ========================================================
          STEP 2 & 3: GTA POLICE MUGSHOT LINEUP & OCCULT CONTRACT
         ======================================================== */}
      {(step === "MUGSHOT_LINEUP" || step === "CONTRACT_SEAL") && (
        <div className="relative w-full max-w-4xl mx-auto h-full flex flex-col justify-between p-4 sm:p-8">
          
          {/* Top Lineup Header */}
          <div className="flex items-center justify-between z-20 pb-2 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-[#FCEE0A]" />
              <span className="text-sm font-black text-white tracking-widest uppercase">
                SUSPECT IDENTIFICATION // POLICE LINEUP
              </span>
            </div>
            <div className="text-[10px] px-2 py-0.5 rounded bg-rose-950 border border-rose-500 text-rose-300 font-bold uppercase">
              STATUS: HIGH VALUE TARGET
            </div>
          </div>

          {/* Center Lineup Stage (Height Chart Wall + Video Avatar) */}
          <div className="relative flex-1 flex flex-col md:flex-row items-center justify-center gap-6 my-4 overflow-hidden">
            
            {/* The Height Marker Chart (Police Wall Background) */}
            <div className="relative w-64 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-white/20 bg-black/90 shadow-[0_0_40px_rgba(0,0,0,0.9)] flex items-center justify-center">
              
              {/* Horizontal Height Ruler Grid */}
              <div className="absolute inset-0 flex flex-col justify-between py-6 px-3 pointer-events-none opacity-30 text-[9px] text-white">
                <div className="w-full border-b border-white flex justify-between"><span>6&apos;4&quot;</span><span>193 CM</span></div>
                <div className="w-full border-b border-white flex justify-between"><span>6&apos;0&quot;</span><span>182 CM</span></div>
                <div className="w-full border-b border-white flex justify-between"><span>5&apos;8&quot;</span><span>172 CM</span></div>
                <div className="w-full border-b border-white flex justify-between"><span>5&apos;4&quot;</span><span>162 CM</span></div>
                <div className="w-full border-b border-white flex justify-between"><span>5&apos;0&quot;</span><span>152 CM</span></div>
              </div>

              {/* Live Character Video */}
              {!isPotato ? (
                <video
                  ref={videoRef}
                  key={selectedAvatar.id}
                  src={selectedAvatar.hd1080p}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover scale-105"
                />
              ) : (
                <img
                  src={selectedAvatar.avatar || "/kaigif/kai_idle.gif"}
                  alt={selectedAvatar.name}
                  className="w-full h-full object-cover scale-105"
                />
              )}

              {/* Police Booking Slate (Held by character) */}
              <div className="absolute bottom-3 inset-x-3 p-2.5 rounded-xl bg-black/90 border border-white/30 backdrop-blur-md text-center">
                <div className="text-[8px] text-zinc-400 font-bold uppercase tracking-widest">
                  SEOUL POLICE DEPT // ID: #882-ARC
                </div>
                <div className="text-sm font-black text-[#FCEE0A] tracking-wider uppercase">
                  {selectedAvatar.name}
                </div>
                <div className="text-[9px] text-[#00F0FF]">{selectedAvatar.role} • {selectedAvatar.cp}</div>
              </div>

              {/* PHYSICAL RUBBER STAMP FX ("APPROVED // SPECIAL GRADE") */}
              <AnimatePresence>
                {isStamped && (
                  <motion.div
                    initial={{ scale: 3, opacity: 0, rotate: -25 }}
                    animate={{ scale: 1, opacity: 1, rotate: -12 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none"
                  >
                    <div className="px-6 py-2 border-4 border-rose-600 bg-rose-600/30 rounded-xl text-rose-500 font-black text-2xl sm:text-4xl tracking-widest uppercase font-orbitron shadow-[0_0_40px_#FF0055]">
                      APPROVED
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Operative Selection & Codename Form */}
            <GlassCard className="w-full max-w-sm p-4 space-y-4">
              <div className="text-xs font-black tracking-widest text-[#FCEE0A] uppercase">
                1. SELECT PRIMARY OPERATIVE
              </div>

              {/* Operative Switcher Buttons */}
              <div className="grid grid-cols-3 gap-2">
                {LOBBY_AVATARS.slice(0, 3).map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => {
                      play("click");
                      triggerHaptic("tap");
                      setSelectedAvatar(avatar);
                    }}
                    className={`p-2 rounded-xl border text-center transition-all ${
                      selectedAvatar.id === avatar.id
                        ? "border-[#FCEE0A] bg-[#FCEE0A]/15 text-white shadow-[0_0_15px_rgba(252,238,10,0.4)]"
                        : "border-white/10 bg-black/40 text-zinc-400 hover:border-white/30"
                    }`}
                  >
                    <div className="text-[10px] font-black truncate">{avatar.name.split(":")[0]}</div>
                    <div className="text-[8px] text-[#FCEE0A]">{avatar.rarity}</div>
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block mb-1">
                  2. REGISTER CODENAME
                </label>
                <input
                  type="text"
                  maxLength={16}
                  value={codename}
                  onChange={(e) => setCodename(e.target.value)}
                  placeholder="AGENT_NAME"
                  className="w-full px-3 py-2 rounded-xl bg-black/80 border border-white/20 text-white font-mono font-black text-xs uppercase focus:outline-none focus:border-[#FCEE0A]"
                />
              </div>

              <div className="pt-2 text-[9px] text-zinc-400 font-mono leading-relaxed">
                By sealing this pact, you are assigned full exorcism jurisdiction over the 5 Sectors of Seoul and Dubai.
              </div>
            </GlassCard>
          </div>

          {/* Bottom Seal Button */}
          <div className="flex justify-center pb-2 z-20">
            <PinballButton
              colorVariant="rose"
              sizeVariant="xl"
              icon={<Check className="w-7 h-7" />}
              label="SEAL OCCULT PACT"
              onClick={handleStampContract}
              disabled={isStamped}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default GtaMugshotOnboardingModal;
