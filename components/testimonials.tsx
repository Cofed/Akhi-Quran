"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonials" className="section relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>What students are <span className="text-emerald-300">saying</span>.</>}
          subtitle="Alhamdulillāh — words from students who are building a consistent relationship with the Qur'an."
        />

        <div className="mt-14 columns-1 gap-5 md:columns-2 lg:columns-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="card-hover glass mb-5 break-inside-avoid rounded-2xl p-6"
            >
              <div className="flex items-center gap-1 text-gold-300">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <Quote
                size={28}
                className="mt-4 text-emerald-500/30"
                aria-hidden
              />
              <p className="text-sm leading-relaxed text-white/85">“{t.quote}”</p>
              <div className="mt-5 flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-full font-display text-ink-950"
                  style={{
                    background:
                      i % 3 === 0
                        ? "linear-gradient(135deg,#34d399,#fbbf24)"
                        : i % 3 === 1
                        ? "linear-gradient(135deg,#6ee7b7,#34d399)"
                        : "linear-gradient(135deg,#fcd34d,#f59e0b)",
                  }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="text-xs text-white/50">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
