"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useSequenceLoader } from "../lib/useSequenceLoader";

const TOTAL_FRAMES = 192;

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [showLoader, setShowLoader] = useState(true);

  const { images, progress: loadProgress, isLoaded, isFirstFrameLoaded } = useSequenceLoader({
    totalFrames: TOTAL_FRAMES,
    basePath: "/sequence",
    concurrency: 12,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  // Canvas resize handler
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
  }, []);

  // Draw a single frame with cover-fit scaling
  const drawFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || !images[index]) return;

      const img = images[index];
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Cover-fit algorithm
      const hRatio = canvas.width / img.naturalWidth;
      const vRatio = canvas.height / img.naturalHeight;
      const ratio = Math.max(hRatio, vRatio);
      const cx = (canvas.width - img.naturalWidth * ratio) / 2;
      const cy = (canvas.height - img.naturalHeight * ratio) / 2;

      ctx.drawImage(
        img,
        0,
        0,
        img.naturalWidth,
        img.naturalHeight,
        cx,
        cy,
        img.naturalWidth * ratio,
        img.naturalHeight * ratio
      );
    },
    [images]
  );

  // Setup canvas and resize listener
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas]);

  // Draw the first frame as soon as it is loaded to avoid black flash
  useEffect(() => {
    if (isFirstFrameLoaded) {
      drawFrame(0);
    }
  }, [isFirstFrameLoaded, drawFrame]);

  // Scroll render loop (only active when all images are loaded)
  useEffect(() => {
    if (!isLoaded) return;

    setShowLoader(false);

    const unsubscribe = frameIndex.on("change", (latest: number) => {
      const newFrame = Math.round(latest);
      if (newFrame !== currentFrameRef.current && images[newFrame]) {
        currentFrameRef.current = newFrame;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(newFrame));
      }
    });

    return () => {
      unsubscribe();
      cancelAnimationFrame(rafRef.current);
    };
  }, [isLoaded, frameIndex, drawFrame, images]);

  return (
    <div ref={containerRef} className="relative h-[500vh]" id="hero">
      {/* Loading Screen */}
      <AnimatePresence>
        {showLoader && (
          <motion.div
            className="loader-container"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="text-caption text-[var(--gold)] mb-6 tracking-[0.2em]">
                SEJARAH KEBUDAYAAN ISLAM
              </p>
              <h2 className="text-title text-[var(--sand-100)] mb-8">
                Memuat Perjalanan Sejarah...
              </h2>
              <div className="loader-bar">
                <div
                  className="loader-bar-fill"
                  style={{ width: `${loadProgress * 100}%` }}
                />
              </div>
              <p className="text-sm text-[var(--text-muted)] mt-4">
                {Math.round(loadProgress * 100)}%
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Canvas */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="sequence-canvas w-full h-full block"
        />

        {/* Bottom gradient for blending into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-40 gradient-overlay-bottom pointer-events-none" />

        {/* Top vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(13,10,7,0.4) 100%)",
          }}
        />
      </div>
    </div>
  );
}
