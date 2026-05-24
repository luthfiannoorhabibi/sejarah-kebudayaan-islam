"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseSequenceLoaderOptions {
  totalFrames: number;
  basePath: string;
  concurrency?: number;
}

interface UseSequenceLoaderResult {
  images: HTMLImageElement[];
  progress: number;
  isLoaded: boolean;
  isFirstFrameLoaded: boolean;
}

export function useSequenceLoader({
  totalFrames,
  basePath,
  concurrency = 12,
}: UseSequenceLoaderOptions): UseSequenceLoaderResult {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isFirstFrameLoaded, setIsFirstFrameLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const loadImages = useCallback(async () => {
    if (totalFrames <= 0) {
      setIsLoaded(true);
      setIsFirstFrameLoaded(true);
      return;
    }

    const images: HTMLImageElement[] = new Array(totalFrames);
    let loaded = 0;

    const loadSingle = (index: number): Promise<HTMLImageElement | null> => {
      return new Promise((resolve) => {
        const img = new Image();
        const frameNum = String(index + 1).padStart(3, "0");
        img.src = `${basePath}/ezgif-frame-${frameNum}.jpg`;
        img.onload = () => {
          images[index] = img;
          loaded++;
          setProgress(loaded / totalFrames);
          if (index === 0) {
            setIsFirstFrameLoaded(true);
          }
          resolve(img);
        };
        img.onerror = () => {
          // Still resolve to prevent blocking
          loaded++;
          setProgress(loaded / totalFrames);
          if (index === 0) {
            setIsFirstFrameLoaded(true);
          }
          resolve(null);
        };
      });
    };

    // 1. Load the first frame immediately for fast perceived rendering
    await loadSingle(0);

    // If there is only one frame, we are done
    if (totalFrames === 1) {
      imagesRef.current = images;
      setIsLoaded(true);
      return;
    }

    // 2. Start worker pool for remaining frames to avoid head-of-line blocking
    let nextIndex = 1;
    const worker = async () => {
      while (nextIndex < totalFrames) {
        const currentIndex = nextIndex++;
        if (currentIndex < totalFrames) {
          await loadSingle(currentIndex);
        }
      }
    };

    const workers = [];
    const actualConcurrency = Math.min(concurrency, totalFrames - 1);
    for (let w = 0; w < actualConcurrency; w++) {
      workers.push(worker());
    }

    await Promise.all(workers);

    imagesRef.current = images;
    setIsLoaded(true);
  }, [totalFrames, basePath, concurrency]);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  return {
    images: imagesRef.current,
    progress,
    isLoaded,
    isFirstFrameLoaded,
  };
}

