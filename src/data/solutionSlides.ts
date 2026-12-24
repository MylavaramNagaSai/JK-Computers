export interface SolutionSlide {
  id: string;
  number: string;
  shortTitle: string;
  tag: string;
  title: string;
  summary: string;
  points: string[];
  statValue: string;
  statLabel: string;
  statNote: string;
  image: string;
  imageAlt: string;
  floatingBadge: string;
  href: string;
  cta: string;
  panelTint: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
}

export const SOLUTION_SLIDES: SolutionSlide[] = [
  {
    id: "chip-level-repair",
    number: "01",
    shortTitle: "Repair Lab",
    tag: "ESD-Safe Lab",
    title: "Chip-Level Laptop & Desktop Repair",
    summary:
      "Precision motherboard micro-soldering, BGA rework, hinge repair, and MacBook logic board servicing.",
    points: [
      "Free initial fault check before any repair",
      "100% genuine OEM displays, hinges & batteries",
      "Same-day express turnaround on common faults",
    ],
    statValue: "25k+",
    statLabel: "Devices Restored",
    statNote: "Backed by clear service warranty",
    image: "/images/slide-01.jpg",
    imageAlt: "JK Computers Nellore service lab and genuine accessories wall",
    floatingBadge: "Board-Level Diagnostics",
    href: "/services/laptop-repair",
    cta: "Explore Repair Lab",
    panelTint: "from-blue-50 via-sky-50/70 to-white",
    accentText: "text-blue-600",
    accentBg: "bg-blue-600",
    accentBorder: "border-blue-200",
  },
  {
    id: "dell-exclusive",
    number: "02",
    shortTitle: "Dell Exclusive",
    tag: "Authorized Retail",
    title: "Dell Exclusive & Multi-Brand Laptops",
    summary:
      "Hands-on showcase for Dell XPS, Alienware, Latitude, and leading HP, Lenovo, and Asus laptops.",
    points: [
      "Official manufacturer warranty & GST billing",
      "Live keyboard, screen & thermal testing in-store",
      "Free first-day setup & old laptop data transfer",
    ],
    statValue: "100%",
    statLabel: "Sealed Authentic Units",
    statNote: "Madras Bus Stand & Main Showroom",
    image: "/images/slide-02.jpg",
    imageAlt: "Dell Exclusive Store Nellore live laptop and Alienware showcase",
    floatingBadge: "Live Hands-On Demo",
    href: "/dell-exclusive",
    cta: "View Laptop Lineup",
    panelTint: "from-sky-50 via-blue-50/60 to-white",
    accentText: "text-sky-600",
    accentBg: "bg-sky-600",
    accentBorder: "border-sky-200",
  },
  {
    id: "custom-pcs",
    number: "03",
    shortTitle: "Custom PCs",
    tag: "Intel • Ryzen • MSI",
    title: "Custom Gaming & Studio Workstations",
    summary:
      "Hand-built RTX gaming rigs and silent 4K editing desktops engineered for your exact workload.",
    points: [
      "Zero-bottleneck CPU, GPU & DDR5 matching",
      "Clean airflow tuning & tidy cable routing",
      "Full BIOS update & thermal stress-test before handover",
    ],
    statValue: "3-Yr",
    statLabel: "Component Warranty",
    statNote: "Genuine boxed parts assembled live",
    image: "/images/slide-03.jpg",
    imageAlt: "Intel Core, AMD Ryzen, and MSI PC components in stock",
    floatingBadge: "RTX & Ryzen Stock Ready",
    href: "/custom-pc",
    cta: "Plan Your Custom PC",
    panelTint: "from-indigo-50 via-blue-50/50 to-white",
    accentText: "text-indigo-600",
    accentBg: "bg-indigo-600",
    accentBorder: "border-indigo-200",
  },
  {
    id: "spares-upgrades",
    number: "04",
    shortTitle: "Spares & Upgrades",
    tag: "VRC Centre Hub",
    title: "Genuine Spares & Speed Upgrades",
    summary:
      "Give slow laptops and desktops instant speed with genuine NVMe SSDs, RAM, and original parts.",
    points: [
      "Up to 5x faster boot with NVMe SSD migration",
      "Original chargers, keyboards, screens & batteries",
      "Ready multi-brand spares stock at VRC Centre",
    ],
    statValue: "30 Min",
    statLabel: "Express Upgrade",
    statNote: "Zero data loss OS cloning",
    image: "/images/slide-04.jpg",
    imageAlt: "Multi-brand genuine laptop spares and SSD upgrades at JK Computers",
    floatingBadge: "5x Faster Boot Time",
    href: "/services/upgrades",
    cta: "Check Upgrade Options",
    panelTint: "from-cyan-50 via-sky-50/60 to-white",
    accentText: "text-cyan-700",
    accentBg: "bg-cyan-600",
    accentBorder: "border-cyan-200",
  },
  {
    id: "printers-inks",
    number: "05",
    shortTitle: "Printers & Inks",
    tag: "Canon • Epson • HP",
    title: "Printers, Scanners & Genuine Inks",
    summary:
      "Complete MegaTank, EcoTank, and LaserJet sales, servicing, and 100% original ink bottles & toners.",
    points: [
      "Original sealed Canon, Epson & HP ink bottles",
      "Printhead cleaning, roller & fuser servicing",
      "High-yield office toners & bulk paper supplies",
    ],
    statValue: "100%",
    statLabel: "Original Inks Only",
    statNote: "Protects printhead life & clarity",
    image: "/images/slide-05.jpg",
    imageAlt: "Canon MegaTank and Epson EcoTank original ink wall",
    floatingBadge: "Sealed OEM Inks",
    href: "/services/printer-repair",
    cta: "Explore Printer Care",
    panelTint: "from-rose-50/80 via-orange-50/40 to-white",
    accentText: "text-rose-600",
    accentBg: "bg-rose-600",
    accentBorder: "border-rose-200",
  },
  {
    id: "networking-cctv",
    number: "06",
    shortTitle: "Networking & CCTV",
    tag: "TP-Link Omada & IP",
    title: "Enterprise Wi-Fi & CCTV Security",
    summary:
      "Seamless multi-floor office Wi-Fi, structured gigabit cabling, and crisp HD/IP CCTV surveillance.",
    points: [
      "Zero dead-zone TP-Link Omada mesh Wi-Fi",
      "Night-vision IP cameras with phone viewing",
      "Clean structured rack & LAN cabling for offices",
    ],
    statValue: "24/7",
    statLabel: "Reliable Coverage",
    statNote: "Homes, shops, offices & campuses",
    image: "/images/slide-06.jpg",
    imageAlt: "TP-Link Omada enterprise networking and live CCTV monitor display",
    floatingBadge: "Live Mobile Viewing",
    href: "/services/networking",
    cta: "See Network Solutions",
    panelTint: "from-teal-50/80 via-emerald-50/40 to-white",
    accentText: "text-teal-700",
    accentBg: "bg-teal-600",
    accentBorder: "border-teal-200",
  },
  {
    id: "corporate-amc",
    number: "07",
    shortTitle: "Corporate AMC",
    tag: "Schools • Hospitals • Offices",
    title: "Corporate IT AMC & Bulk Supply",
    summary:
      "Annual Maintenance Contracts with scheduled preventive checkups and priority on-site support.",
    points: [
      "Priority SLA response across Nellore district",
      "Scheduled hardware & network health audits",
      "Bulk B2B desktop, laptop & printer procurement",
    ],
    statValue: "25+ Yrs",
    statLabel: "Institutional Trust",
    statNote: "Dedicated business support desk",
    image: "/images/slide-07.jpg",
    imageAlt: "JK Computers flagship showroom corporate consultation desk",
    floatingBadge: "Priority SLA Desk",
    href: "/services/it-amc",
    cta: "Request AMC Quote",
    panelTint: "from-slate-100 via-blue-50/60 to-white",
    accentText: "text-blue-700",
    accentBg: "bg-blue-700",
    accentBorder: "border-blue-200",
  },
];
