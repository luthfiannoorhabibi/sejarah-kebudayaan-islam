"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { quizQuestions, QuizQuestion } from "../lib/constants";
import { TextReveal } from "./ui/TextReveal";
import { IslamicDivider } from "./ui/IslamicPattern";
import { MagneticButton } from "./ui/MagneticButton";

export default function QuizSection() {
  const [gameState, setGameState] = useState<"start" | "quiz" | "result">("start");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answersLog, setAnswersLog] = useState<boolean[]>([]);

  const currentQuestion: QuizQuestion = quizQuestions[currentIdx];

  const handleStart = () => {
    setScore(0);
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setAnswersLog([]);
    setGameState("quiz");
  };

  const handleOptionClick = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const correct = optionIdx === currentQuestion.correctIndex;
    if (correct) {
      setScore((prev) => prev + 1);
    }
    setAnswersLog((prev) => [...prev, correct]);
  };

  const handleNext = () => {
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setGameState("result");
    }
  };

  const scorePercentage = Math.round((score / quizQuestions.length) * 100);

  const getResultMessage = (pct: number) => {
    if (pct >= 80) {
      return {
        title: "Mumtaz! (Luar Biasa)",
        desc: "Kamu telah menguasai seluruh materi perkembangan Islam periode Madinah dengan sangat baik. Pertahankan prestasimu!",
        color: "text-emerald-400",
        icon: "🏆",
      };
    } else if (pct >= 60) {
      return {
        title: "Jayyid! (Bagus)",
        desc: "Kamu memahami sebagian besar materi dengan baik. Cobalah membaca kembali bagian yang masih keliru untuk pemahaman sempurna.",
        color: "text-[var(--gold)]",
        icon: "🌟",
      };
    } else {
      return {
        title: "Ayo Belajar Lagi!",
        desc: "Jangan berkecil hati. Kamu bisa menelusuri kembali linimasa sejarah dan peta geografis di atas untuk memperkuat ingatanmu.",
        color: "text-red-400",
        icon: "📚",
      };
    }
  };

  const resultInfo = getResultMessage(scorePercentage);

  return (
    <section
      id="quiz"
      className="relative z-10 section-padding-lg overflow-hidden bg-[var(--bg-secondary)]"
    >
      {/* Decorative stars */}
      <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-[var(--gold)] opacity-5 blur-[80px]" />
      <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-emerald-500 opacity-5 blur-[100px]" />

      <div className="relative max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-caption text-[var(--gold)] tracking-[0.3em] mb-6">
            EVALUASI PEMBELAJARAN — BAGIAN C
          </p>
          <TextReveal as="h2" className="text-headline text-[var(--sand-100)]">
            Uji Pemahamanmu
          </TextReveal>
          <IslamicDivider className="mt-8" />
        </div>

        {/* Quiz Area Card */}
        <div className="glass-card-gold p-6 md:p-12 rounded-3xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {gameState === "start" && (
              <motion.div
                key="start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-8 py-6"
              >
                <div className="text-6xl">📖</div>
                <h3 className="text-title text-2xl text-[var(--sand-100)]">
                  Kuis Sejarah Perkembangan Islam
                </h3>
                <p className="text-body text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
                  Evaluasi pemahamanmu tentang kondisi sosial-ekonomi Yatsrib sebelum
                  kedatangan Islam, peristiwa Baiat Aqabah, hijrah, hingga pembentukan
                  Piagam Madinah yang mempersaudarakan kaum Muhajirin dan Anshar.
                </p>
                <div className="bg-zinc-900/60 border border-zinc-800 p-5 rounded-2xl max-w-md mx-auto text-left space-y-3">
                  <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--gold)]">✦</span> 10 Soal Pilihan Ganda
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--gold)]">✦</span> Penjelasan Sejarah Instan
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--gold)]">✦</span> Skor Kelulusan Minimal 60%
                  </div>
                </div>
                <div className="flex justify-center pt-4">
                  <MagneticButton
                    onClick={handleStart}
                    className="px-10 py-4 rounded-full bg-gradient-to-r from-[var(--gold)] to-[var(--sand-400)] text-[var(--bg-primary)] font-semibold text-lg hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] transition-shadow"
                  >
                    Mulai Ujian
                  </MagneticButton>
                </div>
              </motion.div>
            )}

            {gameState === "quiz" && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {/* Progress bar */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-mono text-[var(--gold)]">
                      SOAL {currentIdx + 1} DARI {quizQuestions.length}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      Skor: {score} / {currentIdx}
                    </span>
                  </div>
                  <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${((currentIdx + 1) / quizQuestions.length) * 100}%`,
                      }}
                      transition={{ duration: 0.3 }}
                      className="h-full bg-gradient-to-r from-[var(--gold)] to-[var(--sand-300)]"
                    />
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-title text-xl md:text-2xl text-[var(--sand-100)] leading-relaxed">
                  {currentQuestion.question}
                </h3>

                {/* Options list */}
                <div className="grid gap-4 mt-6">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let btnClass =
                      "border-zinc-800 bg-zinc-950/40 text-[var(--text-secondary)] hover:border-[var(--gold)]/50 hover:bg-zinc-900/60";

                    if (isAnswered) {
                      if (isCorrect) {
                        btnClass =
                          "border-emerald-500/50 bg-emerald-950/20 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.1)]";
                      } else if (isSelected) {
                        btnClass =
                          "border-red-500/50 bg-red-950/20 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.1)]";
                      } else {
                        btnClass = "border-zinc-900 bg-zinc-950/10 text-[var(--text-muted)] opacity-50";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleOptionClick(idx)}
                        className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                          !isAnswered ? "cursor-pointer active:scale-[0.99]" : "cursor-default"
                        } ${btnClass}`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="w-8 h-8 rounded-xl bg-zinc-900 flex items-center justify-center font-mono text-sm border border-zinc-800 text-[var(--gold)] group-hover:border-[var(--gold)] transition-colors">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="text-sm md:text-base">{option}</span>
                        </div>
                        {isAnswered && isCorrect && (
                          <span className="text-emerald-400 text-xl font-bold">✓</span>
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <span className="text-red-400 text-xl font-bold">✗</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Historical Explanation */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="mt-8 p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xl">
                          {selectedOption === currentQuestion.correctIndex ? "🎉" : "💡"}
                        </span>
                        <h4 className="font-semibold text-[var(--sand-100)] text-sm md:text-base">
                          {selectedOption === currentQuestion.correctIndex
                            ? "Jawaban Kamu Benar!"
                            : "Ulasan Sejarah"}
                        </h4>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed pl-7">
                        {currentQuestion.explanation}
                      </p>
                      <div className="flex justify-end pt-3">
                        <MagneticButton
                          onClick={handleNext}
                          className="px-6 py-2.5 rounded-full bg-[var(--gold)] text-[var(--bg-primary)] font-semibold text-sm hover:shadow-[0_0_15px_rgba(201,168,76,0.3)] transition-shadow"
                        >
                          {currentIdx === quizQuestions.length - 1
                            ? "Lihat Hasil Kuis"
                            : "Soal Selanjutnya"}
                        </MagneticButton>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {gameState === "result" && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-8 py-4"
              >
                <div className="text-7xl mb-4">{resultInfo.icon}</div>
                <h3 className="text-title text-3xl text-[var(--sand-100)]">
                  Hasil Evaluasi Kamu
                </h3>

                {/* Score Circular Ring */}
                <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      className="stroke-zinc-900 fill-none"
                      strokeWidth="10"
                    />
                    <motion.circle
                      cx="80"
                      cy="80"
                      r="70"
                      className="stroke-[var(--gold)] fill-none"
                      strokeWidth="10"
                      strokeDasharray={440}
                      initial={{ strokeDashoffset: 440 }}
                      animate={{
                        strokeDashoffset: 440 - (440 * scorePercentage) / 100,
                      }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-bold font-mono text-[var(--sand-100)]">
                      {scorePercentage}%
                    </span>
                    <span className="text-xs text-[var(--text-muted)] tracking-wider">
                      SKOR AKHIR
                    </span>
                  </div>
                </div>

                <div className="space-y-3 max-w-md mx-auto">
                  <h4 className={`text-xl font-bold ${resultInfo.color}`}>
                    {resultInfo.title}
                  </h4>
                  <p className="text-body text-sm text-[var(--text-secondary)] leading-relaxed">
                    {resultInfo.desc}
                  </p>
                  <p className="text-sm font-mono text-[var(--text-muted)] mt-2">
                    Skor: {score} benar dari {quizQuestions.length} pertanyaan
                  </p>
                </div>

                {/* Grid stats details */}
                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-4">
                  <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-xl">
                    <p className="text-2xl font-bold text-emerald-400">
                      {score}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">Benar</p>
                  </div>
                  <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-xl">
                    <p className="text-2xl font-bold text-red-400">
                      {quizQuestions.length - score}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">Salah</p>
                  </div>
                </div>

                <div className="flex justify-center pt-8">
                  <MagneticButton
                    onClick={handleStart}
                    className="px-10 py-4 rounded-full bg-gradient-to-r from-[var(--gold)] to-[var(--sand-400)] text-[var(--bg-primary)] font-semibold text-lg hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] transition-shadow"
                  >
                    Ulangi Kuis
                  </MagneticButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
