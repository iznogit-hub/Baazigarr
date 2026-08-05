"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function TabManager() {
  const originalTitle = useRef("");
  const pathname = usePathname();

  useEffect(() => {
    if (document.title) {
      originalTitle.current = document.title;
    }

    const timer = setTimeout(() => {
      originalTitle.current = document.title;
    }, 200);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.title = "SIGNAL LOST // WANTED 🚨";
      } else {
        document.title = originalTitle.current;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [pathname]);

  return null;
}