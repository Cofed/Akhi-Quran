"use client";

import { useEffect } from "react";

export function ParticlesInit() {
  useEffect(() => {
    const canvas = document.getElementById("qwa-particles") as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const setSize = () => {
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    setSize();

    const isLight = () => document.documentElement.classList.contains("light");

    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; hue: number };
    const count = Math.min(120, Math.floor((window.innerWidth * window.innerHeight) / 18000));
    const particles: P[] = Array.from({ length: count }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
      a: Math.random() * 0.6 + 0.2,
      hue: Math.random() > 0.7 ? 45 : 158, // emeralds + occasional gold
    }));

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    const onResize = () => setSize();
    window.addEventListener("resize", onResize);

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const light = isLight();
      // gradient vignette near cursor (subtle mouse glow)
      const grd = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 400);
      grd.addColorStop(0, light ? "rgba(16,185,129,0.10)" : "rgba(16,185,129,0.14)");
      grd.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      particles.forEach((p) => {
        // gentle attraction to mouse
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const d = Math.hypot(dx, dy) + 0.001;
        if (d < 200) {
          p.vx += (dx / d) * 0.0004;
          p.vy += (dy / d) * 0.0004;
        }
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = window.innerWidth + 10;
        if (p.x > window.innerWidth + 10) p.x = -10;
        if (p.y < -10) p.y = window.innerHeight + 10;
        if (p.y > window.innerHeight + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = light
          ? `hsla(${p.hue}, 70%, ${p.hue === 45 ? 45 : 35}%, ${p.a * 0.5})`
          : `hsla(${p.hue}, 80%, ${p.hue === 45 ? 65 : 60}%, ${p.a})`;
        ctx.shadowColor =
          p.hue === 45 ? "rgba(251,191,36,0.5)" : "rgba(16,185,129,0.5)";
        ctx.shadowBlur = 10;
        ctx.fill();
      });

      // connect close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = light
              ? `rgba(16,185,129,${0.06 * (1 - d / 110)})`
              : `rgba(180,255,220,${0.08 * (1 - d / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.shadowBlur = 0;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
