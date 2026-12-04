"use client";

import React from "react";
import { BRAND_INFO, SUPPLIERS } from "../../data/nexgeneData";
import {
  AnimatedCounter,
  BioGenButton,
  BiotechParticleCanvas,
  RevealOnScroll,
  SectionHairlineShape,
} from "../BioGenPrimitives";

export function HeroAndBentoSection() {
  return (
    <>
      {/* 1. HERO SECTION — Full-bleed BioGen video + particle canvas backdrop */}
      <header className="relative min-h-screen w-full overflow-hidden bg-[#0f0f0f] text-white flex flex-col justify-end">
        <BiotechParticleCanvas accent="violet" />
        <video
          src="https://framerusercontent.com/assets/eHYLRkzd79K5JYGLOKo2ueWWPzE.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-screen"
          aria-hidden="true"
        />

        {/* Subtle gradient vignette */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/35 to-[#0f0f0f]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 biogen-container pt-32 pb-12 sm:pb-16 flex flex-col justify-between min-h-[78vh]">
          {/* Top Eyebrow Pill */}
          <div className="flex flex-wrap items-center gap-2.5 pt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 backdrop-blur-md px-4 py-1.5 text-[13px] font-medium text-[#ded7ff]">
              <span className="h-2 w-2 rounded-full bg-[#22c57b]" />
              {BRAND_INFO.name} • Direct Global OEM Sourcing Partner
            </span>
            <a
              href={`https://wa.me/91${BRAND_INFO.contact.mobile}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#22c57b]/40 bg-[#22c57b]/15 px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#22c57b]/25 transition-colors tnum"
            >
              WhatsApp / Call: {BRAND_INFO.contact.mobile}
            </a>
            <a
              href={`mailto:${BRAND_INFO.contact.email}`}
              className="inline-flex items-center rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5 text-[12px] text-white/85 hover:bg-white/15 transition-colors"
            >
              {BRAND_INFO.contact.email}
            </a>
          </div>

          {/* Bottom-Anchored BioGen Heading Row */}
          <div className="mt-auto pt-16 space-y-8">
            <SectionHairlineShape dark />

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div className="max-w-3xl space-y-4">
                <h1 className="text-[42px] sm:text-[54px] lg:text-[64px] font-medium leading-[1.06] tracking-[-0.03em] text-white">
                  Advancing Science.{" "}
                  <span className="text-[#ded7ff]">Enabling Discovery.</span>
                </h1>
                <p className="max-w-2xl text-[16px] sm:text-[18px] leading-relaxed text-white/80">
                  {BRAND_INFO.whoWeAre}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <BioGenButton
                  href="/#oem-directory"
                  label="Browse OEM Products"
                  variant="light"
                />
                <BioGenButton
                  href="/#why-choose-section"
                  label="Why Choose Us?"
                  variant="primary"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. FEATURE SECTION 1 — Bento Cards + Infinite OEM Partner Marquee */}
      <section className="w-full bg-[#f3f1ff] pt-24 sm:pt-32 pb-16">
        <div className="biogen-container space-y-14">
          {/* Heading Row */}
          <RevealOnScroll className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.025em] text-[#0f0f0f] max-w-xl">
                Inspiration at the Speed of Discovery
              </h2>
              <div className="flex items-center gap-3 text-[#4f4091]">
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  className="w-6 h-6 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M9 4v20M19 4v20M9 8h10M9 14h10M9 20h10"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="text-[15px] font-medium text-[#766ba2]">
                  Driven by biology. Powered by purpose.
                </p>
              </div>
            </div>
            <SectionHairlineShape />
          </RevealOnScroll>

          {/* 3-Card BioGen Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Card 1: Who We Are + BioGen Circular Video Motif */}
            <RevealOnScroll
              delay={60}
              className="md:col-span-5 rounded-[20px] bg-[#eae8f6] border border-[#3f3372]/12 p-7 flex flex-col justify-between min-h-[320px] relative overflow-hidden"
            >
              <div className="flex items-center justify-between relative z-10">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f3f1ff] border border-[#3f3372]/14 px-3.5 py-1.5 text-xs font-medium text-[#4f4091]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ee4722]" />
                  Who We Are
                </div>
                <div className="h-16 w-16 rounded-full overflow-hidden border border-[#4f4091]/20 bg-[#ded7ff] shrink-0">
                  <video
                    src="https://framerusercontent.com/assets/9tMgB0jOv7nRf8sG1V1Fa0xQa2o.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="mt-8 space-y-3 relative z-10">
                <p className="text-[20px] sm:text-[22px] font-medium leading-snug tracking-[-0.015em] text-[#0f0f0f]">
                  {BRAND_INFO.whoWeAre}
                </p>
                <p className="text-[14px] leading-relaxed text-[#766ba2]">
                  Serving academic institutions, research laboratories, hospitals,
                  biotech companies, and pharmaceutical industries across India.
                </p>
              </div>
            </RevealOnScroll>

            {/* Card 2: Counter Card (100% Authentic) */}
            <RevealOnScroll
              delay={140}
              className="md:col-span-3 rounded-[20px] bg-[#4f4091] text-white p-7 flex flex-col justify-between min-h-[320px] relative overflow-hidden"
            >
              <div className="space-y-1">
                <span className="text-xs font-medium uppercase tracking-wider text-[#ded7ff]">
                  Our Promise
                </span>
                <p className="text-[15px] font-medium text-white/90">
                  OEM-Direct &amp; Cold-Chain Verified
                </p>
              </div>

              <div className="my-6 h-[1px] w-full bg-white/18" />

              <div>
                <div className="text-[52px] font-medium leading-none tracking-[-0.03em] text-white">
                  <AnimatedCounter target={100} suffix="%" />
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#ded7ff]">
                  Authentic products, cost-effective pricing, strict cold-chain
                  integrity, and dedicated technical support.
                </p>
              </div>
            </RevealOnScroll>

            {/* Card 3: What We Do */}
            <RevealOnScroll
              delay={220}
              className="md:col-span-4 rounded-[20px] bg-[#eae8f6] border border-[#3f3372]/12 p-7 flex flex-col justify-between min-h-[320px]"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#ded7ff] px-3.5 py-1 text-xs font-medium text-[#4f4091]">
                  What We Do
                </div>
                <p className="text-[18px] leading-relaxed font-medium text-[#0f0f0f]">
                  “{BRAND_INFO.whatWeDo}”
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-[#3f3372]/12 pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4f4091] text-xs font-semibold text-white shrink-0">
                  NG
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#0f0f0f]">
                    {BRAND_INFO.name}
                  </p>
                  <p className="text-[12.5px] text-[#766ba2]">
                    Direct OEM Supply • NGS • Wet-Lab Access
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Dual-Row Infinite OEM Partner Marquee */}
          <RevealOnScroll delay={120} className="marquee-wrapper space-y-3 overflow-hidden pt-2">
            <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-[#766ba2] pb-2">
              <span>Global OEM Manufacturing Partners (14 Authorized Lines)</span>
              <a
                href="#oem-directory"
                className="text-[#4f4091] hover:underline"
              >
                Select Products &amp; Send WhatsApp Enquiry →
              </a>
            </div>

            {/* Row 1 */}
            <div className="overflow-hidden">
              <div className="animate-marquee-left gap-3">
                {[...SUPPLIERS.slice(0, 7), ...SUPPLIERS.slice(0, 7)].map(
                  (item, idx) => (
                    <a
                      key={`r1-${item.id}-${idx}`}
                      href="#oem-directory"
                      className="flex items-center gap-3 rounded-full bg-[#eae8f6] border border-[#3f3372]/12 px-5 py-3 text-[14px] font-medium text-[#0f0f0f] whitespace-nowrap hover:bg-[#ded7ff] hover:border-[#4f4091]/35 transition-colors"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#4f4091]" />
                      <span>{item.supplier}</span>
                      <span className="text-xs text-[#766ba2]">
                        • {item.categoryGroup.split("&")[0].trim()}
                      </span>
                    </a>
                  )
                )}
              </div>
            </div>

            {/* Row 2 */}
            <div className="overflow-hidden">
              <div className="animate-marquee-right gap-3">
                {[...SUPPLIERS.slice(7), ...SUPPLIERS.slice(7)].map(
                  (item, idx) => (
                    <a
                      key={`r2-${item.id}-${idx}`}
                      href="#oem-directory"
                      className="flex items-center gap-3 rounded-full bg-[#eae8f6] border border-[#3f3372]/12 px-5 py-3 text-[14px] font-medium text-[#0f0f0f] whitespace-nowrap hover:bg-[#ded7ff] hover:border-[#4f4091]/35 transition-colors"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#22c57b]" />
                      <span>{item.supplier}</span>
                      <span className="text-xs text-[#766ba2]">
                        • {item.categoryGroup.split("&")[0].trim()}
                      </span>
                    </a>
                  )
                )}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
