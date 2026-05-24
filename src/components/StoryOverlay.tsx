"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { storySegments } from "../lib/constants";
import { MagneticButton } from "./ui/MagneticButton";
import { scrollToSection } from "./SmoothScroll";

export default function StoryOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-10 h-[500vh] pointer-events-none"
    >
      <div className="sticky top-0 h-screen flex items-center justify-center">
        {storySegments.map((segment, index) => (
          <StoryBlock
            key={index}
            segment={segment}
            scrollProgress={scrollYProgress}
            isLast={index === storySegments.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

interface StoryBlockProps {
  segment: (typeof storySegments)[0];
  scrollProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  isLast: boolean;
}

function StoryBlock({ segment, scrollProgress, isLast }: StoryBlockProps) {
  const midPoint = (segment.startProgress + segment.endProgress) / 2;
  const fadeInStart = segment.startProgress;
  const fadeInEnd = fadeInStart + 0.03;
  const fadeOutStart = segment.endProgress - 0.03;
  const fadeOutEnd = segment.endProgress;

  const opacity = useTransform(
    scrollProgress,
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollProgress,
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
    [40, 0, 0, -30]
  );

  const scale = useTransform(
    scrollProgress,
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
    [0.95, 1, 1, 0.98]
  );

  const getAlignmentClasses = () => {
    switch (segment.alignment) {
      case "left":
        return "items-start text-left pl-8 md:pl-20 lg:pl-32 pr-8 md:pr-[40%]";
      case "right":
        return "items-end text-right pr-8 md:pr-20 lg:pr-32 pl-8 md:pl-[40%]";
      default:
        return "items-center text-center px-8";
    }
  };

  const getSizeClasses = () => {
    switch (segment.size) {
      case "display":
        return "text-display";
      case "headline":
        return "text-headline";
      default:
        return "text-title";
    }
  };

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`absolute inset-0 flex flex-col justify-center ${getAlignmentClasses()}`}
    >
      {/* Dark readability overlay */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            segment.alignment === "center"
              ? "radial-gradient(ellipse at center, rgba(13,10,7,0.5) 0%, transparent 70%)"
              : segment.alignment === "left"
              ? "linear-gradient(90deg, rgba(13,10,7,0.6) 0%, transparent 60%)"
              : "linear-gradient(-90deg, rgba(13,10,7,0.6) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-3xl">
        {segment.subtitle && segment.size === "display" && (
          <motion.p className="text-caption text-[var(--gold)] mb-4 tracking-[0.25em]">
            {segment.subtitle}
          </motion.p>
        )}

        <h2 className={`${getSizeClasses()} text-[var(--sand-100)] mb-4`}>
          {segment.title}
        </h2>

        {segment.subtitle && segment.size !== "display" && (
          <p className="text-headline gradient-gold mb-4">
            {segment.subtitle}
          </p>
        )}

        {segment.content && (
          <p className="text-body-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            {segment.content}
          </p>
        )}

        {/* CTA Button at the last segment */}
        {isLast && (
          <div className="mt-10 pointer-events-auto">
            <MagneticButton
              onClick={() => scrollToSection("learning-objectives")}
              className="px-10 py-4 rounded-full bg-gradient-to-r from-[var(--gold)] to-[var(--sand-400)] text-[var(--bg-primary)] font-semibold text-lg hover:shadow-[0_0_40px_rgba(201,168,76,0.3)] transition-shadow duration-500"
            >
              Mulai Pembelajaran
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="ml-2"
              >
                <path
                  d="M10 3L10 17M10 17L16 11M10 17L4 11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </MagneticButton>
          </div>
        )}
      </div>
    </motion.div>
  );
}
