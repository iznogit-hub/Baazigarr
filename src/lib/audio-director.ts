class AudioDirector {
  private ctx: AudioContext | null = null;
  private buffers: Map<string, AudioBuffer> = new Map();

  async unlockAudioContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    console.log("SYNDICATE GRID: Hardware Audio Unlocked.");
  }

  async playAmbient(trackName: string) {
    try {
      if (!this.ctx) return;
      
      // Check if track is buffered
      if (!this.buffers.has(trackName)) {
        const response = await fetch(`/sounds/${trackName}.mp3`);
        if (!response.ok) {
          console.warn(`SYNDICATE GRID: Audio asset [/sounds/${trackName}.mp3] not found (404). Skipping playback.`);
          return;
        }
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await this.ctx.decodeAudioData(arrayBuffer);
        this.buffers.set(trackName, audioBuffer);
      }

      const source = this.ctx.createBufferSource();
      source.buffer = this.buffers.get(trackName)!;
      source.connect(this.ctx.destination);
      source.loop = true;
      source.start(0);
    } catch (error) {
      console.warn(`SYNDICATE GRID: Failed to load audio track [${trackName}]. Running in silent mode.`);
    }
  }
}

export const audioDirector = new AudioDirector();