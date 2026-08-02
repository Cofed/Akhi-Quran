"use client";

import { useEffect, useState } from "react";

export function Loader() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 1200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`loader-wrap ${hidden ? "hidden-loader" : ""}`} aria-hidden={hidden}>
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <div className="loader-ring" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-display text-lg tracking-[0.3em] text-emerald-300/90">ق</span>
          </div>
        </div>
        <div className="text-[10px] uppercase tracking-[0.5em] text-emerald-200/70">
          Quran with Akhi
        </div>
      </div>
    </div>
  );
}
