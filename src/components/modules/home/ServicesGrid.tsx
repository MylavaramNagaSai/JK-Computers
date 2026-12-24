"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Cpu,
  HardDrive,
  Laptop,
  MonitorPlay,
  Printer,
  Sparkles,
  Wifi,
} from "lucide-react";
import { SOLUTION_SLIDES, type SolutionSlide } from "@/data/solutionSlides";

const SLIDE_ICONS: Record<string, typeof Cpu> = {
  "chip-level-repair": Cpu,
  "dell-exclusive": Laptop,
  "custom-pcs": MonitorPlay,
  "spares-upgrades": HardDrive,
  "printers-inks": Printer,
  "networking-cctv": Wifi,
  "corporate-amc": Building2,
};

const TOTAL_SLIDES = SOLUTION_SLIDES.length;

// Forward scroll (dir > 0): slides from LEFT -> RIGHT
// Reverse scroll (dir < 0): slides back from RIGHT -> LEFT
const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -120 : 120,
    scale: 0.97,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.62,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 120 : -120,
    scale: 0.97,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function KineticHeadline({
  text,
  direction,
}: {
  text: string;
  direction: number;
}) {
  const words = text.split(" ");

  return (
    <h3 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-extrabold text-slate-950 tracking-tight leading-[1.08] mb-4 flex flex-wrap gap-x-[0.28em] gap-y-1">
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden py-0.5"
        >
          <motion.span
            initial={{
              opacity: 0,
              y: "110%",
              x: direction >= 0 ? -18 : 18,
              rotate: direction >= 0 ? -3 : 3,
              filter: "blur(6px)",
            }}
            animate={{
              opacity: 1,
              y: "0%",
              x: 0,
              rotate: 0,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.58,
              delay: 0.08 + idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block will-change-transform"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h3>
  );
}

function AnimatedSlideVisual({
  slide,
  direction,
}: {
  slide: SolutionSlide;
  direction: number;
}) {
  const Icon = SLIDE_ICONS[slide.id] ?? Cpu;

  return (
    <div
      className={`lg:col-span-6 relative bg-gradient-to-br ${slide.panelTint} border-t lg:border-t-0 lg:border-l border-slate-200/70 p-5 sm:p-7 lg:p-8 flex items-center justify-center overflow-hidden min-h-[300px] sm:min-h-[360px] lg:min-h-full`}
    >
      {/* Subtle Oversized Slide Number Watermark */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85, x: direction >= 0 ? -30 : 30 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none select-none absolute -right-2 -top-6 text-[8rem] sm:text-[10rem] font-black leading-none text-slate-900/[0.045]"
      >
        {slide.number}
      </motion.span>

      {/* Main Animated Image Container (Curtain Reveal + Continuous Ken Burns Motion) */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.92,
          x: direction >= 0 ? -48 : 48,
          clipPath:
            direction >= 0
              ? "inset(0% 100% 0% 0% round 28px)"
              : "inset(0% 0% 0% 100% round 28px)",
        }}
        animate={{
          opacity: 1,
          scale: 1,
          x: 0,
          clipPath: "inset(0% 0% 0% 0% round 28px)",
        }}
        transition={{
          duration: 0.78,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative w-full h-full min-h-[260px] sm:min-h-[330px] lg:min-h-[450px] rounded-[28px] overflow-hidden border-[4px] border-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.22)] bg-slate-100"
      >
        {/* Continuous Smooth Ken Burns Zoom & Drift */}
        <motion.div
          animate={{
            scale: [1.02, 1.11, 1.04],
            x: [0, -14, 6, 0],
            y: [0, -6, 4, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            priority={slide.number === "01"}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>

        {/* Soft Light Edge Vignette for Crisp Badge Contrast (No dark backdrop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-white/10"
        />

        {/* Animated Diagonal Light Sheen Sweep on Entry */}
        <motion.div
          aria-hidden="true"
          initial={{ x: "-130%" }}
          animate={{ x: "230%" }}
          transition={{ duration: 1.15, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />

        {/* Top-Left Floating Animated Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 240,
            damping: 20,
            delay: 0.32,
          }}
          className="absolute top-4 left-4 z-10"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/92 backdrop-blur-xl border border-white shadow-lg"
          >
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center text-white ${slide.accentBg}`}
            >
              <Icon size={14} strokeWidth={2.4} />
            </span>
            <span className="text-xs font-extrabold text-slate-900 tracking-tight">
              {slide.floatingBadge}
            </span>
          </motion.div>
        </motion.div>

        {/* Bottom-Right Floating Animated Stat Card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 210,
            damping: 22,
            delay: 0.38,
          }}
          className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:min-w-[235px] z-10"
        >
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="rounded-2xl bg-white/92 backdrop-blur-xl border border-white shadow-xl p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-3 mb-1">
              <p
                className={`text-2xl sm:text-3xl font-black tracking-tight leading-none ${slide.accentText}`}
              >
                {slide.statValue}
              </p>
              <Sparkles size={16} className={`${slide.accentText} opacity-80`} />
            </div>
            <p className="text-xs sm:text-sm font-extrabold text-slate-900">
              {slide.statLabel}
            </p>
            <p className="text-[11px] font-medium text-slate-500 mt-0.5">
              {slide.statNote}
            </p>

            {/* Animated Expanding Accent Underline */}
            <div className="mt-3 h-1 w-full rounded-full bg-slate-100 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.9,
                  delay: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "left" }}
                className={`h-full w-full rounded-full ${slide.accentBg}`}
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function ServicesGrid() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.2,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(
      TOTAL_SLIDES - 1,
      Math.max(0, Math.floor(latest * TOTAL_SLIDES))
    );
    setActiveIndex((prev) => {
      if (nextIndex !== prev) {
        setDirection(nextIndex > prev ? 1 : -1);
        return nextIndex;
      }
      return prev;
    });
  });

  const scrollToSlide = (targetIndex: number) => {
    const clamped = Math.min(TOTAL_SLIDES - 1, Math.max(0, targetIndex));
    const el = containerRef.current;
    if (!el) return;

    setDirection(clamped >= activeIndex ? 1 : -1);

    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableHeight = Math.max(1, el.offsetHeight - window.innerHeight);

    const progressTarget =
      clamped === 0
        ? 0.01
        : clamped === TOTAL_SLIDES - 1
          ? 0.99
          : (clamped + 0.5) / TOTAL_SLIDES;

    window.scrollTo({
      top: sectionTop + scrollableHeight * progressTarget,
      behavior: "smooth",
    });
  };

  const slide = SOLUTION_SLIDES[activeIndex];

  return (
    <section
      id="solutions"
      ref={containerRef}
      aria-label="A-to-Z IT Solutions Slide Presentation"
      className="relative h-[500vh] bg-[#f8fafc] border-b border-slate-200/80"
    >
      {/* Sticky Full-Viewport Presentation Stage */}
      <div className="sticky top-0 h-[100svh] min-h-[680px] flex flex-col justify-between pt-24 sm:pt-28 pb-5 sm:pb-7 overflow-hidden">
        <div className="max-w-[1480px] mx-auto w-full px-4 sm:px-6 lg:px-10 flex-1 flex flex-col justify-between gap-4">
          {/* Compact Top Bar + 7 Clickable Slide Pills */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-700">
                Slide {slide.number} / 0{TOTAL_SLIDES}
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                A-to-Z IT Solutions
              </h2>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1">
              {SOLUTION_SLIDES.map((item, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm scale-[1.03]"
                        : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-slate-950"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold ${
                        isCurrent ? "text-sky-200" : "text-slate-400"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span>{item.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Enlarged Keynote Slide Tile Canvas */}
          <div className="relative flex-1 flex items-stretch overflow-hidden py-1">
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.article
                key={slide.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full rounded-[36px] bg-white border border-slate-200/90 shadow-[0_28px_72px_-30px_rgba(15,23,42,0.16)] overflow-hidden flex"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 w-full min-h-[460px] lg:min-h-[540px]">
                  {/* Left Heavily Animated Text Column */}
                  <div className="lg:col-span-6 p-7 sm:p-10 lg:p-14 flex flex-col justify-between">
                    <div>
                      {/* Animated Tag Pill + Expanding Accent Line */}
                      <motion.div
                        initial={{
                          opacity: 0,
                          x: direction >= 0 ? -36 : 36,
                          filter: "blur(4px)",
                        }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{
                          duration: 0.45,
                          delay: 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-center gap-3 mb-5"
                      >
                        <span
                          className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wide bg-slate-50 border ${slide.accentBorder} ${slide.accentText}`}
                        >
                          {slide.tag}
                        </span>
                        <motion.span
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: 0.55,
                            delay: 0.14,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{ transformOrigin: "left" }}
                          className={`h-0.5 w-12 rounded-full ${slide.accentBg}`}
                        />
                        <span className="text-xs font-extrabold text-slate-400 tabular-nums">
                          {slide.number} / 0{TOTAL_SLIDES}
                        </span>
                      </motion.div>

                      {/* Word-by-Word Kinetic Masked Headline */}
                      <KineticHeadline text={slide.title} direction={direction} />

                      {/* Blur-Glide Summary Paragraph */}
                      <motion.p
                        initial={{
                          opacity: 0,
                          y: 16,
                          x: direction >= 0 ? -24 : 24,
                          filter: "blur(5px)",
                        }}
                        animate={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
                        transition={{
                          duration: 0.55,
                          delay: 0.24,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-7"
                      >
                        {slide.summary}
                      </motion.p>

                      {/* Heavily Staggered Kinetic Bullet Points */}
                      <ul className="space-y-3 mb-8">
                        {slide.points.map((point, idx) => (
                          <motion.li
                            key={point}
                            initial={{
                              opacity: 0,
                              x: direction >= 0 ? -42 : 42,
                              y: 8,
                            }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 190,
                              damping: 22,
                              delay: 0.32 + idx * 0.08,
                            }}
                            className="group flex items-center gap-3 rounded-2xl bg-slate-50/90 border border-slate-200/70 px-4 py-3 text-sm sm:text-[15px] font-semibold text-slate-800 hover:border-blue-200 hover:bg-blue-50/40 transition-colors"
                          >
                            <motion.span
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 280,
                                damping: 18,
                                delay: 0.38 + idx * 0.08,
                              }}
                              className="shrink-0"
                            >
                              <CheckCircle2
                                size={18}
                                className={slide.accentText}
                              />
                            </motion.span>
                            <span>{point}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Spring-Pop Action Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 18, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 20,
                        delay: 0.52,
                      }}
                    >
                      <Link
                        href={slide.href}
                        className={`group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-white text-sm sm:text-base font-bold transition-all duration-300 hover:opacity-92 hover:-translate-y-0.5 shadow-lg ${slide.accentBg}`}
                      >
                        <span>{slide.cta}</span>
                        <ArrowUpRight
                          size={17}
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                      </Link>
                    </motion.div>
                  </div>

                  {/* Right Large Animated Showroom Image Panel */}
                  <AnimatedSlideVisual slide={slide} direction={direction} />
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Bottom Progress Bar + Slide Arrows */}
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1 flex items-center gap-3">
              <span className="text-xs font-extrabold tabular-nums text-slate-900">
                {slide.number}
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                  className="h-full w-full rounded-full bg-blue-600"
                />
              </div>
              <span className="text-xs font-bold tabular-nums text-slate-400">
                0{TOTAL_SLIDES}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous slide"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center text-slate-700 transition-colors cursor-pointer shadow-xs"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === TOTAL_SLIDES - 1}
                aria-label="Next slide"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center text-slate-700 transition-colors cursor-pointer shadow-xs"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
