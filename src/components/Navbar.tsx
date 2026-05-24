"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToSection } from "./SmoothScroll";

const menuItems = [
  { label: "Beranda", id: "hero" },
  { label: "Tujuan Pembelajaran", id: "learning-objectives" },
  { label: "Materi", id: "geography" },
  { label: "Timeline", id: "timeline" },
  { label: "Kuis", id: "quiz" },
  { label: "Refleksi", id: "reflection" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    setTimeout(() => scrollToSection(id), 400);
  };

  return (
    <>
      {/* Fixed Navbar Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 transition-all duration-500 ${
          scrolled
            ? "bg-[var(--bg-primary)]/80 backdrop-blur-xl border-b border-[var(--border-subtle)]"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => handleNavClick("hero")}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--gold)] to-[var(--sand-500)] flex items-center justify-center">
            <span className="text-[var(--bg-primary)] font-bold text-sm">
              SKI
            </span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-[var(--sand-100)] group-hover:text-[var(--gold)] transition-colors">
              Sejarah Kebudayaan Islam
            </p>
            <p className="text-xs text-[var(--text-muted)]">Kelas X</p>
          </div>
        </button>

        {/* Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-[60] flex items-center gap-3 cursor-pointer group"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          <span className="text-caption text-[var(--text-secondary)] group-hover:text-[var(--gold)] transition-colors hidden md:block">
            {isOpen ? "TUTUP" : "MENU"}
          </span>
          <div className="w-10 h-10 flex flex-col items-center justify-center gap-1.5">
            <motion.span
              animate={
                isOpen
                  ? { rotate: 45, y: 4, width: 24 }
                  : { rotate: 0, y: 0, width: 24 }
              }
              transition={{ duration: 0.3 }}
              className="block h-[2px] bg-[var(--sand-100)] rounded-full origin-center"
              style={{ width: 24 }}
            />
            <motion.span
              animate={
                isOpen
                  ? { rotate: -45, y: -4, width: 24 }
                  : { rotate: 0, y: 0, width: 16 }
              }
              transition={{ duration: 0.3 }}
              className="block h-[2px] bg-[var(--sand-100)] rounded-full origin-center self-end"
              style={{ width: 16 }}
            />
          </div>
        </button>
      </motion.nav>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[var(--bg-primary)]/95 backdrop-blur-2xl"
            />

            {/* Menu Content */}
            <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-20 lg:px-32">
              <div className="max-w-4xl">
                {/* Section Label */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-caption text-[var(--gold)] mb-12 tracking-[0.3em]"
                >
                  NAVIGASI
                </motion.p>

                {/* Menu Links */}
                <nav className="space-y-2">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -60 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{
                        delay: 0.1 + index * 0.08,
                        duration: 0.6,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <button
                        onClick={() => handleNavClick(item.id)}
                        className="group flex items-center gap-6 py-3 cursor-pointer w-full text-left"
                      >
                        <span className="text-sm text-[var(--text-muted)] font-mono w-8">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-4xl md:text-6xl lg:text-7xl font-bold text-[var(--sand-100)] group-hover:text-[var(--gold)] transition-colors duration-300 group-hover:translate-x-4 transform transition-transform">
                          {item.label}
                        </span>
                      </button>
                    </motion.div>
                  ))}
                </nav>

                {/* Bottom Info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-16 pt-8 border-t border-[var(--border-subtle)] flex flex-col md:flex-row justify-between gap-6"
                >
                  <div>
                    <p className="text-caption text-[var(--text-muted)] mb-2">
                      MATA PELAJARAN
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Sejarah Kebudayaan Islam — Kelas X
                    </p>
                  </div>
                  <div>
                    <p className="text-caption text-[var(--text-muted)] mb-2">
                      TOPIK
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Perkembangan Islam Masa Rasulullah Saw
                      <br />
                      Periode Madinah
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Decorative Corner Pattern */}
            <div className="absolute bottom-8 right-8 opacity-10">
              <svg
                width="120"
                height="120"
                viewBox="0 0 120 120"
                fill="none"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="58"
                  stroke="var(--gold)"
                  strokeWidth="0.5"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="40"
                  stroke="var(--gold)"
                  strokeWidth="0.5"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="20"
                  stroke="var(--gold)"
                  strokeWidth="0.5"
                />
                <path
                  d="M60 2L60 118M2 60L118 60"
                  stroke="var(--gold)"
                  strokeWidth="0.5"
                />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
