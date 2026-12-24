"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion } from "framer-motion";
import { TRUST_METRICS } from "@/data/siteData";

function AnimatedMetricValue({
  value,
  isActive,
  delay = 0,
}: {
  value: string;
  isActive: boolean;
  delay?: number;
}) {
  const [display, setDisplay] = useState(() => {
    if (value === "A–Z") return "A–A";
    const match = value.match(/^(\d+)(.*)$/);
    if (match) return `0${match[2]}`;
    return value;
  });

  useEffect(() => {
    if (value === "A–Z") {
      if (!isActive) {
        setDisplay("A–A");
        return;
      }
      const controls = animate(0, 25, {
        duration: 1.25,
        delay,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          const code = 65 + Math.min(25, Math.max(0, Math.round(latest)));
          setDisplay(`A–${String.fromCharCode(code)}`);
        },
      });
      return () => controls.stop();
    }

    const match = value.match(/^(\d+)(.*)$/);
    if (match) {
      const target = parseInt(match[1], 10);
      const suffix = match[2] ?? "";

      if (target === 0) {
        setDisplay(value);
        return;
      }

      if (!isActive) {
        setDisplay(`0${suffix}`);
        return;
      }

      const controls = animate(0, target, {
        duration: 1.4,
        delay,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          setDisplay(`${Math.round(latest)}${suffix}`);
        },
      });
      return () => controls.stop();
    }

    setDisplay(value);
  }, [value, isActive, delay]);

  return <span className="tabular-nums">{display}</span>;
}

export default function TrustBanner() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const checkPosition = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Trigger right when the section reaches the top of the screen
      const reachedTop = rect.top <= vh * 0.28 && rect.bottom >= vh * 0.25;
      // Reset cleanly for both downward & reverse upward scroll replay
      const exited = rect.top > vh * 0.65 || rect.bottom < vh * 0.08;

      setIsActive((prev) => {
        if (reachedTop) return true;
        if (exited) return false;
        return prev;
      });
    };

    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition);
    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="JK Computers Key Milestones"
      className="relative bg-[#f8fafc] text-slate-950 rounded-t-[32px] sm:rounded-t-[44px] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-16 sm:pt-24 pb-16 sm:pb-20">
        {/* Clean Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.45, y: 12 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-3">
            Since 2001 • Nellore
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-tight">
            25+ years of trusted IT sales, genuine spares, and chip-level service.
          </h2>
        </motion.div>

        {/* Clean High-Contrast Numbers Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-10 gap-x-8 lg:gap-x-0 lg:divide-x divide-slate-200">
          {TRUST_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={
                isActive ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 16 }
              }
              transition={{
                duration: 0.6,
                delay: isActive ? idx * 0.07 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`${idx > 0 ? "lg:pl-8" : ""} ${
                idx < TRUST_METRICS.length - 1 ? "lg:pr-8" : ""
              } ${idx === TRUST_METRICS.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
            >
              <p
                className={`text-4xl sm:text-5xl font-bold tracking-tight leading-none ${
                  metric.accent ? "text-blue-600" : "text-slate-950"
                }`}
              >
                <AnimatedMetricValue
                  value={metric.value}
                  isActive={isActive}
                  delay={idx * 0.07}
                />
              </p>
              <p className="text-sm font-semibold text-slate-900 mt-3">
                {metric.label}
              </p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {metric.sublabel}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
