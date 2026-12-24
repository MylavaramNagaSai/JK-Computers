import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone, PhoneCall } from "lucide-react";
import { BRANCHES, COMPANY_INFO } from "@/data/siteData";

const SOLUTION_LINKS = [
  { name: "Chip-Level Laptop Repair", href: "/services/laptop-repair" },
  { name: "Dell & Alienware Exclusive", href: "/dell-exclusive" },
  { name: "Custom Gaming & Studio PCs", href: "/custom-pc" },
  { name: "Printers & Genuine Inks", href: "/services/printer-repair" },
  { name: "Omada Networking & CCTV", href: "/services/networking" },
  { name: "Corporate IT AMC", href: "/services/it-amc" },
];

const QUICK_LINKS = [
  { name: "Online Repair Tracker", href: "/track-repair" },
  { name: "All 3 Nellore Branches", href: "/locations" },
  { name: "Brand Coverage Matrix", href: "/services/brands" },
  { name: "In-Store Dell Offers", href: "/dell-exclusive/offers" },
  { name: "Contact & Bulk Quotes", href: "/contact" },
];

const GIANT_TEXT_ITEMS = Array.from({ length: 6 }, (_, i) => i);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#f8f7f4] text-slate-700 overflow-hidden">
      {/* Main Tight Editorial Footer Container */}
      <div className="relative z-10 max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-12 pb-3">
        {/* Top Brand + Navigation Row (No divider line below) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex flex-col">
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
                {COMPANY_INFO.name}
              </span>
              <span className="text-xs font-extrabold tracking-[0.24em] uppercase text-blue-600 mt-1">
                {COMPANY_INFO.city} • Estd. {COMPANY_INFO.establishedYear}
              </span>
            </Link>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-3 max-w-lg">
              {COMPANY_INFO.yearsOfExperience} years of A-to-Z IT excellence in
              Nellore—combining chip-level laptop &amp; printer engineering,
              Authorized Dell Exclusive retail, custom Intel &amp; Ryzen PCs,
              enterprise networking, CCTV, and Corporate IT AMCs.
            </p>
          </div>

          {/* A-to-Z Solutions */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-950 mb-3.5">
              A-to-Z Solutions
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {SOLUTION_LINKS.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-600"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Access */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-950 mb-3.5">
              Quick Access
            </h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-600"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Enlarged 3-Branch Contact Directory */}
        <div className="pt-2 pb-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500 mb-4">
            Our 3 Nellore Branches
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="rounded-[26px] bg-white border border-slate-200/90 p-6 sm:p-7 shadow-[0_10px_30px_-16px_rgba(15,23,42,0.08)] hover:border-blue-300 hover:shadow-[0_16px_38px_-16px_rgba(37,99,235,0.14)] transition-all flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-600 mb-1.5">
                    {branch.storeNumber} • {branch.badge}
                  </p>
                  <p className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight mb-4">
                    {branch.shortName}
                  </p>

                  <div className="space-y-2.5 text-sm text-slate-600">
                    <p className="flex items-start gap-2.5">
                      <MapPin size={16} className="text-blue-600 shrink-0 mt-0.5" />
                      <span className="font-medium text-slate-700">{branch.address}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock size={16} className="text-blue-600 shrink-0" />
                      <span>{branch.hours}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
                      <a
                        href={branch.landlineHref}
                        className="inline-flex items-center gap-2 text-sm sm:text-[15px] text-slate-950 hover:text-blue-600 font-bold transition-colors"
                      >
                        <Phone size={15} className="text-blue-600" />
                        {branch.landline}
                      </a>
                      <a
                        href={branch.mobileHref}
                        className="inline-flex items-center gap-2 text-sm sm:text-[15px] text-slate-950 hover:text-blue-600 font-bold transition-colors"
                      >
                        <PhoneCall size={15} className="text-blue-600" />
                        {branch.mobile}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <a
                    href={branch.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-pink-50 text-slate-700 hover:text-pink-600 text-xs font-bold transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={branch.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 text-xs font-bold transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href={branch.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 text-xs font-bold transition-colors"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Oversized Scrollable JK COMPUTERS Display Marquee (Tight Vertical Fit) */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden select-none pt-1 pb-1"
      >
        <div className="animate-marquee-slow flex items-center whitespace-nowrap">
          {GIANT_TEXT_ITEMS.map((idx) => (
            <span
              key={idx}
              className="text-[13vw] sm:text-[10.5vw] lg:text-[9vw] font-light tracking-[0.06em] uppercase text-slate-900/[0.075] leading-[0.9] pr-12 sm:pr-20"
            >
              JK COMPUTERS
            </span>
          ))}
        </div>
      </div>

      {/* Compact Bottom Bar with Enlarged Centered Developer Credit */}
      <div className="bg-[#f8f7f4]">
        <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-12 py-4 pb-20 sm:pb-5 grid grid-cols-1 lg:grid-cols-12 items-center gap-3">
          {/* Left: Copyright */}
          <p className="lg:col-span-3 text-xs text-slate-500 font-semibold uppercase tracking-[0.1em] text-center lg:text-left">
            © {year} JK Computers, Nellore.
          </p>

          {/* Center: Prominent Developer Credit */}
          <p className="lg:col-span-6 text-sm sm:text-base text-slate-700 font-semibold text-center">
            Designed &amp; Developed by{" "}
            <a
              href="https://www.mylavaramsai.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-base sm:text-lg font-black text-slate-950 hover:text-blue-600 underline decoration-slate-300 hover:decoration-blue-600 underline-offset-4 transition-colors"
            >
              <span>Mylavaram Naga Sai</span>
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </p>

          {/* Right: Compact Tagline (Clears WhatsApp Dock) */}
          <p className="lg:col-span-3 text-xs text-slate-500 font-semibold uppercase tracking-[0.1em] text-center lg:text-right lg:pr-44">
            Estd. {COMPANY_INFO.establishedYear} • A-to-Z IT Hub
          </p>
        </div>
      </div>
    </footer>
  );
}
