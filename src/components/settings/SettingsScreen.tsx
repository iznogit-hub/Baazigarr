"use client";

import React, { useState, useEffect } from "react";

export type SettingsTab = "GAMEPLAY" | "CONTROLS" | "AUDIO" | "DISPLAY";

interface SettingsData {
  language: string;
  subtitles: boolean;
  cameraSensitivity: number;
  musicVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  showTutorials: boolean;
  autoSave: boolean;
}

const DEFAULT_SETTINGS: SettingsData = {
  language: "English",
  subtitles: true,
  cameraSensitivity: 1.0,
  musicVolume: 80,
  sfxVolume: 70,
  voiceVolume: 60,
  showTutorials: true,
  autoSave: true,
};

const LANGUAGES = ["English", "日本語 (Japanese)", "한국어 (Korean)", "中文 (Chinese)"];

interface SettingsScreenProps {
  onBack?: () => void;
}

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("GAMEPLAY");
  const [settings, setSettings] = useState<SettingsData>(DEFAULT_SETTINGS);

  // Load saved settings on mount
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("mdi_settings");
        if (saved) {
          setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) });
        }
      }
    } catch (e) {
      console.warn("Failed to load settings:", e);
    }
  }, []);

  // Save changes immediately
  const updateSetting = <K extends keyof SettingsData>(key: K, value: SettingsData[K]) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: value };
      try {
        if (typeof window !== "undefined") {
          localStorage.setItem("mdi_settings", JSON.stringify(updated));
        }
      } catch (e) {
        console.warn("Failed to save setting:", e);
      }
      return updated;
    });
  };

  // Cycle language with arrows
  const cycleLanguage = (direction: "prev" | "next") => {
    const currentIndex = LANGUAGES.findIndex((lang) => lang.startsWith(settings.language.split(" ")[0]));
    let nextIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1;
    if (nextIndex >= LANGUAGES.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = LANGUAGES.length - 1;
    const cleanName = LANGUAGES[nextIndex].split(" ")[0];
    updateSetting("language", cleanName);
  };

  return (
    <div
      className="fixed inset-0 z-[999999] w-screen h-[100dvh] overflow-hidden bg-[#E5DDD2] flex items-center justify-center select-none"
      style={{ userSelect: "none", touchAction: "manipulation" }}
    >
      {/* 16:9 Full-bleed Settings Artwork Background */}
      <img
        src="/assets/ui/settings_screen.jpg"
        alt="Settings Screen Background"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        draggable={false}
      />

      {/* Main Settings Stage Container */}
      <div className="relative z-10 w-[92%] max-w-[960px] h-[78%] max-h-[460px] flex gap-4 sm:gap-6 items-center">
        {/* Left-Side Category Tabs */}
        <div className="w-[28%] max-w-[210px] flex flex-col gap-2 sm:gap-3">
          {(["GAMEPLAY", "CONTROLS", "AUDIO", "DISPLAY"] as SettingsTab[]).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                aria-label={`Select ${tab} settings`}
                className={`w-full py-2.5 sm:py-3 px-3 sm:px-4 flex items-center gap-2 font-sans font-bold text-[11px] sm:text-[13px] tracking-[0.16em] uppercase transition-all duration-150 cursor-pointer border ${
                  isActive
                    ? "bg-[#8EA793] text-[#18181B] border-[#768F7B] shadow-sm"
                    : "bg-[#F5F2EB]/95 hover:bg-[#FAF8F4] text-[#18181B]/80 border-[#18181B]/20"
                }`}
              >
                <span className={`text-[12px] leading-none ${isActive ? "text-[#18181B]" : "text-[#18181B]/40"}`}>
                  ✦
                </span>
                <span>{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Right-Side Parchment Content Area */}
        <div className="flex-1 h-full bg-[#F5F2EB]/90 backdrop-blur-[2px] border-2 border-[#18181B] p-5 sm:p-7 flex flex-col justify-between overflow-y-auto">
          {/* Controls list exactly matching artwork */}
          <div className="flex flex-col gap-3 sm:gap-3.5 text-[#18181B] font-sans">
            {/* 1. Language Control */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
              <span>Language</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => cycleLanguage("prev")}
                  aria-label="Previous Language"
                  className="px-2 py-0.5 text-sm font-bold text-[#18181B] hover:opacity-70 active:scale-95 cursor-pointer"
                >
                  &lt;
                </button>
                <span className="min-w-[80px] text-center font-bold tracking-wider">
                  {settings.language}
                </span>
                <button
                  type="button"
                  onClick={() => cycleLanguage("next")}
                  aria-label="Next Language"
                  className="px-2 py-0.5 text-sm font-bold text-[#18181B] hover:opacity-70 active:scale-95 cursor-pointer"
                >
                  &gt;
                </button>
              </div>
            </div>

            {/* 2. Subtitles Toggle */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
              <span>Subtitles</span>
              <button
                type="button"
                onClick={() => updateSetting("subtitles", !settings.subtitles)}
                aria-label="Toggle Subtitles"
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                  settings.subtitles ? "bg-[#6D8773]" : "bg-[#D6CEBF]"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                    settings.subtitles ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>

            {/* Divider with Diamond */}
            <div className="relative flex items-center justify-center my-0.5 opacity-40">
              <div className="w-full border-t border-[#18181B]" />
              <span className="absolute bg-[#F5F2EB] px-2 text-[9px]">✦</span>
            </div>

            {/* 3. Camera Sensitivity Slider */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold gap-4">
              <span className="whitespace-nowrap min-w-[140px]">Camera Sensitivity</span>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={settings.cameraSensitivity}
                onChange={(e) => updateSetting("cameraSensitivity", parseFloat(e.target.value))}
                className="flex-1 h-1.5 bg-[#8EA793]/40 rounded-lg appearance-none cursor-pointer accent-[#6D8773]"
              />
              <span className="min-w-[32px] text-right text-xs font-mono">
                {settings.cameraSensitivity.toFixed(1)}
              </span>
            </div>

            {/* 4. Music Volume Slider */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold gap-4">
              <span className="whitespace-nowrap min-w-[140px]">Music Volume</span>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.musicVolume}
                onChange={(e) => updateSetting("musicVolume", parseInt(e.target.value, 10))}
                className="flex-1 h-1.5 bg-[#2D4875]/30 rounded-lg appearance-none cursor-pointer accent-[#2D4875]"
              />
              <span className="min-w-[32px] text-right text-xs font-mono">
                {settings.musicVolume}
              </span>
            </div>

            {/* 5. SFX Volume Slider */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold gap-4">
              <span className="whitespace-nowrap min-w-[140px]">SFX Volume</span>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.sfxVolume}
                onChange={(e) => updateSetting("sfxVolume", parseInt(e.target.value, 10))}
                className="flex-1 h-1.5 bg-[#C79748]/30 rounded-lg appearance-none cursor-pointer accent-[#C79748]"
              />
              <span className="min-w-[32px] text-right text-xs font-mono">
                {settings.sfxVolume}
              </span>
            </div>

            {/* 6. Voice Volume Slider */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold gap-4">
              <span className="whitespace-nowrap min-w-[140px]">Voice Volume</span>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.voiceVolume}
                onChange={(e) => updateSetting("voiceVolume", parseInt(e.target.value, 10))}
                className="flex-1 h-1.5 bg-[#51717C]/30 rounded-lg appearance-none cursor-pointer accent-[#51717C]"
              />
              <span className="min-w-[32px] text-right text-xs font-mono">
                {settings.voiceVolume}
              </span>
            </div>

            {/* Divider with Diamond */}
            <div className="relative flex items-center justify-center my-0.5 opacity-40">
              <div className="w-full border-t border-[#18181B]" />
              <span className="absolute bg-[#F5F2EB] px-2 text-[9px]">✦</span>
            </div>

            {/* 7. Show Tutorials Toggle */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
              <span>Show Tutorials</span>
              <button
                type="button"
                onClick={() => updateSetting("showTutorials", !settings.showTutorials)}
                aria-label="Toggle Show Tutorials"
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                  settings.showTutorials ? "bg-[#6D8773]" : "bg-[#D6CEBF]"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                    settings.showTutorials ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>

            {/* 8. Auto-Save Toggle */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
              <span>Auto-Save</span>
              <button
                type="button"
                onClick={() => updateSetting("autoSave", !settings.autoSave)}
                aria-label="Toggle Auto-Save"
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                  settings.autoSave ? "bg-[#6D8773]" : "bg-[#D6CEBF]"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                    settings.autoSave ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Functional BACK Button at Bottom Left */}
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to Main Hub"
        className="absolute bottom-4 left-6 z-20 flex items-center gap-1.5 px-3 py-1.5 bg-[#18181B]/80 hover:bg-[#18181B] text-[#F5F2EB] border border-[#18181B]/30 rounded-sm text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.16em] uppercase transition-all duration-150 active:scale-95 cursor-pointer"
      >
        <svg
          viewBox="0 0 20 20"
          className="w-3.5 h-3.5 fill-none stroke-currentColor stroke-2"
        >
          <path d="M12 4l-6 6 6 6" />
        </svg>
        <span>BACK</span>
      </button>
    </div>
  );
}
