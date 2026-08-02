"use client";

import { motion } from "framer-motion";
import { features } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import {
  BookOpen,
  Moon,
  Target,
  Laptop,
  Users,
  Calendar,
  Trophy,
  TrendingUp,
  Mic,
  LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  BookOpen,
  Moon,
  // There is no mosque icon in lucide; use Moon variant for the memorization card
  Mosque: Moon,
  Target,
  Laptop,
  Users,
  Calendar,
  Trophy,
  TrendingUp,
  Mic,
};

export function Features() {
  return (
    <section id="classes" className="section relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="Class Features"
          title={<>Everything you need to <span className="text-emerald-300">progress</span>.</>}
          subtitle="Structured, live, and supportive — designed for real growth week after week."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map((f, i) => {
            const Icon = ICON_MAP[f.icon] ?? BookOpen;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
                whileHover={{ y: -6 }}
                className="card-hover glass group relative overflow-hidden rounded-2xl p-5"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-emerald-500/15 to-gold-400/10 text-emerald-300">
                  <Icon size={18} />
                </div>
                <h3 className="mt-4 font-display text-lg text-white">{f.title}</h3>
                <p className="muted mt-1 text-sm">{f.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
