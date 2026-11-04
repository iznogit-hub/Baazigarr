"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type PerformanceMode = "SAKUGA_1080P" | "POTATO_2D";

interface PerformanceContextType {
  mode: PerformanceMode;
  isPotato: boolean;
  toggleMode: () => void;
  setMode: (mode: PerformanceMode) => void;
}

const PerformanceContext = createContext<PerformanceContextType>({
  mode: "SAKUGA_1080P",
  isPotato: false,
  toggleMode: () => {},
  setMode: () => {},
});

export function PerformanceProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<PerformanceMode>("SAKUGA_1080P");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("baazigar_perf_mode");
      if (saved === "POTATO_2D" || saved === "SAKUGA_1080P") {
        setModeState(saved);
      }
    } catch {
      // LocalStorage access restricted in some iframes
    }
  }, []);

  const setMode = (newMode: PerformanceMode) => {
    setModeState(newMode);
    try {
      localStorage.setItem("baazigar_perf_mode", newMode);
    } catch {}
  };

  const toggleMode = () => {
    setMode(mode === "SAKUGA_1080P" ? "POTATO_2D" : "SAKUGA_1080P");
  };

  const isPotato = mode === "POTATO_2D";

  return (
    <PerformanceContext.Provider value={{ mode, isPotato, toggleMode, setMode }}>
      <div className={isPotato ? "mode-potato-2d" : "mode-sakuga-hd"}>
        {children}
      </div>
    </PerformanceContext.Provider>
  );
}

export function usePerformance() {
  return useContext(PerformanceContext);
}
