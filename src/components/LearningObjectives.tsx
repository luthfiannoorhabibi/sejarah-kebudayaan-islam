"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TextReveal } from "./ui/TextReveal";
import { IslamicDivider } from "./ui/IslamicPattern";

const objectives = [
  {
    label: "Capaian Pembelajaran",
    content:
      "Peserta didik dapat membandingkan kebudayaan dan kehidupan masyarakat Madinah sebelum Islam dengan kebudayaan dan kehidupan masyarakat Madinah setelah Rasulullah Saw hijrah ke Madinah.",
    icon: "🎯",
  },
  {
    label: "Tujuan Pembelajaran",
    content:
      "Memahami kondisi sosial, ekonomi, dan budaya masyarakat Yatsrib sebelum Islam, serta menganalisis perubahan yang terjadi setelah hijrah Rasulullah Saw ke Madinah.",
    icon: "📚",
  },
  {
    label: "Konteks Historis",
    content:
      "Menelusuri perjalanan transformasi Yatsrib — kota yang penuh konflik suku — menjadi Madinah — kota peradaban Islam yang menjadi simbol persaudaraan dan perdamaian.",
    icon: "🏛️",
  },
];

export default function LearningObjectives() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-15%" });

  return (
    <section
      id="learning-objectives"
      ref={sectionRef}
      className="relative z-10 section-padding-lg"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Islamic pattern background */}
      <div className="islamic-pattern-bg absolute inset-0" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-caption text-[var(--gold)] tracking-[0.3em] mb-6"
          >
            TUJUAN PEMBELAJARAN
          </motion.p>

          <TextReveal
            as="h2"
            className="text-headline text-[var(--sand-100)] mb-6"
            delay={0.2}
          >
            Memahami Transformasi Yatsrib Menjadi Madinah
          </TextReveal>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
          >
            <IslamicDivider className="mt-8" />
          </motion.div>
        </div>

        {/* Objective Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {objectives.map((obj, index) => (
            <motion.div
              key={obj.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card-gold p-8 group hover:border-[var(--gold)] transition-all duration-500 hover:-translate-y-2"
            >
              <div className="text-4xl mb-6">{obj.icon}</div>
              <p className="text-caption text-[var(--gold)] mb-4">
                {obj.label}
              </p>
              <p className="text-body text-[var(--text-secondary)] leading-relaxed">
                {obj.content}
              </p>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-[1rem] bg-gradient-to-b from-[var(--gold-glow)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
