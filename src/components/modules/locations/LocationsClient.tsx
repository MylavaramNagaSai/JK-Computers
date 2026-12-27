"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  Globe,
  MapPin,
  Navigation,
  Pause,
  Phone,
  PhoneCall,
  Play,
  Repeat,
  Video,
  X,
} from "lucide-react";
import {
  MAIN_STORE_DETAILS,
  VRC_STORE_DETAILS,
  type StoreGalleryItem,
} from "@/data/mainStoreData";
import {
  DELL_GALLERY,
  DELL_LINEUP,
  DELL_STORE_DETAILS,
} from "@/data/dellStoreData";
import {
  KineticTitle,
  PageScrollBar,
  RevealBlock,
  WhatsAppGlyph,
} from "@/components/common/SubPageMotion";

export type LocationSectionKey =
  | "trunk-road"
  | "vrc-centre"
  | "madras-bus-stand"
  | "hours-maps";

interface ScheduleRule {
  monSatOpen: number; // minutes from midnight IST
  monSatClose: number;
  sunOpen: number | null;
  sunClose: number | null;
  monSatLabel: string;
  sunLabel: string;
}

interface BranchShowcaseData {
  key: Exclude<LocationSectionKey, "hours-maps">;
  aliasIds: string[];
  storeNumber: string;
  badge: string;
  name: string;
  shortName: string;
  description: string;
  address: string;
  landmark: string;
  hours: string;
  schedule: ScheduleRule;
  mobileDisplay: string;
  mobileHref: string;
  landlineDisplay: string;
  landlineHref: string;
  whatsappUrl: string;
  mapsUrl: string;
  mapEmbedUrl: string;
  shopFrontImage: string;
  tourVideoSrc: string;
  tourPosterSrc: string;
  officialLink?: { label: string; href: string };
  highlights: { name: string; desc: string }[];
  bestFor: string[];
  gallery: StoreGalleryItem[];
  socials?: { instagram: string; facebook: string; youtube: string };
}

const BRANCH_SHOWCASES: BranchShowcaseData[] = [
  {
    key: "trunk-road",
    aliasIds: ["main", "main-store"],
    storeNumber: "STORE 01",
    badge: MAIN_STORE_DETAILS.badge,
    name: MAIN_STORE_DETAILS.storeName,
    shortName: "Trunk Road (Main)",
    description: MAIN_STORE_DETAILS.description,
    address: MAIN_STORE_DETAILS.address,
    landmark: MAIN_STORE_DETAILS.landmark,
    hours: MAIN_STORE_DETAILS.hours,
    schedule: {
      monSatOpen: 10 * 60,
      monSatClose: 20 * 60 + 30,
      sunOpen: null,
      sunClose: null,
      monSatLabel: "10:00 AM – 8:30 PM",
      sunLabel: "Closed (Corporate SLA On-Call)",
    },
    mobileDisplay: MAIN_STORE_DETAILS.mobileDisplay,
    mobileHref: MAIN_STORE_DETAILS.mobileHref,
    landlineDisplay: MAIN_STORE_DETAILS.landlineDisplay,
    landlineHref: MAIN_STORE_DETAILS.landlineHref,
    whatsappUrl: `https://wa.me/${MAIN_STORE_DETAILS.whatsappDigits}?text=${encodeURIComponent(
      MAIN_STORE_DETAILS.whatsappMessage
    )}`,
    mapsUrl: MAIN_STORE_DETAILS.googleMapsUrl,
    mapEmbedUrl:
      "https://www.google.com/maps?q=JK+Computers+Trunk+Road+Nellore&output=embed",
    shopFrontImage: MAIN_STORE_DETAILS.shopFrontImage,
    tourVideoSrc: MAIN_STORE_DETAILS.tourVideoSrc,
    tourPosterSrc: MAIN_STORE_DETAILS.tourPosterSrc,
    highlights: MAIN_STORE_DETAILS.highlights,
    bestFor: [
      "Chip-Level Repair Lab",
      "Custom Intel & Ryzen PCs",
      "Multi-Brand Laptops",
      "Corporate AMC & CCTV",
    ],
    gallery: MAIN_STORE_DETAILS.gallery.slice(0, 8),
    socials: MAIN_STORE_DETAILS.socials,
  },
  {
    key: "vrc-centre",
    aliasIds: ["vrc", "vrc-spares"],
    storeNumber: "STORE 03",
    badge: VRC_STORE_DETAILS.badge,
    name: VRC_STORE_DETAILS.storeName,
    shortName: "VRC Centre (Spares)",
    description: VRC_STORE_DETAILS.description,
    address: VRC_STORE_DETAILS.address,
    landmark: VRC_STORE_DETAILS.landmark,
    hours: VRC_STORE_DETAILS.hours,
    schedule: {
      monSatOpen: 10 * 60,
      monSatClose: 20 * 60 + 30,
      sunOpen: null,
      sunClose: null,
      monSatLabel: "10:00 AM – 8:30 PM",
      sunLabel: "Closed",
    },
    mobileDisplay: VRC_STORE_DETAILS.mobileDisplay,
    mobileHref: VRC_STORE_DETAILS.mobileHref,
    landlineDisplay: VRC_STORE_DETAILS.landlineDisplay,
    landlineHref: VRC_STORE_DETAILS.landlineHref,
    whatsappUrl: `https://wa.me/${VRC_STORE_DETAILS.whatsappDigits}?text=${encodeURIComponent(
      VRC_STORE_DETAILS.whatsappMessage
    )}`,
    mapsUrl: VRC_STORE_DETAILS.googleMapsUrl,
    mapEmbedUrl:
      "https://www.google.com/maps?q=JK+Computers+VRC+Centre+Nellore&output=embed",
    shopFrontImage: VRC_STORE_DETAILS.shopFrontImage,
    tourVideoSrc: VRC_STORE_DETAILS.tourVideoSrc,
    tourPosterSrc: VRC_STORE_DETAILS.tourPosterSrc,
    highlights: VRC_STORE_DETAILS.highlights,
    bestFor: [
      "OEM Screens & Batteries",
      "LaserJet & InkTank Care",
      "Sealed Original Inks",
      "30-Min SSD/RAM Upgrades",
    ],
    gallery: VRC_STORE_DETAILS.gallery,
    socials: VRC_STORE_DETAILS.socials,
  },
  {
    key: "madras-bus-stand",
    aliasIds: ["dell-exclusive", "dell"],
    storeNumber: "STORE 02",
    badge: DELL_STORE_DETAILS.badge,
    name: DELL_STORE_DETAILS.storeName,
    shortName: "Madras Bus Stand (Dell)",
    description:
      "Our dedicated Authorized Dell Technologies showroom near Madras Bus Stand—test Dell XPS, Alienware, Latitude, and Inspiron laptops hands-on with official Dell India warranty, 0% EMI, and free first-day data migration.",
    address: DELL_STORE_DETAILS.address,
    landmark: DELL_STORE_DETAILS.landmark,
    hours: DELL_STORE_DETAILS.hours,
    schedule: {
      monSatOpen: 10 * 60,
      monSatClose: 21 * 60,
      sunOpen: 11 * 60,
      sunClose: 19 * 60,
      monSatLabel: "10:00 AM – 9:00 PM",
      sunLabel: "11:00 AM – 7:00 PM",
    },
    mobileDisplay: DELL_STORE_DETAILS.mobileDisplay,
    mobileHref: DELL_STORE_DETAILS.mobileHref,
    landlineDisplay: DELL_STORE_DETAILS.landlineDisplay,
    landlineHref: DELL_STORE_DETAILS.landlineHref,
    whatsappUrl: `https://wa.me/${DELL_STORE_DETAILS.whatsappDigits}?text=${encodeURIComponent(
      DELL_STORE_DETAILS.whatsappMessage
    )}`,
    mapsUrl: DELL_STORE_DETAILS.googleMapsUrl,
    mapEmbedUrl:
      "https://www.google.com/maps?q=Dell+Exclusive+Store+Madras+Bus+Stand+Nellore&output=embed",
    shopFrontImage: DELL_STORE_DETAILS.shopFrontImage,
    tourVideoSrc: DELL_STORE_DETAILS.tourVideoSrc,
    tourPosterSrc: DELL_STORE_DETAILS.tourPosterSrc,
    officialLink: {
      label: DELL_STORE_DETAILS.officialWebsiteLabel,
      href: DELL_STORE_DETAILS.officialWebsiteUrl,
    },
    highlights: DELL_LINEUP,
    bestFor: [
      "Dell XPS & Alienware",
      "Live Hands-On Demo Wall",
      "0% EMI & Exchange",
      "Original Dell Monitors & Docks",
    ],
    gallery: DELL_GALLERY.slice(0, 8),
  },
];

const QUICK_NAV_ITEMS: { key: LocationSectionKey; label: string; sub: string }[] = [
  { key: "trunk-road", label: "Trunk Road (Main)", sub: "Store 01 • Lab & Retail" },
  { key: "vrc-centre", label: "VRC Centre (Spares)", sub: "Store 03 • Spares & Printers" },
  { key: "madras-bus-stand", label: "Madras Bus Stand (Dell)", sub: "Store 02 • Dell Exclusive" },
  { key: "hours-maps", label: "Live Hours & Maps", sub: "IST Status & Directions" },
];

const COMPARISON_ROWS = [
  { capability: "Multi-Brand Laptops & Desktops", trunk: true, vrc: true, dell: false },
  { capability: "Dell XPS & Alienware Live Demo Wall", trunk: true, vrc: false, dell: true },
  { capability: "ESD-Safe Chip-Level & MacBook Lab", trunk: true, vrc: true, dell: false },
  { capability: "Custom Intel / Ryzen / RTX PC Builds", trunk: true, vrc: false, dell: false },
  { capability: "Printers, Genuine Inks & Toner Refills", trunk: true, vrc: true, dell: false },
  { capability: "OEM Laptop Screens, Batteries & Adapters", trunk: true, vrc: true, dell: true },
  { capability: "Open on Sunday (11 AM – 7 PM)", trunk: false, vrc: false, dell: true },
  { capability: "Corporate IT AMC, Omada Wi-Fi & CCTV", trunk: true, vrc: false, dell: false },
];

function getIstStatus(schedule: ScheduleRule, istDate: Date | null) {
  if (!istDate) {
    return { isOpen: true, badge: "Open Today", detail: schedule.monSatLabel };
  }
  const day = istDate.getDay(); // 0 = Sun
  const mins = istDate.getHours() * 60 + istDate.getMinutes();

  if (day === 0) {
    if (schedule.sunOpen === null || schedule.sunClose === null) {
      return {
        isOpen: false,
        badge: "Closed Sunday",
        detail: "Opens Monday at 10:00 AM",
      };
    }
    const open = mins >= schedule.sunOpen && mins < schedule.sunClose;
    return {
      isOpen: open,
      badge: open ? "Open Now (Sunday)" : "Closed Now",
      detail: open ? "Closes today at 7:00 PM" : "Sunday: 11:00 AM – 7:00 PM",
    };
  }

  const open = mins >= schedule.monSatOpen && mins < schedule.monSatClose;
  const closeText = schedule.monSatClose === 21 * 60 ? "9:00 PM" : "8:30 PM";
  return {
    isOpen: open,
    badge: open ? "Open Now" : "Closed Now",
    detail: open ? `Closes today at ${closeText}` : `Hours: ${schedule.monSatLabel}`,
  };
}

function normalizeSectionFromHash(rawHash: string): LocationSectionKey | null {
  const clean = rawHash.replace(/^#/, "").toLowerCase().trim();
  if (!clean) return null;
  if (clean.includes("trunk") || clean.includes("main")) return "trunk-road";
  if (clean.includes("vrc") || clean.includes("spare")) return "vrc-centre";
  if (clean.includes("dell") || clean.includes("madras")) return "madras-bus-stand";
  if (clean.includes("hour") || clean.includes("map") || clean.includes("live")) {
    return "hours-maps";
  }
  return null;
}

function InteractiveBranchShowcaseCard({
  branch,
  index,
  istNow,
  onOpenPhoto,
}: {
  branch: BranchShowcaseData;
  index: number;
  istNow: Date | null;
  onOpenPhoto: (gallery: StoreGalleryItem[], idx: number, storeTitle: string) => void;
}) {
  const [mediaMode, setMediaMode] = useState<"photo" | "video">("photo");
  const [isPlaying, setIsPlaying] = useState(true);
  const [isReversing, setIsReversing] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const status = getIstStatus(branch.schedule, istNow);
  const isReversedLayout = index % 2 === 1;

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

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setIsReversing(v.currentTime >= v.duration / 2);
  };

  return (
    <section
      id={branch.key}
      className={`scroll-mt-28 py-16 sm:py-22 border-b border-slate-200/80 ${
        index % 2 === 0 ? "bg-white" : "bg-[#f8fafc]"
      }`}
    >
      {/* Invisible Alias Anchors so every possible dropdown hash lands smoothly */}
      {branch.aliasIds.map((alias) => (
        <span key={alias} id={alias} className="block scroll-mt-28" aria-hidden="true" />
      ))}

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Branch Header + Live IST Open/Closed Pill */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div className="max-w-2xl">
            <RevealBlock direction="left" className="flex flex-wrap items-center gap-2 mb-3.5">
              <span className="px-3.5 py-1.5 rounded-full bg-slate-950 text-white text-[11px] font-extrabold uppercase tracking-[0.16em]">
                {branch.storeNumber}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-extrabold uppercase tracking-[0.14em] text-blue-700">
                {branch.badge}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold border ${
                  status.isOpen
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-amber-50 text-amber-800 border-amber-200"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                  }`}
                />
                {status.badge} • {status.detail}
              </span>
            </RevealBlock>

            <RevealBlock delay={0.05}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-[1.08]">
                {branch.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                {branch.description}
              </p>
            </RevealBlock>
          </div>

          {/* Photo / Video Mode Switcher */}
          <RevealBlock direction="right" className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setMediaMode("photo")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  mediaMode === "photo"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                <Building2 size={13} />
                <span>Storefront Photo</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMediaMode("video");
                  setIsPlaying(true);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  mediaMode === "video"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                <Video size={13} />
                <span>Live Video Tour</span>
              </button>
            </div>
          </RevealBlock>
        </div>

        {/* Main 12-Col Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch mb-8">
          {/* Media Stage (5 Cols) */}
          <RevealBlock
            direction={isReversedLayout ? "right" : "left"}
            className={`lg:col-span-5 ${isReversedLayout ? "lg:order-2" : "lg:order-1"}`}
          >
            <div className="relative w-full h-full min-h-[420px] sm:min-h-[500px] rounded-[34px] overflow-hidden border-[5px] border-white shadow-[0_26px_68px_-24px_rgba(15,23,42,0.24)] ring-1 ring-slate-200 bg-slate-900">
              <AnimatePresence mode="wait">
                {mediaMode === "photo" ? (
                  <motion.div
                    key="photo"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={branch.shopFrontImage}
                      alt={`${branch.name} storefront exterior`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/92 backdrop-blur-md text-xs font-extrabold text-slate-900 shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                        Shop Front View
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setMediaMode("video");
                          setIsPlaying(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
                      >
                        <Play size={12} />
                        <span>Watch Tour</span>
                      </button>
                    </div>
                    <div className="absolute inset-x-5 bottom-5 text-white">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-sky-300">
                        {branch.landmark}
                      </p>
                      <p className="text-xl font-black tracking-tight mt-0.5">
                        {branch.shortName}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="video"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <video
                      ref={videoRef}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      poster={branch.tourPosterSrc}
                      onTimeUpdate={handleTimeUpdate}
                      className="absolute inset-0 w-full h-full object-cover transform-gpu"
                    >
                      <source src={branch.tourVideoSrc} type="video/mp4" />
                    </video>
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs font-bold text-white">
                        <Repeat size={12} className="text-sky-400" />
                        {isReversing ? "← Rewinding Tour" : "Touring Store →"}
                      </span>
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause tour" : "Play tour"}
                        className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer"
                      >
                        {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                      </button>
                    </div>
                    <div className="absolute inset-x-5 bottom-5 z-10 text-white">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-sky-300">
                        Seamless Forward &amp; Reverse Walkthrough
                      </p>
                      <p className="text-lg font-black">{branch.shortName}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </RevealBlock>

          {/* Details & Contact Column (7 Cols) */}
          <div
            className={`lg:col-span-7 flex flex-col justify-between gap-5 ${
              isReversedLayout ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {/* 4 Specialty Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {branch.highlights.map((hl, hlIdx) => (
                <RevealBlock
                  key={hl.name}
                  direction={hlIdx % 2 === 0 ? "left" : "right"}
                  delay={hlIdx * 0.06}
                >
                  <div className="h-full rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 p-5 shadow-xs hover:shadow-md transition-all">
                    <p className="text-sm sm:text-base font-black text-slate-950 mb-1">
                      {hl.name}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {hl.desc}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>

            {/* Best For Badges */}
            <RevealBlock className="flex flex-wrap gap-2">
              {branch.bestFor.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/75 text-xs font-bold text-blue-800"
                >
                  <CheckCircle2 size={13} className="text-blue-600" />
                  {pill}
                </span>
              ))}
            </RevealBlock>

            {/* Unified Address, Contacts & Directions Card */}
            <RevealBlock className="rounded-[28px] bg-white border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                    <MapPin size={14} /> Showroom Address
                  </p>
                  <p className="text-sm sm:text-base font-bold text-slate-950">
                    {branch.address}
                  </p>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Clock size={12} className="text-blue-600 shrink-0" />
                    {branch.hours}
                  </p>
                </div>

                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-xs font-bold transition-colors"
                >
                  <Navigation size={14} />
                  <span>Google Maps Directions</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={branch.mobileHref}
                  className="group flex items-center gap-3 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 px-4 py-3 transition-all"
                >
                  <span className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <PhoneCall size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Mobile
                    </p>
                    <p className="text-sm font-black text-slate-950 truncate">
                      {branch.mobileDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={branch.landlineHref}
                  className="group flex items-center gap-3 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 px-4 py-3 transition-all"
                >
                  <span className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <Phone size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Landline
                    </p>
                    <p className="text-sm font-black text-slate-950 truncate">
                      {branch.landlineDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={branch.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 text-sm font-bold shadow-md shadow-emerald-600/20 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>WhatsApp Store</span>
                </a>
              </div>

              {(branch.officialLink || branch.socials) && (
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  {branch.officialLink ? (
                    <a
                      href={branch.officialLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200 text-xs font-bold transition-colors"
                    >
                      <Globe size={14} />
                      <span>{branch.officialLink.label}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Store Channels:
                    </span>
                  )}

                  {branch.socials && (
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <a
                        href={branch.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-full bg-pink-50 hover:bg-pink-600 text-pink-700 hover:text-white border border-pink-200/80 transition-colors"
                      >
                        Instagram
                      </a>
                      <a
                        href={branch.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-full bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200/80 transition-colors"
                      >
                        Facebook
                      </a>
                      <a
                        href={branch.socials.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-full bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200/80 transition-colors"
                      >
                        YouTube
                      </a>
                    </div>
                  )}
                </div>
              )}
            </RevealBlock>
          </div>
        </div>

        {/* Interactive Interior Photo Strip (Click Any Photo for Fullscreen Lightbox) */}
        <RevealBlock>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">
              Inside {branch.shortName} • Click Any Photo to Zoom
            </p>
            <span className="text-xs font-bold text-blue-600 tabular-nums">
              {branch.gallery.length} Photos
            </span>
          </div>

          <div className="flex gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory">
            {branch.gallery.map((photo, pIdx) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => onOpenPhoto(branch.gallery, pIdx, branch.shortName)}
                whileHover={{ y: -4 }}
                className="group relative snap-start shrink-0 w-[210px] sm:w-[240px] aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xs hover:shadow-lg hover:border-blue-400 transition-all cursor-pointer text-left"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="240px"
                  className="object-cover transition-transform duration-500 group-hover:scale-108"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/75 to-transparent" />
                <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Expand size={12} />
                </span>
                <p className="absolute inset-x-3 bottom-2.5 text-[11px] font-bold text-white line-clamp-1">
                  {photo.caption}
                </p>
              </motion.button>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

export default function LocationsClient({
  initialSection,
}: {
  initialSection: LocationSectionKey;
}) {
  const [activeNav, setActiveNav] = useState<LocationSectionKey>(initialSection);
  const [mapBranchKey, setMapBranchKey] = useState<
    Exclude<LocationSectionKey, "hours-maps">
  >("trunk-road");
  const [istNow, setIstNow] = useState<Date | null>(null);
  const [istTimeText, setIstTimeText] = useState<string>("");

  const [lightbox, setLightbox] = useState<{
    gallery: StoreGalleryItem[];
    index: number;
    storeTitle: string;
  } | null>(null);

  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 500], [0, 110]);

  // Live Nellore IST Clock (Client-only to avoid SSR hydration mismatch)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
      const istDate = new Date(istString);
      setIstNow(istDate);
      setIstTimeText(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          weekday: "short",
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const jumpToSection = (sectionKey: LocationSectionKey) => {
    setActiveNav(sectionKey);
    if (sectionKey !== "hours-maps") {
      setMapBranchKey(sectionKey);
    }
    const targetEl = document.getElementById(sectionKey);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Sync with URL hash on initial load & whenever user clicks an Our Branches dropdown link
  useEffect(() => {
    const syncHash = () => {
      const resolved = normalizeSectionFromHash(window.location.hash);
      if (resolved) {
        setActiveNav(resolved);
        if (resolved !== "hours-maps") setMapBranchKey(resolved);
        const target = document.getElementById(resolved);
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
        }
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  // Scroll to initial path-based section (e.g. /locations/vrc-centre or /locations/hours)
  useEffect(() => {
    if (!window.location.hash && initialSection !== "trunk-road") {
      const target = document.getElementById(initialSection);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
  }, [initialSection]);

  // Keyboard support for photo lightbox
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.gallery.length }
            : null
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.gallery.length) % prev.gallery.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const activeMapBranch =
    BRANCH_SHOWCASES.find((b) => b.key === mapBranchKey) ?? BRANCH_SHOWCASES[0];

  return (
    <main className="bg-white min-h-screen overflow-x-clip">
      <PageScrollBar />

      {/* HERO + 4-ITEM QUICK JUMP NAVIGATION BAR */}
      <section className="relative pt-28 sm:pt-34 pb-14 sm:pb-18 bg-gradient-to-b from-[#f8fafc] via-white to-white border-b border-slate-200/80 overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={{ y: orbY }}
          className="pointer-events-none absolute -top-20 right-[-8%] w-[34rem] h-[34rem] rounded-full bg-blue-100/75 blur-[110px]"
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
            <span className="text-blue-600">Our 3 Nellore Branches</span>
          </motion.nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700 mb-4"
              >
                <Building2 size={14} />
                3 Dedicated Locations Across Nellore
              </motion.span>
              <KineticTitle
                text="Visit Your Nearest"
                accent="JK Computers Store."
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed mt-4"
              >
                Explore all 3 Nellore showrooms with live storefront tours,
                interior photo galleries, real-time open/closed status, and
                turn-by-turn Google Maps navigation.
              </motion.p>
            </div>

            {istTimeText && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="shrink-0 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs text-xs font-extrabold text-slate-800"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Nellore Live Time: {istTimeText} IST</span>
              </motion.div>
            )}
          </div>

          {/* 4-Card Interactive Section Jump Strip (Mirrors Our Branches Dropdown 1:1) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_NAV_ITEMS.map((item, idx) => {
              const isSelected = activeNav === item.key;
              return (
                <motion.button
                  key={item.key}
                  type="button"
                  onClick={() => jumpToSection(item.key)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.28 + idx * 0.06 }}
                  className={`relative text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20 -translate-y-0.5"
                      : "bg-white text-slate-900 border-slate-200 hover:border-blue-300 hover:shadow-md"
                  }`}
                >
                  <p
                    className={`text-[10px] font-extrabold uppercase tracking-[0.16em] mb-1 ${
                      isSelected ? "text-sky-200" : "text-blue-600"
                    }`}
                  >
                    {item.sub}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm sm:text-base font-black tracking-tight">
                      {item.label}
                    </p>
                    <ArrowUpRight
                      size={16}
                      className={isSelected ? "text-white" : "text-slate-400"}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTIONS 1, 2 & 3: TRUNK ROAD, VRC CENTRE, MADRAS BUS STAND (DELL) */}
      {/* ================================================================= */}
      {BRANCH_SHOWCASES.map((branch, idx) => (
        <InteractiveBranchShowcaseCard
          key={branch.key}
          branch={branch}
          index={idx}
          istNow={istNow}
          onOpenPhoto={(gallery, index, storeTitle) =>
            setLightbox({ gallery, index, storeTitle })
          }
        />
      ))}

      {/* ================================================================= */}
      {/* SECTION 4: LIVE HOURS & INTERACTIVE GOOGLE MAPS HUB                */}
      {/* ================================================================= */}
      <section
        id="hours-maps"
        className="scroll-mt-28 py-18 sm:py-24 bg-[#f8fafc] border-b border-slate-200/80"
      >
        {/* Hash Aliases for Live Hours & Maps */}
        <span id="hours" className="block scroll-mt-28" aria-hidden="true" />
        <span id="maps" className="block scroll-mt-28" aria-hidden="true" />
        <span id="live-hours" className="block scroll-mt-28" aria-hidden="true" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700 mb-3">
                <CalendarClock size={14} />
                Live Hours &amp; Interactive Maps
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
                Real-Time Store Hours &amp;{" "}
                <span className="text-blue-600">Nellore Map Locator.</span>
              </h2>
            </div>

            {istTimeText && (
              <p className="text-xs sm:text-sm font-bold text-slate-500">
                Status calculated live for Nellore ({istTimeText} IST)
              </p>
            )}
          </RevealBlock>

          {/* 3 Live Store Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {BRANCH_SHOWCASES.map((br, idx) => {
              const st = getIstStatus(br.schedule, istNow);
              const isMapSelected = mapBranchKey === br.key;
              return (
                <RevealBlock key={br.key} delay={idx * 0.08}>
                  <div
                    className={`h-full rounded-[28px] bg-white border p-6 transition-all flex flex-col justify-between gap-4 ${
                      isMapSelected
                        ? "border-blue-500 shadow-[0_20px_50px_-24px_rgba(37,99,235,0.28)] ring-2 ring-blue-100"
                        : "border-slate-200/90 hover:border-blue-300 shadow-xs"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-600">
                          {br.storeNumber}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold ${
                            st.isOpen
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-amber-50 text-amber-800 border border-amber-200"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              st.isOpen ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                            }`}
                          />
                          {st.badge}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-slate-950 mb-3">
                        {br.shortName}
                      </h3>

                      <div className="space-y-2 rounded-2xl bg-[#f8fafc] border border-slate-200/75 p-4 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-500">Mon – Sat</span>
                          <span className="font-extrabold text-slate-950">
                            {br.schedule.monSatLabel}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                          <span className="font-bold text-slate-500">Sunday</span>
                          <span
                            className={`font-extrabold ${
                              br.schedule.sunOpen !== null
                                ? "text-emerald-700"
                                : "text-slate-500"
                            }`}
                          >
                            {br.schedule.sunLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setMapBranchKey(br.key)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          isMapSelected
                            ? "bg-blue-600 text-white shadow-sm"
                            : "bg-slate-100 hover:bg-blue-50 text-slate-900 hover:text-blue-700"
                        }`}
                      >
                        <MapPin size={13} />
                        <span>{isMapSelected ? "Showing on Map" : "View on Map"}</span>
                      </button>

                      <a
                        href={br.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 py-2.5 px-4 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-xs font-bold transition-colors"
                      >
                        <Navigation size={12} />
                        <span>Go</span>
                      </a>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>

          {/* Interactive Google Maps Live Embed Container */}
          <RevealBlock className="rounded-[34px] bg-white border border-slate-200/90 p-4 sm:p-6 shadow-[0_24px_64px_-28px_rgba(15,23,42,0.14)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
                  Interactive Map Preview
                </p>
                <h3 className="text-lg sm:text-xl font-black text-slate-950">
                  {activeMapBranch.name} — {activeMapBranch.address}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {BRANCH_SHOWCASES.map((br) => (
                  <button
                    key={br.key}
                    type="button"
                    onClick={() => setMapBranchKey(br.key)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      mapBranchKey === br.key
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300"
                    }`}
                  >
                    {br.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full h-[380px] sm:h-[460px] rounded-[24px] overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                key={activeMapBranch.key}
                title={`Google Map for ${activeMapBranch.name}`}
                src={activeMapBranch.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Landmark:{" "}
                <strong className="text-slate-900">
                  {activeMapBranch.landmark}
                </strong>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={activeMapBranch.mobileHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-900 text-xs font-bold transition-colors"
                >
                  <PhoneCall size={13} className="text-blue-600" />
                  <span>{activeMapBranch.mobileDisplay}</span>
                </a>
                <a
                  href={activeMapBranch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors"
                >
                  <Navigation size={13} />
                  <span>Launch Turn-by-Turn Directions</span>
                </a>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* WHICH BRANCH TO VISIT COMPARISON MATRIX */}
      <section className="py-18 sm:py-22 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
              Department Matrix
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Which JK Computers Branch Fits Your Need?
            </h2>
          </RevealBlock>

          <RevealBlock className="rounded-[28px] border border-slate-200/90 overflow-x-auto bg-white shadow-xs">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="bg-[#f8fafc] border-b border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  <th className="py-4 px-6">Service / Department</th>
                  <th className="py-4 px-5 text-center">Trunk Road (Main)</th>
                  <th className="py-4 px-5 text-center">VRC Centre (Spares)</th>
                  <th className="py-4 px-5 text-center">Madras Bus Stand (Dell)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.capability}
                    className="hover:bg-blue-50/35 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-slate-900">
                      {row.capability}
                    </td>
                    {[row.trunk, row.vrc, row.dell].map((hasIt, i) => (
                      <td key={i} className="py-4 px-5 text-center">
                        {hasIt ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-50 text-emerald-600">
                            <CheckCircle2 size={16} />
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-slate-300">
                            —
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </RevealBlock>
        </div>
      </section>

      {/* FULLSCREEN PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[110] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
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
                  src={lightbox.gallery[lightbox.index].src}
                  alt={lightbox.gallery[lightbox.index].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-slate-950 hover:bg-blue-600 hover:text-white flex items-center justify-center shadow-lg cursor-pointer"
              >
                <X size={18} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index:
                            (prev.index - 1 + prev.gallery.length) %
                            prev.gallery.length,
                        }
                      : null
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-950 flex items-center justify-center shadow-lg cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index + 1) % prev.gallery.length,
                        }
                      : null
                  )
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-950 flex items-center justify-center shadow-lg cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>

              <div className="mt-4 flex items-center justify-between text-white px-2">
                <p className="text-sm font-bold">
                  {lightbox.storeTitle} — {lightbox.gallery[lightbox.index].caption}
                </p>
                <p className="text-xs font-bold text-slate-400 tabular-nums">
                  {lightbox.index + 1} / {lightbox.gallery.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
