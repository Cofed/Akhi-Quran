"use client";

import { motion } from "framer-motion";
import { reminders } from "@/lib/content";
import { SectionHeading } from "./section-heading";

export function Reminders() {
  return (
    <section id="why" className="section relative">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 mx-auto h-full max-w-5xl"
        style={{
          background:
            "radial-gradient(600px 300px at 50% 0%, rgba(16,185,129,0.15), transparent 70%)",
        }}
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="Why learn the Qur'an"
          title={
            <>
              Guidance, light, and <span className="text-gold-300">mercy</span> for every home.
            </>
          }
          subtitle="The Qur'an is the speech of Allah — learning it, reciting it, and acting upon it carries immense reward in this life and the next."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reminders.map((r, i) => (
            <motion.div
              key={r.source}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="glow-border card-hover glass relative overflow-hidden rounded-3xl p-7"
            >
              <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />
              <div
                aria-hidden
                className="pointer-events-none absolute -left-6 -top-6 font-arabic text-[96px] leading-none text-emerald-500/10"
              >
                ﴾
              </div>
              <p className="font-arabic text-right text-2xl leading-loose text-emerald-100/90">
                {r.arabic}
              </p>
              <p className="mt-5 text-base leading-relaxed text-white/90">“{r.text}”</p>
              <div className="mt-5 flex items-center justify-between">
                <div className="hairline flex-1" />
                <span className="ml-4 text-[11px] uppercase tracking-[0.25em] text-emerald-300/80">
                  {r.source}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
