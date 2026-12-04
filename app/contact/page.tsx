import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SectionHairlineShape } from "../components/BioGenPrimitives";
import { BRAND_INFO } from "../data/nexgeneData";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — NEXGENE BIOTECH",
  description:
    "Connect with NEXGENE BIOTECH for direct OEM life science sourcing, NGS bioinformatics, patent services, and wet-lab infrastructure.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f3f1ff] text-[#0f0f0f]">
      <Navbar darkHero={false} />

      <main className="flex-1 pt-32 pb-20">
        <div className="biogen-container space-y-12">
          {/* Heading matching BioGen /contact */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h1 className="text-[36px] sm:text-[50px] lg:text-[56px] font-medium leading-[1.08] tracking-[-0.03em] text-[#0f0f0f] max-w-2xl">
                Start the Conversation That Moves Your Research Forward
              </h1>
              <span className="text-[16px] font-medium text-[#766ba2]">
                /Contact
              </span>
            </div>
            <SectionHairlineShape />
          </div>

          {/* 2-Column BioGen Contact Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Details */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-[24px] bg-[#eae8f6] border border-[#3f3372]/14 p-7 space-y-5">
                <span className="inline-block rounded-full bg-[#ded7ff] px-3.5 py-1 text-xs font-medium text-[#4f4091]">
                  Direct Contact Details
                </span>
                <p className="text-[15px] leading-relaxed text-[#0f0f0f]/80">
                  {BRAND_INFO.whoWeAre}
                </p>

                <div className="space-y-4 border-t border-[#3f3372]/12 pt-5">
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-[#766ba2]">
                      Mobile &amp; WhatsApp
                    </span>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={`tel:+91${BRAND_INFO.contact.mobile}`}
                        className="text-[20px] font-medium text-[#0f0f0f] hover:text-[#4f4091] tnum"
                      >
                        {BRAND_INFO.contact.mobile}
                      </a>
                      <a
                        href={`https://wa.me/91${BRAND_INFO.contact.mobile}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#22c57b] px-3.5 py-1 text-xs font-semibold text-[#0f0f0f] hover:bg-[#1db36e] transition-colors"
                      >
                        Chat on WhatsApp →
                      </a>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-[#766ba2]">
                      Email
                    </span>
                    <a
                      href={`mailto:${BRAND_INFO.contact.email}`}
                      className="mt-1 inline-block text-[20px] font-medium text-[#4f4091] hover:underline"
                    >
                      {BRAND_INFO.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-[#4f4091] text-white p-7 space-y-3">
                <span className="text-xs font-medium uppercase tracking-wider text-[#ded7ff]">
                  Our Promise
                </span>
                <p className="text-[16px] leading-relaxed font-medium">
                  {BRAND_INFO.ourPromise}
                </p>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-[24px] bg-[#eae8f6] p-8 text-sm text-[#766ba2]">
                    Loading inquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
