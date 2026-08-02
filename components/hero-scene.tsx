"use client";

import { useEffect, useRef } from "react";

/*
 * HeroScene — a premium animated Islamic-inspired backdrop.
 * Purely SVG + CSS; no heavy 3D libraries.
 * Features:
 *  - slowly rotating geometric star (8-point) & pattern ring
 *  - drifting lanterns with glow and sway
 *  - soft radial light rays rotating behind
 *  - silhouette mosque skyline
 *  - floating Quran stand
 *  - twinkling stars
 */
export function HeroScene() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      el.style.setProperty("--px", `${dx * 14}px`);
      el.style.setProperty("--py", `${dy * 14}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={
        {
          ["--px" as any]: "0px",
          ["--py" as any]: "0px",
        } as React.CSSProperties
      }
    >
      {/* Aurora gradient wash */}
      <div className="absolute inset-0 bg-aurora" />
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-lines opacity-70" />

      {/* Rotating rays */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-[120vmax] w-[120vmax] animate-ray opacity-60">
          <div
            className="absolute inset-0"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(16,185,129,0.18), transparent 20%, rgba(251,191,36,0.08) 35%, transparent 55%, rgba(16,185,129,0.12) 75%, transparent 90%)",
              maskImage:
                "radial-gradient(ellipse at center, black 0%, black 30%, transparent 65%)",
            }}
          />
        </div>
      </div>

      {/* Central geometric star (parallax) */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-out"
        style={{ transform: "translate(calc(-50% + var(--px)), calc(-50% + var(--py)))" }}
      >
        <svg
          width="780"
          height="780"
          viewBox="0 0 780 780"
          className="h-[86vmin] w-[86vmin] animate-spinSlow opacity-50"
        >
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#10b981" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="stroke1" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <circle cx="390" cy="390" r="380" fill="url(#glow)" />
          {/* Rotating pattern rings */}
          <g transform="translate(390 390)" stroke="url(#stroke1)" fill="none" strokeWidth="1">
            <circle r="340" strokeDasharray="2 10" opacity="0.6" />
            <circle r="280" strokeDasharray="1 20" opacity="0.5" />
            <circle r="200" strokeDasharray="3 8" opacity="0.6" />
            <circle r="130" opacity="0.5" />
          </g>
          {/* 8-point star (khatam) */}
          <g transform="translate(390 390)" stroke="url(#stroke1)" fill="none" strokeWidth="1.2">
            <g opacity="0.85">
              <polygon
                points={buildStar(8, 180, 80)}
                style={{ filter: "drop-shadow(0 0 20px rgba(16,185,129,.35))" }}
              />
              <polygon
                points={buildStar(8, 220, 100)}
                transform="rotate(22.5)"
                opacity="0.6"
              />
              <polygon points={buildStar(12, 120, 50)} opacity="0.7" />
            </g>
            <circle r="52" fill="rgba(6,78,59,0.4)" stroke="rgba(251,191,36,0.4)" />
          </g>
        </svg>
      </div>

      {/* Mosque silhouette */}
      <svg
        className="absolute inset-x-0 bottom-0 h-auto w-full"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="mosqueG" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#022c22" stopOpacity="0" />
            <stop offset="100%" stopColor="#020608" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d={mosquePath}
          fill="url(#mosqueG)"
          style={{ filter: "drop-shadow(0 -10px 40px rgba(0,0,0,0.8))" }}
        />
        <g fill="#020608">
          <rect x="0" y="250" width="1440" height="60" />
        </g>
        {/* warm windows */}
        <g fill="#fbbf24" opacity="0.35">
          <rect x="700" y="200" width="8" height="14" rx="2" />
          <rect x="732" y="200" width="8" height="14" rx="2" />
          <rect x="290" y="210" width="6" height="10" rx="1" />
          <rect x="308" y="210" width="6" height="10" rx="1" />
          <rect x="1120" y="210" width="6" height="10" rx="1" />
          <rect x="1140" y="210" width="6" height="10" rx="1" />
        </g>
      </svg>

      {/* Lanterns */}
      <div className="absolute left-[8%] top-[18%] animate-float" style={{ animationDelay: "0s" }}>
        <Lantern />
      </div>
      <div
        className="absolute right-[10%] top-[22%] animate-float"
        style={{ animationDelay: "-3s" }}
      >
        <Lantern small />
      </div>
      <div
        className="absolute left-[20%] bottom-[24%] animate-float"
        style={{ animationDelay: "-5s" }}
      >
        <Lantern small />
      </div>

      {/* Floating Quran stand (rehal) */}
      <div
        className="absolute right-[14%] bottom-[18%] hidden animate-float md:block"
        style={{ animationDelay: "-2s" }}
      >
        <Rehal />
      </div>

      {/* Twinkling stars */}
      <Stars />
    </div>
  );
}

function buildStar(points: number, outer: number, inner: number) {
  let pts = "";
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    const x = 0 + Math.cos(a) * r;
    const y = 0 + Math.sin(a) * r;
    pts += `${x},${y} `;
  }
  return pts.trim();
}

function Lantern({ small = false }: { small?: boolean }) {
  const s = small ? 0.75 : 1;
  return (
    <svg
      width={84 * s}
      height={120 * s}
      viewBox="0 0 84 120"
      style={{ filter: "drop-shadow(0 0 24px rgba(251,191,36,0.45))" }}
    >
      <line x1="42" y1="0" x2="42" y2="14" stroke="#fde68a" strokeWidth="1" opacity="0.7" />
      <rect x="30" y="14" width="24" height="6" rx="2" fill="#b45309" opacity="0.8" />
      <path
        d="M20 22 Q42 12 64 22 L60 70 Q42 84 24 70 Z"
        fill="url(#lanternBody)"
        stroke="#fbbf24"
        strokeOpacity="0.7"
        strokeWidth="1"
      />
      <defs>
        <radialGradient id="lanternBody" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#fbbf24" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#78350f" stopOpacity="0.3" />
        </radialGradient>
      </defs>
      <path d="M24 70 L60 70 L56 80 L28 80 Z" fill="#b45309" opacity="0.7" />
      <path d="M36 80 L48 80 L46 90 L38 90 Z" fill="#78350f" opacity="0.8" />
      <path
        d="M30 30 Q42 26 54 30 M28 42 Q42 38 56 42 M27 54 Q42 50 57 54"
        stroke="#fde68a"
        strokeOpacity="0.4"
        fill="none"
      />
    </svg>
  );
}

function Rehal() {
  return (
    <svg
      width="160"
      height="140"
      viewBox="0 0 160 140"
      style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))" }}
    >
      <defs>
        <linearGradient id="quranCover" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#065f46" />
          <stop offset="100%" stopColor="#022c22" />
        </linearGradient>
        <linearGradient id="quranPages" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>
      {/* stand */}
      <g stroke="#1f2937" strokeWidth="2" fill="none" opacity="0.9">
        <path d="M30 130 L80 50 L130 130" stroke="#0f172a" strokeWidth="3" />
        <path d="M45 120 L80 65 L115 120" stroke="#111827" />
      </g>
      {/* book */}
      <g transform="translate(20 30) rotate(-6 60 30)">
        <rect x="10" y="10" width="100" height="60" rx="4" fill="url(#quranCover)" />
        <rect x="14" y="14" width="92" height="52" rx="2" fill="url(#quranPages)" opacity="0.95" />
        <g stroke="#b45309" strokeWidth="1" fill="none" opacity="0.6">
          <line x1="60" y1="18" x2="60" y2="64" />
          <path d="M30 30 Q40 26 50 30 M70 30 Q80 26 90 30 M30 48 Q40 52 50 48 M70 48 Q80 52 90 48" />
        </g>
        <rect
          x="10"
          y="10"
          width="100"
          height="60"
          rx="4"
          fill="none"
          stroke="#fbbf24"
          strokeOpacity="0.4"
        />
      </g>
    </svg>
  );
}

function Stars() {
  const stars = Array.from({ length: 40 }).map((_, i) => {
    const x = (i * 37) % 100;
    const y = (i * 53) % 80;
    const s = (i % 3) * 0.5 + 0.6;
    const d = (i % 5) * 0.6;
    return (
      <span
        key={i}
        className="absolute rounded-full bg-white"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          width: s,
          height: s,
          opacity: 0.6,
          animation: `pulseGlow ${3 + d}s ease-in-out ${d}s infinite`,
          boxShadow: "0 0 8px rgba(255,255,255,0.5)",
        }}
      />
    );
  });
  return <div className="absolute inset-0">{stars}</div>;
}

const mosquePath = (() => {
  // A skyline silhouette. Units fit 1440x300 viewBox.
  let d = "M0,300 ";
  // ground approach
  d += "L0,260 ";
  // left buildings
  d += "L120,260 L120,220 L180,220 L180,260 ";
  d += "L220,260 L220,200 L280,200 L280,240 ";
  // small dome
  d += "Q280,210 300,210 Q320,210 320,240 L320,260 ";
  d += "L400,260 L400,230 L460,230 L460,260 ";
  // main mosque with central dome
  d += "L520,260 L520,200 Q560,170 600,200 Q640,170 680,200 L680,260 ";
  // central dome + minaret
  d += "L720,260 L720,150 Q720,90 780,90 Q840,90 840,150 L840,260 ";
  // right minaret
  d += "L960,260 L960,120 L980,120 L980,260 ";
  d += "L1040,260 L1040,220 Q1070,200 1100,220 Q1130,200 1160,220 L1160,260 ";
  d += "L1220,260 L1220,210 L1290,210 L1290,260 ";
  d += "L1360,260 L1360,230 L1440,230 ";
  d += "L1440,300 Z";
  return d;
})();
