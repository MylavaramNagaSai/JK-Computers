export type TeamCategory =
  | "All"
  | "Main Store"
  | "Dell Exclusive"
  | "VRC Centre"
  | "Repair Lab";

export interface OwnerProfile {
  name: string;
  role: string;
  since: string;
  initials: string;
  /** Drop your photo in public/images/team/owner.jpg and set "/images/team/owner.jpg" */
  photo: string | null;
  quote: string;
  bio: string;
  highlights: string[];
}

export interface TeamStat {
  value: string;
  label: string;
  sublabel: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  branch: Exclude<TeamCategory, "All">;
  experience: string;
  specialty: string;
  initials: string;
  /** Drop member photo in public/images/team/ and set e.g. "/images/team/staff-01.jpg" */
  photo: string | null;
}

export const OWNER_PROFILE: OwnerProfile = {
  name: "Owner Name Here",
  role: "Founder & Managing Director",
  since: "Leading JK Computers Since 2001",
  initials: "JK",
  photo: null,
  quote:
    "Every customer walks in trusting us with their work, studies, or business—honest advice and genuine parts are how we have earned Nellore's trust for 25+ years.",
  bio: "Founded JK Computers in 2001 with a simple focus: transparent pricing, original manufacturer spares, and board-level repair expertise under one roof. Over two and a half decades, that commitment grew into 3 flagship Nellore locations—including an Authorized Dell Exclusive Store, a multi-brand retail hub, and an ESD-safe chip-level service lab.",
  highlights: [
    "25+ Years in Nellore IT Retail & Service",
    "Authorized Dell Exclusive Partner",
    "Direct Oversight Across All 3 Branches",
  ],
};

export const TEAM_STATS: TeamStat[] = [
  {
    value: "20+",
    label: "Total Team Strength",
    sublabel: "Dedicated sales, lab & field staff",
  },
  {
    value: "8+",
    label: "Chip-Level Technicians",
    sublabel: "Motherboard, BGA & printer engineers",
  },
  {
    value: "9+",
    label: "Retail & Dell Advisors",
    sublabel: "Hands-on system & custom PC guidance",
  },
  {
    value: "3",
    label: "Nellore Store Teams",
    sublabel: "Trunk Road, Dell Exclusive & VRC Centre",
  },
];

export const TEAM_CATEGORIES: TeamCategory[] = [
  "All",
  "Main Store",
  "Dell Exclusive",
  "VRC Centre",
  "Repair Lab",
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "staff-01",
    name: "Senior Lab Lead",
    role: "Head Chip-Level Engineer",
    branch: "Repair Lab",
    experience: "12+ Years Exp.",
    specialty: "Motherboard micro-soldering, BGA & MacBook logic boards",
    initials: "SL",
    photo: null,
  },
  {
    id: "staff-02",
    name: "Store Manager — Main",
    role: "Showroom & Corporate Lead",
    branch: "Main Store",
    experience: "10+ Years Exp.",
    specialty: "Multi-brand laptops, B2B billing & Institutional AMCs",
    initials: "SM",
    photo: null,
  },
  {
    id: "staff-03",
    name: "Dell Store Specialist",
    role: "Dell Exclusive Store Lead",
    branch: "Dell Exclusive",
    experience: "8+ Years Exp.",
    specialty: "Dell XPS, Alienware, Latitude & official warranty setup",
    initials: "DS",
    photo: null,
  },
  {
    id: "staff-04",
    name: "Custom PC Architect",
    role: "Hardware & Gaming Specialist",
    branch: "Main Store",
    experience: "7+ Years Exp.",
    specialty: "Intel, AMD Ryzen, RTX workstations & thermal tuning",
    initials: "PC",
    photo: null,
  },
  {
    id: "staff-05",
    name: "VRC Branch Lead",
    role: "Spares & Printer Counter Lead",
    branch: "VRC Centre",
    experience: "9+ Years Exp.",
    specialty: "OEM screens, batteries, LaserJet & InkTank servicing",
    initials: "VB",
    photo: null,
  },
  {
    id: "staff-06",
    name: "Network & CCTV Engineer",
    role: "Field Infrastructure Specialist",
    branch: "Repair Lab",
    experience: "8+ Years Exp.",
    specialty: "TP-Link Omada Wi-Fi, structured LAN & IP CCTV setups",
    initials: "NE",
    photo: null,
  },
  {
    id: "staff-07",
    name: "Dell Sales Advisor",
    role: "Customer Demo & Finance Desk",
    branch: "Dell Exclusive",
    experience: "5+ Years Exp.",
    specialty: "Student/creator laptops, live demos & first-day migration",
    initials: "DA",
    photo: null,
  },
  {
    id: "staff-08",
    name: "Printer & Spares Technician",
    role: "Express Diagnostics Engineer",
    branch: "VRC Centre",
    experience: "6+ Years Exp.",
    specialty: "Canon MegaTank, Epson EcoTank & NVMe/RAM upgrades",
    initials: "PT",
    photo: null,
  },
];
