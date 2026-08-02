"use client";

import { zoom } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Video, ExternalLink, Clock } from "lucide-react";
import { useState } from "react";

export function ZoomSection() {
  const [copied, setCopied] = useState(false);
  const hasUrl = !!zoom.joinUrl;
  return (
    <section id="zoom" className="section relative">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(700px 340px at 50% 30%, rgba(16,185,129,0.12), transparent 70%)",
        }}
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="Live Classes"
          title={<>Join class with <span className="text-emerald-300">one tap</span>.</>}
          subtitle={zoom.note}
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="glow-border glass relative overflow-hidden rounded-3xl p-8 sm:p-10">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />

            <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-emerald-300/20 bg-emerald-500/10 text-emerald-300 shadow-glow">
                  <Video size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-white/50">
                    {zoom.heading}
                  </div>
                  <h3 className="font-display text-2xl text-white">Current Session Zoom Link</h3>
                  <p className="muted mt-1 flex items-center gap-2 text-sm">
                    <Clock size={13} /> Updated before every scheduled class
                  </p>
                </div>
              </div>

              {hasUrl ? (
                <div className="flex w-full gap-2 sm:w-auto">
                  <a
                    href={zoom.joinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary shine flex-1 sm:flex-none"
                    onClick={(e) => ripple(e)}
                  >
                    {zoom.label} <ExternalLink size={15} />
                  </a>
                  <button
                    className="btn btn-ghost"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(zoom.joinUrl);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1500);
                      } catch {}
                    }}
                    aria-label="Copy link"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              ) : (
                <div className="w-full rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-sm text-white/60 sm:w-auto">
                  The link will be posted here shortly before class begins.
                </div>
              )}
            </div>

            <div className="relative mt-7 rounded-2xl border border-white/10 bg-black/30 p-5 text-sm text-white/70">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulseGlow" />
                <p>
                  Please join a few minutes early with your microphone muted. Use headphones when
                  possible and come ready to recite with focus and respect.
                </p>
              </div>
            </div>

            <p className="relative mt-4 text-xs text-white/40">
              Tip: update <code className="rounded bg-white/5 px-1 py-0.5">joinUrl</code> in{" "}
              <code className="rounded bg-white/5 px-1 py-0.5">lib/content.ts</code> to change the
              link before each session — no other edits needed.
            </p>
          </div>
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
