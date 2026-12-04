"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { NexGeneLogo } from "./NexGeneLogo";
import { BRAND_INFO } from "../data/nexgeneData";
import { useEnquiry } from "../context/EnquiryContext";
import { ArrowUpRightIcon, WhatsAppIcon } from "./BioGenPrimitives";

const NAV_LINKS = [
  { label: "Products & OEMs", href: "/#oem-directory", tag: "14 Suppliers" },
  { label: "Why Choose Us", href: "/#why-choose-section", tag: "#03" },
  { label: "Capabilities", href: "/#most-features-section", tag: "NGS & IP" },
  { label: "About & Vision", href: "/#feature-section", tag: "NexGene" },
  { label: "Research Domains", href: "/#team-section", tag: "06 Areas" },
  { label: "FAQ", href: "/#faq", tag: "/FAQ" },
  { label: "Contact Us", href: "/contact", tag: "Enquiry" },
];

export function Navbar({ darkHero = true }: { darkHero?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [istTime, setIstTime] = useState<string>("--:-- --");
  const { items, setDrawerOpen } = useEnquiry();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted.toUpperCase());
      } catch {
        setIstTime("IST");
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const docH =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docH > 0 ? Math.min(100, Math.round((y / docH) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isDarkSurface = darkHero && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-[#f3f1ff]/90 backdrop-blur-xl border-b border-[#3f3372]/12 shadow-[0_6px_30px_rgba(79,64,145,0.08)]"
          : "bg-transparent"
      }`}
    >
      {/* Subtle Framer-style scroll progress hairline */}
      <div
        className="h-[2px] bg-gradient-to-r from-[#4f4091] via-[#766ba2] to-[#22c57b] transition-all duration-150"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      <nav
        className="biogen-container flex items-center justify-between py-3.5"
        aria-label="Primary Navigation"
      >
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none"
          onClick={() => setMenuOpen(false)}
        >
          <NexGeneLogo
            variant={isDarkSurface ? "dark" : "light"}
            className="h-9 sm:h-10 w-auto transition-opacity hover:opacity-90"
          />
        </Link>

        {/* Center-Left: We specialized in */}
        <div className="hidden xl:flex flex-col leading-tight">
          <span
            className={`text-[12px] font-medium tracking-tight ${
              isDarkSurface ? "text-white/55" : "text-[#766ba2]"
            }`}
          >
            We specialized in:
          </span>
          <span
            className={`text-[13.5px] font-medium ${
              isDarkSurface ? "text-white" : "text-[#0f0f0f]"
            }`}
          >
            Advancing Science. Enabling Discovery.
          </span>
        </div>

        {/* Center-Right: Live India Time */}
        <div className="hidden lg:flex flex-col leading-tight">
          <span
            className={`text-[12px] font-medium tracking-tight ${
              isDarkSurface ? "text-white/55" : "text-[#766ba2]"
            }`}
          >
            Current time in India
          </span>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ee4722] animate-pulse" />
            <span
              className={`tnum text-[13.5px] font-medium ${
                isDarkSurface ? "text-white" : "text-[#0f0f0f]"
              }`}
            >
              {istTime} IST
            </span>
          </div>
        </div>

        {/* Right: Products Navigation + Enquiry Basket + Menu Trigger */}
        <div className="flex items-center gap-2">
          <Link
            href="/#oem-directory"
            onClick={() => setMenuOpen(false)}
            className={`hidden md:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
              isDarkSurface
                ? "bg-white/10 text-white hover:bg-white/20 border border-white/15"
                : "bg-[#eae8f6] text-[#0f0f0f] hover:bg-[#ded7ff] border border-[#3f3372]/15"
            }`}
          >
            <span>Products</span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#22c57b] px-4 py-2 text-[13px] font-semibold text-[#0f0f0f] hover:bg-[#1db36e] transition-all cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>
              {items.length > 0 ? `Enquiry (${items.length})` : "WhatsApp"}
            </span>
          </button>

          <Link
            href="/contact"
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
              isDarkSurface
                ? "bg-white/12 text-white hover:bg-white/20 border border-white/15"
                : "bg-[#4f4091] text-white hover:bg-[#3e3177]"
            }`}
          >
            <span>Contact</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all cursor-pointer ${
              isDarkSurface
                ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                : "border-[#3f3372]/20 bg-[#eae8f6] text-[#0f0f0f] hover:bg-[#ded7ff]"
            }`}
          >
            <div className="flex flex-col items-center justify-center gap-1.5 w-4">
              <span
                className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3.75px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Expandable BioGen Menu Drawer */}
      {menuOpen && (
        <div className="border-t border-[#3f3372]/12 bg-[#f3f1ff]/98 backdrop-blur-2xl">
          <div className="biogen-container py-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between rounded-2xl border border-[#3f3372]/12 bg-[#eae8f6]/75 px-5 py-4 transition-all hover:bg-[#ded7ff] hover:border-[#4f4091]/30"
                >
                  <div>
                    <span className="block text-[11px] font-medium uppercase tracking-wider text-[#766ba2]">
                      {item.tag}
                    </span>
                    <span className="text-[17px] font-medium text-[#0f0f0f] group-hover:text-[#4f4091]">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRightIcon className="w-4 h-4 text-[#4f4091] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ))}
            </div>

            <div className="md:col-span-5 flex flex-col justify-between rounded-2xl border border-[#3f3372]/14 bg-[#eae8f6] p-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#766ba2]">
                  Direct Sourcing &amp; WhatsApp Desk
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#0f0f0f]/80">
                  {BRAND_INFO.whoWeAre}
                </p>
              </div>
              <div className="mt-6 space-y-2.5 border-t border-[#3f3372]/12 pt-4 text-sm">
                <a
                  href={`tel:+91${BRAND_INFO.contact.mobile}`}
                  className="flex items-center justify-between font-medium text-[#0f0f0f] hover:text-[#4f4091]"
                >
                  <span className="text-[#766ba2]">Phone</span>
                  <span className="tnum">{BRAND_INFO.contact.mobile}</span>
                </a>
                <a
                  href={`https://wa.me/91${BRAND_INFO.contact.mobile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between font-semibold text-[#0f0f0f] hover:text-[#4f4091]"
                >
                  <span className="text-[#22c57b]">WhatsApp</span>
                  <span className="tnum">{BRAND_INFO.contact.mobile}</span>
                </a>
                <a
                  href={`mailto:${BRAND_INFO.contact.email}`}
                  className="flex items-center justify-between font-medium text-[#0f0f0f] hover:text-[#4f4091]"
                >
                  <span className="text-[#766ba2]">Email</span>
                  <span>{BRAND_INFO.contact.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
