export interface ServiceOffering {
  title: string;
  turnaround: string;
  desc: string;
  highlights: string[];
  badge: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServicePageConfig {
  slug: string;
  category: string;
  breadcrumb: string;
  title: string;
  titleAccent: string;
  description: string;
  whatsappMessage: string;
  visualType: "intake" | "diagnostics" | "execution" | "handover";
  stats: { value: string; label: string }[];
  offeringsHeading: string;
  offerings: ServiceOffering[];
  process: ServiceProcessStep[];
  faqs: { q: string; a: string }[];
  specialWidget?: "brands-matrix" | "upgrade-simulator" | "amc-tiers";
}

export const SERVICE_PAGES: Record<string, ServicePageConfig> = {
  "laptop-repair": {
    slug: "laptop-repair",
    category: "Repair Hub",
    breadcrumb: "A-to-Z Laptop Repair",
    title: "Chip-Level Laptop &",
    titleAccent: "MacBook Repair Lab.",
    description:
      "Precision motherboard micro-soldering, BGA rework, broken hinge fabrication, genuine OEM displays, and original batteries—engineered inside our ESD-safe Nellore lab with zero upfront check fee.",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I need A-to-Z laptop or MacBook repair diagnostics.",
    visualType: "execution",
    stats: [
      { value: "25,000+", label: "Devices Restored Since 2001" },
      { value: "Same Day", label: "Screens, Keyboards & Batteries" },
      { value: "100% OEM", label: "Genuine Tested Replacement Parts" },
    ],
    offeringsHeading: "Complete Laptop & MacBook Lab Capabilities",
    offerings: [
      {
        title: "Motherboard & Chip-Level Micro-Soldering",
        turnaround: "24 – 48 Hours",
        badge: "Core Lab Specialty",
        desc: "Dead laptop, no-power, liquid spill, or shorted IC? We repair down to the exact MOSFET, EC chip, or power rail instead of forcing expensive full-board swaps.",
        highlights: [
          "Schematic & thermal camera fault tracing",
          "BGA GPU / PCH rework stations",
          "Ultrasonic liquid-damage cleaning",
        ],
      },
      {
        title: "Genuine Display & Panel Replacement",
        turnaround: "1 – 2 Hours",
        badge: "Ready Stock",
        desc: "Flickering, cracked, or dim screens replaced cleanly with original FHD, 144Hz Gaming, IPS, Touch, and MacBook Retina assemblies.",
        highlights: [
          "Zero dead-pixel inspection before handover",
          "Exact connector & brightness calibration",
          "Up to 1-year replacement warranty",
        ],
      },
      {
        title: "Broken Hinge & Body Fabrication",
        turnaround: "Same Day",
        badge: "Structural Fix",
        desc: "Loose hinges crack bezels and tear display cables. We rebuild brass anchor mounts and reinforce lids so your laptop opens smoothly like new.",
        highlights: [
          "Industrial-grade hinge mount rebuild",
          "Display & Wi-Fi cable tension routing",
          "Bezel, palmrest & back-cover replacements",
        ],
      },
      {
        title: "Original Batteries, Keyboards & Charging Ports",
        turnaround: "30 – 60 Mins",
        badge: "Express Service",
        desc: "Swollen batteries, dead keys, or loose USB-C / DC charging jacks swapped using verified OEM parts while you wait.",
        highlights: [
          "Cycle-tested original cells & adapters",
          "Backlit & RGB gaming keyboard replacements",
          "Type-C PD & DC power jack micro-soldering",
        ],
      },
      {
        title: "Thermal Overheating & Fan Servicing",
        turnaround: "60 Mins",
        badge: "Performance Care",
        desc: "Eliminate sudden shutdowns and loud fans with deep heatsink dust removal, genuine cooling fans, and high-conductivity thermal paste.",
        highlights: [
          "Complete heatsink & exhaust fin cleaning",
          "Premium non-conductive thermal repaste",
          "Before & after temperature load check",
        ],
      },
      {
        title: "OS Recovery, BIOS & Data Rescue",
        turnaround: "2 – 6 Hours",
        badge: "Data Safe",
        desc: "Corrupted BIOS chips, BitLocker locks, blue-screen crashes, or failing drives handled with strict privacy and data-first recovery.",
        highlights: [
          "Hardware BIOS EEPROM reprogramming",
          "Clean licensed Windows & driver setup",
          "Zero-wipe data backup before OS repair",
        ],
      },
    ],
    process: [
      { step: "01", title: "Free Walk-In Check", desc: "Open serial logging and digital job card in 5 minutes." },
      { step: "02", title: "Written Estimate", desc: "Exact fault diagnosis and cost shared on WhatsApp before work begins." },
      { step: "03", title: "ESD-Safe Lab Fix", desc: "Board-level repair or OEM swap with live photo status updates." },
      { step: "04", title: "72-Point QA & Warranty", desc: "Thermal, port, battery, and stability tested with clear invoice warranty." },
    ],
    faqs: [
      {
        q: "Is there any checking charge if I just want an estimate?",
        a: "No. Standard walk-in diagnostics and written repair estimates at our Nellore branches carry zero upfront checking fee.",
      },
      {
        q: "Will my personal files and photos stay safe during repair?",
        a: "Yes. We never format your drive without written permission, and we log your RAM/SSD serial numbers openly on your digital job card.",
      },
      {
        q: "Do you repair Apple MacBooks and high-end Gaming Laptops?",
        a: "Yes. Our senior lab handles MacBook Air/Pro logic boards, Alienware, ASUS ROG, MSI, Lenovo Legion, and HP Omen thermals and chip-level faults.",
      },
    ],
  },

  "printer-repair": {
    slug: "printer-repair",
    category: "Repair Hub",
    breadcrumb: "Printer & LaserJet Service",
    title: "Canon, Epson & HP",
    titleAccent: "Printer Repair Specialists.",
    description:
      "Fast, reliable servicing for InkTank, MegaTank, EcoTank, and Enterprise LaserJet printers—fixing paper jams, clogged printheads, fuser errors, and waste-ink pad resets with genuine spares.",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I need servicing for my Canon, Epson, or HP printer.",
    visualType: "diagnostics",
    stats: [
      { value: "All Brands", label: "Canon • Epson • HP • Brother" },
      { value: "Original Spares", label: "Rollers, Heads, Fusers & Cables" },
      { value: "Fast Turnaround", label: "Home, Shop & Office Printers" },
    ],
    offeringsHeading: "Printer & Scanner Engineering Services",
    offerings: [
      {
        title: "Printhead Unclogging & Replacement",
        turnaround: "2 – 4 Hours",
        badge: "InkTank Experts",
        desc: "Missing colors, faded lines, or blank pages on Canon MegaTank and Epson EcoTank models restored with precision flush systems and genuine heads.",
        highlights: [
          "Safe ultrasonic & vacuum head recovery",
          "Air-lock ink tube purging & priming",
          "Nozzle check printout verification",
        ],
      },
      {
        title: "LaserJet Fuser, Teflon & Roller Repair",
        turnaround: "Same Day",
        badge: "Office Workhorses",
        desc: "Fix crumpled sheets, smudged toner, squeaking gears, and multi-feed paper jams across HP, Canon, and Brother mono/color laser printers.",
        highlights: [
          "Genuine fuser film sleeve & pressure roller",
          "Pickup & separation pad replacement",
          "Scanner flat-cable & ADF servicing",
        ],
      },
      {
        title: "Waste Ink Pad Reset & Maintenance Box",
        turnaround: "30 – 60 Mins",
        badge: "Express Fix",
        desc: "Blinking red service-required lights or 'Ink Pad End of Life' errors cleared permanently with physical sponge cleaning or replacement.",
        highlights: [
          "Physical absorber cleaning/replacement",
          "Safe EEPROM counter reset",
          "Zero leak guarantee after reset",
        ],
      },
      {
        title: "Logic Board, Power Supply & Wi-Fi Setup",
        turnaround: "24 Hours",
        badge: "Board Level",
        desc: "Dead printers after voltage spikes, USB port failure, or stubborn office network/mobile printing setup resolved end to end.",
        highlights: [
          "Formatter & power board chip repair",
          "Shared office LAN & phone print setup",
          "Bulk institutional printer maintenance",
        ],
      },
    ],
    process: [
      { step: "01", title: "Test Page & Fault Check", desc: "Inspect nozzle pattern, error codes, and feed rollers." },
      { step: "02", title: "Clear Quote", desc: "Upfront part & service pricing before opening the unit." },
      { step: "03", title: "Clean Overhaul", desc: "Internal dust cleaning, genuine spares, and tube calibration." },
      { step: "04", title: "Multi-Page Load Test", desc: "Verified clean color & mono printouts shown live at pickup." },
    ],
    faqs: [
      {
        q: "Can you fix Epson or Canon InkTank printers that sat unused for months?",
        a: "Yes. We specialize in clearing dried ink lines, priming air-locked dampers, and restoring printheads safely without damaging the carriage.",
      },
      {
        q: "Do you also service heavy-duty office copiers and duplex LaserJets?",
        a: "Yes—our Trunk Road and VRC Centre teams service office LaserJets and offer scheduled corporate printer AMCs across Nellore.",
      },
    ],
  },

  "cartridge-refilling": {
    slug: "cartridge-refilling",
    category: "Repair Hub",
    breadcrumb: "Cartridge Refilling & Genuine Inks",
    title: "Genuine Inks & Precision",
    titleAccent: "Toner Refilling Desk.",
    description:
      "Crisp, dark prints without leaking cartridges or clogged heads. Get 100% sealed original Canon, Epson, and HP ink bottles alongside precision dust-free LaserJet toner refilling and drum replacement.",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I need genuine ink bottles or LaserJet cartridge refilling.",
    visualType: "intake",
    stats: [
      { value: "15 Mins", label: "Over-the-Counter Toner Refill" },
      { value: "100% Sealed", label: "Original Canon, Epson & HP Inks" },
      { value: "Zero Leak", label: "OPC Drum & Wiper Blade Checked" },
    ],
    offeringsHeading: "Ink & Toner Counter Services",
    offerings: [
      {
        title: "Precision LaserJet Toner Refilling",
        turnaround: "15 Mins",
        badge: "Express Counter",
        desc: "High-density magnetic toner refilling for HP 12A, 88A, 110A, 158A, Canon 337, 051, and Brother TN series with full waste-hopper cleaning.",
        highlights: [
          "Complete old-toner vacuum cleanup",
          "High-contrast jet-black page output",
          "Test print verified before billing",
        ],
      },
      {
        title: "OPC Drum, PCR & Blade Rebuild",
        turnaround: "20 Mins",
        badge: "Print Clarity",
        desc: "Black streaks, grey backgrounds, or repeating dots on pages? We replace worn OPC drums, wiper blades, and magnetic rollers cleanly.",
        highlights: [
          "Fresh high-yield OPC drum swaps",
          "Eliminates ghosting & vertical lines",
          "Extends cartridge life 3x longer",
        ],
      },
      {
        title: "100% Original Sealed Ink Bottles",
        turnaround: "Instant Stock",
        badge: "Authentic OEM",
        desc: "Full stock of authentic Canon GI-790 / GI-71, Epson 003 / 664, and HP GT53 / GT52 bottles that protect your printhead warranty.",
        highlights: [
          "Direct hologram-verified OEM bottles",
          "No third-party dye clogging risks",
          "Bulk pack pricing for print shops",
        ],
      },
      {
        title: "New Original & High-Yield Cartridges",
        turnaround: "Instant Stock",
        badge: "B2B GST Ready",
        desc: "Ready inventory of boxed HP, Canon, and Brother toners and inkjet cartridges for offices, clinics, colleges, and CA firms.",
        highlights: [
          "GST invoice for office reimbursement",
          "Consistent stock across 3 branches",
          "Same-day bulk delivery in Nellore",
        ],
      },
    ],
    process: [
      { step: "01", title: "Cartridge Inspection", desc: "Check drum surface, magnet roller, and chip status." },
      { step: "02", title: "Clean Vacuum Empty", desc: "Clear residual waste toner so new powder prints razor sharp." },
      { step: "03", title: "Exact Gram Refill", desc: "Filled with model-matched fine toner powder and sealed tight." },
      { step: "04", title: "Live Print Proof", desc: "Verified dark, streak-free printout right at the counter." },
    ],
    faqs: [
      {
        q: "How long does a LaserJet toner refill take?",
        a: "Most standard HP, Canon, and Brother toner cartridges are cleaned, refilled, and test-printed in 15 to 20 minutes while you wait.",
      },
      {
        q: "Why should I use original ink bottles for MegaTank / EcoTank printers?",
        a: "Cheap duplicate inks dry inside micro-nozzles and permanently damage printheads. Original Canon, Epson, and HP bottles keep colors accurate and heads healthy for years.",
      },
    ],
  },

  brands: {
    slug: "brands",
    category: "Repair Hub",
    breadcrumb: "Brand Coverage Matrix",
    title: "Multi-Brand Sales,",
    titleAccent: "Spares & Lab Matrix.",
    description:
      "Search and filter every global hardware brand we retail, upgrade, and repair across our 3 Nellore showrooms—with genuine OEM parts and authorized warranty guidance.",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I want to check part availability or service support for my brand/model.",
    visualType: "handover",
    specialWidget: "brands-matrix",
    stats: [
      { value: "14+ Brands", label: "Global Hardware & OEM Ecosystem" },
      { value: "3 Stores", label: "Dedicated Retail & Spares Counters" },
      { value: "100% Genuine", label: "Authentic Warranty-Backed Parts" },
    ],
    offeringsHeading: "Why Multi-Brand Customers Trust JK Computers",
    offerings: [
      {
        title: "Authorized Dell Exclusive Retail",
        turnaround: "Madras Bus Stand",
        badge: "Flagship Partner",
        desc: "Live hands-on showcase for Dell XPS, Alienware, Latitude, Inspiron, and Vostro with official Dell India warranty.",
        highlights: ["Sealed retail units", "Live display & keyboard demo", "GST & 0% EMI support"],
      },
      {
        title: "Multi-Brand Out-of-Warranty Lab",
        turnaround: "Trunk Road Lab",
        badge: "Chip-Level",
        desc: "When brand service centers quote full motherboard replacement, our board-level lab repairs the exact faulty IC at a fraction of the cost.",
        highlights: ["Apple MacBook, HP, Lenovo, Asus, MSI", "Genuine OEM screens & batteries", "Clear written warranty"],
      },
      {
        title: "Genuine Component & Ink Distribution",
        turnaround: "VRC & Main Store",
        badge: "Ready Stock",
        desc: "Direct stock of Intel, AMD Ryzen, NVIDIA, MSI, Canon, Epson, SanDisk, and TP-Link Omada gear with official brand warranty.",
        highlights: ["Boxed sealed components", "Instant replacement guidance", "B2B bulk pricing"],
      },
    ],
    process: [
      { step: "01", title: "Pick Your Brand", desc: "Use the matrix below or share your exact model number on WhatsApp." },
      { step: "02", title: "Stock Confirmation", desc: "We verify OEM part or new system stock across all 3 Nellore stores." },
      { step: "03", title: "Express Install / Repair", desc: "Fast in-store installation or chip-level service." },
      { step: "04", title: "Official Warranty", desc: "Complete GST bill with transparent part & service warranty." },
    ],
    faqs: [
      {
        q: "Can you source rare displays or batteries for older laptop models?",
        a: "Yes. Share the exact model number from the bottom sticker of your laptop on WhatsApp (094404 55087) and we will confirm live stock and pricing.",
      },
      {
        q: "Are your Intel, AMD, and MSI custom PC components officially warranted?",
        a: "100%. Every component comes factory-sealed with serial-numbered GST billing eligible for full manufacturer warranty.",
      },
    ],
  },

  upgrades: {
    slug: "upgrades",
    category: "Repair Hub",
    breadcrumb: "Speed & Spares Upgrades",
    title: "Make Your Slow PC",
    titleAccent: "5x Faster in 30 Mins.",
    description:
      "Before replacing an older laptop or desktop, upgrade it with a Gen4 NVMe SSD and dual-channel RAM. We clone your existing Windows, software, and files with zero data loss.",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I want to check SSD and RAM upgrade options for my laptop/PC.",
    visualType: "handover",
    specialWidget: "upgrade-simulator",
    stats: [
      { value: "5x Faster", label: "Boot & App Launch Speed" },
      { value: "30 Mins", label: "Express In-Store Upgrade" },
      { value: "Zero Loss", label: "Exact OS & Data Cloning" },
    ],
    offeringsHeading: "High-Impact Hardware Upgrades",
    offerings: [
      {
        title: "NVMe & SATA SSD Migration",
        turnaround: "30 – 45 Mins",
        badge: "Biggest Boost",
        desc: "Swap sluggish mechanical hard drives for high-speed SanDisk, WD, Crucial, or Samsung NVMe/SATA SSDs with full OS cloning.",
        highlights: ["Windows boots in under 10 seconds", "Keep all Tally, Office & Chrome data", "Old HDD converted to USB backup drive"],
      },
      {
        title: "DDR4 / DDR5 Dual-Channel RAM Expansion",
        turnaround: "15 Mins",
        badge: "Multitasking",
        desc: "Eliminate browser freezes and lag in Photoshop, AutoCAD, and coding IDEs with exact frequency-matched 8GB, 16GB, or 32GB upgrades.",
        highlights: ["Exact MHz & CL latency matching", "Dual-channel memory bandwidth boost", "MemTest stability verified"],
      },
      {
        title: "Original Battery & Wi-Fi 6 Card Upgrade",
        turnaround: "30 Mins",
        badge: "Mobility",
        desc: "Restore all-day unplugged runtime with fresh OEM batteries and upgrade older laptops to fast dual-band Wi-Fi 6 + Bluetooth 5.3.",
        highlights: ["Original capacity-verified cells", "Faster fiber Wi-Fi throughput", "Clean internal dust servicing included"],
      },
    ],
    process: [
      { step: "01", title: "Slot & Compatibility Check", desc: "Confirm M.2 NVMe / SATA bay and max supported RAM speed." },
      { step: "02", title: "Exact Price Approval", desc: "Pick your preferred capacity (500GB / 1TB / 2TB & 16GB / 32GB)." },
      { step: "03", title: "Clone & Install", desc: "Install genuine boxed hardware and clone your system cleanly." },
      { step: "04", title: "Live Speed Test", desc: "Watch your machine boot in seconds right at the counter." },
    ],
    faqs: [
      {
        q: "Will I have to reinstall Tally, Office, or lose my files when upgrading to SSD?",
        a: "No. We perform a sector-clean OS clone so your desktop, applications, logins, and files stay exactly as you left them—just dramatically faster.",
      },
    ],
  },

  networking: {
    slug: "networking",
    category: "Business & AMC",
    breadcrumb: "Networking & CCTV",
    title: "Enterprise Wi-Fi &",
    titleAccent: "IP CCTV Security.",
    description:
      "Eliminate dead zones and blind spots across offices, hospitals, schools, showrooms, and homes with TP-Link Omada seamless mesh Wi-Fi, structured gigabit LAN cabling, and night-vision IP CCTV.",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I want a site survey or quote for office Wi-Fi networking or CCTV installation.",
    visualType: "diagnostics",
    stats: [
      { value: "Zero Dead Zones", label: "Seamless Multi-Floor Omada Wi-Fi" },
      { value: "24/7 Mobile View", label: "Color Night-Vision IP Cameras" },
      { value: "Clean Racks", label: "Labeled Structured Gigabit LAN" },
    ],
    offeringsHeading: "End-to-End Infrastructure & Surveillance",
    offerings: [
      {
        title: "TP-Link Omada Seamless Mesh Wi-Fi",
        turnaround: "1 – 2 Days",
        badge: "Enterprise Wi-Fi",
        desc: "Ceiling-mounted PoE access points managed from a single cloud controller—walk between floors with zero call drops.",
        highlights: ["Guest Wi-Fi portal & bandwidth caps", "High-density office & campus coverage", "Centralized Omada cloud monitoring"],
      },
      {
        title: "HD & IP CCTV Surveillance Systems",
        turnaround: "1 – 2 Days",
        badge: "24/7 Security",
        desc: "Crystal-clear 4MP/5MP night-vision IP cameras, NVR/DVR recording racks, and instant mobile playback on Android & iOS.",
        highlights: ["Color night-vision & motion alerts", "Clean concealed conduit cabling", "Surveillance-grade Seagate/WD HDDs"],
      },
      {
        title: "Structured CAT6 LAN & Server Racks",
        turnaround: "Custom Scope",
        badge: "Zero Clutter",
        desc: "Professionally crimped, tested, and color-labeled gigabit network racks with managed PoE switches and UPS power backup.",
        highlights: ["Patch panels & cable managers", "Fluke-tested gigabit line stability", "Scalable for 10 to 250+ workstations"],
      },
    ],
    process: [
      { step: "01", title: "On-Site Survey", desc: "Map wall thickness, camera angles, and cable pathways." },
      { step: "02", title: "Hardware Blueprint", desc: "Clear itemized BOQ with camera, switch, and cable specs." },
      { step: "03", title: "Clean Installation", desc: "Neat conduit routing, rack dressing, and PoE commissioning." },
      { step: "04", title: "App Handover & Support", desc: "Phone/desktop live view configured with post-install warranty." },
    ],
    faqs: [
      {
        q: "Can I view all my shop or office cameras live on my phone?",
        a: "Yes. We configure secure remote mobile viewing on all owner phones along with instant motion alerts and easy clip export.",
      },
    ],
  },

  "it-amc": {
    slug: "it-amc",
    category: "Business & AMC",
    breadcrumb: "Corporate IT AMC & Bulk Supply",
    title: "Zero-Downtime IT AMC",
    titleAccent: "& B2B Procurement.",
    description:
      "Trusted by Nellore hospitals, schools, colleges, and offices for over 25 years. Get priority SLA on-site engineers, scheduled preventive checkups, and GST-billed bulk laptop, desktop, and printer supply.",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I want to request a Corporate IT AMC or bulk B2B hardware quote.",
    visualType: "handover",
    specialWidget: "amc-tiers",
    stats: [
      { value: "25+ Years", label: "Institutional & B2B Track Record" },
      { value: "Priority SLA", label: "Rapid On-Site Engineer Dispatch" },
      { value: "100% GST", label: "Compliant Invoices & Bulk Pricing" },
    ],
    offeringsHeading: "Complete Business IT Coverage",
    offerings: [
      {
        title: "Annual Maintenance Contracts (AMC)",
        turnaround: "Scheduled + On-Call",
        badge: "Zero Downtime",
        desc: "Comprehensive and non-comprehensive AMCs covering all office desktops, laptops, printers, Wi-Fi networks, and CCTV.",
        highlights: ["Quarterly preventive hardware audits", "Priority same-day breakdown support", "Standby unit support for critical desks"],
      },
      {
        title: "Bulk B2B Systems & Lab Setup",
        turnaround: "Fast Dispatch",
        badge: "Volume Pricing",
        desc: "Turnkey computer lab and office rollouts with Dell Latitude/OptiPlex, HP, Lenovo, monitors, UPS, and licensed Windows.",
        highlights: ["Direct partner volume pricing", "Pre-imaged & networked before handover", "Full GST input-credit billing"],
      },
      {
        title: "Printer Fleet & Consumables Supply",
        turnaround: "Monthly / On-Demand",
        badge: "High Volume",
        desc: "Scheduled toner, genuine ink, and LaserJet upkeep so billing counters, pharmacies, and admin offices never stall.",
        highlights: ["Original toners & bulk ink bottles", "Preventive roller & fuser care", "Single consolidated monthly billing"],
      },
    ],
    process: [
      { step: "01", title: "Asset Audit", desc: "Catalog your PCs, laptops, printers, and network gear." },
      { step: "02", title: "Tailored SLA Proposal", desc: "Transparent annual per-seat quote with response guarantees." },
      { step: "03", title: "Preventive Tuning", desc: "Clean up slow systems, backups, antivirus, and network health." },
      { step: "04", title: "Dedicated Desk Support", desc: "Direct WhatsApp & phone escalation line to senior engineers." },
    ],
    faqs: [
      {
        q: "What is the minimum number of computers required for a Corporate AMC?",
        a: "We offer flexible AMC plans starting from 5 systems for clinics and small offices up to 200+ systems for colleges and hospitals across Nellore district.",
      },
      {
        q: "Do you provide GST invoices and institutional quotations?",
        a: "Yes. We provide official signed B2B quotations, proforma invoices, and 100% GST-compliant tax invoices.",
      },
    ],
  },
};

export const SERVICE_SLUG_ALIASES: Record<string, string> = {
  "laptop-repair": "laptop-repair",
  "chip-level-repair": "laptop-repair",
  "repair": "laptop-repair",
  "printer-repair": "printer-repair",
  "printers": "printer-repair",
  "cartridge-refilling": "cartridge-refilling",
  "cartridge-refill": "cartridge-refilling",
  "cartridges": "cartridge-refilling",
  "toner-refilling": "cartridge-refilling",
  "inks": "cartridge-refilling",
  "brands": "brands",
  "brand-matrix": "brands",
  "brand-coverage": "brands",
  "upgrades": "upgrades",
  "spares": "upgrades",
  "networking": "networking",
  "cctv": "networking",
  "networking-cctv": "networking",
  "wifi": "networking",
  "it-amc": "it-amc",
  "amc": "it-amc",
  "corporate-amc": "it-amc",
  "corporate": "it-amc",
  "bulk-supply": "it-amc",
  "business": "it-amc",
};

export interface BrandMatrixItem {
  name: string;
  category: "Laptops" | "Printers" | "Components" | "Networking";
  retail: boolean;
  oemSpares: boolean;
  chipLab: boolean;
  highlight: string;
}

export const BRAND_MATRIX: BrandMatrixItem[] = [
  { name: "DELL", category: "Laptops", retail: true, oemSpares: true, chipLab: true, highlight: "Authorized Dell Exclusive Store • XPS, Alienware, Latitude & Inspiron" },
  { name: "ALIENWARE", category: "Laptops", retail: true, oemSpares: true, chipLab: true, highlight: "Flagship RTX gaming demos, thermal repaste & OEM display/board care" },
  { name: "Apple", category: "Laptops", retail: true, oemSpares: true, chipLab: true, highlight: "MacBook Air & Pro logic board micro-soldering, Retina screens & batteries" },
  { name: "HP", category: "Laptops", retail: true, oemSpares: true, chipLab: true, highlight: "Pavilion, EliteBook, Omen laptops + full LaserJet & SmartTank printer care" },
  { name: "Lenovo", category: "Laptops", retail: true, oemSpares: true, chipLab: true, highlight: "ThinkPad, IdeaPad & Legion retail, hinges, keyboards & motherboard lab" },
  { name: "ASUS", category: "Laptops", retail: true, oemSpares: true, chipLab: true, highlight: "ROG, TUF Gaming & ZenBook sales, fan/thermal tuning & OEM parts" },
  { name: "MSI", category: "Components", retail: true, oemSpares: true, chipLab: true, highlight: "Boxed motherboards, RTX GPUs, liquid coolers & gaming laptops" },
  { name: "intel", category: "Components", retail: true, oemSpares: true, chipLab: true, highlight: "Core i5 / i7 / i9 & Core Ultra boxed processors for custom workstations" },
  { name: "AMD", category: "Components", retail: true, oemSpares: true, chipLab: true, highlight: "Ryzen 5 / 7 / 9 & X3D CPUs for creator & high-FPS gaming PCs" },
  { name: "NVIDIA", category: "Components", retail: true, oemSpares: true, chipLab: true, highlight: "GeForce RTX 4060 / 4070 / 4080 / 50-series studio & gaming GPUs" },
  { name: "Canon", category: "Printers", retail: true, oemSpares: true, chipLab: true, highlight: "MegaTank printers, 100% original GI ink bottles & LaserJet servicing" },
  { name: "EPSON", category: "Printers", retail: true, oemSpares: true, chipLab: true, highlight: "EcoTank printers, authentic 003/664 inks, printheads & ink-pad resets" },
  { name: "TP-Link Omada", category: "Networking", retail: true, oemSpares: true, chipLab: true, highlight: "Enterprise ceiling Wi-Fi, PoE managed switches & multi-floor office mesh" },
  { name: "SanDisk", category: "Components", retail: true, oemSpares: true, chipLab: true, highlight: "Genuine NVMe SSDs, external drives & instant zero-loss OS upgrades" },
];
