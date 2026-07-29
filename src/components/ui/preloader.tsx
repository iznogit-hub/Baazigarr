'use client';

import { useEffect, useState } from 'react';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // The critical assets required before we drop the veil
    const assets = [
      '/images/sectors/thumb (1).jpg', // The Sand
      '/images/sectors/thumb (15).jpg', // The Cabana
      '/images/sectors/thumb (25).jpg', // The Yacht
      '/sounds/deep-house-bass.mp3',
      '/sounds/chip-heavy.mp3'
    ];

    let loaded = 0;

    const cacheAsset = (src: string) => {
      return new Promise<void>((resolve) => {
        if (src.endsWith('.jpg') || src.endsWith('.png')) {
          const img = new Image();
          img.src = src;
          img.onload = () => resolve();
          img.onerror = () => resolve(); // Skip on error so we don't hang
        } else if (src.endsWith('.mp3')) {
          const audio = new Audio();
          audio.src = src;
          audio.oncanplaythrough = () => resolve();
          audio.onerror = () => resolve();
        }
      });
    };

    Promise.all(assets.map(async (asset) => {
      await cacheAsset(asset);
      loaded++;
      setProgress(Math.floor((loaded / assets.length) * 100));
    })).then(() => {
      // Add a slight delay for dramatic terminal effect
      setTimeout(onComplete, 800);
    });

  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[999] bg-slate-950 flex flex-col items-center justify-center p-8 text-white select-none">
      <div className="w-full max-w-sm">
        <h1 className="text-sm font-black tracking-[0.5em] text-purple-500 uppercase mb-8 animate-pulse text-center">
          Initializing Syndicate Protocol
        </h1>
        
        {/* Terminal Loading Bar */}
        <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-purple-500 transition-all duration-300 ease-out shadow-[0_0_10px_#a855f7]"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex justify-between text-[10px] font-bold text-slate-500 font-mono tracking-widest uppercase">
          <span>Booting Engine...</span>
          <span>{progress}% / 100%</span>
        </div>
      </div>
    </div>
  );
}