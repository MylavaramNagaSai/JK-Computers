import Link from "next/link";
import { ArrowRight, Home, PhoneCall, Wrench } from "lucide-react";
import { REPAIR_DESK } from "@/data/repairJourneyData";

export default function NotFound() {
  return (
    <main className="min-h-[82vh] bg-[#f8fafc] pt-32 pb-20 px-4 sm:px-6 flex items-center justify-center">
      <div className="max-w-2xl w-full rounded-[36px] bg-white border border-slate-200/90 p-8 sm:p-12 text-center shadow-[0_24px_64px_-28px_rgba(15,23,42,0.14)]">
        <span className="inline-block px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-700 mb-4">
          JK Computers • Nellore
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight mb-3">
          Page Moved or Not Found
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
          Jump straight to our repair lab, Dell Exclusive showcase, Custom PC
          builder, or 3 Nellore branches below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md transition-all"
          >
            <Home size={16} />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/custom-pc"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-bold transition-all"
          >
            <Wrench size={16} className="text-blue-600" />
            <span>Custom PCs</span>
          </Link>
          <a
            href={REPAIR_DESK.telHref}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-300 hover:border-blue-400 text-slate-900 text-sm font-bold transition-all"
          >
            <PhoneCall size={15} className="text-blue-600" />
            <span>{REPAIR_DESK.displayNumber}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-slate-100 text-xs font-bold">
          {[
            { label: "Repair Lab", href: "/services/laptop-repair" },
            { label: "Dell Exclusive", href: "/dell-exclusive" },
            { label: "Our Branches", href: "/locations" },
            { label: "Contact Us", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition-colors"
            >
              <span>{item.label}</span>
              <ArrowRight size={12} />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
