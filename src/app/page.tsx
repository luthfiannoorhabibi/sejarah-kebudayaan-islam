"use client";

import { SmoothScroll } from "../components/SmoothScroll";
import Navbar from "../components/Navbar";
import SequenceScroll from "../components/SequenceScroll";
import StoryOverlay from "../components/StoryOverlay";
import LearningObjectives from "../components/LearningObjectives";
import GeographySection from "../components/GeographySection";
import TimelineSection from "../components/TimelineSection";
import QuizSection from "../components/QuizSection";
import ReflectionSection from "../components/ReflectionSection";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />

      {/* Hero scrollytelling area */}
      <div className="relative">
        <SequenceScroll />
        <StoryOverlay />
      </div>

      {/* Core course contents */}
      <main className="relative z-20">
        <LearningObjectives />
        <GeographySection />
        <TimelineSection />
        <QuizSection />
        <ReflectionSection />
      </main>

      {/* Footer */}
      <footer className="relative z-20 bg-zinc-950 border-t border-[var(--border-subtle)] text-center py-12 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--gold)] to-[var(--sand-500)] flex items-center justify-center">
              <span className="text-[var(--bg-primary)] font-bold text-xs">SKI</span>
            </div>
            <span className="text-sm font-semibold text-[var(--sand-100)] tracking-wide">
              Media Pembelajaran Digital — Sejarah Kebudayaan Islam
            </span>
          </div>

          <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-md mx-auto">
            Dirancang khusus sebagai media interaktif pembelajaran Kelas X Madrasah Aliyah. 
            Mempelajari sejarah peradaban Islam secara visual dan mendalam.
          </p>

          <div className="h-px bg-zinc-900 w-24 mx-auto" />

          <p className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-widest">
            © {new Date().getFullYear()} Madinah Scrollytelling. Hak Cipta Dilindungi.
          </p>
        </div>
      </footer>
    </SmoothScroll>
  );
}
