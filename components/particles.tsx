"use client";

import { useRef } from "react";
import { useInView } from "@/lib/hooks";

// A subtle canvas-based particle field — floating "stars" + drifting motes.
// Very slow, very subtle. Never distracts from content.
export function Particles({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const inView = useInView(ref as any, { threshold: 0 });

  if (typeof window !== "undefined") {
    // Defer canvas init to client
  }

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      data-inview={inView}
      id="qwa-particles"
    />
  );
}
