"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  {
    title: "Repair Hub",
    href: "/services/laptop-repair",
    dropdown: [
      { name: "A-to-Z Laptop Repair", href: "/services/laptop-repair" },
      { name: "Printer & LaserJet Service", href: "/services/printer-repair" },
      { name: "Cartridge Refilling", href: "/services/cartridge-refilling" },
      { name: "Brand Coverage Matrix", href: "/services/brands" },
      { name: "Online Repair Tracker", href: "/track-repair" },
    ],
  },
  {
    title: "Dell Exclusive",
    href: "/dell-exclusive",
    dropdown: [
      { name: "Dell & Alienware Showcase", href: "/dell-exclusive" },
      { name: "Latest Laptops & Desktops", href: "/dell-exclusive/models" },
      { name: "Genuine OEM Accessories", href: "/dell-exclusive/accessories" },
      { name: "In-Store Offers", href: "/dell-exclusive/offers" },
      { name: "Madras Bus Stand Outlet", href: "/locations" },
    ],
  },
  {
    title: "Business & AMC",
    href: "/services/it-amc",
    dropdown: [
      { name: "Corporate AMC Tiers", href: "/services/it-amc" },
      { name: "Networking Solutions", href: "/services/networking" },
      { name: "CCTV Infrastructure", href: "/services/cctv" },
      { name: "Bulk Service Booking", href: "/services/bulk-booking" },
      { name: "IT Hardware Sales", href: "/services/b2b-sales" },
    ],
  },
  {
    title: "Custom PCs",
    href: "/custom-pc",
    dropdown: [
      { name: "Build a Custom PC", href: "/custom-pc" },
      { name: "Gaming & Creator Builds", href: "/custom-pc/pre-builds" },
      { name: "Hardware Upgrades", href: "/services/upgrades" },
      { name: "Multi-Brand Spares (VRC)", href: "/locations" },
    ],
  },
  {
    title: "Our Branches",
    href: "/locations",
    dropdown: [
      { name: "Trunk Road (Main)", href: "/locations#trunk-road" },
      { name: "VRC Centre (Spares)", href: "/locations#vrc-centre" },
      { name: "Madras Bus Stand (Dell)", href: "/locations#dell-exclusive" },
      { name: "Live Hours & Maps", href: "/locations" },
    ],
  },
  {
    title: "Contact",
    href: "/contact",
    dropdown: [
      { name: "Smart WhatsApp Support", href: "/contact#whatsapp" },
      { name: "Sales Inquiries", href: "/contact#sales" },
      { name: "Repair Support", href: "/contact#repair" },
      { name: "General Contact Form", href: "/contact#email" },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight - 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDarkGlass = isHome && !isScrolled;

  const glassPillSurface = isDarkGlass
    ? "bg-slate-950/72 border-white/25 text-white backdrop-blur-3xl backdrop-saturate-150 backdrop-brightness-75 shadow-[0_16px_44px_-8px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.3)]"
    : "bg-white/88 border-slate-900/12 text-slate-900 backdrop-blur-3xl backdrop-saturate-150 shadow-[0_16px_44px_-10px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.95)]";

  const dropdownGlassSurface = isDarkGlass
    ? "bg-slate-950/88 border-white/25 backdrop-blur-3xl backdrop-saturate-150 backdrop-brightness-75 shadow-[0_28px_64px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.24)]"
    : "bg-white/95 border-slate-900/12 backdrop-blur-3xl backdrop-saturate-150 shadow-[0_28px_64px_-12px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]";

  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
        {/* Left Floating Brand Pill */}
        <Link
          href="/"
          className={`pointer-events-auto group flex flex-col justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border transition-all duration-500 hover:scale-[1.02] shrink-0 ${glassPillSurface}`}
        >
          <span
            className={`font-black text-xl sm:text-2xl tracking-tight leading-none transition-colors duration-300 ${
              isDarkGlass
                ? "text-white group-hover:text-sky-300"
                : "text-blue-950 group-hover:text-blue-600"
            }`}
          >
            JK COMPUTERS
          </span>
          <span
            className={`text-[10.5px] sm:text-[11px] font-extrabold tracking-[0.2em] uppercase mt-1.5 leading-none transition-colors duration-300 ${
              isDarkGlass ? "text-sky-300" : "text-blue-600"
            }`}
          >
            Nellore • Estd. 2001
          </span>
        </Link>

        {/* Right Floating Navigation Pill (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto hidden lg:flex items-center gap-1 xl:gap-1.5 p-2 rounded-full border transition-all duration-500 ${glassPillSurface}`}
        >
          {NAV_ITEMS.map((item, idx) => {
            const alignRight = idx >= NAV_ITEMS.length - 2;
            return (
              <div key={item.title} className="relative group">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1.5 whitespace-nowrap px-3.5 xl:px-5 py-2.5 xl:py-3 rounded-full text-[14.5px] xl:text-[15.5px] font-bold tracking-tight transition-all duration-300 ${
                    isDarkGlass
                      ? "text-white hover:bg-white/18"
                      : "text-slate-800 hover:text-blue-700 hover:bg-slate-900/[0.07]"
                  }`}
                >
                  <span>{item.title}</span>
                  <ChevronDown
                    size={16}
                    strokeWidth={2.5}
                    className="opacity-75 group-hover:opacity-100 group-hover:rotate-180 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                  />
                </Link>

                {/* Invisible Hover Bridge + Heavy-Blur Pill Dropdown */}
                <div
                  className={`absolute top-full pt-4 w-72 ${
                    alignRight
                      ? "right-0 origin-top-right"
                      : "left-1/2 -translate-x-1/2 origin-top"
                  } opacity-0 invisible translate-y-3 scale-95 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:scale-100 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]`}
                >
                  <div
                    className={`rounded-[30px] border p-2.5 ${dropdownGlassSurface}`}
                  >
                    <div className="flex flex-col gap-1">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className={`group/item flex items-center justify-between px-4 py-3 rounded-full text-[15px] font-semibold transition-all duration-200 ${
                            isDarkGlass
                              ? "text-slate-100 hover:text-white hover:bg-white/18"
                              : "text-slate-800 hover:text-blue-700 hover:bg-blue-600/10"
                          }`}
                        >
                          <span>{sub.name}</span>
                          <ArrowUpRight
                            size={16}
                            className="opacity-0 -translate-x-1 group-hover/item:opacity-90 group-hover/item:translate-x-0 transition-all duration-200"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Mobile Floating Menu Button Pill */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className={`pointer-events-auto lg:hidden flex items-center gap-2 px-5 py-3.5 rounded-full border text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer ${glassPillSurface}`}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {/* Mobile Floating Heavy-Blur Glass Drawer */}
      <div
        className={`lg:hidden max-w-[1440px] mx-auto mt-3 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] origin-top ${
          mobileOpen
            ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
            : "pointer-events-none opacity-0 -translate-y-4 scale-95 h-0 overflow-hidden"
        }`}
      >
        <div
          className={`rounded-[32px] border p-3.5 max-h-[75vh] overflow-y-auto ${dropdownGlassSurface}`}
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isOpen = openMobileSection === item.title;
              return (
                <div key={item.title} className="rounded-3xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileSection(isOpen ? null : item.title)
                    }
                    className={`w-full flex items-center justify-between px-5 py-3.5 rounded-full text-base font-bold transition-colors cursor-pointer ${
                      isDarkGlass
                        ? "text-white hover:bg-white/12"
                        : "text-slate-900 hover:bg-slate-900/6"
                    }`}
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-2 pb-2 pt-1 flex flex-col gap-1.5">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between px-5 py-3 rounded-full text-sm font-semibold transition-colors ${
                            isDarkGlass
                              ? "text-slate-100 bg-white/[0.08] hover:bg-white/18 hover:text-white"
                              : "text-slate-800 bg-slate-900/[0.05] hover:bg-blue-600/10 hover:text-blue-700"
                          }`}
                        >
                          <span>{sub.name}</span>
                          <ArrowUpRight size={15} className="opacity-70" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}