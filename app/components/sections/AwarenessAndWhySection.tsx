"use client";

import React, { useState } from "react";
import { BRAND_INFO, WHY_CHOOSE_ITEMS } from "../../data/nexgeneData";
import {
  AnimatedCounter,
  BioGenButton,
  BiotechParticleCanvas,
  RevealOnScroll,
  SectionHairlineShape,
} from "../BioGenPrimitives";

export function AwarenessAndWhySection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <>
      {/* 3. AWARENESS SECTION — Full-bleed dark BioGen video + split stats */}
      <section className="relative w-full min-h-[78vh] overflow-hidden bg-[#0f0f0f] text-white flex items-end py-20">
        <BiotechParticleCanvas accent="deep" />
        <video
          src="https://framerusercontent.com/assets/ui6wlEvHkbi00vOVnE4Rz7VmEw.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-screen"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/45 to-[#0f0f0f]/70"
          aria-hidden="true"
        />

        <div className="relative z-10 biogen-container flex flex-col justify-between gap-14">
          <RevealOnScroll className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#ded7ff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ee4722]" />
              Global Research Access for India
            </span>
            <h2 className="text-[32px] sm:text-[44px] lg:text-[52px] font-medium leading-[1.1] tracking-[-0.025em] text-white">
              Bridging global life science manufacturers and Indian scientific
              breakthroughs.
            </h2>
            <p className="text-[16px] text-white/75 max-w-2xl leading-relaxed">
              {BRAND_INFO.ourPromise}
            </p>
          </RevealOnScroll>

          {/* BioGen Signature Split Stats Bar */}
          <RevealOnScroll
            delay={120}
            className="flex flex-wrap items-center gap-10 sm:gap-16 border-t border-white/15 pt-8"
          >
            <div>
              <div className="text-[44px] sm:text-[56px] font-medium leading-none tracking-[-0.03em] text-white">
                <AnimatedCounter target={14} suffix="+" />
              </div>
              <p className="mt-2 text-sm font-medium text-[#ded7ff]">
                Global OEM Manufacturers
              </p>
            </div>

            <div className="hidden sm:block h-16 w-[1px] bg-white/20" />

            <div>
              <div className="text-[44px] sm:text-[56px] font-medium leading-none tracking-[-0.03em] text-white">
                <AnimatedCounter target={100} suffix="%" />
              </div>
              <p className="mt-2 text-sm font-medium text-[#ded7ff]">
                Authentic Cold-Chain Commitment
              </p>
            </div>

            <div className="hidden sm:block h-16 w-[1px] bg-white/20" />

            <div>
              <div className="text-[44px] sm:text-[56px] font-medium leading-none tracking-[-0.03em] text-[#22c57b]">
                6+
              </div>
              <p className="mt-2 text-sm font-medium text-[#ded7ff]">
                Core Life Science Domains
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. WHY CHOOSE SECTION (#03) — Interactive 5-Pillar Accordion + BioGen Video Card */}
      <section
        id="why-choose-section"
        className="w-full bg-[#f3f1ff] py-24 sm:py-28 scroll-mt-20"
      >
        <div className="biogen-container space-y-12">
          {/* Header Row */}
          <RevealOnScroll className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <span className="text-[14px] font-medium text-[#766ba2]">
                  #03 • Why NexGene Biotech
                </span>
                <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.12] tracking-[-0.025em] text-[#0f0f0f]">
                  Redefining Scientific Sourcing &amp; Research Support
                </h2>
              </div>
              <BioGenButton
                href="/contact"
                label="Contact Us"
                variant="primary"
              />
            </div>
            <SectionHairlineShape />
          </RevealOnScroll>

          {/* 2-Column Content: Left Accordion + Right Video Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 5 Numbered Items */}
            <RevealOnScroll
              delay={60}
              className="lg:col-span-7 divide-y divide-[#3f3372]/15 border-y border-[#3f3372]/15"
            >
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const isOpen = activeIndex === idx;
                return (
                  <div key={item.number} className="py-5">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-5">
                        <span
                          className={`tnum text-[14px] font-medium transition-colors ${
                            isOpen ? "text-[#4f4091]" : "text-[#766ba2]"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`text-[19px] sm:text-[21px] font-medium tracking-[-0.015em] transition-colors ${
                            isOpen
                              ? "text-[#4f4091]"
                              : "text-[#0f0f0f] group-hover:text-[#4f4091]"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>

                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all shrink-0 ${
                          isOpen
                            ? "border-[#4f4091] bg-[#4f4091] text-white rotate-45"
                            : "border-[#3f3372]/20 bg-[#eae8f6] text-[#0f0f0f]"
                        }`}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 3.5v9M3.5 8h9"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-3 pl-9 pr-4 space-y-2">
                        <p className="text-[15px] leading-relaxed text-[#0f0f0f]/80">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </RevealOnScroll>

            {/* Right BioGen Rounded-32px Video Card */}
            <RevealOnScroll
              delay={150}
              className="lg:col-span-5 rounded-[32px] bg-[#0f0f0f] text-white p-8 min-h-[430px] flex flex-col justify-between relative overflow-hidden"
            >
              <BiotechParticleCanvas accent="violet" />
              <video
                src="https://framerusercontent.com/assets/UDNfAHBqlsxjQg7iqynoewi8.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/95 via-[#0f0f0f]/45 to-[#0f0f0f]/55"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-white/12 backdrop-blur-md border border-white/15 px-3.5 py-1 text-xs font-medium text-[#ded7ff]">
                  {WHY_CHOOSE_ITEMS[activeIndex].tag}
                </span>
                <span className="tnum text-xs font-medium text-white/75">
                  {WHY_CHOOSE_ITEMS[activeIndex].number} / 05
                </span>
              </div>

              <div className="relative z-10 my-auto py-8">
                <div className="rounded-2xl bg-[#0f0f0f]/70 backdrop-blur-md border border-white/15 p-5 space-y-2">
                  <p className="text-xs uppercase tracking-wider text-[#22c57b] font-medium">
                    Active Pillar
                  </p>
                  <p className="text-[20px] font-medium text-white">
                    {WHY_CHOOSE_ITEMS[activeIndex].title}
                  </p>
                  <p className="text-sm leading-relaxed text-white/80">
                    {WHY_CHOOSE_ITEMS[activeIndex].description}
                  </p>
                </div>
              </div>

              <div className="relative z-10 border-t border-white/15 pt-5 space-y-2">
                <p className="text-[19px] font-medium text-white">
                  Biotech designed for tomorrow.
                </p>
                <p className="text-[13.5px] text-white/75">
                  NEXGENE BIOTECH builds reliable sourcing and research
                  infrastructure for evolving scientific needs.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#ded7ff]">
                  <a
                    href={`https://wa.me/91${BRAND_INFO.contact.mobile}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#22c57b] transition-colors tnum"
                  >
                    WhatsApp / Phone: {BRAND_INFO.contact.mobile}
                  </a>
                  <span aria-hidden="true">•</span>
                  <a
                    href={`mailto:${BRAND_INFO.contact.email}`}
                    className="hover:text-white transition-colors underline"
                  >
                    {BRAND_INFO.contact.email}
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
