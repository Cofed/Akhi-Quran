"use client";

import { useState } from "react";
import { site } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Mail, Phone, Send } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    // Simulated submission. Replace with a mail/API integration later.
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="section relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title={<>We'd love to hear from <span className="text-emerald-300">you</span>.</>}
          subtitle="Questions about classes, scheduling, or pricing? Reach out anytime."
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <a
              href={`tel:${site.phoneTel}`}
              className="card-hover glass group relative flex items-center gap-4 rounded-2xl p-5"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-emerald-300/20 bg-emerald-500/10 text-emerald-300 shadow-glow">
                <Phone size={20} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/50">Phone</div>
                <div className="font-display text-xl text-white">{site.phone}</div>
              </div>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="card-hover glass group relative flex items-center gap-4 rounded-2xl p-5"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-gold-300/20 bg-gold-400/10 text-gold-300">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-[0.2em] text-white/50">Email</div>
                <div className="truncate font-display text-xl text-white">{site.email}</div>
              </div>
            </a>
            <div className="glass relative flex-1 overflow-hidden rounded-2xl p-5">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.2em] text-white/50">Response time</div>
                <p className="muted mt-2 text-sm leading-relaxed">
                  We respond to inquiries within 24 hours, in shā' Allāh. For urgent questions about
                  an active class, please call.
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs text-white/50">
                  <span className="h-2 w-2 animate-pulseGlow rounded-full bg-emerald-400" />
                  Currently accepting new students
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={submit}
            className="glass glow-border relative overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-5">
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50">
                  Name
                </span>
                <input
                  className="input"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50">
                  Email
                </span>
                <input
                  className="input"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50">
                  Message
                </span>
                <textarea
                  className="input min-h-[140px]"
                  placeholder="How can we help?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>
              <button
                type="submit"
                className="btn btn-primary shine w-full"
                onClick={(e) => ripple(e as any)}
              >
                {sent ? "Message sent — jazakAllahu khayran" : "Send Message"}
                {!sent && <Send size={16} />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function ripple(e: React.MouseEvent<HTMLElement>) {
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
