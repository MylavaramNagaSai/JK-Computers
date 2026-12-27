"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Gauge,
  HardDrive,
  Layers,
  MonitorPlay,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import {
  buildRepairWhatsAppUrl,
  REPAIR_DESK,
} from "@/data/repairJourneyData";
import {
  AnimatedFaqList,
  KineticTitle,
  PageScrollBar,
  RevealBlock,
  WhatsAppGlyph,
} from "@/components/common/SubPageMotion";

const PC_STUDIO_URL =
  "https://www.pcstudio.in/pc-build/?srsltid=AY6E963SrYUGWUI5F8V5BtBs8NsuurpL7nV_ne4zX6ZoM2we13LTSw2w";

export type CustomPcView = "overview" | "builder" | "gaming" | "workstation" | "components";

interface BuildPreset {
  id: string;
  category: "Gaming" | "Creator & 4K" | "AI & Coding" | "Office & CAD";
  name: string;
  tier: string;
  budgetRange: string;
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  cooling: string;
  highlight: string;
}

const BUILD_PRESETS: BuildPreset[] = [
  {
    id: "apex-gaming",
    category: "Gaming",
    name: "Apex 1440p / 4K RTX Rig",
    tier: "Flagship Gaming",
    budgetRange: "₹1,45,000 – ₹2,40,000",
    cpu: "AMD Ryzen 7 9800X3D / Intel Core Ultra 7",
    gpu: "NVIDIA GeForce RTX 4070 Super / 5070 Ti",
    ram: "32GB DDR5 6000MHz EXPO / XMP",
    storage: "2TB Gen4 NVMe SSD (7000 MB/s)",
    cooling: "360mm AIO Liquid + High-Airflow Mesh Case",
    highlight: "Zero-bottleneck high-FPS tuning & custom fan curves",
  },
  {
    id: "esports-pro",
    category: "Gaming",
    name: "Esports & AAA Sweet-Spot Build",
    tier: "Best Value",
    budgetRange: "₹78,000 – ₹1,15,000",
    cpu: "Intel Core i5 14th Gen / Ryzen 5 7600X",
    gpu: "NVIDIA GeForce RTX 4060 / 4060 Ti",
    ram: "16GB / 32GB DDR5 Dual-Channel",
    storage: "1TB Gen4 NVMe SSD",
    cooling: "Dual-Tower Air Cooler + 80+ Gold PSU",
    highlight: "Whisper-quiet thermals built for long gaming sessions",
  },
  {
    id: "studio-4k",
    category: "Creator & 4K",
    name: "4K Video & Blender Studio Rig",
    tier: "Creator Spec",
    budgetRange: "₹1,20,000 – ₹2,10,000",
    cpu: "Intel Core i7 / i9 or AMD Ryzen 9 9900X",
    gpu: "NVIDIA RTX 4070 / 4080 Studio Drivers",
    ram: "64GB DDR5 High-Bandwidth Memory",
    storage: "2TB Gen4 OS/Scratch + 4TB Archive Drive",
    cooling: "Low-Noise Workstation Chassis + 850W Gold PSU",
    highlight: "Smooth Premiere Pro, DaVinci Resolve & After Effects timelines",
  },
  {
    id: "ai-dev",
    category: "AI & Coding",
    name: "Local AI, Docker & Full-Stack Tower",
    tier: "Developer Pro",
    budgetRange: "₹95,000 – ₹1,85,000",
    cpu: "AMD Ryzen 9 / Intel Core Ultra 7 Multi-Core",
    gpu: "16GB+ VRAM NVIDIA RTX for CUDA & LLMs",
    ram: "64GB DDR5 ECC-Ready / High-Speed Kit",
    storage: "2TB Gen4 NVMe + Dual-Boot Linux/Windows",
    cooling: "Sustained 24/7 Thermal-Validated Cooling",
    highlight: "Fast builds, VMs, containers & local CUDA acceleration",
  },
  {
    id: "cad-office",
    category: "Office & CAD",
    name: "Silent AutoCAD, Tally & Office Workstation",
    tier: "Business Favorite",
    budgetRange: "₹42,000 – ₹68,000",
    cpu: "Intel Core i5 / AMD Ryzen 5 (6-Core+)",
    gpu: "Integrated UHD / Quadro / RTX Entry GPU",
    ram: "16GB DDR4 / DDR5 Dual-Channel",
    storage: "512GB / 1TB NVMe SSD",
    cooling: "Compact Dust-Filtered Cabinet + Reliable PSU",
    highlight: "3-Year component warranty with GST business invoicing",
  },
];

const BUILD_STEPS = [
  {
    num: "01",
    icon: ExternalLink,
    title: "Configure on PC Studio",
    desc: "Use our partner PC Studio builder tool to match your preferred CPU, motherboard, RTX GPU, DDR5 RAM, SSD, and cabinet.",
  },
  {
    num: "02",
    icon: Download,
    title: "Download Config PDF",
    desc: "Once your part list is ready, click Download / Export PDF on the configurator to save your complete specification sheet.",
  },
  {
    num: "03",
    icon: WhatsAppGlyph,
    title: "Send PDF on WhatsApp",
    desc: "Forward the PDF to JK Computers (094404 55087). We reply with our best Nellore in-store price, sealed-box stock, and assembly schedule.",
  },
];

const CUSTOM_PC_FAQS = [
  {
    q: "Why do I download the PDF from PC Studio and send it to JK Computers?",
    a: "PC Studio gives you an effortless part-picker interface. Sending that PDF to our Nellore desk lets us verify compatibility, beat or match market pricing locally, source 100% sealed-box components, assemble it live in front of you, and back it with local warranty support.",
  },
  {
    q: "Can I watch my custom PC being unboxed and assembled?",
    a: "Yes. Every component is unboxed sealed at our Trunk Road Main Showroom, assembled with clean cable routing, BIOS-updated, XMP/EXPO-tuned, and thermally stress-tested before handover.",
  },
  {
    q: "Do you provide GST invoices and 0% EMI on Custom PCs?",
    a: "Yes. Full GST tax invoices (with serial numbers for every part) and flexible EMI finance options are available directly at our showroom.",
  },
];

function AnimatedPcBlueprintVisual({ onOpenBuilder }: { onOpenBuilder: () => void }) {
  return (
    <div className="relative rounded-[34px] bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_28px_72px_-28px_rgba(15,23,42,0.18)] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-extrabold uppercase tracking-wider text-blue-700">
            <Cpu size={13} /> Precision Rig Architecture
          </span>
          <span className="text-xs font-extrabold text-emerald-600 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Boxed Stock Ready
          </span>
        </div>

        {/* Modular Animated SVG Motherboard & Airflow Schematic */}
        <div className="rounded-2xl bg-gradient-to-br from-slate-50 via-blue-50/45 to-white border border-slate-200/80 p-4 mb-5">
          <svg
            viewBox="0 0 320 200"
            className="w-full h-auto"
            fill="none"
            aria-hidden="true"
          >
            {/* Chassis Frame */}
            <rect
              x="16"
              y="14"
              width="288"
              height="172"
              rx="18"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            {/* Airflow Pulses Left to Right */}
            {[46, 100, 154].map((yPos, i) => (
              <motion.path
                key={yPos}
                d={`M26 ${yPos} H294`}
                stroke="#38bdf8"
                strokeWidth="1.5"
                strokeDasharray="10 14"
                opacity="0.55"
                animate={{ strokeDashoffset: [48, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.3,
                }}
              />
            ))}

            {/* CPU Socket */}
            <motion.g
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "110px 72px" }}
            >
              <rect
                x="78"
                y="40"
                width="64"
                height="64"
                rx="12"
                fill="#eff6ff"
                stroke="#2563eb"
                strokeWidth="2.2"
              />
              <text
                x="110"
                y="68"
                textAnchor="middle"
                fill="#1d4ed8"
                fontSize="10"
                fontWeight="900"
              >
                CPU
              </text>
              <text
                x="110"
                y="82"
                textAnchor="middle"
                fill="#64748b"
                fontSize="7.5"
                fontWeight="800"
              >
                INTEL / RYZEN
              </text>
            </motion.g>

            {/* DDR5 RAM Sticks */}
            {[162, 178, 194, 210].map((xPos, i) => (
              <motion.rect
                key={xPos}
                x={xPos}
                y="38"
                width="10"
                height="66"
                rx="3"
                fill="#dbeafe"
                stroke="#3b82f6"
                strokeWidth="1.4"
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.18,
                }}
              />
            ))}

            {/* RTX GPU Bar */}
            <rect
              x="66"
              y="122"
              width="174"
              height="44"
              rx="10"
              fill="#0f172a"
            />
            <text
              x="126"
              y="141"
              fill="#38bdf8"
              fontSize="9"
              fontWeight="900"
              letterSpacing="1.4"
            >
              GEFORCE RTX GPU
            </text>
            <text
              x="126"
              y="154"
              fill="#cbd5e1"
              fontSize="7.5"
              fontWeight="700"
            >
              THERMAL &amp; BENCHMARK TESTED
            </text>
            {/* Spinning GPU Fan */}
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "92px 144px" }}
            >
              <circle cx="92" cy="144" r="13" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="92" cy="144" r="4" fill="#38bdf8" />
            </motion.g>

            {/* Front Intake Fans */}
            {[56, 100, 144].map((yPos) => (
              <motion.circle
                key={yPos}
                cx="274"
                cy={yPos}
                r="14"
                stroke="#2563eb"
                strokeWidth="2"
                strokeDasharray="7 5"
                animate={{ rotate: -360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: `274px ${yPos}px` }}
              />
            ))}
          </svg>
        </div>

        <button
          type="button"
          onClick={onOpenBuilder}
          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-bold shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <Wrench size={17} />
          <span>Open Live PC Part Configurator</span>
          <ExternalLink size={15} />
        </button>
        <p className="text-[11px] font-semibold text-slate-500 text-center mt-2.5">
          Configure parts → Download PDF → Send on WhatsApp ({REPAIR_DESK.displayNumber})
        </p>
      </div>
    </div>
  );
}

export default function CustomPcClient({
  initialView,
}: {
  initialView: CustomPcView;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    if (initialView === "gaming") return "Gaming";
    if (initialView === "workstation") return "Creator & 4K";
    return "All";
  });
  const [redirectModalOpen, setRedirectModalOpen] = useState(
    initialView === "builder"
  );

  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 500], [0, 120]);

  useEffect(() => {
    if (!redirectModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRedirectModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [redirectModalOpen]);

  const categories = ["All", "Gaming", "Creator & 4K", "AI & Coding", "Office & CAD"];
  const visiblePresets =
    selectedCategory === "All"
      ? BUILD_PRESETS
      : BUILD_PRESETS.filter((b) => b.category === selectedCategory);

  const pdfWhatsAppUrl = buildRepairWhatsAppUrl(
    "Hi JK Computers (094404 55087), I configured my Custom PC on PC Studio and downloaded the configuration PDF. I am attaching it here for your best Nellore in-store price & assembly!"
  );

  return (
    <main className="bg-white min-h-screen overflow-x-clip">
      <PageScrollBar />

      {/* HERO SECTION */}
      <section className="relative pt-28 sm:pt-34 pb-16 sm:pb-22 bg-gradient-to-b from-[#f8fafc] via-white to-white border-b border-slate-200/80 overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={{ y: orbY }}
          className="pointer-events-none absolute -top-20 right-[-8%] w-[36rem] h-[36rem] rounded-full bg-indigo-100/70 blur-[110px]"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <motion.nav
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-6"
          >
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="text-blue-600">Custom PCs &amp; Build Studio</span>
          </motion.nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-extrabold uppercase tracking-[0.16em] text-indigo-700 mb-5"
              >
                <MonitorPlay size={14} />
                Intel • AMD Ryzen • NVIDIA RTX • MSI
              </motion.span>

              <KineticTitle
                text="Custom PCs Engineered"
                accent="For Your Exact Workload."
              />

              <motion.p
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed mt-5 max-w-2xl"
              >
                Build your dream spec online using our interactive PC
                configurator partner, download your configuration PDF, and send
                it to us on WhatsApp—we assemble it live in Nellore with 100%
                sealed-box parts and thermal validation.
              </motion.p>

              {/* Primary CTA Row (Triggers Third-Party Popup) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34 }}
                className="flex flex-wrap items-center gap-3 mt-8"
              >
                <button
                  type="button"
                  onClick={() => setRedirectModalOpen(true)}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-bold shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <Wrench size={17} />
                  <span>Build Your PC (Configurator)</span>
                  <ExternalLink size={15} />
                </button>

                <a
                  href={pdfWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-md transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>Send Config PDF on WhatsApp</span>
                </a>
              </motion.div>

              {/* Key Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-slate-200/80 max-w-2xl">
                {[
                  { value: "100% Sealed", label: "Boxed Authentic Components" },
                  { value: "3-Yr Warranty", label: "Official Manufacturer Billing" },
                  { value: "Live Stress Test", label: "BIOS, XMP & Thermal Tuned" },
                ].map((st, idx) => (
                  <motion.div
                    key={st.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.4 + idx * 0.08 }}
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

            <motion.div
              initial={{ opacity: 0, x: 42, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] as const }}
              className="lg:col-span-5"
            >
              <AnimatedPcBlueprintVisual
                onOpenBuilder={() => setRedirectModalOpen(true)}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3-STEP CONFIGURE -> DOWNLOAD PDF -> SEND ON WHATSAPP FLOW */}
      <section className="py-18 sm:py-22 bg-[#f8fafc] border-b border-slate-200/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
                Simple 3-Step Build Process
              </p>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Configure Online, Build Locally With JK Computers
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setRedirectModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
            >
              <span>Launch PC Studio Builder</span>
              <ArrowUpRight size={15} />
            </button>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUILD_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <RevealBlock
                  key={step.num}
                  direction={idx === 0 ? "left" : idx === 2 ? "right" : "up"}
                  delay={idx * 0.08}
                >
                  <div className="h-full rounded-[30px] bg-white border border-slate-200/90 hover:border-blue-300 p-7 shadow-xs hover:shadow-xl transition-all">
                    <div className="flex items-center justify-between mb-5">
                      <span className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-300">
                        STEP {step.num}
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-slate-950 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* FILTERABLE CURATED BUILD PRESETS */}
      <section className="py-18 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-1">
                Curated Starting Blueprints
              </p>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Popular Builds Across Nellore
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {visiblePresets.map((build, idx) => (
                <motion.article
                  key={build.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.42, delay: (idx % 3) * 0.05 }}
                  className="group rounded-[30px] bg-[#f8fafc] hover:bg-white border border-slate-200/90 hover:border-blue-400 p-7 shadow-xs hover:shadow-[0_24px_60px_-24px_rgba(37,99,235,0.2)] hover:-translate-y-1.5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-[11px] font-extrabold text-blue-700">
                        {build.tier}
                      </span>
                      <span className="text-xs font-extrabold text-slate-500">
                        {build.budgetRange}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight mb-2">
                      {build.name}
                    </h3>
                    <p className="text-xs font-bold text-emerald-700 mb-5 flex items-center gap-1.5">
                      <Sparkles size={13} />
                      {build.highlight}
                    </p>

                    <div className="space-y-2.5 rounded-2xl bg-white border border-slate-200/80 p-4 mb-6 text-xs font-semibold text-slate-800">
                      <p className="flex items-start gap-2">
                        <Cpu size={14} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>{build.cpu}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Gauge size={14} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>{build.gpu}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Layers size={14} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>{build.ram}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <HardDrive size={14} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>{build.storage}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <ShieldCheck size={14} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>{build.cooling}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <a
                      href={buildRepairWhatsAppUrl(
                        `Hi JK Computers (094404 55087), please share today's exact quote for the "${build.name}" (${build.budgetRange}) custom PC build.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-all"
                    >
                      <span className="inline-flex items-center gap-2">
                        <WhatsAppGlyph className="w-4 h-4" />
                        Get Exact Nellore Quote
                      </span>
                      <ArrowUpRight size={15} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setRedirectModalOpen(true)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200 hover:border-blue-300 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>Customize Parts on PC Studio</span>
                      <ExternalLink size={12} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-18 sm:py-22 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="text-center mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
              Custom PC FAQs
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Questions About Custom Builds
            </h2>
          </RevealBlock>
          <AnimatedFaqList items={CUSTOM_PC_FAQS} />
        </div>
      </section>

      {/* THIRD-PARTY PC STUDIO REDIRECT POPUP MODAL */}
      <AnimatePresence>
        {redirectModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRedirectModalOpen(false)}
            className="fixed inset-0 z-[110] bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pc-builder-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[32px] bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl overflow-hidden"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setRedirectModalOpen(false)}
                aria-label="Close redirect notice"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={17} />
              </button>

              {/* Top Notice Badge */}
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider mb-4">
                <ExternalLink size={13} />
                Third-Party Configurator Notice
              </span>

              <h3
                id="pc-builder-modal-title"
                className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight mb-3"
              >
                You Will Be Redirected to a Third-Party Site
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                We are opening <strong>PC Studio&apos;s PC Build Configurator</strong>{" "}
                in a new tab so you can easily pick every component. Once you
                finish choosing your parts,{" "}
                <strong className="text-slate-950">
                  download your configuration PDF and send it to us on WhatsApp
                </strong>{" "}
                for our best local Nellore pricing, sealed-box stock, and
                in-store assembly.
              </p>

              {/* Clear 3-Point Checklist Inside Modal */}
              <div className="rounded-2xl bg-[#f8fafc] border border-slate-200/90 p-4 sm:p-5 space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800">
                    Select your CPU, Motherboard, GPU, RAM, SSD &amp; Cabinet on{" "}
                    <span className="text-blue-600 font-bold">pcstudio.in</span>
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 flex-wrap">
                    <FileText size={14} className="text-blue-600 shrink-0" />
                    <span>
                      Click <strong>Download / Save Configuration PDF</strong>
                    </span>
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800">
                    Send that PDF to our WhatsApp desk (
                    <strong>{REPAIR_DESK.displayNumber}</strong>) for an instant
                    local quote &amp; GST bill
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={PC_STUDIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setRedirectModalOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all"
                >
                  <span>Continue to PC Studio</span>
                  <ExternalLink size={15} />
                </a>

                <a
                  href={pdfWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-md transition-all"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>Send PDF on WhatsApp</span>
                </a>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  Need help picking parts?
                </span>
                <a
                  href={REPAIR_DESK.telHref}
                  className="inline-flex items-center gap-1 font-bold text-blue-600 hover:underline"
                >
                  <PhoneCall size={12} />
                  Call {REPAIR_DESK.displayNumber}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
