"use client";

import { site } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { CreditCard } from "lucide-react";

export function Payment() {
  return (
    <section id="payment" className="section relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="Payment"
          title={<>Simple, <span className="text-emerald-300">transparent</span> payments.</>}
          subtitle="Pay easily after your free trial. We're starting with a single payment method to keep things simple."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="glass glow-border card-hover relative overflow-hidden rounded-3xl p-7">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-400/10 blur-3xl" />
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-gold-300/20 bg-gold-400/10 text-gold-300">
                <CreditCard size={20} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/50">
                  Cash App
                </div>
                <div className="font-display text-2xl text-white">{site.cashApp}</div>
              </div>
            </div>
            <p className="muted mt-5 text-sm leading-relaxed">
              Send payment via Cash App to{" "}
              <span className="text-gold-300">{site.cashApp}</span> after your trial ends.
              Please include your name in the note so we can apply it to your account.
            </p>
            <div className="mt-5 rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-4 text-xs text-white/60">
              Note: Additional payment methods may be added later.
            </div>
          </div>

          <div className="glass card-hover relative overflow-hidden rounded-3xl p-7">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-emerald-300/20 bg-emerald-500/10 text-emerald-300">
                <span className="font-arabic text-lg">ﷺ</span>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/50">
                  A note on intention
                </div>
                <div className="font-display text-xl text-white">Sadaqah & intent</div>
              </div>
            </div>
            <p className="muted mt-5 text-sm leading-relaxed">
              The tuition helps sustain the classes and support continued learning. May Allah
              accept from everyone seeking beneficial knowledge and make the Qur'an the spring
              of our hearts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
