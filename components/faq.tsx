"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faq } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { ChevronDown } from "lucide-react";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Questions, <span className="text-emerald-300">answered</span>.</>}
          subtitle="Everything you need to know before joining your first class."
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="glass rounded-3xl p-2 sm:p-3">
            {faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={item.q}
                  className={`my-1 overflow-hidden rounded-2xl border transition-colors ${
                    isOpen ? "border-emerald-300/30 bg-white/[0.04]" : "border-transparent"
                  }`}
                >
                  <button
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base text-white sm:text-lg">
                      {item.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-emerald-200 transition-transform ${
                        isOpen ? "rotate-180 border-emerald-300/30 text-emerald-300" : ""
                      }`}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-white/75">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
