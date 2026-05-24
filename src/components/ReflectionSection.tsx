"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { comparisonData, statsData, valuesData, ComparisonItem, StatItem, ValueSlide } from "../lib/constants";
import { CountUp } from "./ui/CountUp";
import { TextReveal } from "./ui/TextReveal";
import { IslamicDivider, IslamicPattern } from "./ui/IslamicPattern";
import { MagneticButton } from "./ui/MagneticButton";

export default function ReflectionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  // Tab state for values
  const [activeValueTab, setActiveValueTab] = useState(0);

  // Form state
  const [studentName, setStudentName] = useState("");
  const [reflectionText, setReflectionText] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !reflectionText.trim()) return;
    setIsSubmitted(true);
  };

  return (
    <section
      id="reflection"
      ref={sectionRef}
      className="relative z-10 section-padding-lg overflow-hidden bg-[var(--bg-primary)]"
    >
      {/* Decorative background pattern */}
      <IslamicPattern opacity={0.03} size={100} />

      <div className="relative max-w-6xl mx-auto space-y-28">
        {/* Section Header */}
        <div className="text-center">
          <p className="text-caption text-[var(--gold)] tracking-[0.3em] mb-6">
            REFLEKSI & NILAI — BAGIAN D
          </p>
          <TextReveal as="h2" className="text-headline text-[var(--sand-100)]">
            Refleksi Pembelajaran
          </TextReveal>
          <IslamicDivider className="mt-8" />
        </div>

        {/* 1. Comparison Dashboard (Jahiliyyah vs Madinah) */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h3 className="text-title text-2xl text-[var(--sand-100)]">
              Perbandingan Transformasi Kota
            </h3>
            <p className="text-body text-sm text-[var(--text-secondary)] leading-relaxed">
              Membandingkan kebudayaan dan sistem sosial Yatsrib sebelum kedatangan Islam
              dengan tatanan baru setelah hijrah Rasulullah Saw.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comparisonData.map((item: ComparisonItem, idx: number) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="glass-card p-6 flex flex-col justify-between border border-zinc-800/80 group hover:border-[var(--gold)]/30 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      {item.icon}
                    </span>
                    <h4 className="font-semibold text-lg text-[var(--gold)] font-mono">
                      {item.category}
                    </h4>
                  </div>

                  <div className="space-y-4 pt-2">
                    {/* Before */}
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest">
                        Sebelum Islam (Yatsrib)
                      </p>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {item.before}
                      </p>
                    </div>

                    <div className="h-px bg-zinc-800/50" />

                    {/* After */}
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                        Setelah Islam (Madinah)
                      </p>
                      <p className="text-sm text-[var(--sand-100)] leading-relaxed font-medium">
                        {item.after}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Civilization Stats Grid (using CountUp) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((item: StatItem, idx: number) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + idx * 0.1 }}
              className="glass-card-gold p-6 text-center space-y-3 relative group hover:border-[var(--gold)] transition-colors duration-300"
            >
              <div className="text-4xl md:text-5xl font-extrabold font-mono text-[var(--sand-100)] flex justify-center items-baseline gap-1">
                <CountUp value={item.value} suffix={item.suffix} />
              </div>
              <p className="text-sm font-semibold text-[var(--gold)]">
                {item.label}
              </p>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 3. Values tab slider */}
        <div className="space-y-12 bg-zinc-950/40 border border-zinc-900 p-6 md:p-12 rounded-3xl relative overflow-hidden">
          {/* Accent Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[var(--gold-glow)] opacity-10 blur-[80px] pointer-events-none" />

          <div className="text-center max-w-xl mx-auto space-y-4">
            <h3 className="text-title text-2xl text-[var(--sand-100)]">
              Nilai Luhur Konstitusi Madinah
            </h3>
            <p className="text-body text-sm text-[var(--text-secondary)]">
              Empat nilai dasar yang diwariskan dari Piagam Madinah untuk merajut persatuan di tengah keberagaman.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-center pt-4">
            {/* Tab select list */}
            <div className="lg:col-span-1 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-4 lg:pb-0">
              {valuesData.map((val: ValueSlide, idx: number) => (
                <button
                  key={val.title}
                  onClick={() => setActiveValueTab(idx)}
                  className={`px-5 py-4 rounded-xl text-left transition-all duration-300 font-mono flex items-center justify-between min-w-[150px] lg:w-full group cursor-pointer ${
                    activeValueTab === idx
                      ? "bg-[var(--gold)] text-[var(--bg-primary)] font-bold shadow-[0_4px_20px_rgba(201,168,76,0.2)]"
                      : "bg-zinc-900/60 border border-zinc-800 text-[var(--text-secondary)] hover:bg-zinc-900 hover:text-[var(--sand-100)]"
                  }`}
                >
                  <span>{val.title}</span>
                  <span className="text-xs opacity-75 font-arabic hidden lg:block">
                    {val.arabicTitle}
                  </span>
                </button>
              ))}
            </div>

            {/* Tab content viewer */}
            <div className="lg:col-span-2 min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeValueTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card p-8 md:p-10 border border-[var(--border-gold)] h-full flex flex-col justify-center relative overflow-hidden"
                >
                  {/* Huge Decorative Arabic Text behind */}
                  <div className="absolute right-6 bottom-4 text-8xl md:text-9xl opacity-5 font-arabic pointer-events-none select-none text-[var(--gold)]">
                    {valuesData[activeValueTab].arabicTitle}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="text-caption text-xs tracking-wider text-[var(--gold)]">
                        NILAI INTI PIAGAM
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
                      <span className="font-arabic text-lg text-[var(--gold)]">
                        {valuesData[activeValueTab].arabicTitle}
                      </span>
                    </div>

                    <h4 className="text-title text-2xl text-[var(--sand-100)] font-bold">
                      Nilai {valuesData[activeValueTab].title}
                    </h4>

                    <p className="text-body text-sm md:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
                      {valuesData[activeValueTab].description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 4. Student Reflection Form */}
        <div className="max-w-xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <h3 className="text-title text-2xl text-[var(--sand-100)]">
              Lembar Refleksi Siswa
            </h3>
            <p className="text-body text-sm text-[var(--text-secondary)]">
              Tuliskan refleksi singkat Anda mengenai hikmah yang dipetik dari transformasi Yatsrib menjadi Madinah.
            </p>
          </div>

          <div className="glass-card-gold p-8 rounded-3xl relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="space-y-2">
                    <label
                      htmlFor="student-name"
                      className="block text-xs font-bold text-[var(--gold)] uppercase tracking-wider"
                    >
                      Nama Lengkap Siswa
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      required
                      placeholder="Masukkan nama lengkap Anda..."
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-[var(--sand-100)] focus:border-[var(--gold)] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="reflection-text"
                      className="block text-xs font-bold text-[var(--gold)] uppercase tracking-wider"
                    >
                      Refleksi Anda
                    </label>
                    <textarea
                      id="reflection-text"
                      rows={5}
                      required
                      placeholder="Apa kesimpulan utama Anda? Bagaimana kita meneladani toleransi Rasulullah Saw dalam bernegara hari ini?"
                      value={reflectionText}
                      onChange={(e) => setReflectionText(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm text-[var(--sand-100)] focus:border-[var(--gold)] focus:outline-none transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  <div className="flex justify-center pt-2">
                    <MagneticButton
                      onClick={() => {}}
                      className="px-10 py-4 rounded-full bg-gradient-to-r from-[var(--gold)] to-[var(--sand-400)] text-[var(--bg-primary)] font-semibold text-base hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-shadow w-full"
                    >
                      Kirim Refleksi Saya
                    </MagneticButton>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center space-y-6 py-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center mx-auto text-2xl text-emerald-400 font-bold">
                    ✓
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-[var(--sand-100)]">
                      Refleksi Berhasil Terkirim!
                    </h4>
                    <p className="text-sm text-[var(--gold)] font-mono uppercase tracking-wide">
                      Terima Kasih, {studentName}
                    </p>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm mx-auto">
                    "Sesungguhnya Piagam Madinah mengajarkan kita pentingnya merawat kesepakatan damai, persamaan hak, dan kebebasan berkeyakinan di bawah payung keadilan."
                  </p>
                  <div className="pt-4 flex justify-center">
                    <button
                      onClick={() => {
                        setReflectionText("");
                        setIsSubmitted(false);
                      }}
                      className="text-xs text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors underline cursor-pointer"
                    >
                      Kirim Refleksi Baru
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
