"use client";

import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { navItems, site } from "@/lib/content";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-5"
      )}
    >
      <div className="container-x">
        <nav
          className={cn(
            "glass mx-auto flex items-center justify-between rounded-full px-4 sm:px-6 transition-all duration-500",
            scrolled ? "shadow-lux" : ""
          )}
          style={{
            height: scrolled ? 54 : 64,
          }}
        >
          <a href="#home" className="group flex items-center gap-2">
            <LogoMark />
            <span className="font-display text-base tracking-wide sm:text-lg">
              <span className="text-white">{site.name.split(" ")[0]} </span>
              <span className="bg-gradient-to-r from-emerald-300 to-gold-300 bg-clip-text text-transparent">
                with {site.name.split(" ").slice(-1)[0]}
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {navItems.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="link-underline text-[13px] text-white/80 transition hover:text-white"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              aria-label="Toggle theme"
              onClick={toggle}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 transition hover:text-white"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href="#register"
              className="btn btn-primary shine !px-5 !py-2 text-[13px]"
              onClick={(e) => ripple(e)}
            >
              Register
            </a>
          </div>

          <button
            aria-label="Open menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-500",
            open ? "mt-3 max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="glass rounded-3xl p-5">
            <ul className="flex flex-col gap-1">
              {navItems.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="mt-3 flex items-center gap-3 px-2">
                <button
                  aria-label="Toggle theme"
                  onClick={toggle}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/80"
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <a
                  href="#register"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary flex-1"
                >
                  Register
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

function LogoMark() {
  return (
    <div className="relative grid h-9 w-9 place-items-center rounded-full border border-emerald-300/30 bg-gradient-to-br from-emerald-500/20 to-gold-400/10 shadow-glow">
      <span className="font-arabic text-lg text-emerald-200">ق</span>
      <span className="absolute inset-0 rounded-full ring-1 ring-white/5" />
    </div>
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
