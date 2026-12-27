"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  PhoneCall,
} from "lucide-react";
import {
  buildRepairWhatsAppUrl,
  REPAIR_DESK,
} from "@/data/repairJourneyData";

export function WhatsAppGlyph({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.87-9.91 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function PageScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.2,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-sky-400 to-emerald-500 z-[70] pointer-events-none"
    />
  );
}

export function KineticTitle({
  text,
  accent,
  className = "text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.06]",
}: {
  text: string;
  accent?: string;
  className?: string;
}) {
  const words = text.split(" ");
  const accentWords = accent ? accent.split(" ") : [];

  return (
    <h1 className={`${className} flex flex-wrap gap-x-[0.26em] gap-y-1`}>
      {words.map((word, idx) => (
        <span key={`w-${idx}`} className="inline-block overflow-hidden py-0.5">
          <motion.span
            initial={{ opacity: 0, y: "110%", filter: "blur(6px)" }}
            animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
            transition={{
              duration: 0.6,
              delay: 0.05 + idx * 0.045,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
      {accentWords.map((word, idx) => (
        <span key={`a-${idx}`} className="inline-block overflow-hidden py-0.5">
          <motion.span
            initial={{ opacity: 0, y: "110%", filter: "blur(6px)" }}
            animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
            transition={{
              duration: 0.6,
              delay: 0.05 + (words.length + idx) * 0.045,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="inline-block text-blue-600"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function SubPageHero({
  category,
  breadcrumb,
  title,
  titleAccent,
  description,
  whatsappMessage,
  stats,
  secondaryHref,
  secondaryLabel,
  rightVisual,
}: {
  category: string;
  breadcrumb: string;
  title: string;
  titleAccent?: string;
  description: string;
  whatsappMessage: string;
  stats: { value: string; label: string }[];
  secondaryHref?: string;
  secondaryLabel?: string;
  rightVisual?: ReactNode;
}) {
  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 500], [0, 120]);
  const waUrl = buildRepairWhatsAppUrl(whatsappMessage);

  return (
    <section className="relative pt-28 sm:pt-34 pb-16 sm:pb-22 bg-gradient-to-b from-[#f8fafc] via-white to-white border-b border-slate-200/80 overflow-hidden">
      {/* Subtle Animated Parallax Ambient Light */}
      <motion.div
        aria-hidden="true"
        style={{ y: orbY }}
        className="pointer-events-none absolute -top-24 right-[-10%] w-[36rem] h-[36rem] rounded-full bg-blue-100/70 blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: orbY }}
        className="pointer-events-none absolute top-32 left-[-8%] w-[24rem] h-[24rem] rounded-full bg-sky-100/60 blur-[90px]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Animated Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-6"
        >
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <ChevronRight size={13} className="text-slate-400" />
          <span className="text-slate-400">{category}</span>
          <ChevronRight size={13} className="text-slate-400" />
          <span className="text-blue-600">{breadcrumb}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className={rightVisual ? "lg:col-span-7" : "lg:col-span-10"}>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700 mb-5"
            >
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              {category}
            </motion.span>

            <KineticTitle text={title} accent={titleAccent} />

            <motion.p
              initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed mt-5 max-w-2xl"
            >
              {description}
            </motion.p>

            {/* Primary Action Cluster */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36 }}
              className="flex flex-wrap items-center gap-3 mt-8"
            >
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
              >
                <WhatsAppGlyph className="w-4 h-4" />
                <span>WhatsApp {REPAIR_DESK.displayNumber}</span>
              </a>

              <a
                href={REPAIR_DESK.telHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-blue-50 text-slate-900 border border-slate-300 hover:border-blue-400 text-sm font-bold transition-all hover:-translate-y-0.5"
              >
                <PhoneCall size={15} className="text-blue-600" />
                <span>Call Desk</span>
              </a>

              {secondaryHref && secondaryLabel && (
                <Link
                  href={secondaryHref}
                  className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-sm font-bold transition-all"
                >
                  <span>{secondaryLabel}</span>
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
              )}
            </motion.div>

            {/* Animated Quick Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-slate-200/80 max-w-2xl">
              {stats.map((st, idx) => (
                <motion.div
                  key={st.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.42 + idx * 0.08 }}
                >
                  <p className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                    {st.value}
                  </p>
                  <p className="text-xs font-semibold text-slate-500 mt-1">
                    {st.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Optional Animated Visual */}
          {rightVisual && (
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] as const }}
              className="lg:col-span-5"
            >
              {rightVisual}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

export function RevealBlock({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  className?: string;
}) {
  const initialOffset =
    direction === "left"
      ? { x: -36, y: 0 }
      : direction === "right"
        ? { x: 36, y: 0 }
        : { x: 0, y: 28 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset, scale: 0.98 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedFaqList({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <motion.div
            key={item.q}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:border-blue-300 transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-sm sm:text-base font-bold text-slate-950">
                {item.q}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0"
              >
                <ChevronDown size={16} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3.5">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
