'use client';

import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';

interface DramaContractsProps {
  contracts: any[];
  loading: boolean;
}

export default function DramaContracts({ contracts, loading }: DramaContractsProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-[#1a1214]/50 border border-[#FFB6CC]/10 h-24 rounded-2xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {contracts.map((contract: any) => {
        const progressPercent = Math.min((contract.progress / contract.target) * 100, 100);
        const isCompleted = contract.completed;

        return (
          <div 
            key={contract.id} 
            className={cn(
              "p-4 rounded-2xl border backdrop-blur-sm transition-all",
              isCompleted
                ? "bg-amber-500/10 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                : "bg-[#1a1214]/80 border-[#FFB6CC]/10"
            )}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="pr-4">
                <div className={cn("text-[10px] font-black tracking-[0.3em] uppercase mb-1", isCompleted ? "text-amber-500" : "text-[#FFB6CC]")}>
                  {contract.title}
                </div>
                <div className="text-white text-sm font-bold leading-tight">{contract.description}</div>
              </div>
              {isCompleted && <CheckCircle2 size={24} className="text-amber-500 shrink-0 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" />}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-[#0d0b0e] rounded-full overflow-hidden">
                <div 
                  className={cn("h-full transition-all duration-1000 ease-out", isCompleted ? "bg-amber-500" : "bg-[#FFB6CC]")}
                  style={{ width: `${progressPercent}%`, boxShadow: isCompleted ? undefined : "0 0 6px rgba(255,182,204,0.5)" }}
                />
              </div>
              <div className="text-xs font-black text-[#8a7076] tabular-nums tracking-wider">
                {contract.progress}/{contract.target}
              </div>
            </div>

            <div className={cn("text-[9px] font-bold tracking-[0.2em] uppercase mt-3", isCompleted ? "text-amber-400" : "text-[#8a7076]")}>
              Reward: {contract.reward}
            </div>
          </div>
        );
      })}
    </div>
  );
}