"use client";

import React, { useRef, useEffect, useState } from "react";
import { 
  KAI_SPRITE_ANIMATIONS, 
  KaiAnimationKey, 
  getKaiFrameCoordinates,
  KAI_FRAME_WIDTH,
  KAI_FRAME_HEIGHT
} from "@/lib/rpg/kai-spritesheet-manifest";
import { cn } from "@/lib/utils";

export interface KaiSpriteCharacterProps {
  animation?: KaiAnimationKey;
  facing?: 1 | -1;
  width?: number;
  height?: number;
  playbackSpeed?: number;
  isHitStun?: boolean;
  isOverdrive?: boolean;
  showShadow?: boolean;
  className?: string;
  onAnimationComplete?: (anim: KaiAnimationKey) => void;
}

export function KaiSpriteCharacter({
  animation = "idle",
  facing = 1,
  width = 180,
  height = 200,
  playbackSpeed = 1,
  isHitStun = false,
  isOverdrive = false,
  showShadow = true,
  className,
  onAnimationComplete,
}: KaiSpriteCharacterProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const animFrameRef = useRef<number | null>(null);

  const [currentFrame, setCurrentFrame] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const currentAnim = KAI_SPRITE_ANIMATIONS[animation] || KAI_SPRITE_ANIMATIONS.idle;

  // Preload and cache current sheet
  useEffect(() => {
    let isCancelled = false;
    const url = currentAnim.url;

    if (imageCacheRef.current.has(url)) {
      setIsLoaded(true);
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;
    img.onload = () => {
      if (!isCancelled) {
        imageCacheRef.current.set(url, img);
        setIsLoaded(true);
      }
    };
    img.onerror = () => {
      // Fallback to original asset
      const fallbackImg = new Image();
      fallbackImg.src = currentAnim.fallbackUrl;
      fallbackImg.onload = () => {
        if (!isCancelled) {
          imageCacheRef.current.set(url, fallbackImg);
          setIsLoaded(true);
        }
      };
    };

    return () => {
      isCancelled = true;
    };
  }, [currentAnim]);

  // Main 60 FPS animation loop
  useEffect(() => {
    let lastTime = performance.now();
    let frameProgress = 0;
    let localFrame = 0;

    const tick = (now: number) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      const effectiveFps = currentAnim.fps * playbackSpeed;
      frameProgress += delta * effectiveFps;

      if (frameProgress >= 1) {
        const framesToAdvance = Math.floor(frameProgress);
        frameProgress -= framesToAdvance;
        localFrame += framesToAdvance;

        if (localFrame >= currentAnim.totalFrames) {
          if (currentAnim.loop) {
            localFrame = localFrame % currentAnim.totalFrames;
          } else {
            localFrame = currentAnim.totalFrames - 1;
            onAnimationComplete?.(animation);
          }
        }
        setCurrentFrame(localFrame);
      }

      // Draw to Canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          const img = imageCacheRef.current.get(currentAnim.url);
          if (img && img.complete) {
            ctx.save();

            // Center origin at bottom center of canvas
            ctx.translate(canvas.width / 2, canvas.height - 12);
            ctx.scale(facing, 1);

            // Optional Shadow
            if (showShadow) {
              ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
              ctx.beginPath();
              ctx.ellipse(0, 4, canvas.width * 0.22, 8, 0, 0, Math.PI * 2);
              ctx.fill();

              // Cyan Occult Glow under feet
              ctx.fillStyle = "rgba(0, 240, 255, 0.2)";
              ctx.beginPath();
              ctx.ellipse(0, 4, canvas.width * 0.18, 5, 0, 0, Math.PI * 2);
              ctx.fill();
            }

            // Hit Stun or Overdrive filters
            if (isHitStun) {
              ctx.filter = "brightness(2) saturate(2) drop-shadow(0 0 10px #FF2A4D)";
            } else if (isOverdrive) {
              ctx.filter = "drop-shadow(0 0 15px #FCEE0A) drop-shadow(0 0 8px #FF0055)";
            }

            // Frame clip coordinates
            const coords = getKaiFrameCoordinates(animation, localFrame);

            // Scale to fit canvas viewport while maintaining aspect ratio
            const drawW = canvas.width * 0.88;
            const drawH = (drawW / KAI_FRAME_WIDTH) * KAI_FRAME_HEIGHT;

            ctx.drawImage(
              img,
              coords.sx,
              coords.sy,
              coords.sw,
              coords.sh,
              -drawW / 2,
              -drawH,
              drawW,
              drawH
            );

            ctx.restore();
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [animation, currentAnim, facing, playbackSpeed, isHitStun, isOverdrive, showShadow, onAnimationComplete]);

  return (
    <div 
      className={cn("relative inline-flex items-center justify-center select-none", className)}
      style={{ width, height }}
    >
      <canvas
        ref={canvasRef}
        width={width * 2}
        height={height * 2}
        style={{ width, height }}
        className="object-contain"
      />

      {/* Loading Pulse */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl backdrop-blur-sm">
          <div className="w-6 h-6 border-2 border-[#00F0FF] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}

export default KaiSpriteCharacter;
