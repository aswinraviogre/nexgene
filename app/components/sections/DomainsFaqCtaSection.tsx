"use client";

import React, { useState } from "react";
import { BRAND_INFO, FAQS, RESEARCH_DOMAINS } from "../../data/nexgeneData";
import { useEnquiry } from "../../context/EnquiryContext";
import {
  BioGenButton,
  RevealOnScroll,
  SectionHairlineShape,
  WhatsAppIcon,
} from "../BioGenPrimitives";

export function DomainsFaqCtaSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { setDrawerOpen, items } = useEnquiry();

  return (
    <>
      {/* 7. RESEARCH DOMAINS / ECOSYSTEM SECTION */}
      <section
        id="team-section"
        className="w-full bg-[#f3f1ff] py-20 sm:py-28 scroll-mt-20 relative overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-1/3 h-80 bg-radial from-[#ded7ff]/70 to-transparent blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 biogen-container space-y-14">
          <RevealOnScroll className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.12] tracking-[-0.025em] text-[#0f0f0f] max-w-xl">
                Enabling Discoveries Across Life Sciences
              </h2>
              <p className="text-[15px] font-medium text-[#766ba2]">
                Building Tomorrow’s Research Infrastructure Today
              </p>
            </div>
            <SectionHairlineShape />
          </RevealOnScroll>

          {/* 6 Domain Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RESEARCH_DOMAINS.map((domain, idx) => (
              <RevealOnScroll
                key={domain.code}
                delay={idx * 60}
                className="group rounded-[24px] bg-[#eae8f6] border border-[#3f3372]/14 p-7 flex flex-col justify-between min-h-[250px] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ded7ff]/65 hover:border-[#4f4091]/35"
              >
                <div className="flex items-center justify-between">
                  <span className="tnum rounded-full bg-[#f3f1ff] border border-[#3f3372]/14 px-3 py-1 text-xs font-semibold text-[#4f4091]">
                    {domain.code}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#4f4091] group-hover:bg-[#22c57b] transition-colors" />
                </div>

                <div className="mt-8 space-y-2">
                  <p className="text-xs font-medium text-[#766ba2]">
                    {domain.subtitle}
                  </p>
                  <h3 className="text-[22px] font-medium tracking-[-0.015em] text-[#0f0f0f]">
                    {domain.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#0f0f0f]/80">
                    {domain.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQs SECTION (/FAQ — Exact BioGen Split Accordion) */}
      <section
        id="faq"
        className="w-full bg-[#f3f1ff] py-20 sm:py-28 scroll-mt-20"
      >
        <div className="biogen-container space-y-12">
          <RevealOnScroll className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.12] tracking-[-0.025em] text-[#0f0f0f] max-w-xl">
                Clear Answers to Common Research &amp; Sourcing Questions
              </h2>
              <span className="text-[15px] font-medium text-[#766ba2]">
                /FAQ
              </span>
            </div>
            <SectionHairlineShape />
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Card */}
            <RevealOnScroll
              delay={60}
              className="lg:col-span-4 rounded-[24px] bg-[#eae8f6] border border-[#3f3372]/14 p-7 space-y-4"
            >
              <span className="inline-block rounded-full bg-[#ded7ff] px-3 py-1 text-xs font-medium text-[#4f4091]">
                Technical Support Desk
              </span>
              <h3 className="text-[22px] font-medium text-[#0f0f0f]">
                Need an institutional quote or CoA?
              </h3>
              <p className="text-[14px] leading-relaxed text-[#766ba2]">
                Reach our biotech consultancy team directly on WhatsApp or email
                for OEM catalog pricing, cold-chain scheduling, NGS analysis, or
                wet-lab collaborations.
              </p>
              <div className="space-y-2 pt-2 text-sm font-medium">
                <a
                  href={`tel:+91${BRAND_INFO.contact.mobile}`}
                  className="block text-[#0f0f0f] hover:text-[#4f4091] tnum"
                >
                  Phone: {BRAND_INFO.contact.mobile}
                </a>
                <a
                  href={`https://wa.me/91${BRAND_INFO.contact.mobile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#0f0f0f] hover:text-[#4f4091] tnum"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#22c57b]" />
                  <span>WhatsApp: {BRAND_INFO.contact.mobile}</span>
                </a>
                <a
                  href={`mailto:${BRAND_INFO.contact.email}`}
                  className="block text-[#4f4091] hover:underline"
                >
                  {BRAND_INFO.contact.email}
                </a>
              </div>
            </RevealOnScroll>

            {/* Right Accordion List */}
            <RevealOnScroll
              delay={120}
              className="lg:col-span-8 divide-y divide-[#3f3372]/15 border-y border-[#3f3372]/15"
            >
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span
                        className={`text-[17px] sm:text-[19px] font-medium tracking-[-0.01em] transition-colors ${
                          isOpen
                            ? "text-[#4f4091]"
                            : "text-[#0f0f0f] group-hover:text-[#4f4091]"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <span className="relative flex h-7 w-7 items-center justify-center shrink-0 text-[#4f4091]">
                        <span className="block h-[1.5px] w-4 bg-current" />
                        <span
                          className={`absolute block h-4 w-[1.5px] bg-current transition-transform duration-300 ${
                            isOpen ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <p className="mt-3 pr-8 text-[15px] leading-relaxed text-[#0f0f0f]/80">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 9. CTA SECTION — Impactful Solutions • Global Support */}
      <section className="w-full bg-[#f3f1ff] py-12">
        <div className="biogen-container">
          <RevealOnScroll className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#4f4091] via-[#3e3177] to-[#1d1738] text-white px-7 py-16 sm:px-14 sm:py-20">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#ded7ff]/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-12 -bottom-16 h-64 w-64 rounded-full bg-[#22c57b]/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              <div className="space-y-5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#ded7ff]">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#22c57b]" />
                    Impactful Solutions
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#ee4722]" />
                    Global OEM Support
                  </span>
                </div>

                <h2 className="text-[32px] sm:text-[46px] font-medium leading-[1.08] tracking-[-0.025em]">
                  Partner with {BRAND_INFO.name} for Direct OEM Life Science
                  Sourcing.
                </h2>

                <p className="text-[16px] leading-relaxed text-white/80">
                  {BRAND_INFO.ourPromise}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-[#ded7ff] pt-1">
                  <a
                    href={`tel:+91${BRAND_INFO.contact.mobile}`}
                    className="hover:text-white transition-colors tnum"
                  >
                    Phone / WhatsApp: {BRAND_INFO.contact.mobile}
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

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#22c57b] px-6 py-4 text-[15px] font-semibold text-[#0f0f0f] hover:bg-[#1db36e] transition-colors cursor-pointer shadow-[0_10px_28px_rgba(34,197,123,0.3)]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>
                    {items.length > 0
                      ? `Send WhatsApp (${items.length} Selected)`
                      : "Enquire on WhatsApp"}
                  </span>
                </button>
                <BioGenButton
                  href="/contact"
                  label="Contact Form"
                  variant="light"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
