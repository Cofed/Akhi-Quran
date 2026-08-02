"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Play, Sparkles, ShieldCheck } from "lucide-react";
import { HeroScene } from "./hero-scene";
import { Particles } from "./particles";
import { site } from "@/lib/content";

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-screen items-center overflow-hidden pt-28">
      <HeroScene />
      <Particles />

      <div className="container-x relative z-10 grid items-center gap-12 pt-8 pb-24 lg:grid-cols-[1.2fr_1fr]">
        <div className="max-w-2xl">
          <div className="eyebrow animate-rise" style={{ animationDelay: "0.1s" }}>
            <Sparkles size={12} className="text-gold-300" />
            Live online Quran classes · All levels welcome
          </div>

          <h1
            className="heading mt-6 text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl"
            style={{ animation: "rise .9s ease-out 0.2s both" }}
          >
            Learn the Quran with{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-200 to-gold-300 bg-clip-text text-transparent">
                Confidence
              </span>
              <span className="absolute -bottom-2 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />
            </span>
            .
          </h1>

          <p
            className="muted mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ animation: "rise .9s ease-out 0.35s both" }}
          >
            Join live online Quran classes focused on Quran reading, Tajweed, and memorization in a
            welcoming and supportive environment.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-3"
            style={{ animation: "rise .9s ease-out 0.5s both" }}
          >
            <a href="#register" className="btn btn-primary shine" onClick={(e) => ripple(e)}>
              Start Free Trial <ArrowRight size={16} />
            </a>
            <a href="#register" className="btn btn-ghost" onClick={(e) => ripple(e)}>
              Register Now
            </a>
            <a
              href="#classes"
              className="btn btn-ghost !bg-transparent !border-transparent !text-white/80 hover:!text-white"
            >
              <Play size={14} />
              Explore classes
            </a>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-white/70"
            style={{ animation: "rise 1s ease-out 0.7s both" }}
          >
            <Trust icon={<ShieldCheck size={14} className="text-emerald-300" />} text="Beginner friendly" />
            <Trust icon={<Sparkles size={14} className="text-gold-300" />} text="Live instruction" />
            <Trust icon={<ShieldCheck size={14} className="text-emerald-300" />} text={`${site.trial}`} />
          </div>

          <AnimatedStat />
        </div>

        <HeroCard />
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-white/40 md:block">
        Scroll to explore
      </div>
    </section>
  );
}

function Trust({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span>{text}</span>
    </div>
  );
}

function AnimatedStat() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setStart(true));
      },
      { threshold: 0.4 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className="mt-14 grid max-w-xl grid-cols-3 gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
    >
      <Stat target={100} suffix="%" label="Satisfaction focus" start={start} />
      <Stat target={7} suffix=" days" label="Free trial" start={start} />
      <Stat target={24} suffix="/7" label="Community support" start={start} />
    </div>
  );
}

function Stat({
  target,
  suffix,
  label,
  start,
}: {
  target: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  const v = useCount(start ? target : 0);
  return (
    <div>
      <div className="font-display text-2xl text-white sm:text-3xl">
        {v}
        <span className="text-emerald-300">{suffix}</span>
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-white/50">{label}</div>
    </div>
  );
}

function useCount(target: number) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

function HeroCard() {
  return (
    <div
      className="relative mx-auto w-full max-w-md glow-border"
      style={{ animation: "rise 1s ease-out 0.6s both" }}
    >
      <div className="glass relative overflow-hidden rounded-3xl p-6">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />

        <div className="relative flex items-center justify-between">
          <div className="chip">
            <span className="h-2 w-2 animate-pulseGlow rounded-full bg-emerald-400" /> Live now
          </div>
          <div className="text-xs text-white/50">Session starting soon</div>
        </div>

        <div className="relative mt-6 rounded-2xl border border-white/10 bg-black/30 p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-gold-400 text-ink-950">
              ق
            </div>
            <div>
              <div className="text-sm text-white">Today's Class</div>
              <div className="text-xs text-white/50">Tajweed · Recitation Practice</div>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center text-[11px] text-white/60">
            <div className="rounded-xl border border-white/5 bg-white/[0.03] px-2 py-3">
              <div className="font-display text-lg text-white">4:00</div>PM
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] px-2 py-3">
              <div className="font-display text-lg text-white">Zoom</div>Live
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] px-2 py-3">
              <div className="font-display text-lg text-white">All</div>Levels
            </div>
          </div>

          <a
            href="#zoom"
            className="btn btn-primary shine mt-5 w-full"
            onClick={(e) => ripple(e)}
          >
            Join Current Zoom Class
          </a>
        </div>

        <div className="relative mt-5 flex items-center gap-3 text-xs text-white/60">
          <div className="flex -space-x-2">
            {["#34d399", "#fbbf24", "#6ee7b7"].map((c, i) => (
              <span
                key={i}
                className="grid h-7 w-7 place-items-center rounded-full border border-ink-900 text-[10px] text-ink-900"
                style={{ background: c }}
              >
                {["A", "Y", "M"][i]}
              </span>
            ))}
          </div>
          <span>
            Join brothers and sisters building a consistent relationship with the Qur'an.
          </span>
        </div>
      </div>
    </div>
  );
}

function ripple(e: React.MouseEvent<HTMLAnchorElement>) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const r = document.createElement("span");
  const size = Math.max(rect.width, rect.height);
  r.style.width = r.style.height = size + "px";
  r.style.left = e.clientX - rect.left - size / 2 + "px";
  r.style.top = e.clientY - rect.top - size / 2 + "px";
  r.className = "ripple";
  btn.appendChild(r);
  setTimeout(() => r.remove(), 650);
}
