"use client";

import { motion } from "framer-motion";
import { schedule } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Clock, Coffee } from "lucide-react";

export function Schedule() {
  return (
    <section id="schedule" className="section relative">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-radial opacity-70" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Weekly Schedule"
          title={<>Consistent class times you can <span className="text-emerald-300">rely on</span>.</>}
          subtitle="Classes are held on weekday afternoons and weekend mornings, so students can build a steady routine."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          {/* Timeline line */}
          <div
            aria-hidden
            className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-emerald-400/50 via-gold-400/30 to-transparent sm:left-1/2"
          />

          <ol className="space-y-6">
            {schedule.map((d, i) => {
              const isBreak = !d.time;
              return (
                <motion.li
                  key={d.day}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className={`relative flex flex-col sm:flex-row sm:items-center ${
                    i % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
                  }`}
                >
                  <div
                    className={`absolute left-4 top-5 -translate-x-1/2 sm:left-1/2 ${
                      isBreak ? "text-white/30" : "text-emerald-300"
                    }`}
                  >
                    <span
                      className={`grid h-4 w-4 place-items-center rounded-full border ${
                        isBreak ? "border-white/20 bg-ink-800" : "border-emerald-300/60 bg-emerald-500 shadow-glow"
                      }`}
                    >
                      {!isBreak && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                  </div>

                  <div
                    className={`ml-10 sm:ml-0 sm:w-[45%] ${
                      i % 2 === 0 ? "sm:pr-10 sm:text-right" : "sm:pl-10"
                    }`}
                  >
                    <div
                      className={`glass rounded-2xl p-5 ${
                        isBreak ? "opacity-60" : "card-hover"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm text-emerald-300/80">
                        {isBreak ? <Coffee size={14} /> : <Clock size={14} />}
                        <span className="uppercase tracking-[0.2em] text-[10px]">
                          {isBreak ? "Rest" : "Class"}
                        </span>
                      </div>
                      <div className="mt-2 flex items-baseline justify-between gap-3 sm:justify-start">
                        <h3 className="font-display text-xl text-white">{d.day}</h3>
                        {isBreak ? (
                          <span className="text-sm text-white/50">{d.note}</span>
                        ) : (
                          <span
                            className={`text-sm text-white/80 ${
                              i % 2 === 0 ? "sm:ml-auto" : "sm:ml-3"
                            }`}
                          >
                            {d.time}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
