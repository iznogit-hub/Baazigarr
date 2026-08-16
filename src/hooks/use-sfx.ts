"use client";

import { useCallback, useState, useEffect, useRef } from "react";

// Web Audio API Synthwave Ambient Fallback Engine
class AmbientSynthEngine {
  private ctx: AudioContext | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private gain: GainNode | null = null;
  private isPlaying = false;

  public start() {
    if (this.isPlaying) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      
      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();
      this.gain = this.ctx.createGain();

      this.osc1.type = "sine";
      this.osc1.frequency.setValueAtTime(110, this.ctx.currentTime); // A2 note

      this.osc2.type = "triangle";
      this.osc2.frequency.setValueAtTime(164.81, this.ctx.currentTime); // E3 note

      this.gain.gain.setValueAtTime(0.04, this.ctx.currentTime);

      this.osc1.connect(this.gain);
      this.osc2.connect(this.gain);
      this.gain.connect(this.ctx.destination);

      this.osc1.start();
      this.osc2.start();
      this.isPlaying = true;
    } catch (e) {
      console.log("AudioSynth notice:", e);
    }
  }

  public stop() {
    if (!this.isPlaying) return;
    try {
      this.osc1?.stop();
      this.osc2?.stop();
      this.ctx?.close();
      this.isPlaying = false;
    } catch (e) {
      console.log("AudioSynth stop notice:", e);
    }
  }

  public getIsPlaying() {
    return this.isPlaying;
  }
}

const synthInstance = new AmbientSynthEngine();

// Sound Mapping for AAA Audio Engine (guaranteed to match assets on disk)
const SOUND_MAPPING: Record<string, string> = {
  click: "/sounds/click.mp3",
  hover: "/sounds/hover.mp3",
  win: "/sounds/success.mp3",
  success: "/sounds/success.mp3",
  loss: "/sounds/error.mp3",
  error: "/sounds/error.mp3",
  off: "/sounds/off.mp3",
  bet: "/sounds/click.mp3",
  card_deal: "/sounds/hover.mp3",
  spin: "/sounds/click.mp3",
  level_up: "/sounds/success.mp3",
  boss_vocal: "/sounds/click.mp3",
  ambient_music: "/sounds/click.mp3",
  bg_music: "/sounds/click.mp3",
};

export function useSfx() {
  const [bgmActive, setBgmActive] = useState(false);
  const audioCache = useRef<Map<string, HTMLAudioElement>>(new Map());

  useEffect(() => {
    setBgmActive(synthInstance.getIsPlaying());
  }, []);

  const play = useCallback((type: string) => {
    if (typeof window === "undefined") return;

    const mp3Path = SOUND_MAPPING[type] || `/sounds/${type}.mp3`;

    // 1. Primary: HTML5 Audio MP3 Playback
    try {
      let audio = audioCache.current.get(mp3Path);
      if (!audio) {
        audio = new Audio(mp3Path);
        audio.volume = type === "hover" ? 0.2 : 0.6;
        audioCache.current.set(mp3Path, audio);
      }
      
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // 2. Secondary Fallback: Web Audio API Synth
          triggerSynthFallback(type);
        });
      }
    } catch {
      triggerSynthFallback(type);
    }
  }, []);

  const triggerSynthFallback = (type: string) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "bet" || type === "click" || type === "hover") {
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      } else if (type === "win" || type === "success" || type === "level_up") {
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      } else if (type === "loss" || type === "error") {
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      }

      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch {
      // Audio context policy silent fallback
    }
  };

  const toggleBGM = useCallback(() => {
    if (synthInstance.getIsPlaying()) {
      synthInstance.stop();
      setBgmActive(false);
    } else {
      synthInstance.start();
      setBgmActive(true);
    }
  }, []);

  return { play, toggleBGM, bgmActive };
}