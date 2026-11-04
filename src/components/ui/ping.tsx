"use client";

import { useEffect, useState } from "react";
import { Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export function Ping({ color }: { color?: string }) {
  const [latency, setLatency] = useState<number | null>(null);

  useEffect(() => {
    const measure = async () => {
      const start = performance.now();
      try {
        await fetch("/api/health", { method: "HEAD", cache: "no-store" });
        setLatency(Math.round(performance.now() - start));
      } catch {
        setLatency(null);
      }
    };
    measure();
    const interval = setInterval(measure, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!latency) return null;

  const isLaggy = latency > 200;

  return (
    <div
      className={cn(
        "group flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest transition-colors cursor-pointer select-none",
        isLaggy ? "text-red-500" : "text-[#00F0FF]"
      )}
      title="Server Latency"
    >
      <Activity className={cn("h-3 w-3", isLaggy ? "animate-pulse" : "")} />
      <span>{latency}ms</span>
    </div>
  );
}