"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgePercent,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Cpu,
  FileText,
  Laptop,
  MapPin,
  MessageSquareText,
  Navigation,
  Phone,
  PhoneCall,
  Printer,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
} from "lucide-react";
import { MAIN_STORE_DETAILS, VRC_STORE_DETAILS } from "@/data/mainStoreData";
import { DELL_STORE_DETAILS } from "@/data/dellStoreData";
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
import { RepairStepVisual } from "@/components/modules/home/RepairVisuals";

export type ContactSectionKey = "whatsapp" | "sales" | "repair" | "form";

interface BranchDesk {
  id: "trunk-road" | "dell-exclusive" | "vrc-centre";
  storeNumber: string;
  label: string;
  shortLabel: string;
  role: string;
  digits: string;
  mobile: string;
  mobileHref: string;
  landline: string;
  landlineHref: string;
  address: string;
  hours: string;
  maps: string;
}

const BRANCH_DESKS: BranchDesk[] = [
  {
    id: "trunk-road",
    storeNumber: "STORE 01",
    label: "Trunk Road — Main Showroom & Lab",
    shortLabel: "Trunk Road (Main)",
    role: "Chip-Level Lab, Custom PCs, Multi-Brand Sales & Corporate AMC",
    digits: MAIN_STORE_DETAILS.whatsappDigits,
    mobile: MAIN_STORE_DETAILS.mobileDisplay,
    mobileHref: MAIN_STORE_DETAILS.mobileHref,
    landline: MAIN_STORE_DETAILS.landlineDisplay,
    landlineHref: MAIN_STORE_DETAILS.landlineHref,
    address: MAIN_STORE_DETAILS.address,
    hours: MAIN_STORE_DETAILS.hours,
    maps: MAIN_STORE_DETAILS.googleMapsUrl,
  },
  {
    id: "dell-exclusive",
    storeNumber: "STORE 02",
    label: "Dell Exclusive — Madras Bus Stand",
    shortLabel: "Dell Exclusive",
    role: "Dell XPS, Alienware, Latitude, 0% EMI & Official Dell Accessories",
    digits: DELL_STORE_DETAILS.whatsappDigits,
    mobile: DELL_STORE_DETAILS.mobileDisplay,
    mobileHref: DELL_STORE_DETAILS.mobileHref,
    landline: DELL_STORE_DETAILS.landlineDisplay,
    landlineHref: DELL_STORE_DETAILS.landlineHref,
    address: DELL_STORE_DETAILS.address,
    hours: DELL_STORE_DETAILS.hours,
    maps: DELL_STORE_DETAILS.googleMapsUrl,
  },
  {
    id: "vrc-centre",
    storeNumber: "STORE 03",
    label: "VRC Centre — Spares & Printer Hub",
    shortLabel: "VRC Centre",
    role: "OEM Screens/Batteries, Printer Care, Original Inks & Fast Upgrades",
    digits: VRC_STORE_DETAILS.whatsappDigits,
    mobile: VRC_STORE_DETAILS.mobileDisplay,
    mobileHref: VRC_STORE_DETAILS.mobileHref,
    landline: VRC_STORE_DETAILS.landlineDisplay,
    landlineHref: VRC_STORE_DETAILS.landlineHref,
    address: VRC_STORE_DETAILS.address,
    hours: VRC_STORE_DETAILS.hours,
    maps: VRC_STORE_DETAILS.googleMapsUrl,
  },
];

const QUICK_JUMP_TABS: {
  key: ContactSectionKey;
  label: string;
  sub: string;
}[] = [
  { key: "whatsapp", label: "Smart WhatsApp Support", sub: "Instant Desk Router" },
  { key: "sales", label: "Sales Inquiries", sub: "Retail, 0% EMI & B2B" },
  { key: "repair", label: "Repair Support", sub: "Lab Triage & 094404 55087" },
  { key: "form", label: "General Contact Form", sub: "Callback & Full Message" },
];

interface SmartRouteOption {
  id: string;
  title: string;
  tag: string;
  deskId: BranchDesk["id"];
  template: string;
  responseEta: string;
}

const SMART_WA_ROUTES: SmartRouteOption[] = [
  {
    id: "wa-repair",
    title: "Laptop / MacBook Repair",
    tag: "Chip-Level Lab",
    deskId: "trunk-road",
    template:
      "Hi JK Computers Repair Desk (094404 55087), my laptop/MacBook has an issue. I'd like a free diagnostic check & estimate.",
    responseEta: "Replies in ~5–10 mins during lab hours",
  },
  {
    id: "wa-dell",
    title: "Dell & Alienware Pricing",
    tag: "Dell Exclusive",
    deskId: "dell-exclusive",
    template:
      "Hi Dell Exclusive Store (JK Computers Nellore), please share live stock, today's price & 0% EMI details for a Dell laptop.",
    responseEta: "Direct Madras Bus Stand showroom desk",
  },
  {
    id: "wa-custom-pc",
    title: "Send Custom PC Config PDF",
    tag: "Custom Builds",
    deskId: "trunk-road",
    template:
      "Hi JK Computers (094404 55087), I built my PC configuration PDF and want your best sealed-box Nellore price & assembly quote.",
    responseEta: "Handled by our Custom PC Architect",
  },
  {
    id: "wa-spares",
    title: "OEM Spares, SSD / RAM Upgrade",
    tag: "VRC Centre",
    deskId: "vrc-centre",
    template:
      "Hi JK Computers (VRC Centre), I want to check stock for an original laptop screen/battery or a 30-min NVMe SSD & RAM upgrade.",
    responseEta: "Instant spares counter verification",
  },
  {
    id: "wa-printer",
    title: "Printers, Inks & Toner Refill",
    tag: "Printer Care",
    deskId: "vrc-centre",
    template:
      "Hi JK Computers, I need servicing for my Canon/Epson/HP printer or genuine ink bottles & LaserJet toner refilling.",
    responseEta: "Express printer & ink desk",
  },
  {
    id: "wa-amc",
    title: "Corporate IT AMC / Bulk GST",
    tag: "B2B & Institutions",
    deskId: "trunk-road",
    template:
      "Hi JK Computers B2B Desk (094404 55087), we need a formal GST quotation for bulk computers, CCTV/Wi-Fi, or an Annual Maintenance Contract.",
    responseEta: "Priority B2B & institutional desk",
  },
];

const SALES_CHANNELS = [
  {
    id: "sales-dell",
    icon: Laptop,
    badge: "Authorized Store",
    title: "Dell XPS, Alienware & Latitude",
    desc: "Live hands-on displays, official Dell India warranty, student bundles, instant old-laptop exchange, and 0% No-Cost EMI.",
    perks: ["0% EMI up to 12 Months", "Instant Exchange Valuation", "Free First-Day Setup"],
    deskId: "dell-exclusive" as const,
    waText:
      "Hi Dell Exclusive Nellore, I want to inquire about buying a new Dell laptop with in-store offers & 0% EMI.",
  },
  {
    id: "sales-multibrand",
    icon: ShoppingBag,
    badge: "Best Local Price",
    title: "HP, Lenovo, Asus & Custom PCs",
    desc: "Compare sealed multi-brand laptops side-by-side or commission a custom Intel / AMD Ryzen / RTX rig built with boxed parts.",
    perks: ["100% Sealed Manufacturer Units", "Custom PC Stress-Tested Live", "3-Yr Component Warranty"],
    deskId: "trunk-road" as const,
    waText:
      "Hi JK Computers (094404 55087), I want a sales quote for a multi-brand laptop or custom desktop PC.",
  },
  {
    id: "sales-printers",
    icon: Printer,
    badge: "Original Stock",
    title: "Printers, Scanners & Genuine Inks",
    desc: "Canon MegaTank, Epson EcoTank, and HP LaserJet printers stocked alongside 100% hologram-verified ink bottles and toners.",
    perks: ["Free Initial Ink Setup", "Sealed OEM Bottles Only", "Bulk Print-Shop Pricing"],
    deskId: "vrc-centre" as const,
    waText:
      "Hi JK Computers, I want pricing for a new Canon/Epson/HP printer or original ink & toner packs.",
  },
  {
    id: "sales-b2b",
    icon: FileText,
    badge: "18% GST Credit",
    title: "Corporate Bulk, CCTV & Omada Wi-Fi",
    desc: "Turnkey office setups, school computer labs, TP-Link Omada Wi-Fi networks, and IP CCTV with formal proforma & GST invoicing.",
    perks: ["Same-Day Formal Quotation", "100% GST Tax Invoice", "Priority On-Site Installation"],
    deskId: "trunk-road" as const,
    waText:
      "Hi JK Computers B2B Desk (094404 55087), we need a bulk GST sales quotation for our office/institution.",
  },
];

const REPAIR_FAULTS = [
  {
    id: "no-power",
    label: "Dead / No Power / Liquid Spill",
    turnaround: "24 – 48 Hours",
    visual: "execution" as const,
    summary:
      "Board-level power-rail tracing, MOSFET/IC micro-soldering, and ultrasonic liquid-damage cleaning inside our ESD-safe Nellore lab.",
    checklist: [
      "Zero upfront walk-in checking fee",
      "Written estimate on WhatsApp before work begins",
      "Up to 70% cheaper than full motherboard replacement",
    ],
  },
  {
    id: "screen-hinge",
    label: "Cracked Screen / Broken Hinge",
    turnaround: "1 – 3 Hours",
    visual: "intake" as const,
    summary:
      "Original FHD, 144Hz Gaming, Touch & MacBook displays alongside precision brass-mount hinge fabrication so lids open like new.",
    checklist: [
      "Zero dead-pixel inspection at pickup",
      "Display & Wi-Fi cable tension routing",
      "Clear part warranty on GST invoice",
    ],
  },
  {
    id: "slow-overheat",
    label: "Slow PC / Overheating / Battery",
    turnaround: "30 – 60 Mins",
    visual: "handover" as const,
    summary:
      "5x faster boot with Gen4 NVMe SSD cloning (zero data loss), RAM expansion, original battery swaps, and thermal paste repasting.",
    checklist: [
      "Zero data loss OS & software migration",
      "Deep fan & heatsink dust cleaning",
      "Live boot & thermal benchmark test",
    ],
  },
  {
    id: "printer-fault",
    label: "Printer Jam / Missing Colors / Reset",
    turnaround: "Same Day",
    visual: "diagnostics" as const,
    summary:
      "Printhead recovery, air-lock tube purging, waste-ink pad resets, and LaserJet fuser/roller servicing for Canon, Epson & HP.",
    checklist: [
      "Nozzle check printout shown live",
      "Original rollers, fuser sleeves & inks",
      "15-min express LaserJet toner refilling",
    ],
  },
];

const FORM_TOPICS = [
  "General Inquiry",
  "New Laptop / Dell Exclusive Quote",
  "Chip-Level Laptop / MacBook Repair",
  "Custom PC Build / Config PDF",
  "Printer, Ink & Cartridge Service",
  "Corporate IT AMC / Bulk GST Supply",
  "Omada Wi-Fi & CCTV Site Survey",
] as const;

const CONTACT_FAQS = [
  {
    q: "How fast will I get a reply on Smart WhatsApp Support?",
    a: "During working hours (Mon–Sat, 10:00 AM – 8:30 PM; Dell Store open Sunday 11:00 AM – 7:00 PM), our Nellore store desks typically reply within 5 to 15 minutes with live stock or repair estimates.",
  },
  {
    q: "Can I send photos of my broken screen, error code, or PC parts list on WhatsApp?",
    a: "Yes—attaching a clear photo of your laptop model sticker, damage, or PC Studio PDF to 094404 55087 lets our technicians confirm exact part availability and pricing before you even leave home.",
  },
  {
    q: "Which number should I call for urgent repairs or corporate AMC support?",
    a: "Call our primary desk directly at 094404 55087. We coordinate across all 3 Nellore branches and dispatch field engineers for active Corporate AMC clients.",
  },
];

function resolveHashToSection(rawHash: string): ContactSectionKey | null {
  const clean = rawHash.replace(/^#/, "").toLowerCase().trim();
  if (!clean) return null;
  if (clean.includes("whats") || clean.includes("chat") || clean.includes("smart")) {
    return "whatsapp";
  }
  if (clean.includes("sale") || clean.includes("buy") || clean.includes("quote") || clean.includes("b2b")) {
    return "sales";
  }
  if (clean.includes("repair") || clean.includes("lab") || clean.includes("service") || clean.includes("support")) {
    return "repair";
  }
  if (clean.includes("form") || clean.includes("general") || clean.includes("message") || clean.includes("callback")) {
    return "form";
  }
  return null;
}

export default function ContactClient({
  initialSection = "whatsapp",
  initialTopic,
}: {
  initialSection?: ContactSectionKey;
  initialTopic?: string;
}) {
  const [activeNav, setActiveNav] = useState<ContactSectionKey>(initialSection);

  // Smart WhatsApp Router state
  const [selectedWaRouteId, setSelectedWaRouteId] = useState<string>(
    SMART_WA_ROUTES[0].id
  );
  const [waCustomNote, setWaCustomNote] = useState<string>("");

  // Repair Support quick-triage state
  const [activeFaultId, setActiveFaultId] = useState<string>(REPAIR_FAULTS[0].id);

  // General Contact Form state
  const [formTopic, setFormTopic] = useState<string>(
    initialTopic || FORM_TOPICS[0]
  );
  const [formBranchId, setFormBranchId] = useState<BranchDesk["id"]>("trunk-road");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [callbackSlot, setCallbackSlot] = useState("Anytime Today");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 500], [0, 110]);

  const activeWaRoute =
    SMART_WA_ROUTES.find((r) => r.id === selectedWaRouteId) ?? SMART_WA_ROUTES[0];
  const activeWaDesk =
    BRANCH_DESKS.find((b) => b.id === activeWaRoute.deskId) ?? BRANCH_DESKS[0];

  const finalSmartWaMessage = waCustomNote.trim()
    ? `${activeWaRoute.template}\nExtra Details: ${waCustomNote.trim()}`
    : activeWaRoute.template;

  const finalSmartWaUrl = `https://wa.me/${activeWaDesk.digits}?text=${encodeURIComponent(
    finalSmartWaMessage
  )}`;

  const activeFault =
    REPAIR_FAULTS.find((f) => f.id === activeFaultId) ?? REPAIR_FAULTS[0];

  const selectedFormBranch =
    BRANCH_DESKS.find((b) => b.id === formBranchId) ?? BRANCH_DESKS[0];

  const buildFormattedInquiry = () =>
    [
      `Hi JK Computers (${selectedFormBranch.shortLabel}),`,
      `• Topic: ${formTopic}`,
      customerName ? `• Name: ${customerName}` : null,
      customerPhone ? `• Phone: ${customerPhone}` : null,
      `• Preferred Callback: ${callbackSlot}`,
      details ? `• Message: ${details}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = buildFormattedInquiry();
    const url = `https://wa.me/${selectedFormBranch.digits}?text=${encodeURIComponent(
      message
    )}`;
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedInquiry());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const jumpToSection = (key: ContactSectionKey) => {
    setActiveNav(key);
    const el = document.getElementById(key);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Sync with dropdown hash links (#whatsapp, #sales, #repair, #form / #general)
  useEffect(() => {
    const syncHash = () => {
      const resolved = resolveHashToSection(window.location.hash);
      if (resolved) {
        setActiveNav(resolved);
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

  // Scroll to initial sub-route section if opened via /contact/sales, /contact/repair, etc.
  useEffect(() => {
    if (!window.location.hash && initialSection !== "whatsapp") {
      const target = document.getElementById(initialSection);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
  }, [initialSection]);

  return (
    <main className="bg-white min-h-screen overflow-x-clip">
      <PageScrollBar />

      {/* HERO + 4-ITEM CONTACT NAVIGATION STRIP */}
      <section className="relative pt-28 sm:pt-34 pb-14 sm:pb-18 bg-gradient-to-b from-[#f8fafc] via-white to-white border-b border-slate-200/80 overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={{ y: orbY }}
          className="pointer-events-none absolute -top-20 right-[-8%] w-[34rem] h-[34rem] rounded-full bg-emerald-100/65 blur-[110px]"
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
            <span className="text-blue-600">Contact &amp; Support Hub</span>
          </motion.nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-700 mb-4"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Direct Nellore Desks • Zero Call Centers
              </motion.span>
              <KineticTitle
                text="Reach the Right"
                accent="JK Computers Desk."
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed mt-4"
              >
                Skip automated IVR menus—connect straight to our chip-level lab
                technicians, Dell Exclusive advisors, or B2B sales team on
                WhatsApp, phone, or our instant callback form.
              </motion.p>
            </div>

            <motion.a
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              href={REPAIR_DESK.telHref}
              className="shrink-0 inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-md transition-all"
            >
              <span className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <PhoneCall size={18} />
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">
                  Primary Nellore Helpline
                </p>
                <p className="text-base sm:text-lg font-black text-slate-950">
                  {REPAIR_DESK.displayNumber}
                </p>
              </div>
            </motion.a>
          </div>

          {/* 4-Card Interactive Jump Strip (Matches Contact Dropdown 1:1) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_JUMP_TABS.map((tab, idx) => {
              const isSelected = activeNav === tab.key;
              return (
                <motion.button
                  key={tab.key}
                  type="button"
                  onClick={() => jumpToSection(tab.key)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.26 + idx * 0.06 }}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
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
                    {tab.sub}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm sm:text-base font-black tracking-tight">
                      {tab.label}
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
      {/* SECTION 1: SMART WHATSAPP SUPPORT (#whatsapp)                      */}
      {/* ================================================================= */}
      <section
        id="whatsapp"
        className="scroll-mt-28 py-18 sm:py-24 bg-[#f8fafc] border-b border-slate-200/80"
      >
        <span id="smart-whatsapp" className="block scroll-mt-28" aria-hidden="true" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-700 mb-3">
              <WhatsAppGlyph className="w-3.5 h-3.5" />
              01 • Smart WhatsApp Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Instant Routing to the{" "}
              <span className="text-emerald-600">Exact Specialist Desk.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
              Pick your topic below—we automatically route your message to the
              right Nellore branch with a clear, pre-filled brief so you get an
              answer in minutes.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: 6 Smart Intent Selector Tiles (7 Cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SMART_WA_ROUTES.map((route, idx) => {
                const isSelected = route.id === selectedWaRouteId;
                return (
                  <RevealBlock
                    key={route.id}
                    direction={idx % 2 === 0 ? "left" : "right"}
                    delay={idx * 0.05}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedWaRouteId(route.id)}
                      className={`w-full h-full text-left rounded-[24px] p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-white border-emerald-500 ring-2 ring-emerald-100 shadow-[0_18px_46px_-22px_rgba(16,185,129,0.35)] -translate-y-0.5"
                          : "bg-white border-slate-200/90 hover:border-emerald-300 shadow-xs"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                              isSelected
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {route.tag}
                          </span>
                          {isSelected && (
                            <CheckCircle2 size={17} className="text-emerald-600" />
                          )}
                        </div>
                        <p className="text-base font-black text-slate-950">
                          {route.title}
                        </p>
                      </div>
                      <p className="text-xs font-semibold text-slate-500 mt-3">
                        {route.responseEta}
                      </p>
                    </button>
                  </RevealBlock>
                );
              })}
            </div>

            {/* Right: Live Animated WhatsApp Message Preview Card (5 Cols) */}
            <RevealBlock direction="right" className="lg:col-span-5">
              <div className="h-full rounded-[32px] bg-white border border-emerald-200/90 p-6 sm:p-8 shadow-[0_24px_64px_-28px_rgba(16,185,129,0.22)] flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-5">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/25">
                        <WhatsAppGlyph className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                          Routed Desk • {activeWaDesk.storeNumber}
                        </p>
                        <p className="text-sm sm:text-base font-black text-slate-950">
                          {activeWaDesk.shortLabel}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Online
                    </span>
                  </div>

                  {/* Animated Chat Bubble Preview */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWaRoute.id}
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.28 }}
                      className="rounded-2xl rounded-tl-sm bg-emerald-50/90 border border-emerald-200/80 p-4 mb-5"
                    >
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 mb-1.5">
                        Live Message Preview
                      </p>
                      <p className="text-sm font-medium text-slate-800 leading-relaxed whitespace-pre-line">
                        {finalSmartWaMessage}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Optional Quick Detail Input */}
                  <div>
                    <label
                      htmlFor="smart-wa-note"
                      className="block text-xs font-bold text-slate-600 mb-1.5"
                    >
                      Add Model Name or Quick Note (Optional)
                    </label>
                    <input
                      id="smart-wa-note"
                      type="text"
                      value={waCustomNote}
                      onChange={(e) => setWaCustomNote(e.target.value)}
                      placeholder="e.g. Dell Inspiron 15, screen flickering..."
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:outline-none text-sm font-medium text-slate-950"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <a
                    href={finalSmartWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm sm:text-base font-bold shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
                  >
                    <WhatsAppGlyph className="w-5 h-5" />
                    <span>Start WhatsApp Chat ({activeWaDesk.mobile})</span>
                    <ArrowUpRight size={16} />
                  </a>
                  <p className="text-[11px] font-semibold text-slate-500 text-center">
                    You can attach photos, error screenshots, or PC Studio PDFs
                    directly inside WhatsApp.
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: SALES INQUIRIES (#sales)                                */}
      {/* ================================================================= */}
      <section
        id="sales"
        className="scroll-mt-28 py-18 sm:py-24 bg-white border-b border-slate-200/80"
      >
        <span id="sales-inquiries" className="block scroll-mt-28" aria-hidden="true" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <RevealBlock className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700 mb-3">
                <ShoppingBag size={14} />
                02 • Sales Inquiries &amp; GST Quotes
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Live In-Store Pricing,{" "}
                <span className="text-blue-600">0% EMI &amp; Bulk Quotes.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
                Buying a single student laptop, a flagship RTX build, or 40
                office desktops? Message our sales counter for today&apos;s best
                Nellore pricing with sealed manufacturer warranty.
              </p>
            </RevealBlock>

            <RevealBlock direction="right" className="flex flex-wrap gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 text-xs font-bold text-slate-800">
                <BadgePercent size={14} className="text-blue-600" />
                0% No-Cost EMI
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 text-xs font-bold text-slate-800">
                <ShieldCheck size={14} className="text-blue-600" />
                100% GST Tax Invoice
              </span>
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SALES_CHANNELS.map((item, idx) => {
              const Icon = item.icon;
              const desk =
                BRANCH_DESKS.find((b) => b.id === item.deskId) ?? BRANCH_DESKS[0];
              const waLink = `https://wa.me/${desk.digits}?text=${encodeURIComponent(
                item.waText
              )}`;

              return (
                <RevealBlock
                  key={item.id}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={idx * 0.07}
                >
                  <article className="group h-full rounded-[30px] bg-[#f8fafc] hover:bg-white border border-slate-200/90 hover:border-blue-400 p-6 sm:p-7 shadow-xs hover:shadow-[0_24px_60px_-24px_rgba(37,99,235,0.2)] hover:-translate-y-1.5 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                          <Icon size={21} />
                        </span>
                        <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-[10px] font-extrabold uppercase tracking-wider text-blue-700">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-slate-950 tracking-tight mb-2 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {item.desc}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {item.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-center gap-2 text-xs font-bold text-slate-800"
                          >
                            <CheckCircle2
                              size={14}
                              className="text-blue-600 shrink-0"
                            />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-between px-4 py-3 rounded-full bg-slate-950 group-hover:bg-emerald-600 text-white text-xs font-bold transition-all"
                      >
                        <span className="inline-flex items-center gap-2">
                          <WhatsAppGlyph className="w-3.5 h-3.5" />
                          Ask Sales Price
                        </span>
                        <ArrowUpRight size={14} />
                      </a>
                      <a
                        href={desk.mobileHref}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 text-[11px] font-bold transition-colors"
                      >
                        <PhoneCall size={12} />
                        <span>
                          {desk.shortLabel}: {desk.mobile}
                        </span>
                      </a>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: REPAIR SUPPORT (#repair)                                */}
      {/* ================================================================= */}
      <section
        id="repair"
        className="scroll-mt-28 py-18 sm:py-24 bg-[#f8fafc] border-b border-slate-200/80"
      >
        <span id="repair-support" className="block scroll-mt-28" aria-hidden="true" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
            <RevealBlock className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-extrabold uppercase tracking-[0.16em] text-indigo-700 mb-3">
                <Wrench size={14} />
                03 • Direct Repair Support Desk
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Select Your Issue for{" "}
                <span className="text-blue-600">Instant Lab Guidance.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
                Zero upfront walk-in checking fee. Choose what your laptop, PC,
                or printer is doing to see turnaround time and message our
                senior technician at{" "}
                <strong className="text-slate-950">
                  {REPAIR_DESK.displayNumber}
                </strong>
                .
              </p>
            </RevealBlock>

            <RevealBlock direction="right" className="shrink-0">
              <Link
                href="/track-repair"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-sm font-bold shadow-md transition-all"
              >
                <span>Already Dropped Off? Track Repair</span>
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </RevealBlock>
          </div>

          {/* Interactive Fault Triage Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-8">
            {REPAIR_FAULTS.map((fault) => {
              const isCurrent = fault.id === activeFaultId;
              return (
                <button
                  key={fault.id}
                  type="button"
                  onClick={() => setActiveFaultId(fault.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    isCurrent
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
                  }`}
                >
                  {fault.label}
                </button>
              );
            })}
          </div>

          {/* Animated Repair Triage Showcase Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFault.id}
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.985 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
              className="rounded-[34px] bg-white border border-slate-200/90 p-6 sm:p-10 shadow-[0_24px_64px_-28px_rgba(15,23,42,0.14)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-extrabold text-blue-700">
                      <Cpu size={13} /> ESD-Safe Nellore Lab
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                      <Clock size={13} className="text-blue-600" />
                      Typical Turnaround: {activeFault.turnaround}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                    {activeFault.label}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeFault.summary}
                  </p>

                  <ul className="space-y-2.5">
                    {activeFault.checklist.map((pt) => (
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

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildRepairWhatsAppUrl(
                        `Hi JK Computers Repair Desk (094404 55087), I need repair support for: ${activeFault.label}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
                    >
                      <WhatsAppGlyph className="w-4 h-4" />
                      <span>WhatsApp Repair Lab ({REPAIR_DESK.displayNumber})</span>
                    </a>
                    <a
                      href={REPAIR_DESK.telHref}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md transition-all"
                    >
                      <PhoneCall size={15} />
                      <span>Call Technician</span>
                    </a>
                  </div>
                </div>

                {/* Modular Animated SVG Lab Visual */}
                <div className="lg:col-span-5">
                  <RepairStepVisual type={activeFault.visual} isActive />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4: GENERAL CONTACT FORM (#form / #general)                 */}
      {/* ================================================================= */}
      <section
        id="form"
        className="scroll-mt-28 py-18 sm:py-24 bg-white border-b border-slate-200/80"
      >
        {/* Hash Aliases */}
        <span id="general" className="block scroll-mt-28" aria-hidden="true" />
        <span id="contact-form" className="block scroll-mt-28" aria-hidden="true" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700 mb-3">
              <MessageSquareText size={14} />
              04 • General Contact &amp; Callback Form
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Send Us a Complete{" "}
              <span className="text-blue-600">Message or Callback Request.</span>
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Interactive General Contact Form (7 Cols) */}
            <RevealBlock direction="left" className="lg:col-span-7">
              <form
                onSubmit={handleFormSubmit}
                className="rounded-[34px] bg-[#f8fafc] border border-slate-200/90 p-7 sm:p-10 shadow-xs space-y-6"
              >
                {/* Topic Pills */}
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
                    1. Select Inquiry Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {FORM_TOPICS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFormTopic(item)}
                        className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          formTopic === item
                            ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                            : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preferred Branch */}
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
                    2. Choose Preferred Nellore Store
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {BRANCH_DESKS.map((br) => (
                      <button
                        key={br.id}
                        type="button"
                        onClick={() => setFormBranchId(br.id)}
                        className={`px-4 py-3 rounded-2xl text-xs font-extrabold border text-left transition-all cursor-pointer ${
                          formBranchId === br.id
                            ? "bg-blue-50 text-blue-800 border-blue-400 shadow-xs"
                            : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
                        }`}
                      >
                        <span className="block text-[10px] text-blue-600 mb-0.5">
                          {br.storeNumber}
                        </span>
                        {br.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name, Phone & Callback Time */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="gen-name"
                      className="block text-xs font-bold text-slate-600 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="gen-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 focus:border-blue-500 focus:outline-none text-sm font-semibold text-slate-950"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gen-phone"
                      className="block text-xs font-bold text-slate-600 mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="gen-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit mobile"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 focus:border-blue-500 focus:outline-none text-sm font-semibold text-slate-950"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gen-slot"
                      className="block text-xs font-bold text-slate-600 mb-1.5"
                    >
                      Best Callback Time
                    </label>
                    <select
                      id="gen-slot"
                      value={callbackSlot}
                      onChange={(e) => setCallbackSlot(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 focus:border-blue-500 focus:outline-none text-sm font-semibold text-slate-950"
                    >
                      <option>Anytime Today</option>
                      <option>Morning (10 AM – 1 PM)</option>
                      <option>Afternoon (1 PM – 5 PM)</option>
                      <option>Evening (5 PM – 8:30 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <label
                    htmlFor="gen-details"
                    className="block text-xs font-bold text-slate-600 mb-1.5"
                  >
                    Tell Us What You Need
                  </label>
                  <textarea
                    id="gen-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your device model, repair issue, budget, or institutional quantity..."
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 focus:border-blue-500 focus:outline-none text-sm font-medium text-slate-950 resize-none"
                  />
                </div>

                {/* Submit & Copy Controls */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm sm:text-base font-bold shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <WhatsAppGlyph className="w-5 h-5" />
                    <span>Send to {selectedFormBranch.shortLabel}</span>
                    <Send size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check size={15} className="text-emerald-600" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-2.5 text-xs sm:text-sm font-bold text-emerald-800"
                    >
                      <Sparkles size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        Your formatted request opened in WhatsApp for{" "}
                        {selectedFormBranch.label}. Tap Send in WhatsApp and our
                        desk will respond right away!
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </RevealBlock>

            {/* Right: All 3 Direct Branch Cards (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              {BRANCH_DESKS.map((br, idx) => (
                <RevealBlock key={br.id} direction="right" delay={idx * 0.08}>
                  <div className="rounded-[28px] bg-[#f8fafc] hover:bg-white border border-slate-200/90 hover:border-blue-300 p-6 shadow-xs hover:shadow-lg transition-all space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-600 mb-0.5">
                          {br.storeNumber}
                        </p>
                        <h3 className="text-lg font-black text-slate-950 leading-snug">
                          {br.label}
                        </h3>
                      </div>
                      <a
                        href={br.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white hover:bg-blue-600 text-slate-800 hover:text-white border border-slate-200 text-[11px] font-bold transition-colors"
                      >
                        <Navigation size={11} />
                        Maps
                      </a>
                    </div>

                    <p className="text-xs font-semibold text-slate-500">
                      {br.role}
                    </p>

                    <div className="space-y-1.5 pt-1 text-xs text-slate-600">
                      <p className="flex items-start gap-2">
                        <MapPin
                          size={14}
                          className="text-blue-600 shrink-0 mt-0.5"
                        />
                        <span className="font-semibold text-slate-800">
                          {br.address}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock size={14} className="text-blue-600 shrink-0" />
                        <span>{br.hours}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-2">
                      <a
                        href={br.mobileHref}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-xs font-extrabold transition-colors"
                      >
                        <PhoneCall size={13} />
                        <span>{br.mobile}</span>
                      </a>
                      <a
                        href={br.landlineHref}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-slate-900 text-slate-800 hover:text-white border border-slate-200 text-xs font-extrabold transition-colors"
                      >
                        <Phone size={13} />
                        <span>{br.landline}</span>
                      </a>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FAQS */}
      <section className="py-18 sm:py-22 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <RevealBlock className="text-center mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 mb-2">
              Quick Answers
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Support &amp; Inquiry FAQs
            </h2>
          </RevealBlock>
          <AnimatedFaqList items={CONTACT_FAQS} />
        </div>
      </section>
    </main>
  );
}
