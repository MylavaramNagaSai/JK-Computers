"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import {
  buildRepairWhatsAppUrl,
  DETAILED_REPAIR_STEPS,
  REPAIR_DESK,
  type DetailedRepairStep,
} from "@/data/repairJourneyData";
import { RepairStepVisual } from "@/components/modules/home/RepairVisuals";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.87-9.91 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

interface StackMotionTrack {
  xIn: number[];
  xOut: string[];
  yIn: number[];
  yOut: number[];
  scaleIn: number[];
  scaleOut: number[];
  rotIn: number[];
  rotOut: number[];
  opIn: number[];
  opOut: number[];
  entryTag: string;
}

// Each tile enters from a distinct side & tucks cleanly behind newer stacked tiles.
// Scrubbing scrollYProgress makes forward AND reverse scrolling 100% seamless.
const STACK_TRACKS: StackMotionTrack[] = [
  // Step 01: Enters from Bottom-Left, then tucks upward as Steps 02-04 stack on top
  {
    xIn: [0, 0.14],
    xOut: ["-16%", "0%"],
    yIn: [0, 0.14, 0.22, 0.44, 0.48, 0.7, 0.74, 0.95],
    yOut: [90, 0, 0, -22, -22, -42, -42, -60],
    scaleIn: [0, 0.14, 0.22, 0.44, 0.48, 0.7, 0.74, 0.95],
    scaleOut: [0.94, 1, 1, 0.95, 0.95, 0.9, 0.9, 0.85],
    rotIn: [0, 0.14],
    rotOut: [-3.5, 0],
    opIn: [0, 0.08, 0.74, 0.95],
    opOut: [0.15, 1, 1, 0.55],
    entryTag: "Stage 01",
  },
  // Step 02: Sweeps in cleanly from LEFT side onto the stack
  {
    xIn: [0.22, 0.44],
    xOut: ["-118%", "0%"],
    yIn: [0.22, 0.44, 0.48, 0.7, 0.74, 0.95],
    yOut: [44, 0, 0, -22, -22, -42],
    scaleIn: [0.22, 0.44, 0.48, 0.7, 0.74, 0.95],
    scaleOut: [0.95, 1, 1, 0.95, 0.95, 0.9],
    rotIn: [0.22, 0.44],
    rotOut: [-6.5, 0],
    opIn: [0.2, 0.3, 0.74, 0.95],
    opOut: [0, 1, 1, 0.75],
    entryTag: "Stage 02",
  },
  // Step 03: Sweeps in cleanly from RIGHT side onto the stack
  {
    xIn: [0.48, 0.7],
    xOut: ["118%", "0%"],
    yIn: [0.48, 0.7, 0.74, 0.95],
    yOut: [44, 0, 0, -22],
    scaleIn: [0.48, 0.7, 0.74, 0.95],
    scaleOut: [0.95, 1, 1, 0.95],
    rotIn: [0.48, 0.7],
    rotOut: [6.5, 0],
    opIn: [0.46, 0.56],
    opOut: [0, 1],
    entryTag: "Stage 03",
  },
  // Step 04: Rises cleanly from BOTTOM onto the top of the stack
  {
    xIn: [0.74, 0.95],
    xOut: ["-8%", "0%"],
    yIn: [0.74, 0.95],
    yOut: [560, 0],
    scaleIn: [0.74, 0.95],
    scaleOut: [0.93, 1],
    rotIn: [0.74, 0.95],
    rotOut: [-4, 0],
    opIn: [0.72, 0.82],
    opOut: [0, 1],
    entryTag: "Stage 04",
  },
];

const STEP_SCROLL_TARGETS = [0.16, 0.45, 0.71, 0.97];

function StackedRepairCard({
  item,
  index,
  progress,
  isFront,
}: {
  item: DetailedRepairStep;
  index: number;
  progress: MotionValue<number>;
  isFront: boolean;
}) {
  const track = STACK_TRACKS[index];

  const x = useTransform(progress, track.xIn, track.xOut);
  const y = useTransform(progress, track.yIn, track.yOut);
  const scale = useTransform(progress, track.scaleIn, track.scaleOut);
  const rotate = useTransform(progress, track.rotIn, track.rotOut);
  const opacity = useTransform(progress, track.opIn, track.opOut);

  return (
    <motion.article
      style={{
        x,
        y,
        scale,
        rotate,
        opacity,
        zIndex: index + 10,
      }}
      className={`absolute inset-0 rounded-[34px] sm:rounded-[40px] bg-white border border-slate-200/95 shadow-[0_32px_80px_-28px_rgba(15,23,42,0.22)] overflow-hidden will-change-transform ${
        isFront ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
        {/* Left Expanded Details Column */}
        <div className="lg:col-span-7 p-6 sm:p-9 lg:p-12 flex flex-col justify-between">
          <div>
            {/* Top Step Badge & Turnaround */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-extrabold tracking-[0.16em] shadow-sm">
                  STEP {item.step} OF 04
                </span>
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-600 hidden sm:inline">
                  {item.subtitle}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                <Clock size={14} className="text-blue-600" />
                {item.duration}
              </span>
            </div>

            {/* Large Headline & Description */}
            <h3 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-black text-slate-950 tracking-tight leading-[1.1] mb-3">
              {item.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mb-5">
              {item.description}
            </p>

            {/* Deliverable Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-2xl bg-blue-50/80 border border-blue-200/70 px-4 py-2.5 mb-5">
              <FileCheck2 size={17} className="text-blue-600 shrink-0" />
              <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                Deliverable: {item.deliverable}
              </span>
            </div>

            {/* 3-Point Transparency Checklist */}
            <ul className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 mb-6">
              {item.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <CheckCircle2
                    size={16}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Per-Tile Direct WhatsApp + Call 094404 55087 Actions */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <a
              href={buildRepairWhatsAppUrl(item.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 transition-all hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{item.whatsappLabel} on WhatsApp</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href={REPAIR_DESK.telHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-900 hover:text-blue-700 border border-slate-200 hover:border-blue-300 text-xs sm:text-sm font-bold transition-colors"
            >
              <PhoneCall size={15} className="text-blue-600" />
              <span>Call {REPAIR_DESK.displayNumber}</span>
            </a>
          </div>
        </div>

        {/* Right Large Modular Animated SVG Panel */}
        <div className="lg:col-span-5 p-4 sm:p-6 lg:p-7 bg-slate-50/70 border-t lg:border-t-0 lg:border-l border-slate-200/75 flex items-center justify-center">
          <RepairStepVisual type={item.id} isActive={isFront} />
        </div>
      </div>
    </motion.article>
  );
}

export default function RepairJourney() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  // Scroll-linked progress drives all 4 stacked tiles smoothly forward AND in reverse
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.22,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next =
      latest < 0.31 ? 0 : latest < 0.57 ? 1 : latest < 0.83 ? 2 : 3;
    setActiveStep((prev) => (prev === next ? prev : next));
  });

  const scrollToStep = (targetIdx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: trackTop + scrollable * STEP_SCROLL_TARGETS[targetIdx],
      behavior: "smooth",
    });
  };

  const mainWhatsAppUrl = buildRepairWhatsAppUrl(REPAIR_DESK.defaultMessage);

  return (
    <section
      id="repair-journey"
      className="relative bg-slate-50/90 border-y border-slate-200/80 bg-tech-grid pt-24 sm:pt-28 pb-20 sm:pb-24"
    >
      {/* Top Editorial Header (Clears floating navbar cleanly) */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 mb-8 sm:mb-10">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200/80 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700 shadow-xs mb-4">
              <ShieldCheck size={14} />
              Zero-Guesswork Lab Protocol
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08]">
              Transparent Repair Journey,{" "}
              <span className="block sm:inline text-blue-600">
                Start to Finish.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Scroll through our 4-stage documented engineering workflow—with
              upfront pricing, genuine OEM spares, and direct technician support.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={mainWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp Repair Desk
            </a>

            <a
              href={REPAIR_DESK.telHref}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-blue-50 text-slate-900 border border-slate-300 hover:border-blue-400 text-sm font-bold shadow-xs transition-all hover:-translate-y-0.5"
            >
              <PhoneCall size={16} className="text-blue-600" />
              <span>{REPAIR_DESK.displayNumber}</span>
            </a>

            <Link
              href="/track-repair"
              className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-sm font-bold transition-all duration-300 shadow-md"
            >
              Track Repair
              <ArrowUpRight
                size={15}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Multi-Directional Sticky Card Stack Track */}
      <div ref={trackRef} className="relative h-[340vh]">
        <div className="sticky top-0 h-[100svh] min-h-[700px] flex flex-col justify-center pt-24 pb-8 overflow-hidden">
          <div className="max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-10 flex flex-col gap-5">
            {/* Step Progress & Quick-Jump Pills */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {DETAILED_REPAIR_STEPS.map((st, idx) => {
                  const isCurrent = idx === activeStep;
                  const isDone = idx < activeStep;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? "bg-blue-600 text-white border-blue-600 shadow-sm scale-[1.03]"
                          : isDone
                            ? "bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-400"
                            : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-slate-950"
                      }`}
                    >
                      <span>{st.step}</span>
                      <span className="hidden sm:inline">{st.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:flex items-center gap-3 w-56 shrink-0">
                <div className="flex-1 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <motion.div
                    style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500"
                  />
                </div>
                <span className="text-xs font-extrabold tabular-nums text-slate-700">
                  0{activeStep + 1} / 04
                </span>
              </div>
            </div>

            {/* Large Stacked Card Stage (Space reserved at top for stacked deck edges) */}
            <div className="relative w-full h-[610px] sm:h-[580px] lg:h-[520px] mt-8 sm:mt-10">
              {DETAILED_REPAIR_STEPS.map((item, idx) => (
                <StackedRepairCard
                  key={item.id}
                  item={item}
                  index={idx}
                  progress={smoothProgress}
                  isFront={idx === activeStep}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dedicated Repair Helpline Command Banner (094404 55087) */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[32px] bg-white border border-blue-200/80 p-6 sm:p-8 lg:p-9 shadow-[0_20px_54px_-22px_rgba(37,99,235,0.18)] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 mb-3">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Direct Senior Lab Helpline
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
              Need an Instant Repair Estimate? Talk Directly to Our Lab Desk.
            </h3>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              Send a photo of your broken screen, hinge, error message, or
              printer code on WhatsApp—or call{" "}
              <a
                href={REPAIR_DESK.telHref}
                className="font-extrabold text-blue-700 hover:underline"
              >
                {REPAIR_DESK.displayNumber}
              </a>{" "}
              directly ({REPAIR_DESK.hours}).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={mainWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm sm:text-base font-bold shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp {REPAIR_DESK.displayNumber}</span>
            </a>

            <a
              href={REPAIR_DESK.telHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-bold shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5"
            >
              <PhoneCall size={18} />
              <span>Call Now</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
