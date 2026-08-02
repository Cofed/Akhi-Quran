"use client";

import { motion } from "framer-motion";
import { pricingBenefits, site } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Check, Star } from "lucide-react";

export function Pricing() {
  return (
    <section id="pricing" className="section relative">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(600px 300px at 50% 40%, rgba(16,185,129,0.12), transparent 70%)",
        }}
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="Pricing"
          title={<>Fair, simple pricing for <span className="text-emerald-300">everyone</span>.</>}
          subtitle={`Start with ${site.trial.toLowerCase()}. Continue for just ${site.price} per ${site.priceInterval.toLowerCase()} — no hidden fees, cancel anytime.`}
        />

        <div className="mx-auto mt-14 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="glow-border glass relative overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative flex items-center justify-between">
              <div className="chip">
                <Star size={12} className="text-gold-300" /> Most popular
              </div>
              <span className="text-xs uppercase tracking-[0.25em] text-white/50">
                {site.trial}
              </span>
            </div>

            <div className="relative mt-6 flex items-end gap-2">
              <span className="font-display text-6xl font-semibold text-white sm:text-7xl">
                {site.price}
              </span>
              <span className="mb-2 text-white/60">/ {site.priceInterval}</span>
            </div>
            <p className="muted mt-2 text-sm">
              After your free trial. No contracts. Cancel anytime.
            </p>

            <ul className="relative mt-7 grid gap-3">
              {pricingBenefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-emerald-500/15 text-emerald-300">
                    <Check size={13} />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <a
              href="#register"
              className="btn btn-primary shine relative mt-8 w-full text-base"
              onClick={(e) => ripple(e)}
            >
              Start Free Trial
            </a>

            <p className="muted mt-4 text-center text-xs">
              Secure, simple payment — details below.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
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
