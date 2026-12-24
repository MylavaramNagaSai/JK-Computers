"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, animate, motion, useInView } from "framer-motion";
import {
  Award,
  CheckCircle2,
  MapPin,
  Quote,
  User,
  Users,
} from "lucide-react";
import {
  OWNER_PROFILE,
  TEAM_CATEGORIES,
  TEAM_MEMBERS,
  TEAM_STATS,
  type TeamCategory,
} from "@/data/teamData";

function AnimatedStatValue({
  value,
  isActive,
  delay = 0,
}: {
  value: string;
  isActive: boolean;
  delay?: number;
}) {
  const [display, setDisplay] = useState(() => {
    const match = value.match(/^(\d+)(.*)$/);
    return match ? `0${match[2]}` : value;
  });

  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const target = parseInt(match[1], 10);
    const suffix = match[2] ?? "";

    if (!isActive) {
      setDisplay(`0${suffix}`);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.35,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(`${Math.round(latest)}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [value, isActive, delay]);

  return <span className="tabular-nums">{display}</span>;
}

export default function TeamSection() {
  const [activeFilter, setActiveFilter] = useState<TeamCategory>("All");
  const statsRef = useRef<HTMLDivElement | null>(null);
  const statsInView = useInView(statsRef, { once: false, amount: 0.35 });

  const filteredMembers =
    activeFilter === "All"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((member) => member.branch === activeFilter);

  return (
    <section
      id="team"
      aria-label="Founder and Team at JK Computers Nellore"
      className="relative bg-white border-t border-slate-200/80 py-20 sm:py-28 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700 mb-4">
            <Users size={14} />
            Leadership &amp; People
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08]">
            The People Behind{" "}
            <span className="text-blue-600">25+ Years of Service.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Meet the founder and the dedicated showroom advisors, lab engineers,
            and field technicians serving Nellore across all 3 branches.
          </p>
        </motion.div>

        {/* 1. MAIN OWNER SPOTLIGHT */}
        <div className="rounded-[36px] bg-[#f8fafc] border border-slate-200/90 p-6 sm:p-8 lg:p-12 shadow-[0_20px_54px_-28px_rgba(15,23,42,0.12)] mb-16 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Owner Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, x: -36, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/5] w-full max-w-[420px] mx-auto rounded-[28px] overflow-hidden border-[5px] border-white shadow-[0_24px_60px_-22px_rgba(15,23,42,0.2)] ring-1 ring-slate-200 bg-gradient-to-br from-slate-100 via-blue-50/70 to-slate-200/80 flex flex-col items-center justify-center">
                {OWNER_PROFILE.photo ? (
                  <Image
                    src={OWNER_PROFILE.photo}
                    alt={`${OWNER_PROFILE.name} — ${OWNER_PROFILE.role}`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-8">
                    <div className="w-24 h-24 rounded-full bg-white border border-blue-200/80 shadow-sm flex items-center justify-center text-blue-600 mb-4">
                      <User size={40} strokeWidth={1.75} />
                    </div>
                    <span className="text-3xl font-black tracking-tight text-slate-900">
                      {OWNER_PROFILE.initials}
                    </span>
                    <span className="mt-2 px-3 py-1 rounded-full bg-white/90 border border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Founder Portrait Placeholder
                    </span>
                  </div>
                )}

                {/* Bottom Corner Experience Badge */}
                <div className="absolute bottom-4 left-4 right-4 z-10 rounded-2xl bg-white/92 backdrop-blur-md border border-white px-4 py-3 shadow-md flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
                      {OWNER_PROFILE.since}
                    </p>
                    <p className="text-sm font-black text-slate-950">
                      {OWNER_PROFILE.name}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Award size={18} />
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right: Owner Bio, Vision Quote & Highlights */}
            <motion.div
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
                {OWNER_PROFILE.role}
              </p>
              <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight mb-5">
                {OWNER_PROFILE.name}
              </h3>

              {/* Vision Quote */}
              <blockquote className="relative rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 mb-6 shadow-xs">
                <Quote
                  size={22}
                  className="text-blue-600/35 mb-2"
                  aria-hidden="true"
                />
                <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                  &ldquo;{OWNER_PROFILE.quote}&rdquo;
                </p>
              </blockquote>

              {/* Founder Bio */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {OWNER_PROFILE.bio}
              </p>

              {/* Leadership Highlights */}
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {OWNER_PROFILE.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl bg-white border border-slate-200/80 p-3.5 text-xs sm:text-[13px] font-bold text-slate-800 leading-snug"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-blue-600 shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* 2. BORDERLESS TEAM STRENGTH COUNT-UP STRIP */}
        <div
          ref={statsRef}
          className="py-10 sm:py-12 mb-14 sm:mb-16 border-y border-slate-200/80"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:gap-x-0 lg:divide-x divide-slate-200">
            {TEAM_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  statsInView ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 14 }
                }
                transition={{
                  duration: 0.6,
                  delay: statsInView ? idx * 0.08 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${idx > 0 ? "lg:pl-8" : ""} ${
                  idx < TEAM_STATS.length - 1 ? "lg:pr-8" : ""
                }`}
              >
                <p className="text-4xl sm:text-5xl font-bold tracking-tight leading-none text-slate-950">
                  <AnimatedStatValue
                    value={stat.value}
                    isActive={statsInView}
                    delay={idx * 0.08}
                  />
                </p>
                <p className="text-sm font-semibold text-slate-900 mt-3">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {stat.sublabel}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. FILTERABLE WORKERS DIRECTORY */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-1.5">
                Our Team Directory
              </p>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                Meet Our Engineers &amp; Store Specialists
              </h3>
            </div>

            {/* Branch / Role Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {TEAM_CATEGORIES.map((category) => {
                const isSelected = activeFilter === category;
                const count =
                  category === "All"
                    ? TEAM_MEMBERS.length
                    : TEAM_MEMBERS.filter((m) => m.branch === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-white hover:text-slate-950"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-[10px] font-extrabold tabular-nums ${
                        isSelected ? "text-sky-200" : "text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Staff Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredMembers.map((member, idx) => (
                <motion.article
                  key={member.id}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.48,
                    delay: (idx % 4) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group rounded-[26px] bg-white border border-slate-200/90 overflow-hidden shadow-[0_10px_30px_-18px_rgba(15,23,42,0.1)] hover:shadow-[0_20px_48px_-20px_rgba(37,99,235,0.18)] hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  {/* Staff Portrait / Clean Monogram Placeholder */}
                  <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-slate-100 via-blue-50/50 to-slate-100 border-b border-slate-200/70 overflow-hidden flex items-center justify-center">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={`${member.name} — ${member.role}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white border border-slate-200 group-hover:border-blue-300 shadow-xs flex items-center justify-center text-lg font-black text-blue-700 transition-colors">
                          {member.initials}
                        </div>
                        <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                          Photo Slot
                        </span>
                      </div>
                    )}

                    {/* Branch Pill */}
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-md border border-slate-200/80 text-[10px] font-extrabold uppercase tracking-wider text-slate-800 shadow-xs">
                      <MapPin size={10} className="text-blue-600" />
                      {member.branch}
                    </span>

                    {/* Experience Badge */}
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-blue-600/90 text-white text-[10px] font-bold shadow-xs">
                      {member.experience}
                    </span>
                  </div>

                  {/* Staff Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue-600 mb-1">
                        {member.role}
                      </p>
                      <h4 className="text-lg font-black text-slate-950 tracking-tight mb-2">
                        {member.name}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {member.specialty}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
