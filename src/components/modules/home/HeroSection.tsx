"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  BadgePercent,
  ChevronDown,
  MonitorPlay,
  Pause,
  Play,
} from "lucide-react";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [vh, setVh] = useState(850);

  useEffect(() => {
    const updateVh = () => setVh(window.innerHeight || 850);
    updateVh();
    window.addEventListener("resize", updateVh);

    const video = videoRef.current;
    if (video) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) {
        video.pause();
        setIsPlaying(false);
      }
    }

    return () => window.removeEventListener("resize", updateVh);
  }, []);

  // Smooth spring-damped scroll progress (reverses seamlessly on upward scroll)
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  const videoScale = useTransform(smoothY, [0, vh], [1, 1.08]);
  const curtainOpacity = useTransform(smoothY, [0, vh * 0.85], [0, 0.82]);
  const contentY = useTransform(smoothY, [0, vh * 0.65], [0, -72]);
  const contentOpacity = useTransform(smoothY, [0, vh * 0.55], [1, 0]);
  const cueOpacity = useTransform(smoothY, [0, 140], [1, 0]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="sticky top-0 z-0 h-[100svh] min-h-[640px] w-full flex items-end overflow-hidden bg-black">
      {/* Native 1.0x Optical Slow-Mo Video (GPU-only scale, zero CSS filters) */}
      <motion.div
        style={{ scale: videoScale }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/videos/hero-poster.jpg"
          aria-hidden="true"
          className="w-full h-full object-cover transform-gpu pointer-events-none select-none"
        >
          <source src="/videos/hero-store.mp4?v=2" type="video/mp4" />
        </video>
      </motion.div>

      {/* Bottom-Only Cinema Feather (Top & center showroom stay 100% clear) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none"
      />

      {/* Scroll-Driven Smooth Dark Curtain (Hides hero smoothly as below section rises) */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: curtainOpacity }}
        className="absolute inset-0 bg-slate-950 pointer-events-none will-change-[opacity]"
      />

      {/* Top-Right Video Control */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="absolute top-28 right-6 z-20 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/65 hover:bg-slate-950/85 backdrop-blur-2xl border border-white/25 text-xs font-bold text-white transition-colors cursor-pointer shadow-lg"
        >
          {isPlaying ? <Pause size={13} /> : <Play size={13} />}
          <span>{isPlaying ? "Pause Reel" : "Play Reel"}</span>
        </button>
      </motion.div>

      {/* Bottom-Anchored Editorial Content (Glides up & fades smoothly on scroll) */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-8 lg:px-10 pb-16 sm:pb-20 will-change-transform"
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-950/70 backdrop-blur-xl text-white text-xs sm:text-sm font-bold border border-white/25 shadow-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
                </span>
                Estd. 2001 • 25+ Years of IT Excellence in Nellore
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-600/85 backdrop-blur-xl text-white text-xs sm:text-sm font-bold border border-sky-300/35 shadow-md">
                <BadgePercent size={15} className="text-sky-200" />
                <span>0% EMI Finance Available</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-black text-white tracking-tight leading-[1.04] mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              A-to-Z IT Solutions.{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-sky-200">
                Nellore&apos;s Tech Powerhouse.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/92 max-w-2xl leading-relaxed font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              Chip-level laptop &amp; printer repairs, Dell Exclusive systems, custom
              Intel &amp; Ryzen PCs, genuine Canon &amp; Epson inks, enterprise networking,
              CCTV, and Corporate IT AMCs—all under one trusted roof since 2001.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              href="/locations"
              className="group flex items-center justify-center gap-2 bg-blue-600 text-white px-7 py-4 rounded-full text-sm sm:text-base font-bold hover:bg-blue-500 transition-all duration-300 shadow-xl shadow-blue-600/35 hover:-translate-y-0.5"
            >
              Visit Our 3 Branches
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>

            <Link
              href="/custom-pc"
              className="group flex items-center justify-center gap-2 bg-white text-slate-950 px-7 py-4 rounded-full text-sm sm:text-base font-bold hover:bg-slate-100 transition-all duration-300 shadow-xl shadow-black/30 hover:-translate-y-0.5"
            >
              <MonitorPlay size={18} className="text-blue-600" />
              Build a Custom PC
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Subtle Scroll Cue at Bottom Center */}
      <motion.div
        style={{ opacity: cueOpacity }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-1 pointer-events-none"
      >
        <span className="text-[10px] font-extrabold uppercase tracking-[0.26em] text-white/70">
          Scroll to Explore
        </span>
        <ChevronDown size={16} className="text-sky-300 animate-bounce" />
      </motion.div>
    </section>
  );
}
