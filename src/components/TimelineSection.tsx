"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { timelineEvents, TimelineEvent } from "../lib/constants";
import { TextReveal } from "./ui/TextReveal";
import { IslamicDivider } from "./ui/IslamicPattern";

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  // Use scroll progress for drawing the timeline vertical line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="relative z-10 section-padding-lg overflow-hidden bg-[var(--bg-primary)]"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)] via-[var(--bg-secondary)] to-[var(--bg-primary)] opacity-40 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-caption text-[var(--gold)] tracking-[0.3em] mb-6"
          >
            LINIMASA SEJARAH — BAGIAN B
          </motion.p>

          <TextReveal as="h2" className="text-headline text-[var(--sand-100)]">
            Perjalanan Hijrah & Konsolidasi
          </TextReveal>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            <IslamicDivider className="mt-8" />
          </motion.div>
        </div>

        {/* Timeline Container */}
        <div className="relative mt-12">
          {/* Vertical Timeline line (background track) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-zinc-800 -translate-x-1/2" />

          {/* Animated vertical timeline line progress */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-[var(--gold)] to-[var(--sand-300)] -translate-x-1/2 origin-top"
          />

          {/* Timeline Events */}
          <div className="space-y-16">
            {timelineEvents.map((event: TimelineEvent, index: number) => (
              <TimelineItem
                key={event.title + index}
                event={event}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

function TimelineItem({ event, index }: TimelineItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(itemRef, { once: true, margin: "-15%" });

  const isLeft = index % 2 === 0;

  // Style helper based on event type
  const getTypeStyles = (type: string) => {
    switch (type) {
      case "conflict":
        return {
          glow: "rgba(239, 68, 68, 0.15)", // red-glow
          border: "border-red-500/20 hover:border-red-500/50",
          accentText: "text-red-400",
          nodeBg: "bg-red-500",
          nodeGlow: "shadow-[0_0_15px_rgba(239,68,68,0.6)]",
        };
      case "pledge":
        return {
          glow: "rgba(201, 168, 76, 0.15)", // gold-glow
          border: "border-[var(--gold)]/20 hover:border-[var(--gold)]/50",
          accentText: "text-[var(--gold)]",
          nodeBg: "bg-[var(--gold)]",
          nodeGlow: "shadow-[0_0_15px_rgba(201,168,76,0.6)]",
        };
      case "migration":
        return {
          glow: "rgba(16, 185, 129, 0.15)", // emerald-glow
          border: "border-emerald-500/20 hover:border-emerald-500/50",
          accentText: "text-emerald-400",
          nodeBg: "bg-emerald-500",
          nodeGlow: "shadow-[0_0_15px_rgba(16,185,129,0.6)]",
        };
      case "unity":
        return {
          glow: "rgba(59, 130, 246, 0.15)", // blue-glow
          border: "border-blue-500/20 hover:border-blue-500/50",
          accentText: "text-blue-400",
          nodeBg: "bg-blue-500",
          nodeGlow: "shadow-[0_0_15px_rgba(59,130,246,0.6)]",
        };
      default:
        return {
          glow: "rgba(245, 230, 208, 0.15)",
          border: "border-zinc-700 hover:border-zinc-500",
          accentText: "text-[var(--sand-200)]",
          nodeBg: "bg-zinc-400",
          nodeGlow: "shadow-[0_0_15px_rgba(245,230,208,0.6)]",
        };
    }
  };

  const styles = getTypeStyles(event.type);

  return (
    <div
      ref={itemRef}
      className={`relative flex flex-col md:flex-row items-stretch w-full ${
        isLeft ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Node (circle point) */}
      <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-20">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 15,
            delay: 0.1,
          }}
          className={`w-4 h-4 rounded-full ${styles.nodeBg} ${styles.nodeGlow} border-2 border-[var(--bg-primary)]`}
        />
      </div>

      {/* Card Wrapper (takes up 50% width on desktop) */}
      <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 20 }}
          animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ background: `rgba(26, 18, 11, 0.6)` }}
          className={`glass-card p-6 md:p-8 rounded-2xl relative border ${styles.border} group transition-all duration-500 hover:-translate-y-1`}
        >
          {/* Year Badge */}
          <div className="flex items-center justify-between mb-4">
            <span
              className={`text-lg font-bold font-mono tracking-wider px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 ${styles.accentText}`}
            >
              {event.year}
            </span>
            <span className="text-caption text-xs text-[var(--text-muted)] uppercase tracking-widest">
              {event.type}
            </span>
          </div>

          {/* Event Content */}
          <h3 className="text-title text-xl text-[var(--sand-100)] mb-3 group-hover:text-[var(--gold)] transition-colors duration-300">
            {event.title}
          </h3>

          <p className="text-body text-sm text-[var(--text-secondary)] leading-relaxed">
            {event.description}
          </p>

          {/* Subtle inside glow matching type */}
          <div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${styles.glow} 0%, transparent 70%)`,
            }}
          />
        </motion.div>
      </div>

      {/* Empty space for alignment on desktop */}
      <div className="hidden md:block md:w-1/2" />
    </div>
  );
}
