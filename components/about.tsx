"use client";

import { aboutPillars } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import {
  BookOpen,
  Mic2,
  Heart,
  Sparkles,
  CalendarCheck,
  HandHeart,
} from "lucide-react";
import { motion } from "framer-motion";

const ICONS = [BookOpen, Mic2, Sparkles, Heart, CalendarCheck, HandHeart];

export function About() {
  return (
    <section id="about" className="section relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              A respectful, modern way to build a <span className="text-emerald-300">lifelong</span>{" "}
              relationship with the Qur'an.
            </>
          }
          subtitle="Quran with Akhi offers live, online classes designed for students of every level — from reading your first Arabic letters to refining Tajweed and memorizing Qur'an."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aboutPillars.map((p, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="card-hover glass group relative overflow-hidden rounded-2xl p-6"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl transition-all duration-700 group-hover:bg-emerald-500/20" />
                <div className="absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-gold-400/10 blur-3xl" />
                <div className="relative">
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-emerald-300/20 bg-emerald-500/10 text-emerald-300 shadow-glow">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 font-display text-xl text-white">{p.title}</h3>
                  <p className="muted mt-2 text-sm leading-relaxed">{p.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
