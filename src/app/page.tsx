"use client";

import React, { useState } from "react";
import LoadingScreen from "@/components/loading/LoadingScreen";
import TitleScreen from "@/components/title/TitleScreen";
import ModeSelectScreen, { GameModeSelection } from "@/components/hub/ModeSelectScreen";
import FighterSelectScreen, { Fighter } from "@/components/fighter-select/FighterSelectScreen";
import SettingsScreen from "@/components/settings/SettingsScreen";
import BattleArenaScreen from "@/components/battle/BattleArenaScreen";

type FlowStep =
  | "LOADING"
  | "TITLE"
  | "MAIN_HUB"
  | "FIGHTER_SELECT"
  | "BATTLE_ARENA"
  | "SETTINGS"
  | "STORE";

export default function AppEntry() {
  const [currentStep, setCurrentStep] = useState<FlowStep>("LOADING");
  const [playerData, setPlayerData] = useState<any>(null);
  const [selectedMode, setSelectedMode] = useState<string>("VERSUS_1V1");
  const [selectedFighter, setSelectedFighter] = useState<Fighter | null>(null);

  // 1. Loading -> Title
  const handleLoadingComplete = () => {
    setCurrentStep("TITLE");
  };

  // 2. Title -> Main Hub (after Auth + SQL Player Record)
  const handleTitleComplete = (player: any) => {
    setPlayerData(player);
    setCurrentStep("MAIN_HUB");
  };

  // 3. Main Hub selections
  const handleSelectMode = (mode: GameModeSelection) => {
    if (mode === "SETTINGS") {
      setCurrentStep("SETTINGS");
      return;
    }
    if (mode === "STORE") {
      setCurrentStep("STORE");
      return;
    }

    // Story, Arcade, Versus 1v1, Versus 3v3, Training proceed to Fighter Select
    setSelectedMode(mode);
    setCurrentStep("FIGHTER_SELECT");
  };

  // 4. Fighter Select Confirm -> Battle Arena
  const handleConfirmFighter = (fighter: Fighter) => {
    setSelectedFighter(fighter);
    setCurrentStep("BATTLE_ARENA");
  };

  return (
    <main className="relative w-full h-[100dvh] overflow-hidden bg-black select-none">
      {/* 1. Full-screen Loading Screen */}
      {currentStep === "LOADING" && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}

      {/* 2. Official Title Screen with Authenticated START Button */}
      {currentStep === "TITLE" && (
        <TitleScreen onStartComplete={handleTitleComplete} />
      )}

      {/* 3. Main Hub / Mode Select Screen */}
      {currentStep === "MAIN_HUB" && (
        <ModeSelectScreen
          onSelectMode={handleSelectMode}
          onBackToTitle={() => setCurrentStep("TITLE")}
        />
      )}

      {/* 4. Fighter Select Screen */}
      {currentStep === "FIGHTER_SELECT" && (
        <FighterSelectScreen
          currentMode={selectedMode}
          onConfirmFighter={handleConfirmFighter}
          onBack={() => setCurrentStep("MAIN_HUB")}
        />
      )}

      {/* 5. 2D Fighting Gameplay Scene */}
      {currentStep === "BATTLE_ARENA" && (
        <BattleArenaScreen
          p1Fighter={selectedFighter}
          onExitToHub={() => setCurrentStep("MAIN_HUB")}
        />
      )}

      {/* 6. Settings Panel */}
      {currentStep === "SETTINGS" && (
        <SettingsScreen onBack={() => setCurrentStep("MAIN_HUB")} />
      )}

      {/* 7. Store Screen Clean Exit Point */}
      {currentStep === "STORE" && (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#0F1014] text-[#F5F2EB] font-sans p-6">
          <div className="text-sm tracking-[0.25em] font-bold uppercase text-[#C79748]">
            STORE SCREEN
          </div>
          <div className="text-[11px] text-[#D6CEBF]/60 tracking-widest mt-2 mb-6">
            PREPARED CLEAN EXIT POINT // AWAITING SPECIFICATION
          </div>
          <button
            type="button"
            onClick={() => setCurrentStep("MAIN_HUB")}
            className="px-4 py-2 border border-[#F5F2EB]/30 text-xs font-semibold tracking-widest uppercase hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            RETURN TO MAIN HUB
          </button>
        </div>
      )}
    </main>
  );
}
