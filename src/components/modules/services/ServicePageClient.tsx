"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  BRAND_MATRIX,
  SERVICE_PAGES,
  type ServicePageConfig,
} from "@/data/subPagesData";
import {
  buildRepairWhatsAppUrl,
  REPAIR_DESK,
} from "@/data/repairJourneyData";
import {
  AnimatedFaqList,
  PageScrollBar,
  RevealBlock,
  SubPageHero,
  WhatsAppGlyph,
} from "@/components/common/SubPageMotion";
import { RepairStepVisual } from "@/components/modules/home/RepairVisuals";
import { BrandLogoSvg } from "@/components/common/BrandLogos";

function InteractiveBrandMatrix() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const categories = ["All", "Laptops", "Printers", "Components", "Networking"];

  const filtered = BRAND_MATRIX.filter((item) => {
    const matchesCat = category === "All" || item.category === category;
    const matchesQuery =
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.highlight.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section className="py-16 sm:py-22 bg-[#f8fafc] border-b border-slate-200/80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  category === cat
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-slate-950"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand, laptop, printer..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-slate-200 focus:border-blue-500 focus:outline-none text-sm font-medium text-slate-900 shadow-xs"
            />
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((brand, idx) => (
              <motion.article
                key={brand.name}
                layout
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.38, delay: (idx % 3) * 0.04 }}
                className="group rounded-[28px] bg-white border border-slate-200/90 hover:border-blue-300 p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
                    <div className="text-slate-800 group-hover:text-blue-700 transition-colors origin-left scale-75 -ml-2">
                      <BrandLogoSvg name={brand.name} />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-[11px] font-bold text-slate-600">
                      {brand.category}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {brand.highlight}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {brand.retail && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold">
                        <CheckCircle2 size={12} /> Genuine Retail
                      </span>
                    )}
                    {brand.oemSpares && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                        <CheckCircle2 size={12} /> OEM Spares
                      </span>
                    )}
                    {brand.chipLab && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold">
                        <CheckCircle2 size={12} /> Lab Service
                      </span>
                    )}
                  </div>
                </div>

                <a
                  href={buildRepairWhatsAppUrl(
                    `Hi JK Computers (094404 55087), I need support or parts for my ${brand.name} device.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-slate-50 hover:bg-emerald-600 text-slate-800 hover:text-white border border-slate-200 hover:border-emerald-600 text-xs font-bold transition-all"
                >
                  <span>Check {brand.name} Stock / Service</span>
                  <ArrowUpRight size={14} />
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function InteractiveUpgradeSimulator() {
  const [running, setRunning] = useState(false);
  const [runId, setRunId] = useState(0);

  const triggerTest = () => {
    setRunning(true);
    setRunId((n) => n + 1);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#f8fafc] border-b border-slate-200/80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <RevealBlock className="rounded-[34px] bg-white border border-slate-200/90 p-7 sm:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold uppercase tracking-wider mb-2">
                <Zap size={13} /> Live Speed Demo
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                Old Hard Drive vs. Gen4 NVMe SSD Boot Time
              </h2>
            </div>

            <button
              type="button"
              onClick={triggerTest}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md cursor-pointer transition-all hover:-translate-y-0.5 shrink-0"
            >
              {running ? <RotateCcw size={15} /> : <Play size={15} />}
              <span>{running ? "Replay Speed Race" : "Run Boot Speed Race"}</span>
            </button>
          </div>

          <div className="space-y-6" key={runId}>
            <div>
              <div className="flex items-center justify-between text-sm font-bold mb-2">
                <span className="text-blue-700">JK Computers Gen4 NVMe SSD Upgrade</span>
                <span className="text-emerald-600 tabular-nums">~7 Seconds Ready</span>
              </div>
              <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                <motion.div
                  initial={{ width: "4%" }}
                  animate={{ width: running ? "100%" : "22%" }}
                  transition={{ duration: running ? 1.1 : 0.4, ease: [0.16, 1, 0.3, 1] as const }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-bold mb-2">
                <span className="text-slate-600">Standard Mechanical HDD (5400 RPM)</span>
                <span className="text-slate-500 tabular-nums">~48 Seconds Slow Boot</span>
              </div>
              <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                <motion.div
                  initial={{ width: "4%" }}
                  animate={{ width: running ? "100%" : "12%" }}
                  transition={{ duration: running ? 5.2 : 0.4, ease: "linear" }}
                  className="h-full rounded-full bg-slate-400"
                />
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function InteractiveAmcTiers() {
  const tiers = [
    {
      name: "Small Office & Clinic",
      seats: "5 – 15 Systems",
      badge: "Popular",
      features: [
        "Quarterly preventive hardware & dust audit",
        "Same-day phone & on-site breakdown support",
        "Printer, Wi-Fi & Tally desk priority care",
      ],
    },
    {
      name: "Enterprise & Hospital",
      seats: "16 – 60 Systems",
      badge: "Priority SLA",
      featured: true,
      features: [
        "4-hour priority on-site engineer dispatch",
        "Dedicated standby laptop/desktop buffer",
        "Monthly server, Omada Wi-Fi & CCTV health report",
      ],
    },
    {
      name: "Schools & Institutions",
      seats: "60+ Lab Systems",
      badge: "Campus Scale",
      features: [
        "Scheduled semester-start lab overhauls",
        "Bulk GST hardware, UPS & projector supply",
        "Consolidated annual or quarterly billing",
      ],
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#f8fafc] border-b border-slate-200/80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tiers.map((tier, idx) => (
            <RevealBlock
              key={tier.name}
              direction={idx === 0 ? "left" : idx === 2 ? "right" : "up"}
              delay={idx * 0.08}
            >
              <div
                className={`h-full rounded-[30px] p-7 sm:p-8 border flex flex-col justify-between transition-all hover:-translate-y-1 ${
                  tier.featured
                    ? "bg-white border-blue-400 shadow-[0_24px_60px_-24px_rgba(37,99,235,0.22)] ring-2 ring-blue-100"
                    : "bg-white border-slate-200/90 shadow-xs"
                }`}
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-extrabold uppercase tracking-wider mb-4">
                    {tier.badge}
                  </span>
                  <h3 className="text-2xl font-black text-slate-950 tracking-tight">
                    {tier.name}
                  </h3>
                  <p className="text-sm font-bold text-blue-600 mt-1 mb-5">
                    {tier.seats}
                  </p>
                  <ul className="space-y-3 mb-7">
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-blue-600 shrink-0 mt-0.5"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildRepairWhatsAppUrl(
                    `Hi JK Computers (094404 55087), I want an AMC quote for ${tier.name} (${tier.seats}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-bold transition-all ${
                    tier.featured
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md"
                      : "bg-slate-100 hover:bg-emerald-600 text-slate-900 hover:text-white"
                  }`}
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>Request {tier.name} Quote</span>
                </a>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicePageClient({
  service,
}: {
  service: ServicePageConfig;
}) {
  const otherServices = Object.values(SERVICE_PAGES).filter(
    (item) => item.slug !== service.slug
  );

  return (
    <main className="bg-white min-h-screen">
      <PageScrollBar />

      {/* Animated Light Editorial Hero with Modular SVG Visual */}
      <SubPageHero
        category={service.category}
        breadcrumb={service.breadcrumb}
        title={service.title}
        titleAccent={service.titleAccent}
        description={service.description}
        whatsappMessage={service.whatsappMessage}
        stats={service.stats}
        secondaryHref="/track-repair"
        secondaryLabel="Track Existing Repair"
        rightVisual={
          <div className="rounded-[34px] bg-white border border-slate-200/90 p-5 sm:p-6 shadow-[0_28px_70px_-28px_rgba(15,23,42,0.16)]">
            <RepairStepVisual type={service.visualType} isActive />
            <div className="mt-4 flex items-center justify-between px-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                <ShieldCheck size={15} className="text-blue-600" />
                ESD-Safe Nellore Lab Standard
              </span>
              <span className="text-xs font-bold text-emerald-600">
                {REPAIR_DESK.displayNumber}
              </span>
            </div>
          </div>
        }
      />

      {/* Page-Specific Interactive Animated Module */}
      {service.specialWidget === "brands-matrix" && <InteractiveBrandMatrix />}
      {service.specialWidget === "upgrade-simulator" && (
        <InteractiveUpgradeSimulator />
      )}
      {service.specialWidget === "amc-tiers" && <InteractiveAmcTiers />}

      {/* Staggered Service Offerings Grid */}
      <section className="py-18 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
              <Sparkles size={14} /> Detailed Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              {service.offeringsHeading}
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.offerings.map((item, idx) => (
              <RevealBlock
                key={item.title}
                direction={idx % 3 === 0 ? "left" : idx % 3 === 2 ? "right" : "up"}
                delay={(idx % 3) * 0.08}
              >
                <article className="group h-full rounded-[30px] bg-[#f8fafc] hover:bg-white border border-slate-200/90 hover:border-blue-300 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_56px_-22px_rgba(37,99,235,0.18)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-[11px] font-extrabold text-blue-700">
                        {item.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
                        <Clock size={12} className="text-blue-600" />
                        {item.turnaround}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-slate-950 tracking-tight mb-2.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {item.desc}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs font-semibold text-slate-800"
                        >
                          <CheckCircle2
                            size={14}
                            className="text-blue-600 shrink-0 mt-0.5"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildRepairWhatsAppUrl(
                      `Hi JK Computers (094404 55087), I want details/pricing for: ${item.title}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-white group-hover:bg-emerald-600 text-slate-900 group-hover:text-white border border-slate-200 group-hover:border-emerald-600 text-xs font-bold transition-all"
                  >
                    <span className="inline-flex items-center gap-2">
                      <WhatsAppGlyph className="w-3.5 h-3.5" />
                      Get Estimate on WhatsApp
                    </span>
                    <ArrowUpRight size={14} />
                  </a>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Animated Workflow Strip */}
      <section className="py-18 sm:py-22 bg-[#f8fafc] border-b border-slate-200/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="mb-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
              How It Works
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Simple, Transparent 4-Step Process
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step, idx) => (
              <RevealBlock key={step.step} delay={idx * 0.08}>
                <div className="h-full rounded-[26px] bg-white border border-slate-200/90 p-6 shadow-xs">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-blue-600 text-white text-sm font-black mb-4 shadow-sm">
                    {step.step}
                  </span>
                  <h3 className="text-lg font-black text-slate-950 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Explore Other Services */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <RevealBlock className="mb-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
                Common Questions
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                Quick Answers Before You Visit
              </h2>
            </RevealBlock>
            <AnimatedFaqList items={service.faqs} />
          </div>

          <div className="lg:col-span-5">
            <RevealBlock direction="right" className="rounded-[30px] bg-[#f8fafc] border border-slate-200/90 p-6 sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
                Explore More
              </p>
              <h3 className="text-xl font-black text-slate-950 mb-5">
                Other JK Computers Services
              </h3>
              <div className="space-y-2.5">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="group flex items-center justify-between px-4 py-3 rounded-2xl bg-white hover:bg-blue-600 border border-slate-200 hover:border-blue-600 text-sm font-bold text-slate-800 hover:text-white transition-all"
                  >
                    <span>{other.breadcrumb}</span>
                    <ArrowUpRight
                      size={15}
                      className="text-blue-600 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </main>
  );
}
