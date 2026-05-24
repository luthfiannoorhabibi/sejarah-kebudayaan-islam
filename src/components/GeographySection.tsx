"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { geographyPoints, GeoPoint } from "../lib/constants";
import { TextReveal } from "./ui/TextReveal";
import { IslamicDivider } from "./ui/IslamicPattern";

export default function GeographySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });
  const [activePoint, setActivePoint] = useState<string | null>(null);

  return (
    <section
      id="geography"
      ref={sectionRef}
      className="relative z-10 section-padding-lg overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 50%, var(--bg-primary) 100%)",
      }}
    >
      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-caption text-[var(--gold)] tracking-[0.3em] mb-6"
          >
            MATERI PEMBELAJARAN — BAGIAN A
          </motion.p>

          <TextReveal as="h2" className="text-headline text-[var(--sand-100)]">
            Kondisi Geografis Yatsrib
          </TextReveal>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            <IslamicDivider className="mt-8" />
          </motion.div>
        </div>

        {/* Interactive Map Area */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* SVG Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative aspect-square max-w-lg mx-auto w-full"
          >
            {/* Map Background */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden glass-card-gold">
              {/* Desert terrain visualization */}
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background gradient */}
                <defs>
                  <radialGradient id="mapBg" cx="50%" cy="50%" r="50%">
                    <stop
                      offset="0%"
                      stopColor="var(--sand-400)"
                      stopOpacity="0.15"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--bg-secondary)"
                      stopOpacity="0.3"
                    />
                  </radialGradient>
                  <linearGradient id="roadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--sand-500)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--sand-400)" stopOpacity="0.2" />
                  </linearGradient>
                </defs>

                <rect width="400" height="400" fill="url(#mapBg)" />

                {/* Mountain silhouettes */}
                <path
                  d="M0 120 L50 60 L100 90 L150 40 L200 80 L250 30 L300 70 L350 50 L400 100 L400 140 L0 140 Z"
                  fill="var(--sand-600)"
                  opacity="0.15"
                />

                {/* Trade routes */}
                <path
                  d="M200 0 Q220 100 280 200 Q320 280 200 400"
                  fill="none"
                  stroke="url(#roadGrad)"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                />
                <path
                  d="M0 200 Q100 180 200 200 Q300 220 400 200"
                  fill="none"
                  stroke="url(#roadGrad)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />

                {/* Oasis area */}
                <ellipse
                  cx="200"
                  cy="200"
                  rx="80"
                  ry="60"
                  fill="var(--green-accent)"
                  opacity="0.1"
                />
                <ellipse
                  cx="200"
                  cy="200"
                  rx="50"
                  ry="35"
                  fill="var(--green-accent)"
                  opacity="0.15"
                />

                {/* City label */}
                <text
                  x="200"
                  y="200"
                  textAnchor="middle"
                  fill="var(--gold)"
                  fontSize="14"
                  fontWeight="600"
                  opacity="0.6"
                >
                  YATSRIB
                </text>
              </svg>

              {/* Interactive Points */}
              {geographyPoints.map((point: GeoPoint) => (
                <motion.button
                  key={point.id}
                  className="absolute cursor-pointer group"
                  style={{
                    left: `${point.x}%`,
                    top: `${point.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() =>
                    setActivePoint(
                      activePoint === point.id ? null : point.id
                    )
                  }
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + geographyPoints.indexOf(point) * 0.1 }}
                >
                  {/* Pulse ring */}
                  <span className="absolute inset-0 rounded-full bg-[var(--gold)] opacity-30 animate-ping" />
                  {/* Point */}
                  <span
                    className={`relative flex items-center justify-center w-10 h-10 rounded-full text-lg transition-all duration-300 ${
                      activePoint === point.id
                        ? "bg-[var(--gold)] shadow-[0_0_20px_rgba(201,168,76,0.4)]"
                        : "bg-[var(--bg-secondary)] border border-[var(--border-gold)]"
                    }`}
                  >
                    {point.icon}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Information Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-body-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
              Yatsrib terletak di bagian barat Semenanjung Arabia, sekitar 400 km
              ke utara Makkah. Kota ini merupakan oasis subur yang dikelilingi
              oleh gurun pasir dan dataran vulkanik (harrah).
            </p>

            {/* Expandable Cards */}
            <div className="space-y-4">
              {geographyPoints.map((point: GeoPoint) => (
                <motion.div
                  key={point.id}
                  layout
                  className={`glass-card p-5 cursor-pointer transition-all duration-300 ${
                    activePoint === point.id
                      ? "border-[var(--gold)] bg-[var(--gold-glow)]"
                      : ""
                  }`}
                  onClick={() =>
                    setActivePoint(
                      activePoint === point.id ? null : point.id
                    )
                  }
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{point.icon}</span>
                    <span className="text-[var(--sand-100)] font-semibold">
                      {point.title}
                    </span>
                    <motion.span
                      className="ml-auto text-[var(--text-muted)]"
                      animate={{
                        rotate: activePoint === point.id ? 180 : 0,
                      }}
                    >
                      ▾
                    </motion.span>
                  </div>
                  {activePoint === point.id && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-body text-[var(--text-secondary)] mt-4 pl-12 leading-relaxed"
                    >
                      {point.description}
                    </motion.p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
