/**
 * SINGLE-ACTIVE MEDIA DIRECTOR (ZERO GPU CHOKE)
 * Enforces the strict rule: NO TWO VIDEOS PLAY SIMULTANEOUSLY ANYTIME.
 * Only lightweight GIFs are allowed concurrent rendering.
 */

class MediaDirectorSingleton {
  private activeVideoElement: HTMLVideoElement | null = null;
  private listeners: Set<(activeEl: HTMLVideoElement | null) => void> = new Set();

  public register(video: HTMLVideoElement): () => void {
    const handlePlay = () => {
      if (this.activeVideoElement && this.activeVideoElement !== video) {
        // Instantly pause and mute previous video
        try {
          this.activeVideoElement.pause();
          this.activeVideoElement.muted = true;
        } catch {}
      }
      this.activeVideoElement = video;
      this.notify();
    };

    video.addEventListener("play", handlePlay);

    // Unregister callback
    return () => {
      video.removeEventListener("play", handlePlay);
      if (this.activeVideoElement === video) {
        this.activeVideoElement = null;
        this.notify();
      }
    };
  }

  public unregister(video: HTMLVideoElement) {
    if (this.activeVideoElement === video) {
      try {
        video.pause();
        video.muted = true;
      } catch {}
      this.activeVideoElement = null;
      this.notify();
    }
  }

  public stopAll() {
    if (this.activeVideoElement) {
      try {
        this.activeVideoElement.pause();
        this.activeVideoElement.muted = true;
      } catch {}
      this.activeVideoElement = null;
      this.notify();
    }
  }

  public getActiveVideo() {
    return this.activeVideoElement;
  }

  private notify() {
    this.listeners.forEach((cb) => cb(this.activeVideoElement));
  }

  public subscribe(cb: (activeEl: HTMLVideoElement | null) => void) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }
}

export const MediaDirector = new MediaDirectorSingleton();
