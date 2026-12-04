"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NexGeneLogo } from "./NexGeneLogo";
import { BRAND_INFO } from "../data/nexgeneData";
import { ArrowUpRightIcon, EarthWireframeSvg } from "./BioGenPrimitives";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#f3f1ff] pt-6 pb-8">
      <div className="biogen-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Container (BioGen exact card geometry) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-16 rounded-[24px] bg-[#eae8f6] border border-[#3f3372]/12 p-8">
            <div className="space-y-6">
              <Link href="/" className="inline-block">
                <NexGeneLogo variant="light" className="h-10 w-auto" />
              </Link>
              <p className="text-[15px] leading-relaxed text-[#0f0f0f]/80 max-w-md">
                {BRAND_INFO.whoWeAre} {BRAND_INFO.ourPromise}
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={`tel:+91${BRAND_INFO.contact.mobile}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f3f1ff] border border-[#3f3372]/14 px-4 py-2 text-[13px] font-medium text-[#0f0f0f] hover:border-[#4f4091] transition-colors tnum"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4f4091]" />
                  Call: {BRAND_INFO.contact.mobile}
                </a>
                <a
                  href={`https://wa.me/91${BRAND_INFO.contact.mobile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#22c57b]/18 border border-[#22c57b]/35 px-4 py-2 text-[13px] font-semibold text-[#0f0f0f] hover:bg-[#22c57b] transition-colors tnum"
                >
                  WhatsApp: {BRAND_INFO.contact.mobile}
                </a>
                <a
                  href={`mailto:${BRAND_INFO.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f3f1ff] border border-[#3f3372]/14 px-4 py-2 text-[13px] font-medium text-[#0f0f0f] hover:border-[#4f4091] transition-colors"
                >
                  {BRAND_INFO.contact.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#3f3372]/12 pt-5 text-[13px] text-[#766ba2]">
              <p>
                © 2026 {BRAND_INFO.name}. All Rights Reserved.
              </p>
              <span className="font-medium text-[#4f4091]">
                {BRAND_INFO.tagline}
              </span>
            </div>
          </div>

          {/* Right Container (Links + Globe Wireframe + Newsletter) */}
          <div className="lg:col-span-7 relative overflow-hidden flex flex-col justify-between gap-10 rounded-[24px] bg-[#eae8f6] border border-[#3f3372]/12 p-8">
            {/* Background Earth Sphere Wireframe */}
            <div className="pointer-events-none absolute -right-8 -top-6 opacity-80">
              <EarthWireframeSvg />
            </div>

            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-3">
                  Navigation
                </p>
                <ul className="space-y-2.5 text-[15px] font-medium">
                  <li>
                    <Link
                      href="/#feature-section"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      About &amp; Vision
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#why-choose-section"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      Why Choose?
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#most-features-section"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      OEM Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#team-section"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      Research Areas
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#faq"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-3">
                  Services &amp; Legal
                </p>
                <ul className="space-y-2.5 text-[15px] font-medium">
                  <li>
                    <Link
                      href="/#most-features-section"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      NGS &amp; Bioinformatics
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#most-features-section"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      Patent Advisory
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#most-features-section"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      Wet-Lab Access
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      Request a Quote
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy-policy"
                      className="text-[#0f0f0f]/85 hover:text-[#4f4091] transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-3">
                  Direct Contact
                </p>
                <div className="space-y-2.5 text-[14px]">
                  <div>
                    <span className="block text-xs text-[#766ba2]">Mobile</span>
                    <a
                      href={`tel:+91${BRAND_INFO.contact.mobile}`}
                      className="font-medium text-[#0f0f0f] hover:text-[#4f4091] tnum"
                    >
                      {BRAND_INFO.contact.mobile}
                    </a>
                  </div>
                  <div>
                    <span className="block text-xs text-[#766ba2]">Email</span>
                    <a
                      href={`mailto:${BRAND_INFO.contact.email}`}
                      className="font-medium text-[#0f0f0f] hover:text-[#4f4091] break-all"
                    >
                      {BRAND_INFO.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter Block (Exact BioGen layout) */}
            <div className="relative z-10 rounded-2xl bg-[#f3f1ff]/80 border border-[#3f3372]/12 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-2 w-2 rounded-full bg-[#4f4091]" />
                <p className="text-[15px] font-medium text-[#0f0f0f]">
                  Newsletter &amp; Catalog Updates
                </p>
              </div>
              {subscribed ? (
                <p className="text-sm font-medium text-[#4f4091] py-2">
                  Thank you! You are subscribed to NexGene Biotech OEM &amp; research updates.
                </p>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your institutional or lab email"
                    aria-label="Email address for newsletter"
                    className="flex-1 rounded-full bg-white border border-[#3f3372]/18 px-4 py-2.5 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/70 focus:outline-none focus:border-[#4f4091]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4f4091] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3e3177] transition-colors cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </button>
                </form>
              )}
              <p className="mt-2.5 text-xs text-[#766ba2]">
                By subscribing, you accept our{" "}
                <Link
                  href="/privacy-policy"
                  className="underline text-[#4f4091] hover:text-[#0f0f0f]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
