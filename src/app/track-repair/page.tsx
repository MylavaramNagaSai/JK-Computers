"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  FileSearch,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  buildRepairWhatsAppUrl,
  REPAIR_DESK,
} from "@/data/repairJourneyData";
import {
  PageScrollBar,
  RevealBlock,
  SubPageHero,
  WhatsAppGlyph,
} from "@/components/common/SubPageMotion";
import { RepairStepVisual } from "@/components/modules/home/RepairVisuals";

interface SampleTicket {
  id: string;
  device: string;
  branch: string;
  stageIndex: 0 | 1 | 2 | 3;
  stageId: "intake" | "diagnostics" | "execution" | "handover";
  statusLabel: string;
  eta: string;
  engineerNote: string;
}

const SAMPLE_TICKETS: Record<string, SampleTicket> = {
  "JK-2026-104": {
    id: "JK-2026-104",
    device: "Dell XPS 15 — Motherboard Power Rail & Thermal Care",
    branch: "Trunk Road Main Lab",
    stageIndex: 2,
    stageId: "execution",
    statusLabel: "In ESD-Safe Lab Execution",
    eta: "Estimated Ready: Today, 6:30 PM",
    engineerNote:
      "Shorted MOSFET isolated and replaced with genuine OEM component. Undergoing clean thermal paste repaste.",
  },
  "JK-2026-209": {
    id: "JK-2026-209",
    device: "Apple MacBook Air M2 — Original Display Replacement",
    branch: "Trunk Road Main Lab",
    stageIndex: 3,
    stageId: "handover",
    statusLabel: "72-Point QA Passed — Ready for Pickup",
    eta: "Ready Now at Counter",
    engineerNote:
      "OEM Retina assembly calibrated. True Tone, webcam, hinge torque, and battery passed full QA sign-off.",
  },
  "JK-2026-315": {
    id: "JK-2026-315",
    device: "Canon MegaTank G3010 — Printhead Flush & Roller Care",
    branch: "VRC Centre Branch",
    stageIndex: 1,
    stageId: "diagnostics",
    statusLabel: "Board & Nozzle Diagnostics",
    eta: "Estimate Ready Within 45 Mins",
    engineerNote:
      "Inspecting magenta air-lock in ink line and feed roller wear. Written quote will be shared on WhatsApp shortly.",
  },
};

const PIPELINE_STAGES = [
  { num: "01", label: "Job Card Logged" },
  { num: "02", label: "Diagnostics & Quote" },
  { num: "03", label: "Lab Execution" },
  { num: "04", label: "QA & Ready" },
];

export default function TrackRepairPage() {
  const [inputId, setInputId] = useState("JK-2026-104");
  const [searchedId, setSearchedId] = useState("JK-2026-104");

  const normalized = searchedId.trim().toUpperCase();
  const matchedTicket = SAMPLE_TICKETS[normalized] ?? null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputId.trim()) return;
    setSearchedId(inputId.trim().toUpperCase());
  };

  const liveWhatsAppCheckUrl = buildRepairWhatsAppUrl(
    `Hi JK Computers Repair Desk (${REPAIR_DESK.displayNumber}), please share the live lab status for my Job Card ID: ${
      normalized || "N/A"
    }`
  );

  return (
    <main className="bg-white min-h-screen">
      <PageScrollBar />

      <SubPageHero
        category="Repair Hub"
        breadcrumb="Online Repair Tracker"
        title="Track Your Device"
        titleAccent="Live From Our Lab."
        description="Enter your JK Computers Job Card ID to view stage progress or trigger an instant live technician update directly on WhatsApp."
        whatsappMessage="Hi JK Computers (094404 55087), I want to check the status of my repair job card."
        stats={[
          { value: "4 Stages", label: "Documented Lab Transparency" },
          { value: "WhatsApp", label: "Live Photo & Status Updates" },
          { value: "094404 55087", label: "Direct Senior Lab Helpline" },
        ]}
        secondaryHref="/services/laptop-repair"
        secondaryLabel="Explore Repair Lab"
      />

      {/* Interactive Tracker Console */}
      <section className="py-16 sm:py-24 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Search Input Card */}
          <RevealBlock className="rounded-[32px] bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.14)] mb-8">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <FileSearch
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600"
                />
                <input
                  type="text"
                  value={inputId}
                  onChange={(e) => setInputId(e.target.value)}
                  placeholder="Enter Job Card ID (e.g. JK-2026-104)"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none text-sm sm:text-base font-bold text-slate-950 uppercase tracking-wider"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md transition-all cursor-pointer shrink-0"
              >
                <Search size={16} />
                <span>Check Status</span>
              </button>
            </form>

            {/* Clickable Sample Tickets */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 mr-1">
                Try live demo IDs:
              </span>
              {Object.keys(SAMPLE_TICKETS).map((sampleId) => (
                <button
                  key={sampleId}
                  type="button"
                  onClick={() => {
                    setInputId(sampleId);
                    setSearchedId(sampleId);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                    normalized === sampleId
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300"
                  }`}
                >
                  {sampleId}
                </button>
              ))}
            </div>
          </RevealBlock>

          {/* Animated Result Stage */}
          <AnimatePresence mode="wait">
            {matchedTicket ? (
              <motion.div
                key={matchedTicket.id}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
                className="rounded-[34px] bg-white border border-slate-200/90 p-6 sm:p-10 shadow-[0_28px_70px_-30px_rgba(15,23,42,0.16)]"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 mb-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-extrabold tracking-wider">
                        {matchedTicket.id}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        {matchedTicket.statusLabel}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                      {matchedTicket.device}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 flex flex-wrap items-center gap-4">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} className="text-blue-600" />
                        {matchedTicket.branch}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} className="text-blue-600" />
                        {matchedTicket.eta}
                      </span>
                    </p>
                  </div>

                  <a
                    href={liveWhatsAppCheckUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-md transition-all shrink-0"
                  >
                    <WhatsAppGlyph className="w-4 h-4" />
                    <span>Message Lab About {matchedTicket.id}</span>
                  </a>
                </div>

                {/* Animated 4-Stage Pipeline Bar */}
                <div className="mb-8">
                  <div className="relative h-2 rounded-full bg-slate-100 overflow-hidden mb-5">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{
                        width: `${((matchedTicket.stageIndex + 1) / 4) * 100}%`,
                      }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {PIPELINE_STAGES.map((st, idx) => {
                      const done = idx <= matchedTicket.stageIndex;
                      const current = idx === matchedTicket.stageIndex;
                      return (
                        <div
                          key={st.num}
                          className={`rounded-2xl p-3.5 border transition-all ${
                            current
                              ? "bg-blue-50 border-blue-300 shadow-xs"
                              : done
                                ? "bg-emerald-50/60 border-emerald-200/80"
                                : "bg-slate-50 border-slate-200/70 opacity-60"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] font-extrabold text-slate-500">
                              STEP {st.num}
                            </span>
                            {done && (
                              <CheckCircle2
                                size={15}
                                className={
                                  current ? "text-blue-600" : "text-emerald-600"
                                }
                              />
                            )}
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-slate-900">
                            {st.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Engineer Note + Live Modular SVG Visual */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-6 rounded-2xl bg-slate-50 border border-slate-200/80 p-5 sm:p-6">
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600 mb-2 flex items-center gap-1.5">
                      <ShieldCheck size={14} /> Latest Lab Engineer Note
                    </p>
                    <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                      {matchedTicket.engineerNote}
                    </p>
                    <p className="text-xs text-slate-500 mt-4">
                      Demo preview ticket. For real-time status on your physical
                      receipt ID, tap WhatsApp or call {REPAIR_DESK.displayNumber}.
                    </p>
                  </div>

                  <div className="lg:col-span-6">
                    <RepairStepVisual type={matchedTicket.stageId} isActive />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="custom-lookup"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="rounded-[34px] bg-white border border-blue-200/90 p-8 sm:p-10 text-center shadow-sm"
              >
                <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold uppercase tracking-wider mb-3">
                  Job Card: {normalized}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mb-3">
                  Get Instant Live Status From Our Lab Desk
                </h2>
                <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-7">
                  Because our lab logs updates directly on our internal Nellore
                  counter system, tap below to send your Job Card ID{" "}
                  <strong>{normalized}</strong> straight to our senior technician
                  on WhatsApp for an immediate photo &amp; ETA reply.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={liveWhatsAppCheckUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
                  >
                    <WhatsAppGlyph className="w-4 h-4" />
                    <span>Fetch Live Status for {normalized}</span>
                  </a>
                  <a
                    href={REPAIR_DESK.telHref}
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md transition-all"
                  >
                    <PhoneCall size={16} />
                    <span>Call {REPAIR_DESK.displayNumber}</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
