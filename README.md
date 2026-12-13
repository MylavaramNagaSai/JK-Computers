<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:040914,50:1D4ED8,100:2563EB&height=195&section=header&text=JK%20COMPUTERS&fontSize=40&fontColor=F8FAFC&fontAlignY=38&desc=Nellore's%20Premier%20Tech%2C%20Custom%20PC%20%26%20Dell%20Exclusive%20Hub&descSize=14&descAlignY=60&animation=fadeIn" width="100%" alt="JK Computers Nellore Animated Header" />

<br />

<a href="https://jk-computers-psi.vercel.app">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=15&duration=2700&pause=900&color=38BDF8&center=true&vCenter=true&width=780&lines=14%2B+Years+of+Trusted+IT+Engineering+%E2%80%A2+10%2C000%2B+Devices+Repaired;Next.js+16.3.4+%E2%80%A2+React+19.2.8+%E2%80%A2+TypeScript+97.1%25+%E2%80%A2+Tailwind+CSS+v4;3+Nellore+Hubs+%E2%80%A2+Firestore+Live+Repair+Tracker+%E2%80%A2+Dell+Exclusive+Store" alt="Animated Highlights" />
</a>

<br />

[![Live Site](https://img.shields.io/badge/Live%20Portal-jk--computers--psi.vercel.app-2563EB?style=flat-square&logo=vercel&logoColor=F8FAFC&labelColor=040914)](https://jk-computers-psi.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.3.4-F8FAFC?style=flat-square&logo=nextdotjs&logoColor=F8FAFC&labelColor=040914)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.8-61DAFB?style=flat-square&logo=react&logoColor=61DAFB&labelColor=040914)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-97.1%25-3178C6?style=flat-square&logo=typescript&logoColor=3178C6&labelColor=040914)](https://www.typescriptlang.org/)
[![Tailwind v4](https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=38BDF8&labelColor=040914)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-12.18%20Firestore-F59E0B?style=flat-square&logo=firebase&logoColor=F59E0B&labelColor=040914)](https://firebase.google.com/)

<br /><br />

<a href="https://jk-computers-psi.vercel.app">
  <img src="./assets/jk-showcase.svg" width="100%" alt="JK Computers Animated Developer & Project Showcase" />
</a>

<br />

[Core Solutions](#core-solutions--services) • [Architecture & Branch Network](#live-architecture--3-branch-network) • [Tech Stack](#verified-tech-stack) • [Design System](#brand--design-system) • [Local Setup](#local-development)

</div>

---

## Core Solutions & Services

<div align="center">
  <img src="./assets/jk-services.svg" width="100%" alt="JK Computers 4-Pillar Services Animated Strip" />
</div>

<br />

**JK Computers** is Nellore's full-spectrum IT retail, chip-level repair, and custom workstation platform—serving both individual power users and regional enterprises with **14+ years of operational trust**, **10,000+ repaired devices**, and **100% genuine spares**.

| Homepage Module | Component Path | Role |
| :--- | :--- | :--- |
| **Hero & Trust Telemetry** | `HeroSection.tsx`, `TrustBanner.tsx` | Animated live availability badge, primary CTAs, and 4-column credibility metrics |
| **Enterprise Services Grid** | `ServicesGrid.tsx` | 4-pillar service showcase (Laptop Repair, Custom PCs, Printers/InkTank, Corporate AMC) |
| **Custom PC Builder CTA** | `CustomPcCTA.tsx` | Intel/AMD workstation & gaming rig lead funnel with direct WhatsApp quoting |
| **Dell Exclusive Showcase** | `DellPromo.tsx` | Dark-slate hardware spotlight for Inspiron, Alienware rigs, and live in-store warranty offers |
| **3-Branch Store Locator** | `BranchSelector.tsx`, `branches.ts` | Unified cards for Trunk Road, VRC Centre, and Madras Bus Stand with call & directions triggers |
| **Firestore Repair Tracker** | `src/services/repairService.ts` | Live `repair_tickets` lookup by Ticket ID (`getTicketById`) or Customer Phone (`getTicketsByPhone`) |

---

## Live Architecture & 3-Branch Network

<div align="center">
  <img src="./assets/jk-architecture.svg" width="100%" alt="JK Computers Animated Branch Network and System Pipeline" />
</div>

<br />

| Branch Location | Role | Core Focus | Hours |
| :--- | :--- | :--- | :--- |
| **Trunk Road** *(Near Gandhi Statue)* | Main Sales & Service | Comprehensive chip-level laptop repair & corporate AMC consultations | `10:00 AM – 9:00 PM` (Mon–Sat) |
| **VRC Centre** *(Subedarpet)* | Multi-Brand Spares Hub | High-demand OEM replacement components & rapid diagnostics | `10:00 AM – 8:30 PM` (Mon–Sat) |
| **Madras Bus Stand** *(Main Road)* | Dell Exclusive Store | Latest Dell Inspiron, Alienware systems & live in-store warranty offers | `10:30 AM – 9:30 PM` (All Days) |

### Repository Structure

~~~text
JK-Computers/
├── assets/
│   ├── jk-showcase.svg                # Animated hero bio & platform telemetry card
│   ├── jk-services.svg                # Animated 4-pillar services strip
│   └── jk-architecture.svg            # Animated 3-branch & Firebase circuit diagram
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root metadata, Navbar & Footer shell
│   │   ├── page.tsx                   # 6-module modular homepage composition
│   │   └── globals.css                # Tailwind v4 setup & base surface tokens
│   ├── components/
│   │   ├── common/                    # Navbar.tsx, Footer.tsx
│   │   └── modules/home/              # HeroSection, TrustBanner, ServicesGrid, CustomPcCTA, DellPromo, BranchSelector
│   ├── constants/branches.ts          # Typed metadata for all 3 Nellore locations
│   ├── lib/firebase.ts                # Hot-reload-safe Firebase App, Firestore & Auth exports
│   ├── services/repairService.ts      # Firestore repair_tickets query engine (ID & phone)
│   └── types/index.ts                 # Shared TypeScript interfaces (BranchInfo, RepairTicket)
├── next.config.ts / tsconfig.json     # Next.js 16 & strict TypeScript (@/* alias) configuration
└── package.json
~~~

---

## Verified Tech Stack

| Layer | Technology | Exact Version |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `16.3.4` |
| **UI Runtime** | React & React DOM | `19.2.8` |
| **Language** | TypeScript (Strict Mode) | `^5` (`97.1%` of codebase) |
| **Styling** | Tailwind CSS + `@tailwindcss/postcss` | `^4` |
| **Iconography** | Lucide React | `^1.40.0` |
| **Cloud & Database** | Firebase Web SDK (Firestore + Auth) | `^12.18.0` |
| **Code Quality** | ESLint + `eslint-config-next` | `^9` / `16.3.4` |
| **Deployment** | Vercel Edge Network | [jk-computers-psi.vercel.app](https://jk-computers-psi.vercel.app) |

---

## Brand & Design System

| Token Role | Name | Hex | Application |
| :--- | :--- | :--- | :--- |
| **Primary Tech Blue** | Electric Blue (`blue-600`) | `#2563EB` | Primary CTAs, Trunk Road hub badge, active hover shadows |
| **Secondary Accent** | Deep Indigo (`indigo-600`) | `#4F46E5` | VRC Centre spares badge, Custom PC gradient accents |
| **Hardware Dark** | Obsidian Slate (`slate-900`) | `#0F172A` | Dell Exclusive showcase section & Madras Bus Stand hub |
| **Cyan Highlight** | Diagnostic Cyan (`sky-400`) | `#38BDF8` | Live availability pings, circuit telemetry & status accents |
| **Light Canvas** | Clean Off-White (`gray-50`) | `#F9FAFB` | High-clarity storefront surfaces and service cards |
| **Primary Ink** | Graphite Ink (`gray-900`) | `#111827` | Crisp typography and high-contrast headings |

---

## Local Development

<details>
<summary><strong>Clone, Configure Firebase Environment & Run Locally</strong></summary>

<br />

~~~bash
# 1. Clone and install dependencies
git clone https://github.com/MylavaramNagaSai/JK-Computers.git
cd JK-Computers
npm install

# 2. Add Firebase public config to .env.local (variable names only)
# NEXT_PUBLIC_FIREBASE_API_KEY=
# NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
# NEXT_PUBLIC_FIREBASE_PROJECT_ID=
# NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
# NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
# NEXT_PUBLIC_FIREBASE_APP_ID=

# 3. Start Next.js 16 dev server (http://localhost:3000)
npm run dev

# 4. Production build & lint verification
npm run lint && npm run build
~~~

</details>

---

<div align="center">

**Architected & Engineered by [Mylavaram Naga Sai](https://github.com/MylavaramNagaSai)**

[Visit Live Portal](https://jk-computers-psi.vercel.app)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2563EB,50:1D4ED8,100:040914&height=95&section=footer" width="100%" alt="Animated Wave Footer" />

</div>
