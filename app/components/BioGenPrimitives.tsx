"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export function ArrowUpRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5.833 14.167L14.167 5.833M14.167 5.833H7.5M14.167 5.833V12.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.65 16.05C17.41 16.72 16.27 17.33 15.72 17.41C15.22 17.48 14.6 17.51 13.91 17.29C13.49 17.16 12.95 16.98 12.27 16.69C9.39 15.44 7.51 12.54 7.36 12.35C7.22 12.16 6.19 10.8 6.19 9.39C6.19 7.98 6.93 7.29 7.19 7C7.45 6.71 7.76 6.64 7.95 6.64C8.14 6.64 8.33 6.64 8.5 6.65C8.68 6.66 8.92 6.58 9.15 7.14C9.39 7.72 9.96 9.13 10.03 9.27C10.1 9.41 10.15 9.58 10.05 9.77C9.96 9.96 9.91 10.08 9.77 10.25C9.63 10.42 9.47 10.63 9.34 10.76C9.2 10.9 9.05 11.06 9.22 11.35C9.39 11.64 9.97 12.59 10.84 13.36C11.96 14.36 12.9 14.67 13.19 14.81C13.48 14.95 13.65 14.93 13.82 14.74C13.99 14.55 14.56 13.88 14.75 13.59C14.94 13.3 15.14 13.35 15.4 13.45C15.66 13.55 17.07 14.24 17.36 14.38C17.65 14.52 17.84 14.59 17.91 14.71C17.98 14.83 17.98 15.38 17.65 16.05Z" />
    </svg>
  );
}

/**
 * Scroll-triggered Framer-style reveal container.
 */
export function RevealOnScroll({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface BioGenButtonProps {
  href: string;
  label: string;
  variant?: "primary" | "light" | "outline";
  className?: string;
}

/**
 * Exact BioGen Framer pill CTA button with dual-text vertical slide
 * and diagonal arrow swap on hover.
 */
export function BioGenButton({
  href,
  label,
  variant = "primary",
  className = "",
}: BioGenButtonProps) {
  const variantClasses =
    variant === "primary"
      ? "bg-[#4f4091] text-white hover:bg-[#3e3177] shadow-[0_10px_28px_rgba(79,64,145,0.28)]"
      : variant === "light"
        ? "bg-[#f3f1ff] text-[#0f0f0f] hover:bg-white shadow-[0_8px_24px_rgba(15,15,15,0.18)]"
        : "border border-[#3f3372]/25 bg-[#eae8f6]/80 text-[#0f0f0f] hover:bg-[#ded7ff]";

  return (
    <Link
      href={href}
      className={`biogen-btn px-6 py-3.5 text-[15px] font-medium tracking-[-0.01em] ${variantClasses} ${className}`}
    >
      <span className="btn-label-wrap">
        <span className="btn-label-primary">{label}</span>
        <span className="btn-label-secondary" aria-hidden="true">
          {label}
        </span>
      </span>
      <span className="btn-arrow-wrap">
        <ArrowUpRightIcon className="btn-arrow-1 w-4 h-4" />
        <ArrowUpRightIcon className="btn-arrow-2 w-4 h-4" />
      </span>
    </Link>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "%",
  decimals = 0,
  className = "",
}: AnimatedCounterProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1200;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setValue(target * eased);
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            } else {
              setValue(target);
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className={`tnum ${className}`}>
      {decimals > 0 ? value.toFixed(decimals) : Math.round(value)}
      {suffix}
    </span>
  );
}

/**
 * Bioluminescent cellular & DNA lattice canvas background matching
 * BioGen Framer's deep moody biotech hero & awareness motion backdrops.
 */
export function BiotechParticleCanvas({
  accent = "violet",
}: {
  accent?: "violet" | "deep";
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const nodeCount = 46;
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: (i * 97) % 100,
      y: (i * 53) % 100,
      vx: ((i % 7) - 3) * 0.014,
      vy: ((i % 5) - 2) * 0.014,
      r: 2 + (i % 4) * 1.4,
      hue: i % 9 === 0 ? "green" : i % 5 === 0 ? "lavender" : "violet",
    }));

    let time = 0;
    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Ambient radial biotech blooms
      const g1 = ctx.createRadialGradient(
        width * (0.68 + Math.sin(time * 0.7) * 0.06),
        height * (0.35 + Math.cos(time * 0.5) * 0.06),
        20,
        width * 0.65,
        height * 0.4,
        Math.max(width, height) * 0.55
      );
      g1.addColorStop(0, accent === "violet" ? "rgba(118, 107, 162, 0.42)" : "rgba(79, 64, 145, 0.45)");
      g1.addColorStop(0.5, "rgba(79, 64, 145, 0.16)");
      g1.addColorStop(1, "rgba(15, 15, 15, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * (0.25 + Math.cos(time * 0.6) * 0.05),
        height * (0.68 + Math.sin(time * 0.4) * 0.05),
        10,
        width * 0.25,
        height * 0.7,
        Math.max(width, height) * 0.45
      );
      g2.addColorStop(0, "rgba(34, 197, 123, 0.14)");
      g2.addColorStop(0.55, "rgba(79, 64, 145, 0.12)");
      g2.addColorStop(1, "rgba(15, 15, 15, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Subtle DNA double-sine ribbon wave
      ctx.lineWidth = 1.25;
      for (let strand = 0; strand < 2; strand++) {
        ctx.beginPath();
        ctx.strokeStyle =
          strand === 0 ? "rgba(222, 215, 255, 0.16)" : "rgba(34, 197, 123, 0.14)";
        for (let x = 0; x <= width; x += 18) {
          const phase = x * 0.005 + time * 1.4 + strand * Math.PI;
          const y = height * 0.44 + Math.sin(phase) * (height * 0.12);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Update & draw molecular nodes
      const pts = nodes.map((n) => {
        n.x = (n.x + n.vx + 100) % 100;
        n.y = (n.y + n.vy + 100) % 100;
        return {
          px: (n.x / 100) * width,
          py: (n.y / 100) * height,
          r: n.r,
          hue: n.hue,
        };
      });

      // Connections
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].px - pts[j].px;
          const dy = pts[i].py - pts[j].py;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(222, 215, 255, ${(1 - dist / 145) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(pts[i].px, pts[i].py);
            ctx.lineTo(pts[j].px, pts[j].py);
            ctx.stroke();
          }
        }
      }

      // Dots
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === "green"
            ? "rgba(34, 197, 123, 0.55)"
            : p.hue === "lavender"
              ? "rgba(222, 215, 255, 0.55)"
              : "rgba(118, 107, 162, 0.55)";
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [accent]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

/**
 * Signature BioGen geometric divider shape (curved subtle hairline).
 */
export function SectionHairlineShape({ dark = false }: { dark?: boolean }) {
  return (
    <div className="w-full overflow-hidden py-1" aria-hidden="true">
      <svg
        viewBox="0 0 1130 24"
        fill="none"
        className="w-full h-6"
        preserveAspectRatio="none"
      >
        <path
          d="M0 12C280 12 380 2 565 2C750 2 850 22 1130 22"
          stroke={dark ? "rgba(243,241,255,0.22)" : "rgba(79,64,145,0.2)"}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function EarthWireframeSvg() {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      className="w-44 h-44 text-[#4f4091]/25"
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="120" cy="120" rx="68" ry="108" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="120" cy="120" rx="30" ry="108" stroke="currentColor" strokeWidth="1" />
      <line x1="12" y1="120" x2="228" y2="120" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="120" cy="120" rx="108" ry="42" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="120" cy="120" rx="108" ry="76" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
