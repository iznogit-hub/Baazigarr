/**
 * MY DEMON IDOL: IRON LEGACY — PWA Asset Pre-Cache Engine (Zero-Flicker State Machine)
 * Preloads all 11 of Kai's GIF states and combat sprites into the browser's memory
 * to eliminate black/white frame flickers during rapid state changes.
 */

export interface PreloadProgress {
  total: number;
  loaded: number;
  percentage: number;
  isComplete: boolean;
  failedUrls: string[];
}

export class AssetCacher {
  private static cache: Map<string, HTMLImageElement> = new Map();
  private static isPreloaded = false;

  /**
   * Preload a dictionary of image/GIF URLs into memory
   */
  public static preloadSprites(
    urls: string[],
    onProgress?: (progress: PreloadProgress) => void
  ): Promise<boolean> {
    if (typeof window === "undefined") {
      return Promise.resolve(true);
    }

    if (this.isPreloaded && this.cache.size >= urls.length) {
      if (onProgress) {
        onProgress({
          total: urls.length,
          loaded: urls.length,
          percentage: 100,
          isComplete: true,
          failedUrls: [],
        });
      }
      return Promise.resolve(true);
    }

    let loadedCount = 0;
    const failedUrls: string[] = [];
    const uniqueUrls = Array.from(new Set(urls.filter(Boolean)));
    const total = uniqueUrls.length;

    if (total === 0) {
      return Promise.resolve(true);
    }

    return new Promise((resolve) => {
      uniqueUrls.forEach((url) => {
        // If already in memory, count it immediately
        if (this.cache.has(url)) {
          loadedCount++;
          if (onProgress) {
            onProgress({
              total,
              loaded: loadedCount,
              percentage: Math.round((loadedCount / total) * 100),
              isComplete: loadedCount === total,
              failedUrls,
            });
          }
          if (loadedCount === total) {
            this.isPreloaded = true;
            resolve(true);
          }
          return;
        }

        const img = new Image();
        img.src = url;

        const handleComplete = (isError = false) => {
          if (isError) {
            failedUrls.push(url);
          } else {
            this.cache.set(url, img);
          }
          loadedCount++;

          if (onProgress) {
            onProgress({
              total,
              loaded: loadedCount,
              percentage: Math.round((loadedCount / total) * 100),
              isComplete: loadedCount === total,
              failedUrls,
            });
          }

          if (loadedCount === total) {
            this.isPreloaded = true;
            resolve(true);
          }
        };

        img.onload = () => handleComplete(false);
        img.onerror = () => handleComplete(true); // Graceful fallback
      });
    });
  }

  /**
   * Check if all assets are ready in memory
   */
  public static isReady(): boolean {
    return this.isPreloaded;
  }

  /**
   * Get an asset from the memory cache
   */
  public static get(url: string): HTMLImageElement | undefined {
    return this.cache.get(url);
  }
}
