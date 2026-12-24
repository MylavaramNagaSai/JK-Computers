"use client";

import { useState } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { WHATSAPP_CHANNELS } from "@/data/siteData";

export default function WhatsAppDock() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[320px] sm:w-[350px] rounded-[28px] bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_24px_64px_-16px_rgba(15,23,42,0.28)] p-4">
          <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-slate-100">
            <div>
              <p className="text-sm font-black text-slate-950 tracking-tight">
                JK Computers Quick Desk
              </p>
              <p className="text-[11px] font-bold text-emerald-600 flex items-center gap-1.5 mt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Select a Nellore branch to chat
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick support menu"
              className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          <div className="space-y-2">
            {WHATSAPP_CHANNELS.map((ch) => {
              const url = `https://wa.me/${ch.number}?text=${encodeURIComponent(
                ch.message
              )}`;
              return (
                <a
                  key={ch.label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/60 hover:border-emerald-300 transition-all"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-emerald-800">
                      {ch.label}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{ch.sub}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white group-hover:bg-emerald-600 text-slate-500 group-hover:text-white flex items-center justify-center shrink-0 shadow-xs transition-colors">
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="group flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-slate-950 hover:bg-emerald-600 text-white text-sm font-bold border border-white/15 shadow-[0_16px_36px_-8px_rgba(2,6,23,0.45)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
      >
        <MessageCircle size={18} className="text-emerald-400 group-hover:text-white transition-colors" />
        <span>WhatsApp Support</span>
      </button>
    </div>
  );
}
