"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BRAND_INFO,
  CAPABILITY_TABS,
  SUPPLIER_CATEGORIES,
  SUPPLIERS,
} from "../../data/nexgeneData";
import { useEnquiry } from "../../context/EnquiryContext";
import {
  AnimatedCounter,
  ArrowUpRightIcon,
  BioGenButton,
  RevealOnScroll,
  SectionHairlineShape,
  WhatsAppIcon,
} from "../BioGenPrimitives";

const TAB_VIDEOS = [
  "https://framerusercontent.com/assets/vlb00EVcZPezbhw6xD2QLwuRfbg.mp4",
  "https://framerusercontent.com/assets/nk8RBwQO78jbRmNsts4KbPOqM.mp4",
  "https://framerusercontent.com/assets/B44nCV67wlMnPaq1VWsOU1gXfY.mp4",
];

export function SolutionsAndCapabilitiesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const {
    items: selectedItems,
    isSelected,
    addSupplier,
    setDrawerOpen,
    clearItems,
    buildWhatsAppUrl,
  } = useEnquiry();

  const filteredSuppliers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUPPLIERS.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.categoryGroup === selectedCategory;
      const matchesQuery =
        !q ||
        item.supplier.toLowerCase().includes(q) ||
        item.coreFocus.toLowerCase().includes(q) ||
        item.keyStrengths.toLowerCase().includes(q) ||
        item.primaryApplications.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const currentTab = CAPABILITY_TABS[activeTab];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: SUPPLIERS.length };
    for (const s of SUPPLIERS) {
      counts[s.categoryGroup] = (counts[s.categoryGroup] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <>
      {/* 5. FEATURE SECTION 2 — About Us, Vision, Mission & Real Impact */}
      <section
        id="feature-section"
        className="w-full bg-[#f3f1ff] py-20 sm:py-28 scroll-mt-20"
      >
        <div className="biogen-container space-y-14">
          {/* Top Heading */}
          <RevealOnScroll className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.12] tracking-[-0.025em] text-[#0f0f0f] max-w-lg">
                Transforming Science Into Solutions
              </h2>
              <p className="max-w-md text-[16px] leading-relaxed text-[#766ba2]">
                {BRAND_INFO.name} — {BRAND_INFO.tagline}
              </p>
            </div>
            <SectionHairlineShape />
          </RevealOnScroll>

          {/* BioGen Split Grid: Left Real Impact Card Stack + Right About Us Story */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Floating Glassmorphic Impact Card */}
            <RevealOnScroll
              delay={60}
              className="lg:col-span-5 rounded-[28px] bg-[#eae8f6] border border-[#3f3372]/14 p-7 flex flex-col justify-between gap-6 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-[#4f4091]">
                  <span className="h-2 w-2 rounded-full bg-[#22c57b]" />
                  Real Impact
                </span>
                <span className="rounded-full bg-[#ded7ff] px-3 py-1 text-xs font-medium text-[#4f4091]">
                  4.9 / 5.0 Lab Trust
                </span>
              </div>

              {/* Central Circular Orbit Visual with BioGen Video */}
              <div className="my-2 flex items-center justify-center py-4">
                <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[#4f4091]/25 bg-gradient-to-br from-[#ded7ff]/70 to-[#f3f1ff] overflow-hidden">
                  <video
                    src="https://framerusercontent.com/assets/80JS7WW0Fkk1xVxZSIsrkPOo5Wo.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 h-full w-full object-cover opacity-55"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#4f4091]/92 backdrop-blur-sm text-white shadow-[0_14px_34px_rgba(79,64,145,0.4)]">
                    <span className="text-[32px] font-medium leading-none tnum">
                      <AnimatedCounter target={99} suffix="%" />
                    </span>
                    <span className="mt-1 text-[11px] uppercase tracking-wider text-[#ded7ff]">
                      Cold-Chain
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Glass Metric Card linking to /contact */}
              <Link
                href="/contact"
                className="group rounded-2xl bg-white/85 backdrop-blur-md border border-[#3f3372]/12 p-5 flex items-center justify-between gap-4 hover:border-[#4f4091]/40 transition-all"
              >
                <div>
                  <p className="text-xs font-medium text-[#766ba2]">
                    Precision Science &amp; OEM Reliability
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-[#0f0f0f]">
                    Accurate Reagents That Support Reproducible Research
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4f4091] text-white shrink-0 transition-transform group-hover:scale-105">
                  <ArrowUpRightIcon className="w-4 h-4" />
                </span>
              </Link>
            </RevealOnScroll>

            {/* Right About Us Narrative (Complete .docx text) */}
            <RevealOnScroll
              delay={140}
              className="lg:col-span-7 rounded-[28px] bg-[#eae8f6] border border-[#3f3372]/14 p-7 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#ded7ff] px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-[#4f4091]">
                  About Us • {BRAND_INFO.name}
                </div>
                <div className="space-y-3.5 text-[15px] leading-relaxed text-[#0f0f0f]/85">
                  {BRAND_INFO.aboutUs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Vision & Mission Side-by-Side Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-[#f3f1ff] border border-[#3f3372]/12 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4f4091]">
                    Our Vision
                  </span>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#0f0f0f]/85">
                    {BRAND_INFO.vision}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#f3f1ff] border border-[#3f3372]/12 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4f4091]">
                    Our Mission
                  </span>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#0f0f0f]/85">
                    {BRAND_INFO.mission}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 6. MOST FEATURES SECTION — 3-Tab Capability Switcher + Interactive Product Selection Matrix */}
      <section
        id="most-features-section"
        className="w-full bg-[#f3f1ff] py-20 sm:py-28 scroll-mt-20"
      >
        <div className="biogen-container space-y-16">
          {/* Heading */}
          <RevealOnScroll className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.12] tracking-[-0.025em] text-[#0f0f0f] max-w-xl">
                Science-Driven Capabilities Built for Real Impact
              </h2>
              <span className="text-sm font-medium text-[#766ba2]">
                Products • NGS Bioinformatics • Patent &amp; Wet-Lab Access
              </span>
            </div>
            <SectionHairlineShape />
          </RevealOnScroll>

          {/* Interactive BioGen 3-Tab Switcher */}
          <RevealOnScroll delay={60} className="space-y-8">
            <div className="grid grid-cols-3 border-b border-[#3f3372]/15">
              {CAPABILITY_TABS.map((tab, idx) => {
                const active = activeTab === idx;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`relative py-4 text-left sm:text-center text-[15px] sm:text-[18px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "text-[#4f4091]"
                        : "text-[#766ba2] hover:text-[#0f0f0f]"
                    }`}
                  >
                    <span
                      className={`absolute top-0 left-0 right-0 h-[2px] transition-all ${
                        active ? "bg-[#4f4091]" : "bg-transparent"
                      }`}
                    />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Panel with BioGen Video */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[28px] bg-[#eae8f6] border border-[#3f3372]/14 p-6 sm:p-10">
              {/* Left Video Card */}
              <div className="lg:col-span-5 rounded-[24px] bg-[#0f0f0f] text-white p-7 min-h-[300px] flex flex-col justify-between relative overflow-hidden">
                <video
                  key={TAB_VIDEOS[activeTab]}
                  src={TAB_VIDEOS[activeTab]}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/95 via-[#0f0f0f]/40 to-[#0f0f0f]/50"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full bg-white/12 backdrop-blur-md px-3 py-1 text-xs font-medium text-[#ded7ff]">
                    {currentTab.eyebrow}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22c57b]" />
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-4 pt-12">
                  {currentTab.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-[#0f0f0f]/65 backdrop-blur-md border border-white/15 p-4"
                    >
                      <p className="text-[22px] font-medium text-white">
                        {m.value}
                      </p>
                      <p className="mt-1 text-xs text-[#ded7ff]">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-7 space-y-5">
                <h3 className="text-[24px] sm:text-[30px] font-medium leading-tight tracking-[-0.02em] text-[#0f0f0f]">
                  {currentTab.heading}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {currentTab.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-[#ded7ff] px-3.5 py-1.5 text-xs font-medium text-[#4f4091]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <p className="text-[16px] leading-relaxed text-[#0f0f0f]/80">
                  {currentTab.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <BioGenButton
                    href="/#oem-directory"
                    label="Select OEM Products"
                    variant="primary"
                  />
                  <a
                    href={buildWhatsAppUrl({
                      message: `Hello, I am interested in ${currentTab.heading}.`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#22c57b] px-5 py-3.5 text-[14px] font-semibold text-[#0f0f0f] hover:bg-[#1db36e] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* INTERACTIVE PRODUCT NAVIGATION & MULTI-SELECT ENQUIRY MATRIX */}
          <RevealOnScroll className="space-y-6 pt-6">
            <div
              id="oem-directory"
              className="scroll-mt-24 flex flex-col lg:flex-row lg:items-end justify-between gap-5"
            >
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4f4091]">
                  <span className="h-2 w-2 rounded-full bg-[#22c57b]" />
                  Product Navigation &amp; Selection
                </span>
                <h3 className="text-[26px] sm:text-[34px] font-medium tracking-[-0.02em] text-[#0f0f0f]">
                  Select Products &amp; OEM Suppliers for WhatsApp Enquiry
                </h3>
                <p className="text-sm text-[#766ba2]">
                  Filter by research category, select one or multiple OEM lines,
                  and send an enquiry on WhatsApp (
                  <a
                    href={`https://wa.me/91${BRAND_INFO.contact.mobile}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tnum font-semibold text-[#0f0f0f] hover:text-[#4f4091] underline"
                  >
                    {BRAND_INFO.contact.mobile}
                  </a>
                  ) or email{" "}
                  <a
                    href={`mailto:${BRAND_INFO.contact.email}`}
                    className="font-semibold text-[#4f4091] hover:underline"
                  >
                    {BRAND_INFO.contact.email}
                  </a>
                  .
                </p>
              </div>

              {/* Search Box */}
              <div className="w-full lg:w-80 shrink-0">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search supplier, CCK-8, ELISA, PCR..."
                  aria-label="Search OEM suppliers and products"
                  className="w-full rounded-full bg-white border border-[#3f3372]/20 px-4 py-2.5 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/70 focus:outline-none focus:border-[#4f4091]"
                />
              </div>
            </div>

            {/* Category Navigation Pills + Active Selection Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl bg-[#eae8f6] border border-[#3f3372]/12 p-4">
              <div className="flex flex-wrap gap-2">
                {SUPPLIER_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-[#4f4091] text-white shadow-sm"
                          : "bg-[#f3f1ff] text-[#0f0f0f]/80 border border-[#3f3372]/12 hover:bg-[#ded7ff]"
                      }`}
                    >
                      {cat}{" "}
                      <span
                        className={`ml-1 text-[11px] tnum ${
                          active ? "text-[#ded7ff]" : "text-[#766ba2]"
                        }`}
                      >
                        ({categoryCounts[cat] ?? 0})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Selection Action Bar */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {selectedItems.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={clearItems}
                      className="rounded-full border border-[#3f3372]/20 bg-white px-3.5 py-2 text-xs font-medium text-[#766ba2] hover:text-[#ee4722] cursor-pointer"
                    >
                      Clear ({selectedItems.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#22c57b] px-4 py-2 text-xs font-semibold text-[#0f0f0f] hover:bg-[#1db36e] cursor-pointer shadow-sm"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>
                        Send WhatsApp Enquiry ({selectedItems.length})
                      </span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Desktop Precision Table with Multi-Select + Direct WhatsApp */}
            <div className="hidden lg:block overflow-hidden rounded-[24px] border border-[#3f3372]/15 bg-white/85 backdrop-blur-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#eae8f6] border-b border-[#3f3372]/15 text-[12px] font-semibold uppercase tracking-wider text-[#4f4091]">
                    <th className="py-4 px-5 w-[19%]">Supplier</th>
                    <th className="py-4 px-4 w-[21%]">
                      Core Focus &amp; Primary Categories
                    </th>
                    <th className="py-4 px-4 w-[24%]">
                      Key Strengths &amp; Flagship Formats
                    </th>
                    <th className="py-4 px-4 w-[19%]">
                      Primary Research Applications
                    </th>
                    <th className="py-4 px-5 w-[17%] text-right">
                      Select / Enquire
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#3f3372]/10 text-[14px]">
                  {filteredSuppliers.map((s) => {
                    const checked = isSelected(s.id);
                    const singleWaUrl = buildWhatsAppUrl({
                      extraItems: [
                        {
                          id: s.id,
                          name: s.supplier,
                          category: s.coreFocus,
                        },
                      ],
                    });

                    return (
                      <tr
                        key={s.id}
                        className={`transition-colors align-top ${
                          checked
                            ? "bg-[#ded7ff]/45"
                            : "hover:bg-[#f3f1ff]/80"
                        }`}
                      >
                        <td className="py-4 px-5 font-semibold text-[#0f0f0f]">
                          <div>{s.supplier}</div>
                          <span className="mt-1 inline-block rounded-full bg-[#eae8f6] px-2.5 py-0.5 text-[11px] font-medium text-[#766ba2]">
                            {s.categoryGroup}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-[#0f0f0f]/85 leading-relaxed">
                          {s.coreFocus}
                        </td>
                        <td className="py-4 px-4 text-[#0f0f0f]/85 leading-relaxed">
                          {s.keyStrengths}
                        </td>
                        <td className="py-4 px-4 text-[#766ba2] font-medium leading-relaxed">
                          {s.primaryApplications}
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => addSupplier(s)}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                                checked
                                  ? "bg-[#4f4091] text-white"
                                  : "bg-[#eae8f6] text-[#0f0f0f] border border-[#3f3372]/15 hover:bg-[#ded7ff]"
                              }`}
                            >
                              {checked ? "✓ Selected" : "+ Select"}
                            </button>
                            <a
                              href={singleWaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`WhatsApp enquiry for ${s.supplier}`}
                              aria-label={`Send WhatsApp enquiry for ${s.supplier}`}
                              className="inline-flex items-center justify-center rounded-full bg-[#22c57b]/18 text-[#0f0f0f] hover:bg-[#22c57b] p-2 transition-colors"
                            >
                              <WhatsAppIcon className="w-4 h-4" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile / Tablet Responsive Selection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
              {filteredSuppliers.map((s) => {
                const checked = isSelected(s.id);
                const singleWaUrl = buildWhatsAppUrl({
                  extraItems: [
                    {
                      id: s.id,
                      name: s.supplier,
                      category: s.coreFocus,
                    },
                  ],
                });

                return (
                  <div
                    key={s.id}
                    className={`rounded-[20px] border p-5 space-y-3.5 transition-colors ${
                      checked
                        ? "bg-[#ded7ff]/65 border-[#4f4091]/40"
                        : "bg-[#eae8f6] border-[#3f3372]/14"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#766ba2]">
                          {s.categoryGroup}
                        </span>
                        <h4 className="text-[18px] font-semibold text-[#0f0f0f]">
                          {s.supplier}
                        </h4>
                      </div>
                    </div>

                    <div className="space-y-2 text-[13.5px] leading-relaxed">
                      <p>
                        <span className="font-semibold text-[#4f4091]">
                          Core Focus:{" "}
                        </span>
                        <span className="text-[#0f0f0f]/85">{s.coreFocus}</span>
                      </p>
                      <p>
                        <span className="font-semibold text-[#4f4091]">
                          Key Strengths:{" "}
                        </span>
                        <span className="text-[#0f0f0f]/85">
                          {s.keyStrengths}
                        </span>
                      </p>
                      <p>
                        <span className="font-semibold text-[#4f4091]">
                          Applications:{" "}
                        </span>
                        <span className="text-[#766ba2]">
                          {s.primaryApplications}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-[#3f3372]/12">
                      <button
                        type="button"
                        onClick={() => addSupplier(s)}
                        className={`flex-1 rounded-full py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                          checked
                            ? "bg-[#4f4091] text-white"
                            : "bg-white text-[#0f0f0f] border border-[#3f3372]/15"
                        }`}
                      >
                        {checked ? "✓ Selected for Enquiry" : "+ Select Product"}
                      </button>
                      <a
                        href={singleWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#22c57b] px-4 py-2.5 text-xs font-semibold text-[#0f0f0f]"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredSuppliers.length === 0 && (
              <div className="rounded-2xl bg-[#eae8f6] p-8 text-center text-sm text-[#766ba2]">
                No OEM suppliers matched &ldquo;{searchQuery}&rdquo;. Try clearing
                the filter or enquire directly on WhatsApp at{" "}
                <a
                  href={`https://wa.me/91${BRAND_INFO.contact.mobile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4f4091] font-medium underline"
                >
                  +91 {BRAND_INFO.contact.mobile}
                </a>
                .
              </div>
            )}
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
