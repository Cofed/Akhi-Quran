"use client";

import { Phone } from "lucide-react";
import { site } from "@/lib/content";

export function FloatingActions() {
  return (
    <>
      {/* Floating Register */}
      <a
        href="#register"
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-emerald-300/30 bg-gradient-to-r from-emerald-500/90 to-emerald-400/80 px-5 py-3 text-sm font-medium text-ink-950 shadow-glow transition-all hover:scale-[1.03] sm:bottom-8 sm:right-8 md:inline-flex"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
        </span>
        Register
      </a>

      {/* Floating phone button (WhatsApp-style, calls configured number) */}
      <a
        href={`tel:${site.phoneTel}`}
        aria-label="Call Quran with Akhi"
        className="fixed bottom-5 left-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-emerald-300/30 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-glow transition-all hover:scale-105 sm:bottom-8 sm:left-8"
      >
        <Phone size={18} />
        <span className="absolute -inset-1 rounded-full border border-emerald-400/30 animate-pulseGlow" />
      </a>
    </>
  );
}
