import { DELL_STORE_DETAILS } from "@/data/dellStoreData";

export type DellSectionKey =
  | "showcase"
  | "laptops"
  | "accessories"
  | "offers"
  | "outlet";

export interface DellTabMeta {
  key: DellSectionKey;
  label: string;
  shortLabel: string;
  href: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  stats: { value: string; label: string }[];
}

export interface DellSystemModel {
  id: string;
  series: "XPS" | "Alienware" | "Latitude" | "Inspiron & Vostro" | "OptiPlex & AIO";
  category: "Creator" | "Gaming" | "Business" | "Student & Office" | "Desktops";
  name: string;
  tagline: string;
  processor: string;
  graphics: string;
  display: string;
  memory: string;
  badge: string;
  idealFor: string;
}

export interface DellAccessoryItem {
  id: string;
  category: "Monitors" | "Power & Docks" | "Gaming Gear" | "Bags & Audio";
  name: string;
  badge: string;
  desc: string;
  highlights: string[];
}

export interface DellOfferPerk {
  id: string;
  tag: string;
  title: string;
  benefit: string;
  desc: string;
  points: string[];
}

export const DELL_TABS: DellTabMeta[] = [
  {
    key: "showcase",
    label: "Dell & Alienware Showcase",
    shortLabel: "Showcase",
    href: "/dell-exclusive",
    eyebrow: "Authorized Dell Technologies Store",
    title: "Experience Dell & Alienware",
    titleAccent: "Hands-On in Nellore.",
    description:
      "Compare OLED displays, precision keyboards, and gaming thermals live at our dedicated Madras Bus Stand showroom—backed by official Dell India warranty, sealed retail stock, and free first-day setup.",
    stats: [
      { value: "100%", label: "Factory-Sealed Authentic Units" },
      { value: "Live Demo", label: "XPS, Alienware, Latitude & Inspiron" },
      { value: "0% EMI", label: "Instant Paperless In-Store Finance" },
    ],
  },
  {
    key: "laptops",
    label: "Latest Laptops & Desktops",
    shortLabel: "Laptops & PCs",
    href: "/dell-exclusive/laptops",
    eyebrow: "2026 Dell Hardware Lineup",
    title: "Latest Dell Laptops",
    titleAccent: "& Enterprise Desktops.",
    description:
      "Filter across Intel Core Ultra AI laptops, Alienware RTX gaming rigs, Latitude business fleets, and clean OptiPlex All-in-One desktops—all available with live in-store testing and GST invoicing.",
    stats: [
      { value: "Core Ultra", label: "Latest AI-Ready Processors" },
      { value: "RTX 40/50", label: "Alienware & G-Series Gaming" },
      { value: "GST Ready", label: "Personal, Student & Corporate Billing" },
    ],
  },
  {
    key: "accessories",
    label: "Genuine OEM Accessories",
    shortLabel: "OEM Accessories",
    href: "/dell-exclusive/accessories",
    eyebrow: "100% Authentic Dell Peripherals",
    title: "Genuine Dell Monitors,",
    titleAccent: "Docks & OEM Parts.",
    description:
      "Protect your laptop's battery health and power rails with hologram-verified Dell adapters, USB-C Thunderbolt docks, UltraSharp monitors, Alienware peripherals, and protective eco-loop backpacks.",
    stats: [
      { value: "OEM Only", label: "Zero Third-Party Charger Risks" },
      { value: "4K & 180Hz", label: "UltraSharp & Gaming Displays" },
      { value: "Official", label: "Dell Service-Tag Warranty Covered" },
    ],
  },
  {
    key: "offers",
    label: "In-Store Offers",
    shortLabel: "In-Store Offers",
    href: "/dell-exclusive/offers",
    eyebrow: "Exclusive Nellore Showroom Benefits",
    title: "0% EMI, Exchange &",
    titleAccent: "In-Store Dell Offers.",
    description:
      "Unlock benefits online marketplaces cannot match—instant old-laptop exchange valuation, student bundles, corporate GST input-credit savings, 0% No-Cost EMI, and complimentary old-to-new data migration.",
    stats: [
      { value: "0% EMI", label: "3 to 12 Months Flexible Plans" },
      { value: "Exchange", label: "Instant Value on Your Old Laptop" },
      { value: "Free Setup", label: "OS Tuning & Old Data Migration" },
    ],
  },
  {
    key: "outlet",
    label: "Madras Bus Stand Outlet",
    shortLabel: "Madras Bus Stand",
    href: "/dell-exclusive/outlet",
    eyebrow: "Store 02 • Dedicated Dell Outlet",
    title: "Visit Our Madras Bus",
    titleAccent: "Stand Dell Showroom.",
    description:
      "Walk into our dedicated Dell Exclusive showroom near Madras Bus Stand, Nellore. Watch our live store tour, browse all 10 interior showroom photos, or get instant Google Maps directions.",
    stats: [
      { value: "7 Days", label: "Open Mon–Sat & Sunday Hours" },
      { value: "10 Photos", label: "Full Showroom Interior Walkthrough" },
      { value: "Direct Desk", label: "Mobile, Landline & WhatsApp Support" },
    ],
  },
];

export const DELL_SYSTEMS: DellSystemModel[] = [
  {
    id: "xps-14-16",
    series: "XPS",
    category: "Creator",
    name: "Dell XPS 14 & XPS 16",
    tagline: "CNC machined aluminum with edge-to-edge OLED clarity.",
    processor: "Intel Core Ultra 7 / 9 (AI NPU)",
    graphics: "Intel Arc / NVIDIA GeForce RTX 4060",
    display: "3.2K OLED Touch • 120Hz",
    memory: "16GB / 32GB LPDDR5x • 1TB NVMe",
    badge: "Flagship Creator",
    idealFor: "Founders, Architects & 4K Editors",
  },
  {
    id: "alienware-m16",
    series: "Alienware",
    category: "Gaming",
    name: "Alienware m16 R2 & x16",
    tagline: "Cryo-Tech vapor cooling engineered for sustained max FPS.",
    processor: "Intel Core Ultra 9 / Ryzen 9 HX",
    graphics: "NVIDIA RTX 4070 / 4080 / 50-Series",
    display: "QHD+ 240Hz • 100% DCI-P3 • G-SYNC",
    memory: "16GB / 32GB DDR5 • Dual Gen4 NVMe",
    badge: "Apex Gaming",
    idealFor: "Competitive Gamers, 3D & AI Workloads",
  },
  {
    id: "dell-g15-g16",
    series: "Alienware",
    category: "Gaming",
    name: "Dell G15 & G16 Gaming",
    tagline: "High-wattage RTX performance tuned for engineering & gaming.",
    processor: "Intel Core i7 HX / AMD Ryzen 7",
    graphics: "NVIDIA GeForce RTX 4050 / 4060",
    display: "FHD+ 165Hz / QHD+ 240Hz",
    memory: "16GB DDR5 • 1TB SSD",
    badge: "Best Seller",
    idealFor: "B.Tech, CAD, Unreal & AAA Gaming",
  },
  {
    id: "latitude-5450-7450",
    series: "Latitude",
    category: "Business",
    name: "Dell Latitude 5000 & 7000 Series",
    tagline: "Featherweight durability with enterprise security & ProSupport.",
    processor: "Intel Core Ultra 5 / 7 vPro",
    graphics: "Intel Integrated / Arc Pro",
    display: "14\" FHD+ Anti-Glare • ComfortView+",
    memory: "16GB DDR5 • 512GB / 1TB NVMe",
    badge: "Corporate Choice",
    idealFor: "Executives, Hospitals, CA Firms & Offices",
  },
  {
    id: "inspiron-14-15-plus",
    series: "Inspiron & Vostro",
    category: "Student & Office",
    name: "Dell Inspiron 14, 15 & 2-in-1",
    tagline: "Reliable all-day battery, crisp screens, and silent thermals.",
    processor: "Intel Core 5 / Core i5 / Ryzen 5",
    graphics: "Intel Iris Xe / AMD Radeon",
    display: "14\" / 15.6\" FHD 120Hz ComfortView",
    memory: "16GB RAM • 512GB / 1TB NVMe SSD",
    badge: "Student Favorite",
    idealFor: "College, Coding, Tally & Everyday Work",
  },
  {
    id: "optiplex-aio",
    series: "OptiPlex & AIO",
    category: "Desktops",
    name: "Dell OptiPlex Tower & All-in-One",
    tagline: "Single-cable desk elegance built for 24/7 commercial uptime.",
    processor: "Intel Core i5 / i7 14th Gen",
    graphics: "Intel UHD / Optional Discrete GPU",
    display: "24\" / 27\" InfinityEdge FHD IPS",
    memory: "16GB DDR5 • 512GB NVMe + HDD Bay",
    badge: "Desk Ready",
    idealFor: "Billing Counters, Clinics, Labs & Home Offices",
  },
];

export const DELL_ACCESSORIES: DellAccessoryItem[] = [
  {
    id: "ultrasharp-monitors",
    category: "Monitors",
    name: "Dell UltraSharp & S-Series Monitors",
    badge: "4K & 120Hz",
    desc: "Color-calibrated IPS Black, 4K USB-C hub displays, and smooth 24\"–32\" monitors with ComfortView Plus eye protection.",
    highlights: [
      "Single-cable 90W USB-C power & video",
      "Height, tilt & pivot ergonomic stands",
      "3-Year Dell Advanced Exchange Warranty",
    ],
  },
  {
    id: "wd22tb4-dock",
    category: "Power & Docks",
    name: "Dell Thunderbolt 4 & USB-C Docks",
    badge: "Pro Desk",
    desc: "Connect dual 4K monitors, gigabit Ethernet, keyboard, and 130W fast charging to your XPS or Latitude with one cable.",
    highlights: [
      "Up to 130W express power delivery",
      "Multi-display DisplayPort & HDMI outputs",
      "Zero-driver plug & play on Dell laptops",
    ],
  },
  {
    id: "oem-adapters",
    category: "Power & Docks",
    name: "Original 65W / 130W / 240W Dell Adapters",
    badge: "100% Genuine",
    desc: "Voltage-regulated authentic Dell barrel and USB-C PD chargers that protect your motherboard charging IC and battery lifespan.",
    highlights: [
      "Exact Dell smart-pin ID chip built in",
      "Prevents battery warning & throttling",
      "Instant compatibility test in-store",
    ],
  },
  {
    id: "alienware-peripherals",
    category: "Gaming Gear",
    name: "Alienware Keyboards, Mice & Headsets",
    badge: "Esports Grade",
    desc: "Tri-mode wireless gaming mice, hot-swappable mechanical keyboards, and Dolby Atmos headsets engineered for precision.",
    highlights: [
      "Ultra-low latency 2.4GHz wireless",
      "Per-key AlienFX RGB sync",
      "Live feel check available at showroom",
    ],
  },
  {
    id: "km-wireless",
    category: "Gaming Gear",
    name: "Dell Pro Wireless Keyboard & Mouse Combos",
    badge: "36-Mo Battery",
    desc: "Whisper-quiet multi-device RF + Bluetooth office combos (KM5221W / KM7321W) built for clean desks and long typing hours.",
    highlights: [
      "Switch across 3 devices instantly",
      "Up to 36 months battery endurance",
      "Spill-resistant full-size key layout",
    ],
  },
  {
    id: "ecoloop-backpacks",
    category: "Bags & Audio",
    name: "Dell EcoLoop Pro & Alienware Backpacks",
    badge: "Weather-Shield",
    desc: "360-degree foam laptop cushioning, water-resistant fabric, and luggage pass-through straps designed for daily Nellore travel.",
    highlights: [
      "Dedicated scratch-free 14\"–17\" sleeves",
      "Shock-absorbing base protection",
      "Official Dell travel warranty",
    ],
  },
];

export const DELL_OFFERS: DellOfferPerk[] = [
  {
    id: "zero-emi",
    tag: "Instant Finance",
    title: "0% No-Cost EMI & Easy Monthly Plans",
    benefit: "Zero Hidden Charges",
    desc: "Split your Dell laptop or monitor purchase across 3, 6, 9, or 12 months via Bajaj Finserv, HDFC, ICICI, SBI, Axis, Kotak, and IDFC FIRST.",
    points: [
      "Paperless KYC approval inside the store",
      "Zero down-payment options on select models",
      "Works across XPS, Alienware, Inspiron & AIOs",
    ],
  },
  {
    id: "exchange-bonus",
    tag: "Trade-In",
    title: "Instant Old Laptop Exchange Bonus",
    benefit: "Up to ₹25,000 Value",
    desc: "Bring your existing working laptop of any brand for an open, live physical valuation deducted directly from your new Dell invoice.",
    points: [
      "10-minute transparent diagnostic check",
      "Zero waiting for courier pickup or deductions",
      "Free full data transfer before wiping old unit",
    ],
  },
  {
    id: "student-bundle",
    tag: "Campus Special",
    title: "Student & Coding Bundle Savings",
    benefit: "Carry Bag + Warranty Perks",
    desc: "Show your college or school ID at our Madras Bus Stand showroom for discounted extended warranty packs and genuine Dell accessory bundles.",
    points: [
      "Official Dell Accidental Damage add-ons",
      "Free Windows, MS Office & driver tuning",
      "Special bundle pricing on wireless combos",
    ],
  },
  {
    id: "gst-corporate",
    tag: "B2B Advantage",
    title: "100% GST Input Credit & Bulk Discounts",
    benefit: "Save 18% GST Input",
    desc: "Registered businesses, doctors, CA offices, and institutions receive compliant GST tax invoices and tiered multi-unit Dell Latitude pricing.",
    points: [
      "Same-day formal proforma quotation",
      "Pre-imaged setup ready for office network",
      "Dedicated JK Computers post-sales support",
    ],
  },
];

export const DELL_FAQS = [
  {
    q: "Why buy from JK Computers Dell Exclusive instead of ordering online?",
    a: "You inspect the exact display, keyboard, and sealed serial number live before paying—plus you receive free first-day Windows setup, old laptop data transfer, official Dell India warranty, and direct local support in Nellore.",
  },
  {
    q: "Can I check stock for a specific Dell model before visiting Madras Bus Stand?",
    a: "Yes. Tap any WhatsApp button on this page to send your preferred model or budget directly to our Dell Exclusive desk and confirm live availability immediately.",
  },
  {
    q: "Do you provide official Dell extended warranty and Accidental Damage Protection?",
    a: "Yes. We register your service tag officially on Dell India systems and can add 1-year or 2-year ProSupport / Accidental Damage Protection right at billing.",
  },
  {
    q: "Is GST invoicing and 0% EMI available on all Dell models?",
    a: "Yes. Both compliant GST business billing and instant 0% No-Cost EMI (via major banks and Bajaj Finserv) are available directly at our showroom.",
  },
];

export function resolveDellSection(slugParts?: string[]): DellSectionKey {
  const joined = (slugParts ?? []).join("/").toLowerCase().trim();
  if (!joined || joined === "showcase" || joined === "overview") return "showcase";
  if (
    joined.includes("laptop") ||
    joined.includes("desktop") ||
    joined.includes("product") ||
    joined.includes("lineup") ||
    joined.includes("model")
  ) {
    return "laptops";
  }
  if (
    joined.includes("access") ||
    joined.includes("oem") ||
    joined.includes("monitor") ||
    joined.includes("peripheral")
  ) {
    return "accessories";
  }
  if (
    joined.includes("offer") ||
    joined.includes("emi") ||
    joined.includes("deal") ||
    joined.includes("exchange")
  ) {
    return "offers";
  }
  if (
    joined.includes("outlet") ||
    joined.includes("madras") ||
    joined.includes("store") ||
    joined.includes("branch") ||
    joined.includes("location") ||
    joined.includes("tour")
  ) {
    return "outlet";
  }
  return "showcase";
}

export function buildDellWhatsAppUrl(message: string): string {
  return `https://wa.me/${DELL_STORE_DETAILS.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}
