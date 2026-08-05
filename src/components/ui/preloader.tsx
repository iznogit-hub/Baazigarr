'use client';

import { useEffect, useState } from 'react';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const assets = ['/sounds/deep-house-bass.mp3', '/sounds/chip-heavy.mp3'];
    let loaded = 0;

    const cacheAsset = (src: string) => {
      return new Promise<void>((resolve) => {
        const audio = new Audio();
        audio.src = src;
        audio.oncanplaythrough = () => resolve();
        audio.onerror = () => resolve();
      });
    };

    Promise.all(assets.map(async (asset) => {
      await cacheAsset(asset);
      loaded++;
      setProgress(Math.floor((loaded / assets.length) * 100));
    })).then(() => {
      setTimeout(onComplete, 1200);
    });
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[999] bg-background flex flex-col items-center justify-end pb-24 p-8 text-foreground select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
      
      <div className="w-full max-w-md relative z-10">
        <h1 className="text-xl font-black tracking-[0.3em] text-accent uppercase mb-6 animate-pulse text-right text-glow-yellow">
          Loading Los Santos...
        </h1>
        
        {/* GTA Style Loading Bar */}
        <div className="h-3 w-full bg-muted border-2 border-border overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,0,127,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}