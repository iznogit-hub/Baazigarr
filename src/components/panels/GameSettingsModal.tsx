"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Volume2, Bell, Smartphone, Globe, Info, 
  HelpCircle, LogOut, Check, ChevronRight
} from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { usePerformance } from "@/lib/performance/PerformanceContext";

export interface LanguageOption {
  code: string;
  name: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
  { code: "ja", name: "日本語", flag: "🇯🇵" },
  { code: "el", name: "Ελληνικά", flag: "🇬🇷" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  { code: "pl", name: "Polski", flag: "🇵🇱" },
  { code: "br", name: "Brasileiro", flag: "🇧🇷" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "sv", name: "Svenska", flag: "🇸🇪" },
  { code: "th", name: "ไทย", flag: "🇹🇭" },
  { code: "uk", name: "Українська", flag: "🇺🇦" },
];

interface GameSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GameSettingsModal({ isOpen, onClose }: GameSettingsModalProps) {
  const { play } = useSfx();
  const { isPotato, toggleMode } = usePerformance();
  const [bgmVolume, setBgmVolume] = useState(70);
  const [sfxVolume, setSfxVolume] = useState(85);
  const [pushAlarm, setPushAlarm] = useState(true);
  const [vibration, setVibration] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption>(LANGUAGES[0]);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);

  if (!isOpen) return null;

  const handleGraphicChange = (tier: "low" | "medium" | "high") => {
    triggerHaptic("tap");
    play("click");
    if (tier === "low" && !isPotato) {
      toggleMode();
      toast.success("GRAPHIC SET TO POTATO 2D (120 FPS)");
    } else if (tier === "high" && isPotato) {
      toggleMode();
      toast.success("GRAPHIC SET TO SAKUGA HD (1080p)");
    } else {
      toast.info(`GRAPHICS PRESET: ${tier.toUpperCase()}`);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-5 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-xl bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)] p-5 sm:p-7"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Header */}
          <div className="w-full flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
                <span>SYSTEM SETTINGS</span>
                <span className="text-[#00F0FF]">⚙️</span>
              </h2>
              <div className="text-[11px] text-slate-400">
                Audio, Performance, and Agency Configuration
              </div>
            </div>

            <button
              onClick={() => {
                play("click");
                onClose();
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Settings Rows */}
          <div className="my-5 space-y-4 text-xs font-mono">
            {/* Audio Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* BGM Slider */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-slate-300 font-bold">
                  <span>BGM MUSIC</span>
                  <span className="text-[#00F0FF] font-black">{bgmVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={bgmVolume}
                  onChange={(e) => setBgmVolume(Number(e.target.value))}
                  className="w-full accent-[#00F0FF] cursor-pointer"
                />
              </div>

              {/* SFX Slider */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-slate-300 font-bold">
                  <span>SOUND EFFECTS</span>
                  <span className="text-amber-400 font-black">{sfxVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sfxVolume}
                  onChange={(e) => setSfxVolume(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Toggles: Push Alarms & Vibration */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  triggerHaptic("tap");
                  setPushAlarm(!pushAlarm);
                }}
                className={cn(
                  "p-3 rounded-xl border flex items-center justify-between transition-colors",
                  pushAlarm ? "bg-slate-900 border-[#00F0FF]/50 text-white" : "bg-slate-900/50 border-slate-800 text-slate-500"
                )}
              >
                <span>PUSH ALARM</span>
                <span className={cn("px-2 py-0.5 rounded text-[10px] font-black", pushAlarm ? "bg-[#00F0FF] text-black" : "bg-slate-800")}>
                  {pushAlarm ? "ON" : "OFF"}
                </span>
              </button>

              <button
                onClick={() => {
                  triggerHaptic("heavy");
                  setVibration(!vibration);
                }}
                className={cn(
                  "p-3 rounded-xl border flex items-center justify-between transition-colors",
                  vibration ? "bg-slate-900 border-amber-400/50 text-white" : "bg-slate-900/50 border-slate-800 text-slate-500"
                )}
              >
                <span>VIBRATION</span>
                <span className={cn("px-2 py-0.5 rounded text-[10px] font-black", vibration ? "bg-amber-400 text-black" : "bg-slate-800")}>
                  {vibration ? "ON" : "OFF"}
                </span>
              </button>
            </div>

            {/* Language Selector Bar */}
            <div 
              onClick={() => {
                play("click");
                setIsLanguageModalOpen(true);
              }}
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between cursor-pointer hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#00F0FF]" />
                <span className="text-slate-300 font-bold">LANGUAGE</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base">{selectedLanguage.flag}</span>
                <span className="text-white font-bold">{selectedLanguage.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </div>
            </div>

            {/* Graphic Fidelity */}
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-slate-400 font-bold">GRAPHIC FIDELITY</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleGraphicChange("low")}
                  className={cn(
                    "py-2 rounded-lg font-black text-xs uppercase transition-all",
                    isPotato
                      ? "bg-[#00F0FF] text-black shadow"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  )}
                >
                  LOW (120 FPS)
                </button>
                <button
                  onClick={() => handleGraphicChange("medium")}
                  className="py-2 rounded-lg font-black text-xs uppercase bg-slate-800 text-slate-400 hover:text-white"
                >
                  MEDIUM
                </button>
                <button
                  onClick={() => handleGraphicChange("high")}
                  className={cn(
                    "py-2 rounded-lg font-black text-xs uppercase transition-all",
                    !isPotato
                      ? "bg-[#FF2A4D] text-white shadow"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  )}
                >
                  HIGH (1080P)
                </button>
              </div>
            </div>

            {/* Social & Support Links */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    toast.info("INSTAGRAM FEED: @MY_DEMON_IDOL", {
                      description: "Official agency community & patch notes.",
                    });
                  }}
                  className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center text-white font-bold text-sm shadow hover:scale-105 active:scale-95 transition-all"
                >
                  📸
                </button>
                <button
                  onClick={() => {
                    toast.info("X / TWITTER: @MY_DEMON_IDOL", {
                      description: "Real-time server status and tournament brackets.",
                    });
                  }}
                  className="w-9 h-9 rounded-xl bg-black border border-slate-700 flex items-center justify-center text-white font-bold text-sm shadow hover:scale-105 active:scale-95 transition-all"
                >
                  𝕏
                </button>
              </div>

              <button
                onClick={() => {
                  triggerHaptic("heavy");
                  toast.success("SESSION SECURED", { description: "Agency credentials saved." });
                  onClose();
                }}
                className="px-6 py-2.5 rounded-xl bg-[#00F0FF] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all"
              >
                CONFIRM
              </button>
            </div>
          </div>

          {/* Submodal: Language Picker Grid */}
          {isLanguageModalOpen && (
            <div className="absolute inset-0 z-40 bg-black/95 backdrop-blur-md flex flex-col p-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                <h3 className="text-sm font-black text-white uppercase">SELECT LANGUAGE</h3>
                <button onClick={() => setIsLanguageModalOpen(false)}>
                  <X className="w-5 h-5 text-slate-400 hover:text-white" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto flex-1">
                {LANGUAGES.map((lang) => {
                  const isSelected = selectedLanguage.code === lang.code;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => {
                        triggerHaptic("tap");
                        play("click");
                        setSelectedLanguage(lang);
                        setIsLanguageModalOpen(false);
                        toast.success(`LANGUAGE SET TO ${lang.name.toUpperCase()}`);
                      }}
                      className={cn(
                        "p-2.5 rounded-xl border flex items-center gap-2.5 transition-all",
                        isSelected
                          ? "bg-[#00F0FF]/20 border-[#00F0FF] text-white"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                      )}
                    >
                      <span className="text-xl">{lang.flag}</span>
                      <span className="text-xs font-bold">{lang.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
