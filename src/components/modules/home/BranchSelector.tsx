"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  MapPin,
  Navigation,
  Pause,
  Phone,
  PhoneCall,
  Play,
  Repeat,
  X,
} from "lucide-react";
import {
  MAIN_STORE_DETAILS,
  VRC_STORE_DETAILS,
  type FlagshipStoreConfig,
} from "@/data/mainStoreData";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.87-9.91 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692V11.08h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0Z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  );
}

function YouTubeIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

const gallerySlideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 110 : -110,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.52,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -110 : 110,
    scale: 0.96,
    transition: {
      duration: 0.38,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function FlagshipBranchSection({
  store,
  showQuickJump = false,
  topBorder = false,
}: {
  store: FlagshipStoreConfig;
  showQuickJump?: boolean;
  topBorder?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const galleryTrackRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isReversing, setIsReversing] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [photoDir, setPhotoDir] = useState(1);

  const totalPhotos = store.gallery.length;
  const activePhoto = store.gallery[activePhotoIdx];

  const { scrollYProgress: galleryScrollProgress } = useScroll({
    target: galleryTrackRef,
    offset: ["start start", "end end"],
  });

  const smoothGalleryProgress = useSpring(galleryScrollProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.2,
  });

  useMotionValueEvent(galleryScrollProgress, "change", (latest) => {
    const nextIdx = Math.min(
      totalPhotos - 1,
      Math.max(0, Math.floor(latest * totalPhotos))
    );
    setActivePhotoIdx((prev) => {
      if (nextIdx !== prev) {
        setPhotoDir(nextIdx > prev ? 1 : -1);
        return nextIdx;
      }
      return prev;
    });
  });

  const scrollToPhoto = (targetIdx: number) => {
    const clamped = Math.min(totalPhotos - 1, Math.max(0, targetIdx));
    const el = galleryTrackRef.current;
    if (!el) return;

    setPhotoDir(clamped >= activePhotoIdx ? 1 : -1);

    const rect = el.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);

    const targetProgress =
      clamped === 0
        ? 0.01
        : clamped === totalPhotos - 1
          ? 0.99
          : (clamped + 0.5) / totalPhotos;

    window.scrollTo({
      top: trackTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const whatsappUrl = `https://wa.me/${store.whatsappDigits}?text=${encodeURIComponent(
    store.whatsappMessage
  )}`;

  const toggleVideo = () => {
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

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setIsReversing(video.currentTime >= video.duration / 2);
  };

  useEffect(() => {
    if (lightboxIdx === null && !videoModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
        setVideoModalOpen(false);
      }
      if (lightboxIdx !== null && e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % totalPhotos
        );
      }
      if (lightboxIdx !== null && e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + totalPhotos) % totalPhotos
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, videoModalOpen, totalPhotos]);

  return (
    <div
      id={store.id}
      className={`scroll-mt-24 bg-white ${
        topBorder ? "border-t border-slate-200/80" : ""
      }`}
    >
      {/* TOP HALF: Shop Front, Highlights, Contacts + Large Ping-Pong Video Tour */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-16 sm:pb-20">
        {/* Header Row */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2 mb-4"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950 text-white text-[11px] font-extrabold uppercase tracking-[0.16em]">
                <Building2 size={13} />
                {store.storeNumber}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-extrabold uppercase tracking-[0.14em] text-blue-700">
                {store.badge}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08]"
            >
              {store.headingPrefix}{" "}
              <span className="text-blue-600">{store.headingAccent}</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed"
            >
              {store.description}
            </motion.p>
          </div>

          {showQuickJump && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2 shrink-0"
            >
              <a
                href="#trunk-road"
                className="px-4 py-2.5 rounded-full bg-blue-600 text-white border border-blue-600 text-xs sm:text-sm font-bold shadow-sm transition-all"
              >
                01. Trunk Road (Main)
              </a>
              <a
                href="#dell-exclusive-showcase"
                className="px-4 py-2.5 rounded-full bg-white hover:bg-blue-600 text-slate-800 hover:text-white border border-slate-200 hover:border-blue-600 text-xs sm:text-sm font-bold shadow-xs transition-all"
              >
                02. Dell Exclusive
              </a>
              <a
                href="#vrc-centre"
                className="px-4 py-2.5 rounded-full bg-white hover:bg-blue-600 text-slate-800 hover:text-white border border-slate-200 hover:border-blue-600 text-xs sm:text-sm font-bold shadow-xs transition-all"
              >
                03. VRC Centre
              </a>
            </motion.div>
          )}
        </div>

        {/* 12-Column Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* LEFT COLUMN (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {/* Shop Front Hero Card */}
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-[32px] overflow-hidden border border-slate-200/90 shadow-[0_20px_54px_-24px_rgba(15,23,42,0.16)] aspect-[16/10] bg-slate-100"
            >
              <Image
                src={store.shopFrontImage}
                alt={`${store.storeName} storefront view`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent"
              />

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-white shadow-md text-xs font-extrabold text-slate-900"
              >
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                {store.frontPillLabel}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="absolute inset-x-5 bottom-5 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white"
              >
                <div>
                  <p className="text-lg sm:text-xl font-black tracking-tight leading-tight drop-shadow-sm">
                    {store.storeName}
                  </p>
                  <p className="text-xs sm:text-sm text-white/90 mt-0.5 drop-shadow-sm">
                    {store.address}
                  </p>
                </div>

                <a
                  href={store.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-950 hover:bg-blue-600 hover:text-white text-xs font-bold shadow-md transition-colors"
                >
                  <Navigation size={13} />
                  <span>Open in Maps</span>
                </a>
              </motion.div>
            </motion.div>

            {/* 4 Alternating Specialty Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {store.highlights.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{
                    opacity: 0,
                    x: idx % 2 === 0 ? -32 : 32,
                    y: 18,
                  }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{
                    duration: 0.58,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl bg-slate-50/90 hover:bg-white border border-slate-200/80 hover:border-blue-300 p-4 sm:p-5 transition-all duration-300 hover:shadow-md"
                >
                  <p className="text-sm sm:text-base font-black text-slate-950 mb-1">
                    {item.name}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Address, Mobile, Landline, WhatsApp & Store Socials */}
            <div className="rounded-[28px] bg-slate-50 border border-slate-200/90 p-5 sm:p-6 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-700">
                    <MapPin size={14} />
                    <span>Showroom Location</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    {store.address}
                  </p>
                  <p className="text-xs text-slate-500">{store.landmark}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5 pt-0.5">
                    <Clock size={12} className="text-blue-600 shrink-0" />
                    {store.hours}
                  </p>
                </div>

                <a
                  href={store.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-xs font-bold transition-colors"
                >
                  <Navigation size={14} />
                  <span>Google Maps Directions</span>
                </a>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <motion.a
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  href={store.mobileHref}
                  className="group flex items-center gap-3 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 px-4 py-3 transition-all"
                >
                  <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <PhoneCall size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Mobile / Desk
                    </p>
                    <p className="text-sm font-black text-slate-950 truncate">
                      {store.mobileDisplay}
                    </p>
                  </div>
                </motion.a>

                <motion.a
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: 0.13, ease: [0.22, 1, 0.36, 1] }}
                  href={store.landlineHref}
                  className="group flex items-center gap-3 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 px-4 py-3 transition-all"
                >
                  <span className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Phone size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Landline
                    </p>
                    <p className="text-sm font-black text-slate-950 truncate">
                      {store.landlineDisplay}
                    </p>
                  </div>
                </motion.a>

                <motion.a
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: 0.21, ease: [0.22, 1, 0.36, 1] }}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 text-sm font-bold shadow-md shadow-emerald-600/20 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Store</span>
                </motion.a>
              </div>

              {/* Dedicated Social Channels */}
              <div className="pt-3 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  {store.socialsLabel}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={store.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pink-50 hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-500 text-pink-700 hover:text-white border border-pink-200/80 hover:border-transparent text-xs font-bold transition-all"
                  >
                    <InstagramIcon />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={store.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200/80 hover:border-transparent text-xs font-bold transition-all"
                  >
                    <FacebookIcon />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={store.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200/80 hover:border-transparent text-xs font-bold transition-all"
                  >
                    <YouTubeIcon />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5 Cols): Full-Bleed Large Ping-Pong Video Tour */}
          <motion.div
            initial={{ opacity: 0, x: 48, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative w-full min-h-[580px] sm:min-h-[680px] lg:min-h-full rounded-[34px] overflow-hidden border-[5px] border-white shadow-[0_28px_72px_-22px_rgba(15,23,42,0.28)] ring-1 ring-slate-200 bg-slate-900"
          >
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster={store.tourPosterSrc}
              onTimeUpdate={handleTimeUpdate}
              className="absolute inset-0 w-full h-full object-cover transform-gpu"
            >
              <source src={store.tourVideoSrc} type="video/mp4" />
            </video>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
            />

            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs font-bold text-white">
                  <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
                  {isReversing ? "← Rewinding Tour" : "Touring Store →"}
                </span>

                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-extrabold text-blue-700 shadow-xs">
                  <Repeat size={12} />
                  {isReversing ? "Reverse Loop" : "Forward Loop"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  aria-label={`Expand ${store.shortName} tour fullscreen`}
                  className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Expand size={15} />
                </button>

                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={
                    isPlaying
                      ? `Pause ${store.shortName} tour`
                      : `Play ${store.shortName} tour`
                  }
                  className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                </button>
              </div>
            </div>

            <div className="absolute inset-x-5 bottom-5 z-10 text-white">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
                Live Store Walkthrough • Ping-Pong Loop
              </p>
              <p className="text-xl sm:text-2xl font-black tracking-tight drop-shadow-sm mt-0.5">
                {store.tourTitle}
              </p>
              <p className="text-xs text-white/85 mt-1 max-w-sm">
                {store.tourDescription}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM HALF: Scroll-Driven One-by-One Interior Showroom Gallery */}
      <div
        ref={galleryTrackRef}
        className={`relative ${store.galleryHeightClass} bg-[#f8fafc] border-t border-slate-200/80`}
      >
        <div className="sticky top-0 h-[100svh] min-h-[680px] flex flex-col justify-between pt-24 sm:pt-28 pb-6 sm:pb-8 overflow-hidden">
          <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 flex-1 flex flex-col justify-between gap-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-blue-600 mb-1">
                  {store.galleryEyebrow} • Photo {activePhoto.id} of{" "}
                  {String(totalPhotos).padStart(2, "0")}
                </p>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  {store.galleryHeading}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {store.gallery.map((photo, idx) => {
                  const isCurrent = idx === activePhotoIdx;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => scrollToPhoto(idx)}
                      className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-extrabold border transition-all duration-300 cursor-pointer tabular-nums ${
                        isCurrent
                          ? "bg-blue-600 text-white border-blue-600 shadow-sm scale-105"
                          : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-slate-950"
                      }`}
                    >
                      {photo.id}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative flex-1 flex items-center justify-center overflow-hidden py-1">
              <AnimatePresence mode="popLayout" custom={photoDir} initial={false}>
                <motion.div
                  key={activePhoto.id}
                  custom={photoDir}
                  variants={gallerySlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="relative w-full h-full min-h-[380px] sm:min-h-[450px] lg:min-h-[510px] rounded-[34px] overflow-hidden border-[5px] border-white bg-slate-100 shadow-[0_28px_72px_-24px_rgba(15,23,42,0.22)] ring-1 ring-slate-200"
                >
                  <motion.div
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1.0 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      sizes="(max-width: 1440px) 96vw, 1380px"
                      className="object-cover"
                    />
                  </motion.div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent"
                  />

                  <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-white shadow-md text-xs font-extrabold text-slate-900 tabular-nums">
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                      {activePhoto.id} / {String(totalPhotos).padStart(2, "0")}
                    </span>

                    <button
                      type="button"
                      onClick={() => setLightboxIdx(activePhotoIdx)}
                      aria-label={`View ${store.shortName} photo fullscreen`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/92 hover:bg-blue-600 text-slate-900 hover:text-white backdrop-blur-md border border-white text-xs font-bold shadow-md transition-colors cursor-pointer"
                    >
                      <Expand size={14} />
                      <span>Full View</span>
                    </button>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-6 bottom-6 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white"
                  >
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
                        {store.galleryLocationLabel}
                      </p>
                      <h4 className="text-xl sm:text-3xl font-black tracking-tight mt-0.5 drop-shadow-sm">
                        {activePhoto.caption}
                      </h4>
                    </div>

                    <p className="text-xs font-semibold text-white/85">
                      Scroll smoothly for next or previous showroom photo
                    </p>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-6">
              <div className="flex-1 flex items-center gap-3">
                <span className="text-xs font-extrabold tabular-nums text-slate-900">
                  {activePhoto.id}
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <motion.div
                    style={{
                      scaleX: smoothGalleryProgress,
                      transformOrigin: "left",
                    }}
                    className="h-full w-full rounded-full bg-blue-600"
                  />
                </div>
                <span className="text-xs font-bold tabular-nums text-slate-400">
                  {String(totalPhotos).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToPhoto(activePhotoIdx - 1)}
                  disabled={activePhotoIdx === 0}
                  aria-label={`Previous ${store.shortName} photo`}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center text-slate-700 transition-colors cursor-pointer shadow-xs"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToPhoto(activePhotoIdx + 1)}
                  disabled={activePhotoIdx === totalPhotos - 1}
                  aria-label={`Next ${store.shortName} photo`}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center text-slate-700 transition-colors cursor-pointer shadow-xs"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Full-Height Video Theater Modal */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoModalOpen(false)}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[88vh] aspect-[9/16] max-w-full rounded-[32px] overflow-hidden border border-white/20 bg-black shadow-2xl"
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                controls
                poster={store.tourPosterSrc}
                className="w-full h-full object-cover"
              >
                <source src={store.tourVideoSrc} type="video/mp4" />
              </video>

              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close expanded video"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-slate-950 hover:bg-blue-600 hover:text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Animated Photo Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] bg-slate-950/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="relative aspect-[16/10] w-full rounded-[28px] overflow-hidden border border-white/15 bg-black shadow-2xl">
                <Image
                  src={store.gallery[lightboxIdx].src}
                  alt={store.gallery[lightboxIdx].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close gallery preview"
                className="absolute -top-3 -right-3 sm:top-4 sm:right-4 w-10 h-10 rounded-full bg-white text-slate-950 hover:bg-blue-600 hover:text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + totalPhotos) % totalPhotos)
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-950 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % totalPhotos)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-950 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>

              <div className="mt-4 flex items-center justify-between text-white px-2">
                <p className="text-sm font-bold">
                  {store.gallery[lightboxIdx].caption}
                </p>
                <p className="text-xs font-bold text-slate-400 tabular-nums">
                  {lightboxIdx + 1} / {totalPhotos}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BranchSelector() {
  return (
    <section
      id="branches"
      className="relative bg-white border-t border-slate-200/80 overflow-x-clip"
    >
      {/* STORE 01: Trunk Road Main Showroom & Lab (15-Photo Gallery + Boomerang Video) */}
      <FlagshipBranchSection store={MAIN_STORE_DETAILS} showQuickJump />

      {/* STORE 03: VRC Centre Branch (3-Photo Gallery + Boomerang Video) */}
      <FlagshipBranchSection store={VRC_STORE_DETAILS} topBorder />
    </section>
  );
}
