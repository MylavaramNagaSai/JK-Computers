"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgePercent,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Expand,
  Globe,
  HardDrive,
  Laptop,
  MapPin,
  Monitor,
  Navigation,
  Pause,
  Phone,
  PhoneCall,
  Play,
  Repeat,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  DELL_GALLERY,
  DELL_LINEUP,
  DELL_STORE_DETAILS,
} from "@/data/dellStoreData";
import {
  buildDellWhatsAppUrl,
  DELL_ACCESSORIES,
  DELL_FAQS,
  DELL_OFFERS,
  DELL_SYSTEMS,
  DELL_TABS,
  type DellSectionKey,
} from "@/data/dellPagesData";
import {
  AnimatedFaqList,
  KineticTitle,
  PageScrollBar,
  RevealBlock,
  WhatsAppGlyph,
} from "@/components/common/SubPageMotion";

function DellVideoWindow() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isReversing, setIsReversing] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setIsReversing(v.currentTime >= v.duration / 2);
  };

  return (
    <div className="relative w-full h-full min-h-[480px] sm:min-h-[560px] rounded-[34px] overflow-hidden border-[5px] border-white shadow-[0_28px_72px_-22px_rgba(15,23,42,0.28)] ring-1 ring-slate-200 bg-slate-900">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={DELL_STORE_DETAILS.tourPosterSrc}
        onTimeUpdate={onTimeUpdate}
        className="absolute inset-0 w-full h-full object-cover transform-gpu"
      >
        <source src={DELL_STORE_DETAILS.tourVideoSrc} type="video/mp4" />
      </video>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
      />

      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs font-bold text-white">
          <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
          {isReversing ? "← Rewinding Tour" : "Touring Store →"}
        </span>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/92 text-[11px] font-extrabold text-blue-700 shadow-xs">
            <Repeat size={12} />
            Ping-Pong Loop
          </span>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause Dell tour" : "Play Dell tour"}
            className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </div>
      </div>

      <div className="absolute inset-x-5 bottom-5 z-10 text-white">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
          Madras Bus Stand • Nellore
        </p>
        <p className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
          Dell Exclusive Live Walkthrough
        </p>
      </div>
    </div>
  );
}

function InteractiveEmiEstimator() {
  const [price, setPrice] = useState(75000);
  const [months, setMonths] = useState<3 | 6 | 9 | 12>(9);
  const [hasExchange, setHasExchange] = useState(true);
  const [isGstBusiness, setIsGstBusiness] = useState(false);

  const exchangeCredit = hasExchange ? 14000 : 0;
  const effectivePrincipal = Math.max(20000, price - exchangeCredit);
  const monthlyEmi = Math.round(effectivePrincipal / months);
  const gstCreditEstimate = isGstBusiness ? Math.round((effectivePrincipal * 18) / 118) : 0;

  const waUrl = buildDellWhatsAppUrl(
    `Hi Dell Exclusive Store Nellore, I want to check 0% EMI & in-store offers for a ~₹${price.toLocaleString(
      "en-IN"
    )} Dell laptop (${months} months EMI${hasExchange ? " + old laptop exchange" : ""}${
      isGstBusiness ? " + GST invoice" : ""
    }).`
  );

  return (
    <RevealBlock className="rounded-[34px] bg-white border border-blue-200/80 p-7 sm:p-10 shadow-[0_24px_60px_-26px_rgba(37,99,235,0.18)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold uppercase tracking-wider mb-2">
              <BadgePercent size={14} /> Live In-Store Savings Estimator
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Plan Your 0% EMI &amp; Exchange Value
            </h2>
          </div>

          {/* Budget Slider */}
          <div>
            <div className="flex items-center justify-between text-sm font-bold mb-2">
              <span className="text-slate-600">Target Dell System Price</span>
              <span className="text-xl font-black text-blue-600 tabular-nums">
                ₹{price.toLocaleString("en-IN")}
              </span>
            </div>
            <input
              type="range"
              min={35000}
              max={220000}
              step={5000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-1 tabular-nums">
              <span>₹35,000</span>
              <span>₹1,25,000</span>
              <span>₹2,20,000</span>
            </div>
          </div>

          {/* Tenure Selector */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
              Select 0% EMI Tenure
            </p>
            <div className="flex flex-wrap gap-2">
              {([3, 6, 9, 12] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                    months === m
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300"
                  }`}
                >
                  {m} Months
                </button>
              ))}
            </div>
          </div>

          {/* Toggle Perks */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setHasExchange((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
                hasExchange
                  ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                  : "bg-slate-50 text-slate-600 border-slate-200"
              }`}
            >
              <CheckCircle2
                size={15}
                className={hasExchange ? "text-emerald-600" : "text-slate-400"}
              />
              <span>Include Sample Exchange (-₹14,000)</span>
            </button>

            <button
              type="button"
              onClick={() => setIsGstBusiness((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
                isGstBusiness
                  ? "bg-blue-50 text-blue-800 border-blue-300"
                  : "bg-slate-50 text-slate-600 border-slate-200"
              }`}
            >
              <CheckCircle2
                size={15}
                className={isGstBusiness ? "text-blue-600" : "text-slate-400"}
              />
              <span>Business GST Input Credit (18%)</span>
            </button>
          </div>
        </div>

        {/* Animated Result Summary */}
        <div className="lg:col-span-5 rounded-[28px] bg-[#f8fafc] border border-slate-200/90 p-6 sm:p-7 space-y-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">
              Estimated 0% Monthly EMI
            </p>
            <motion.p
              key={`${monthlyEmi}-${months}`}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="text-4xl sm:text-5xl font-black text-slate-950 tracking-tight mt-1 tabular-nums"
            >
              ₹{monthlyEmi.toLocaleString("en-IN")}
              <span className="text-base font-bold text-slate-400">/mo</span>
            </motion.p>
            <p className="text-xs text-slate-500 mt-1">
              For {months} months • Effective total ₹
              {effectivePrincipal.toLocaleString("en-IN")}
            </p>
          </div>

          {isGstBusiness && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="rounded-2xl bg-blue-50 border border-blue-200/80 p-3.5 text-xs font-bold text-blue-800"
            >
              Estimated 18% GST Input Tax Credit: ~₹
              {gstCreditEstimate.toLocaleString("en-IN")}
            </motion.div>
          )}

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
          >
            <WhatsAppGlyph className="w-4 h-4" />
            <span>Lock This In-Store Offer on WhatsApp</span>
          </a>
        </div>
      </div>
    </RevealBlock>
  );
}

function InteractiveOutletGallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((p) => (p === null ? null : (p + 1) % DELL_GALLERY.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((p) =>
          p === null ? null : (p - 1 + DELL_GALLERY.length) % DELL_GALLERY.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {DELL_GALLERY.map((photo, idx) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.48, delay: (idx % 5) * 0.05 }}
            className="group relative aspect-[4/3] rounded-[24px] overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xs hover:shadow-xl hover:border-blue-400 transition-all cursor-pointer text-left"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
              className="object-cover transition-transform duration-700 group-hover:scale-108"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 to-transparent" />
            <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
              <Expand size={14} />
            </span>
            <div className="absolute inset-x-3 bottom-2.5 text-white">
              <p className="text-[10px] font-bold text-sky-300">{photo.id} / 10</p>
              <p className="text-xs font-bold leading-snug line-clamp-1">
                {photo.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="relative aspect-[16/10] w-full rounded-[28px] overflow-hidden border border-white/15 bg-black shadow-2xl">
                <Image
                  src={DELL_GALLERY[lightboxIdx].src}
                  alt={DELL_GALLERY[lightboxIdx].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-slate-950 hover:bg-blue-600 hover:text-white flex items-center justify-center shadow-lg cursor-pointer"
              >
                <X size={18} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + DELL_GALLERY.length) % DELL_GALLERY.length
                  )
                }
                aria-label="Previous showroom photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-950 flex items-center justify-center shadow-lg cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % DELL_GALLERY.length)
                }
                aria-label="Next showroom photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-950 flex items-center justify-center shadow-lg cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>

              <div className="mt-4 flex items-center justify-between text-white px-2">
                <p className="text-sm font-bold">
                  {DELL_GALLERY[lightboxIdx].caption}
                </p>
                <p className="text-xs font-bold text-slate-400 tabular-nums">
                  {lightboxIdx + 1} / {DELL_GALLERY.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function DellExclusiveClient({
  activeSection,
}: {
  activeSection: DellSectionKey;
}) {
  const [laptopFilter, setLaptopFilter] = useState<string>("All");
  const [accFilter, setAccFilter] = useState<string>("All");

  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 500], [0, 110]);

  const tabMeta =
    DELL_TABS.find((t) => t.key === activeSection) ?? DELL_TABS[0];

  const mainDellWa = buildDellWhatsAppUrl(
    `Hi Dell Exclusive Store (JK Computers Nellore), I am browsing ${tabMeta.label} and want to check latest stock & offers.`
  );

  const laptopCategories = [
    "All",
    "Creator",
    "Gaming",
    "Business",
    "Student & Office",
    "Desktops",
  ];
  const filteredLaptops =
    laptopFilter === "All"
      ? DELL_SYSTEMS
      : DELL_SYSTEMS.filter((m) => m.category === laptopFilter);

  const accCategories = [
    "All",
    "Monitors",
    "Power & Docks",
    "Gaming Gear",
    "Bags & Audio",
  ];
  const filteredAcc =
    accFilter === "All"
      ? DELL_ACCESSORIES
      : DELL_ACCESSORIES.filter((a) => a.category === accFilter);

  return (
    <main className="bg-white min-h-screen overflow-x-clip">
      <PageScrollBar />

      {/* ANIMATED LIGHT HERO + 5-TAB DELL SUITE NAVIGATION */}
      <section className="relative pt-28 sm:pt-34 pb-14 sm:pb-18 bg-gradient-to-b from-[#f8fafc] via-white to-white border-b border-slate-200/80 overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={{ y: orbY }}
          className="pointer-events-none absolute -top-24 right-[-8%] w-[36rem] h-[36rem] rounded-full bg-blue-100/75 blur-[110px]"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-6"
          >
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-slate-400" />
            <Link
              href="/dell-exclusive"
              className="hover:text-blue-600 transition-colors"
            >
              Dell Exclusive
            </Link>
            {activeSection !== "showcase" && (
              <>
                <ChevronRight size={13} className="text-slate-400" />
                <span className="text-blue-600">{tabMeta.label}</span>
              </>
            )}
          </motion.nav>

          {/* Animated 5-Tab Sub-Navigation Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8">
            {DELL_TABS.map((tab) => {
              const isActive = tab.key === activeSection;
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  className={`relative shrink-0 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-colors ${
                    isActive
                      ? "text-white border-blue-600"
                      : "bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:text-slate-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dellActiveTab"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-blue-600 shadow-md -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700 mb-5"
              >
                <Laptop size={14} />
                {tabMeta.eyebrow}
              </motion.span>

              <KineticTitle text={tabMeta.title} accent={tabMeta.titleAccent} />

              <motion.p
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed mt-5 max-w-2xl"
              >
                {tabMeta.description}
              </motion.p>

              {/* Direct Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34 }}
                className="flex flex-wrap items-center gap-3 mt-8"
              >
                <a
                  href={mainDellWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>WhatsApp Dell Store</span>
                </a>

                <a
                  href={DELL_STORE_DETAILS.officialWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md transition-all hover:-translate-y-0.5"
                >
                  <Globe size={15} />
                  <span>Official Dell India</span>
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>

                <a
                  href={DELL_STORE_DETAILS.mobileHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-blue-50 text-slate-900 border border-slate-300 hover:border-blue-400 text-sm font-bold transition-all"
                >
                  <PhoneCall size={15} className="text-blue-600" />
                  <span>{DELL_STORE_DETAILS.mobileDisplay}</span>
                </a>
              </motion.div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-slate-200/80 max-w-2xl">
                {tabMeta.stats.map((st, idx) => (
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

            {/* Right Hero Showcase Card (Shop Front Photo) */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] as const }}
              className="lg:col-span-5"
            >
              <div className="group relative aspect-[4/3] rounded-[34px] overflow-hidden border-[5px] border-white shadow-[0_28px_72px_-24px_rgba(15,23,42,0.22)] ring-1 ring-slate-200 bg-slate-100">
                <Image
                  src={DELL_STORE_DETAILS.shopFrontImage}
                  alt="Dell Exclusive Store Nellore storefront"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/75 to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/92 backdrop-blur-md text-xs font-extrabold text-slate-900 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                  Madras Bus Stand, Nellore
                </div>
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-sm font-black">{DELL_STORE_DETAILS.storeName}</p>
                    <p className="text-xs text-white/85">{DELL_STORE_DETAILS.hours}</p>
                  </div>
                  <a
                    href={DELL_STORE_DETAILS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-slate-950 hover:bg-blue-600 hover:text-white text-xs font-bold transition-colors"
                  >
                    <Navigation size={12} />
                    <span>Maps</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* VIEW 1: FLAGSHIP DELL & ALIENWARE SHOWCASE                         */}
      {/* ================================================================= */}
      {activeSection === "showcase" && (
        <>
          <section className="py-18 sm:py-24 bg-[#f8fafc] border-b border-slate-200/80">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
              <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
                    Hands-On Experience Zones
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                    Every Dell Series, Ready to Test Live
                  </h2>
                </div>
                <Link
                  href="/dell-exclusive/laptops"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-600 hover:text-blue-700"
                >
                  <span>Browse Full 2026 Lineup</span>
                  <ArrowRight size={16} />
                </Link>
              </RevealBlock>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {DELL_LINEUP.map((series, idx) => (
                    <RevealBlock
                      key={series.name}
                      direction={idx % 2 === 0 ? "left" : "right"}
                      delay={idx * 0.08}
                    >
                      <div className="h-full rounded-[28px] bg-white border border-slate-200/90 hover:border-blue-300 p-6 sm:p-7 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between">
                        <div>
                          <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 mb-4">
                            <Laptop size={20} />
                          </span>
                          <h3 className="text-xl font-black text-slate-950 mb-2">
                            {series.name}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed mb-5">
                            {series.desc}
                          </p>
                        </div>
                        <a
                          href={buildDellWhatsAppUrl(
                            `Hi Dell Exclusive Nellore, please share latest in-store prices for ${series.name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 hover:text-emerald-600 transition-colors"
                        >
                          <span>Check {series.name} Stock</span>
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </RevealBlock>
                  ))}

                  {/* Quick Jump Cards to Sub-Sections */}
                  <RevealBlock className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                    {[
                      {
                        label: "OEM Accessories",
                        sub: "Monitors, Docks & Adapters",
                        href: "/dell-exclusive/accessories",
                      },
                      {
                        label: "In-Store Offers",
                        sub: "0% EMI & Exchange Bonus",
                        href: "/dell-exclusive/offers",
                      },
                      {
                        label: "Madras Bus Stand",
                        sub: "10 Photos, Map & Contacts",
                        href: "/dell-exclusive/outlet",
                      },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="group rounded-2xl bg-white hover:bg-blue-600 border border-slate-200 hover:border-blue-600 p-4 transition-all shadow-xs"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-black text-slate-950 group-hover:text-white">
                            {link.label}
                          </p>
                          <ArrowUpRight
                            size={15}
                            className="text-blue-600 group-hover:text-white"
                          />
                        </div>
                        <p className="text-xs text-slate-500 group-hover:text-blue-100">
                          {link.sub}
                        </p>
                      </Link>
                    ))}
                  </RevealBlock>
                </div>

                <RevealBlock direction="right" className="lg:col-span-5">
                  <DellVideoWindow />
                </RevealBlock>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ================================================================= */}
      {/* VIEW 2: LATEST LAPTOPS & DESKTOPS CATALOG                          */}
      {/* ================================================================= */}
      {activeSection === "laptops" && (
        <section className="py-18 sm:py-24 bg-[#f8fafc] border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-1">
                  Interactive Catalog
                </p>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                  Choose by Workload or Series
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {laptopCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setLaptopFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      laptopFilter === cat
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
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
                {filteredLaptops.map((model, idx) => (
                  <motion.article
                    key={model.id}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.42, delay: (idx % 3) * 0.05 }}
                    className="group rounded-[30px] bg-white border border-slate-200/90 hover:border-blue-400 p-7 shadow-xs hover:shadow-[0_24px_60px_-24px_rgba(37,99,235,0.2)] hover:-translate-y-1.5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-[11px] font-extrabold text-blue-700">
                          {model.badge}
                        </span>
                        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                          {model.series}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight mb-2">
                        {model.name}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {model.tagline}
                      </p>

                      <div className="space-y-2.5 rounded-2xl bg-[#f8fafc] border border-slate-200/70 p-4 mb-5 text-xs font-semibold text-slate-800">
                        <p className="flex items-center gap-2">
                          <Cpu size={14} className="text-blue-600 shrink-0" />
                          <span>{model.processor}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Sparkles size={14} className="text-blue-600 shrink-0" />
                          <span>{model.graphics}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Monitor size={14} className="text-blue-600 shrink-0" />
                          <span>{model.display}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <HardDrive size={14} className="text-blue-600 shrink-0" />
                          <span>{model.memory}</span>
                        </p>
                      </div>

                      <p className="text-xs font-bold text-slate-500 mb-5">
                        Best for:{" "}
                        <span className="text-slate-900">{model.idealFor}</span>
                      </p>
                    </div>

                    <a
                      href={buildDellWhatsAppUrl(
                        `Hi Dell Exclusive Store Nellore, please share current in-store price, variants & EMI for ${model.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-full bg-slate-950 group-hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold transition-all"
                    >
                      <span className="inline-flex items-center gap-2">
                        <WhatsAppGlyph className="w-4 h-4" />
                        Get Today&apos;s Price &amp; EMI
                      </span>
                      <ArrowUpRight size={15} />
                    </a>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* VIEW 3: GENUINE OEM ACCESSORIES                                    */}
      {/* ================================================================= */}
      {activeSection === "accessories" && (
        <section className="py-18 sm:py-24 bg-[#f8fafc] border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-1">
                  Sealed Authentic Hardware
                </p>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                  Original Dell Monitors, Docks &amp; Accessories
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {accCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setAccFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      accFilter === cat
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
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
                {filteredAcc.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.42, delay: (idx % 3) * 0.05 }}
                    className="group rounded-[30px] bg-white border border-slate-200/90 hover:border-blue-400 p-7 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-extrabold">
                          {item.badge}
                        </span>
                        <span className="text-xs font-bold text-slate-400">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-slate-950 mb-2">
                        {item.name}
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
                      href={buildDellWhatsAppUrl(
                        `Hi Dell Exclusive Store Nellore, I want to check stock & price for genuine ${item.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-full bg-slate-50 group-hover:bg-emerald-600 text-slate-900 group-hover:text-white border border-slate-200 group-hover:border-emerald-600 text-xs font-bold transition-all"
                    >
                      <span className="inline-flex items-center gap-2">
                        <WhatsAppGlyph className="w-3.5 h-3.5" />
                        Check In-Store Availability
                      </span>
                      <ArrowUpRight size={14} />
                    </a>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Authenticity Callout */}
            <RevealBlock className="mt-10 rounded-[28px] bg-white border border-blue-200/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} />
                </span>
                <div>
                  <h3 className="text-lg font-black text-slate-950">
                    Why Genuine Dell Adapters &amp; Batteries Matter
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                    Duplicate chargers lack Dell&apos;s smart-pin wattage
                    handshake, causing CPU clock throttling and motherboard DC-IC
                    damage. Every accessory we sell is verified live on your
                    laptop.
                  </p>
                </div>
              </div>
              <a
                href={DELL_STORE_DETAILS.mobileHref}
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors"
              >
                <PhoneCall size={15} />
                <span>Verify Part by Call</span>
              </a>
            </RevealBlock>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* VIEW 4: IN-STORE OFFERS & LIVE EMI ESTIMATOR                       */}
      {/* ================================================================= */}
      {activeSection === "offers" && (
        <section className="py-18 sm:py-24 bg-[#f8fafc] border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
            <InteractiveEmiEstimator />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DELL_OFFERS.map((offer, idx) => (
                <RevealBlock
                  key={offer.id}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={idx * 0.08}
                >
                  <article className="h-full rounded-[30px] bg-white border border-slate-200/90 hover:border-blue-300 p-7 sm:p-8 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold uppercase tracking-wider">
                          {offer.tag}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                          {offer.benefit}
                        </span>
                      </div>

                      <h3 className="text-2xl font-black text-slate-950 tracking-tight mb-2.5">
                        {offer.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {offer.desc}
                      </p>

                      <ul className="space-y-2.5 mb-6">
                        {offer.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 text-sm font-semibold text-slate-800"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-blue-600 shrink-0 mt-0.5"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={buildDellWhatsAppUrl(
                        `Hi Dell Exclusive Store Nellore, I want to claim: ${offer.title}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-5 py-3 rounded-full bg-slate-100 hover:bg-emerald-600 text-slate-900 hover:text-white text-xs sm:text-sm font-bold transition-all"
                    >
                      <span className="inline-flex items-center gap-2">
                        <WhatsAppGlyph className="w-4 h-4" />
                        Claim This In-Store Benefit
                      </span>
                      <ArrowUpRight size={15} />
                    </a>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* VIEW 5: MADRAS BUS STAND OUTLET (VIDEO + 10-PHOTO GALLERY + INFO)  */}
      {/* ================================================================= */}
      {activeSection === "outlet" && (
        <section className="py-18 sm:py-24 bg-[#f8fafc] border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Info + Direct Contacts */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <RevealBlock direction="left" className="rounded-[32px] bg-white border border-slate-200/90 p-7 sm:p-8 shadow-xs space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-600 mb-2">
                      <MapPin size={14} /> Official Dell Exclusive Address
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                      {DELL_STORE_DETAILS.storeName}
                    </h2>
                    <p className="text-base font-bold text-slate-800 mt-2">
                      {DELL_STORE_DETAILS.address}
                    </p>
                    <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                      <Clock size={14} className="text-blue-600" />
                      {DELL_STORE_DETAILS.hours}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <a
                      href={DELL_STORE_DETAILS.mobileHref}
                      className="flex items-center gap-3 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 p-4 transition-all"
                    >
                      <span className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <PhoneCall size={17} />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Mobile Number
                        </p>
                        <p className="text-sm font-black text-slate-950">
                          {DELL_STORE_DETAILS.mobileDisplay}
                        </p>
                      </div>
                    </a>

                    <a
                      href={DELL_STORE_DETAILS.landlineHref}
                      className="flex items-center gap-3 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 p-4 transition-all"
                    >
                      <span className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                        <Phone size={17} />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Landline
                        </p>
                        <p className="text-sm font-black text-slate-950">
                          {DELL_STORE_DETAILS.landlineDisplay}
                        </p>
                      </div>
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={DELL_STORE_DETAILS.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-sm font-bold transition-colors"
                    >
                      <Navigation size={15} />
                      <span>Open Google Maps Directions</span>
                    </a>
                    <a
                      href={mainDellWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
                    >
                      <WhatsAppGlyph className="w-4 h-4" />
                      <span>Message Outlet</span>
                    </a>
                  </div>
                </RevealBlock>

                <RevealBlock direction="up" className="rounded-[28px] bg-white border border-slate-200/90 p-6 sm:p-7">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600 mb-3">
                    In-Store Services at Madras Bus Stand
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-slate-800">
                    {[
                      "Live XPS & Alienware Demo Table",
                      "Instant 0% EMI Paperless Desk",
                      "Free First-Day OS & Data Transfer",
                      "Official Dell Service-Tag Registration",
                    ].map((perk) => (
                      <p key={perk} className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
                        <span>{perk}</span>
                      </p>
                    ))}
                  </div>
                </RevealBlock>
              </div>

              {/* Right Ping-Pong Store Tour */}
              <RevealBlock direction="right" className="lg:col-span-5">
                <DellVideoWindow />
              </RevealBlock>
            </div>

            {/* 10-Photo Interior Showroom Gallery with Fullscreen Lightbox */}
            <div>
              <RevealBlock className="mb-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-1">
                  Click Any Photo for Fullscreen View
                </p>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Inside Our Madras Bus Stand Dell Showroom (10 Photos)
                </h3>
              </RevealBlock>
              <InteractiveOutletGallery />
            </div>
          </div>
        </section>
      )}

      {/* COMMON ANIMATED FAQ SECTION */}
      <section className="py-18 sm:py-22 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="mb-8 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
              Dell Exclusive FAQs
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Good to Know Before You Visit
            </h2>
          </RevealBlock>
          <AnimatedFaqList items={DELL_FAQS} />
        </div>
      </section>
    </main>
  );
}
