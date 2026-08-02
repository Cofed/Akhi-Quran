"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setP(Math.max(0, Math.min(1, scrolled)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div
        className="h-full bg-gradient-to-r from-emerald-400 via-emerald-300 to-gold-300 transition-[width] duration-150"
        style={{ width: `${p * 100}%`, boxShadow: "0 0 12px rgba(16,185,129,.6)" }}
      />
    </div>
  );
}
