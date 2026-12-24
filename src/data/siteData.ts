export interface TrustMetric {
  value: string;
  label: string;
  sublabel: string;
  accent?: boolean;
}

export interface BrandPartner {
  name: string;
  category: string;
  accent: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
  href: string;
  featured?: boolean;
  dark?: boolean;
}

export interface RepairStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface BranchSocials {
  facebook: string;
  instagram: string;
  youtube: string;
}

export interface BranchInfo {
  id: string;
  storeNumber: string;
  name: string;
  shortName: string;
  badge: string;
  tagline: string;
  address: string;
  landmark: string;
  hours: string;
  sundayHours: string;
  landline: string;
  landlineHref: string;
  mobile: string;
  mobileHref: string;
  whatsapp: string;
  whatsappMessage: string;
  mapUrl: string;
  specialties: string[];
  videoSrc?: string;
  posterSrc?: string;
  fallbackImage: string;
  socials: BranchSocials;
}

export interface CustomPcTier {
  id: string;
  name: string;
  tagline: string;
  priceRange: string;
  badge: string;
  specs: string[];
  image: string;
}

export const COMPANY_INFO = {
  name: "JK COMPUTERS",
  city: "Nellore",
  establishedYear: 2001,
  yearsOfExperience: "25+",
  tagline: "A-to-Z IT Hardware, Retail & Chip-Level Engineering",
  emiPartner: "Bajaj Finserv 0% EMI Available",
};

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: "25+",
    label: "Years of Trust",
    sublabel: "Serving Nellore Since 2001",
  },
  {
    value: "A–Z",
    label: "IT Solutions",
    sublabel: "Sales, Spares & Chip-Level Lab",
  },
  {
    value: "3",
    label: "Nellore Branches",
    sublabel: "Main Store • Dell Exclusive • 3rd Branch",
  },
  {
    value: "25k+",
    label: "Devices Restored",
    sublabel: "100% Genuine OEM Spares",
  },
  {
    value: "0% EMI",
    label: "Easy Finance",
    sublabel: "Bajaj Finserv & Instant Approval",
    accent: true,
  },
];

export const BRAND_PARTNERS: BrandPartner[] = [
  { name: "DELL", category: "Exclusive Partner", accent: "group-hover:text-blue-600" },
  { name: "ALIENWARE", category: "Flagship Gaming", accent: "group-hover:text-cyan-600" },
  { name: "Apple", category: "MacBook & iMac Lab", accent: "group-hover:text-slate-950" },
  { name: "HP", category: "Laptops & LaserJet", accent: "group-hover:text-sky-600" },
  { name: "Lenovo", category: "ThinkPad & Legion", accent: "group-hover:text-red-600" },
  { name: "ASUS", category: "ROG & ZenBook", accent: "group-hover:text-indigo-600" },
  { name: "MSI", category: "Motherboards & GPUs", accent: "group-hover:text-red-700" },
  { name: "intel", category: "Core & Core Ultra", accent: "group-hover:text-blue-700" },
  { name: "AMD", category: "Ryzen Processors", accent: "group-hover:text-orange-600" },
  { name: "NVIDIA", category: "RTX Workstations", accent: "group-hover:text-emerald-600" },
  { name: "Canon", category: "MegaTank & Genuine Inks", accent: "group-hover:text-rose-600" },
  { name: "EPSON", category: "EcoTank & Ink Systems", accent: "group-hover:text-blue-800" },
  { name: "TP-Link Omada", category: "Enterprise Networking", accent: "group-hover:text-teal-600" },
  { name: "SanDisk", category: "Storage & Flash Media", accent: "group-hover:text-red-600" },
];

export const A_TO_Z_SERVICES: ServicePillar[] = [
  {
    id: "chip-level-repair",
    title: "Chip-Level Laptop & Desktop Lab",
    tag: "ESD-Safe Diagnostics",
    summary:
      "Motherboard micro-soldering, BGA rework, broken hinge fabrication, OEM display/battery swaps, and MacBook logic board repairs.",
    highlights: ["Free Initial Check", "Genuine OEM Spares", "Same-Day Express Repairs"],
    href: "/services/laptop-repair",
    featured: true,
    dark: true,
  },
  {
    id: "dell-exclusive",
    title: "Dell Exclusive & Multi-Brand Retail",
    tag: "0% EMI Available",
    summary:
      "Hands-on showcase for Dell XPS, Inspiron, Latitude, and Alienware alongside HP, Lenovo, and Asus laptops with official brand warranty.",
    highlights: ["Bajaj Finserv 0% EMI", "GST Billing for Business", "Data Migration Included"],
    href: "/dell-exclusive",
  },
  {
    id: "custom-pcs",
    title: "Custom Gaming & Studio PCs",
    tag: "Intel • Ryzen • MSI",
    summary:
      "Hand-built high-airflow workstations and RTX gaming rigs assembled with genuine boxed CPUs, motherboards, DDR5, and Gen4 NVMe.",
    highlights: ["Zero-Bottleneck Spec Match", "Stress-Tested Before Delivery", "Clean Cable Management"],
    href: "/custom-pc",
  },
  {
    id: "printers-inks",
    title: "Printers, Scanners & Genuine Inks",
    tag: "Canon • Epson • HP",
    summary:
      "Complete printer sales, MegaTank/EcoTank service, LaserJet fuser repair, and 100% original ink bottles and toner cartridges.",
    highlights: ["Original Ink Bottles", "Head Cleaning & Calibration", "High-Yield Toners"],
    href: "/services/printer-repair",
  },
  {
    id: "networking-cctv",
    title: "Enterprise Networking & CCTV",
    tag: "TP-Link Omada & IP",
    summary:
      "Structured office Wi-Fi, Omada access points, managed switches, gigabit cabling, and HD/IP CCTV surveillance setups.",
    highlights: ["Multi-Floor Wi-Fi Mesh", "Remote Mobile Viewing", "Office & Campus Scale"],
    href: "/services/networking",
  },
  {
    id: "corporate-amc",
    title: "Corporate IT AMC & Bulk Supply",
    tag: "Schools • Hospitals • Offices",
    summary:
      "Dedicated Annual Maintenance Contracts with preventive checkups, rapid SLA response, and bulk IT hardware procurement across Nellore.",
    highlights: ["Priority On-Site Support", "Fleet Health Audits", "Dedicated Account Desk"],
    href: "/services/it-amc",
    featured: true,
  },
];

export const REPAIR_JOURNEY_STEPS: RepairStep[] = [
  {
    step: "01",
    title: "Drop-Off or Instant Booking",
    duration: "5 Mins",
    description:
      "Walk into any of our 3 Nellore branches or open a ticket via WhatsApp with a transparent digital job card.",
    highlights: ["Digital Job Sheet ID", "Zero Upfront Check Fee"],
  },
  {
    step: "02",
    title: "Board-Level Diagnostics",
    duration: "1 – 2 Hours",
    description:
      "Senior engineers test power rails, thermals, and schematics to pinpoint the exact fault before any work begins.",
    highlights: ["Upfront Cost Estimate", "Repair Only On Approval"],
  },
  {
    step: "03",
    title: "OEM & Chip-Level Execution",
    duration: "Same Day – 48 Hrs",
    description:
      "Repaired inside our ESD-safe lab with genuine OEM components, BGA rework stations, and live status updates.",
    highlights: ["100% Genuine Spares", "25+ Years Lab Expertise"],
  },
  {
    step: "04",
    title: "Stress-Test & Warranty Handover",
    duration: "Verified Delivery",
    description:
      "Every machine clears thermal, battery, and stability tests before delivery—backed by a clear service warranty.",
    highlights: ["Multi-Point QA Check", "Backed by Part Warranty"],
  },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: "trunk-road",
    storeNumber: "STORE 01",
    name: "JK Computers — Main Showroom & Lab",
    shortName: "Trunk Road (Main)",
    badge: "Flagship A-to-Z IT Hub",
    tagline:
      "Multi-brand laptops, custom Intel/Ryzen PCs, Canon & Epson inks, Omada networking, CCTV & chip-level repair lab.",
    address: "Trunk Road, Nellore, Andhra Pradesh 524001",
    landmark: "Opposite Jean's Corner, Main Commercial Corridor",
    hours: "Mon – Sat: 10:00 AM – 8:30 PM",
    sundayHours: "Sunday: Closed (Call for Urgent Corporate SLA)",
    landline: "0861-2300001",
    landlineHref: "tel:08612300001",
    mobile: "+91 98480 00001",
    mobileHref: "tel:+919848000001",
    whatsapp: "919848000001",
    whatsappMessage:
      "Hi JK Computers (Main Store), I would like assistance with IT sales or repair.",
    mapUrl: "https://maps.google.com/?q=JK+Computers+Trunk+Road+Nellore",
    specialties: [
      "A-to-Z IT Hardware & Retail",
      "Custom Intel / Ryzen / MSI PCs",
      "Chip-Level Repair & Corporate AMC",
      "Canon, Epson & TP-Link Omada",
    ],
    videoSrc: "/videos/branch-main-portrait.mp4",
    posterSrc: "/videos/branch-main-poster.jpg",
    fallbackImage: "/images/showroom-retail.jpg",
    socials: {
      facebook: "https://facebook.com/jkcomputersnellore",
      instagram: "https://instagram.com/jkcomputersnellore",
      youtube: "https://youtube.com/@jkcomputersnellore",
    },
  },
  {
    id: "dell-exclusive",
    storeNumber: "STORE 02",
    name: "Dell Exclusive Store — Nellore",
    shortName: "Dell Exclusive",
    badge: "Authorized Dell Technologies Outlet",
    tagline:
      "Official live showcase for Dell XPS, Alienware, Inspiron, Latitude & AMD AI Ready systems with instant 0% EMI.",
    address: "Madras Bus Stand Road, Nellore, Andhra Pradesh 524001",
    landmark: "Near Madras Bus Stand, Main Road",
    hours: "Mon – Sat: 10:00 AM – 9:00 PM",
    sundayHours: "Sunday: 11:00 AM – 7:00 PM",
    landline: "0861-2300002",
    landlineHref: "tel:08612300002",
    mobile: "+91 98480 00002",
    mobileHref: "tel:+919848000002",
    whatsapp: "919848000002",
    whatsappMessage:
      "Hi Dell Exclusive Store (JK Computers), I want to check live laptop models and 0% EMI offers.",
    mapUrl: "https://maps.google.com/?q=Dell+Exclusive+Store+Nellore",
    specialties: [
      "Dell XPS & Alienware Live Demo",
      "AMD AI Ready & Core Ultra Laptops",
      "Bajaj Finserv 0% EMI Finance",
      "Genuine Dell OEM Accessories",
    ],
    videoSrc: "/videos/branch-dell-portrait.mp4",
    posterSrc: "/videos/branch-dell-poster.jpg",
    fallbackImage: "/images/showroom-finance.jpg",
    socials: {
      facebook: "https://facebook.com/dellexclusivenellore",
      instagram: "https://instagram.com/dellexclusivenellore",
      youtube: "https://youtube.com/@dellexclusivenellore",
    },
  },
  {
    id: "vrc-centre",
    storeNumber: "STORE 03",
    name: "JK Computers — VRC Centre Branch",
    shortName: "VRC Centre",
    badge: "Spares, Printers & Express Service",
    tagline:
      "Dedicated multi-brand laptop spares counter, original batteries & displays, printer servicing, and quick counter support.",
    address: "VRC Centre, Nellore, Andhra Pradesh 524001",
    landmark: "Near VRC Junction, Nellore",
    hours: "Mon – Sat: 10:00 AM – 8:30 PM",
    sundayHours: "Sunday: Closed",
    landline: "0861-2300003",
    landlineHref: "tel:08612300003",
    mobile: "+91 98480 00003",
    mobileHref: "tel:+919848000003",
    whatsapp: "919848000003",
    whatsappMessage:
      "Hi JK Computers (VRC Centre Branch), I need help with genuine spares or printer/laptop service.",
    mapUrl: "https://maps.google.com/?q=JK+Computers+VRC+Centre+Nellore",
    specialties: [
      "OEM Screens, Keyboards & Batteries",
      "LaserJet & InkTank Printer Service",
      "Original Toner & Cartridge Hub",
      "Express Counter Diagnostics",
    ],
    fallbackImage: "/images/showroom-hardware.jpg",
    socials: {
      facebook: "https://facebook.com/jkcomputersvrc",
      instagram: "https://instagram.com/jkcomputersvrc",
      youtube: "https://youtube.com/@jkcomputersvrc",
    },
  },
];

export const CUSTOM_PC_TIERS: CustomPcTier[] = [
  {
    id: "pro-office",
    name: "Workstation Essentials",
    tagline: "Silent, ultra-reliable builds for offices, CAD, and coding.",
    priceRange: "Starting ₹42,000",
    badge: "B2B Favorite",
    specs: ["Intel Core i5 / AMD Ryzen 5", "16GB DDR5 RAM", "1TB Gen4 NVMe SSD", "3-Yr Component Warranty"],
    image: "/images/pc-workstation.jpg",
  },
  {
    id: "creator-4k",
    name: "4K Studio & AI Rig",
    tagline: "Engineered for Premiere Pro, Blender, and heavy multitasking.",
    priceRange: "Starting ₹1,15,000",
    badge: "Creator Spec",
    specs: ["Core i7 / Ryzen 9 + MSI Board", "RTX 4070 Super 12GB", "32GB DDR5 + 2TB NVMe", "AIO Liquid Cooled"],
    image: "/images/pc-creator.jpg",
  },
  {
    id: "apex-gaming",
    name: "Apex RTX Gaming",
    tagline: "Zero-bottleneck high-FPS builds with tuned airflow and thermals.",
    priceRange: "Starting ₹1,65,000",
    badge: "Flagship",
    specs: ["AMD Ryzen 7 9800X3D", "RTX 4080 / 5080 Class", "64GB DDR5 RGB", "80+ Gold Modular PSU"],
    image: "/images/pc-gaming.jpg",
  },
];

export const WHATSAPP_CHANNELS = [
  {
    label: "Main Store (Trunk Road)",
    sub: "A-to-Z Sales, Custom PCs & Repair Lab",
    number: "919440455087",
    message: "Hi JK Computers (Main Store), I need assistance with IT sales or repair.",
  },
  {
    label: "Dell Exclusive Store",
    sub: "XPS, Alienware, Inspiron & 0% EMI",
    number: "919848000002",
    message: "Hi Dell Exclusive Store (JK Computers), I want to inquire about Dell laptops and 0% EMI offers.",
  },
  {
    label: "VRC Centre Branch",
    sub: "Spares, Printers & Express Service",
    number: "919848000003",
    message: "Hi JK Computers (VRC Centre), I need help with genuine spares or service.",
  },
];

export interface EmiPartner {
  name: string;
  tag: string;
  accent: string;
}

export const EMI_PARTNERS: EmiPartner[] = [
  { name: "Bajaj Finserv", tag: "0% No-Cost EMI", accent: "from-sky-400 to-blue-600" },
  { name: "HDFC Bank", tag: "EasyEMI & Cards", accent: "from-blue-500 to-indigo-600" },
  { name: "ICICI Bank", tag: "Cardless & Card EMI", accent: "from-orange-400 to-red-600" },
  { name: "SBI Card", tag: "Flexipay EMI", accent: "from-sky-400 to-cyan-600" },
  { name: "Axis Bank", tag: "Instant Card EMI", accent: "from-rose-500 to-pink-700" },
  { name: "Kotak Bank", tag: "Smart EMI", accent: "from-red-500 to-rose-700" },
  { name: "IDFC FIRST", tag: "Zero Down Payment", accent: "from-rose-600 to-red-800" },
  { name: "HDB Financial", tag: "Quick Paperless EMI", accent: "from-blue-400 to-blue-700" },
  { name: "TVS Credit", tag: "Instant Approval", accent: "from-emerald-400 to-teal-600" },
];

export const CARD_NETWORKS = ["VISA", "MASTERCARD", "RUPAY", "AMEX", "UPI"] as const;
