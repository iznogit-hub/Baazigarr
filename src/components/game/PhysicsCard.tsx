'use client';

import { cn } from '@/lib/utils';
import { Heart, Diamond, Spade, Club } from 'lucide-react';

interface PhysicsCardProps {
  suit: '♠' | '♥' | '♦' | '♣';
  value: string;
  isRevealed: boolean;
  isFolded?: boolean;
  position: 'player' | 'opponent' | 'center';
  onReveal?: () => void;
}

export default function PhysicsCard({ suit, value, isRevealed, isFolded, position, onReveal }: PhysicsCardProps) {
  const isRed = suit === '♥' || suit === '♦';
  const SuitIcon = suit === '♥' ? Heart : suit === '♦' ? Diamond : suit === '♠' ? Spade : Club;

  return (
    <div 
      className={cn(
        "relative w-[72px] h-[104px] sm:w-[84px] sm:h-[120px] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] perspective-[1000px]",
        position === 'opponent' ? 'scale-90 opacity-90' : 'cursor-pointer hover:-translate-y-2',
        isFolded ? 'translate-y-20 opacity-0 pointer-events-none' : 'opacity-100'
      )}
      onClick={onReveal}
      style={{
        transformStyle: 'preserve-3d',
        transform: isRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}
    >
      {/* Card Back */}
      <div 
        className="absolute inset-0 rounded-xl border border-white/20 bg-neutral-900 shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden"
        style={{ backfaceVisibility: 'hidden' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 mix-blend-overlay" />
        <div className="text-neutral-500 text-[8px] font-black tracking-[0.4em] transform -rotate-90">SYNDICATE</div>
      </div>

      {/* Card Front */}
      <div 
        className="absolute inset-0 rounded-xl bg-white border border-neutral-300 flex flex-col items-center justify-between py-2 px-1 shadow-[0_10px_25px_rgba(0,0,0,0.3)] text-black"
        style={{ 
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)'
        }}
      >
        <div className={cn("text-lg font-black leading-none self-start ml-1", isRed ? 'text-red-600' : 'text-neutral-900')}>
          {value}
        </div>
        <div className="my-auto">
          <SuitIcon className={cn("w-6 h-6", isRed ? 'text-red-600 fill-red-600' : 'text-neutral-900 fill-neutral-900')} />
        </div>
        <div className={cn("text-lg font-black leading-none self-end mr-1 rotate-180", isRed ? 'text-red-600' : 'text-neutral-900')}>
          {value}
        </div>
      </div>
    </div>
  );
}