"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type LanguageMode = "en" | "hinglish";

interface LanguageContextType {
  language: LanguageMode;
  setLanguage: (lang: LanguageMode) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageMode>("en"); // Default is Simple English

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("bpop_lang") as LanguageMode;
      if (savedLang === "en" || savedLang === "hinglish") {
        setLanguageState(savedLang);
      }
    }
  }, []);

  const setLanguage = (lang: LanguageMode) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("bpop_lang", lang);
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === "en" ? "hinglish" : "en";
    setLanguage(nextLang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
