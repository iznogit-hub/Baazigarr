"use client";

import { useCallback, useState, useEffect } from "react";

// Web Audio API Synthwave Ambient Engine (Zero asset dependency)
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

      this.gain.gain.setValueAtTime(0.04, this.ctx.currentTime); // Low ambient background volume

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

export function useSfx() {
  const [bgmActive, setBgmActive] = useState(false);

  useEffect(() => {
    setBgmActive(synthInstance.getIsPlaying());
  }, []);

  const play = useCallback((type: string) => {
    // Web Audio SFX synth triggers for actions
    if (typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "bet" || type === "click") {
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      } else if (type === "win") {
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      }

      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      // Audio context policy fallback
    }
  }, []);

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