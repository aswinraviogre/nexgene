"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useEnquiry } from "../context/EnquiryContext";
import { BRAND_INFO } from "../data/nexgeneData";
import { ArrowUpRightIcon, WhatsAppIcon } from "./BioGenPrimitives";

export function EnquiryDrawer() {
  const {
    items,
    drawerOpen,
    setDrawerOpen,
    removeItem,
    updateItemNote,
    clearItems,
    buildWhatsAppUrl,
  } = useEnquiry();

  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const whatsappHref = buildWhatsAppUrl({
    name,
    institution,
    phone,
    message,
  });

  return (
    <>
      {/* Floating Bottom-Right BioGen + WhatsApp Enquiry Dock */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
        {items.length > 0 && (
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-2.5 rounded-full bg-[#4f4091] text-white px-5 py-3.5 text-[14px] font-medium shadow-[0_14px_34px_rgba(79,64,145,0.4)] hover:bg-[#3e3177] transition-all cursor-pointer"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#22c57b] text-[11px] font-bold text-[#0f0f0f] tnum">
              {items.length}
            </span>
            <span>Selected Products</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open WhatsApp Enquiry Drawer"
          className="flex items-center gap-2 rounded-full bg-[#22c57b] text-[#0f0f0f] px-5 py-3.5 text-[14px] font-semibold shadow-[0_14px_34px_rgba(34,197,123,0.35)] hover:bg-[#1db36e] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp Enquiry</span>
        </button>
      </div>

      {/* Slide-Over Enquiry Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0f0f0f]/55 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="relative flex h-full w-full max-w-md flex-col justify-between bg-[#f3f1ff] border-l border-[#3f3372]/15 shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            aria-label="Product Selection and WhatsApp Enquiry"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#3f3372]/12 bg-[#f3f1ff]/95 backdrop-blur-md px-6 py-5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4f4091]">
                  {BRAND_INFO.name}
                </span>
                <h2 className="text-[20px] font-medium text-[#0f0f0f]">
                  Product Enquiry ({items.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close enquiry drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eae8f6] text-[#0f0f0f] hover:bg-[#ded7ff] cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 p-6">
              {/* Selected Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#766ba2]">
                    Selected OEM Suppliers &amp; Categories
                  </span>
                  {items.length > 0 && (
                    <button
                      type="button"
                      onClick={clearItems}
                      className="text-xs font-medium text-[#ee4722] hover:underline cursor-pointer"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {items.length === 0 ? (
                  <div className="rounded-2xl bg-[#eae8f6] border border-[#3f3372]/12 p-5 text-sm text-[#766ba2] space-y-3">
                    <p>
                      No products selected yet. Browse our 14 OEM suppliers or
                      submit a direct WhatsApp enquiry below.
                    </p>
                    <Link
                      href="/#oem-directory"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4f4091] hover:underline"
                    >
                      <span>Browse OEM Products</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-white border border-[#3f3372]/14 p-3.5 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[14px] font-semibold text-[#0f0f0f]">
                              {item.name}
                            </p>
                            <p className="text-[12px] text-[#766ba2] line-clamp-1">
                              {item.category}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-xs text-[#766ba2] hover:text-[#ee4722] px-1.5 py-0.5 cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            Remove
                          </button>
                        </div>
                        <input
                          type="text"
                          value={item.note || ""}
                          onChange={(e) =>
                            updateItemNote(item.id, e.target.value)
                          }
                          placeholder="Catalog #, quantity, or pack size (optional)"
                          className="w-full rounded-lg bg-[#f3f1ff] border border-[#3f3372]/12 px-3 py-1.5 text-xs text-[#0f0f0f] placeholder:text-[#766ba2]/65 focus:outline-none focus:border-[#4f4091]"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Details for WhatsApp Message */}
              <div className="space-y-3 border-t border-[#3f3372]/12 pt-5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#766ba2]">
                  Your Contact Details
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name (e.g. Dr. Rahul Nair)"
                  className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-3.5 py-2.5 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/65 focus:outline-none focus:border-[#4f4091]"
                />
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Institution / Research Lab / Pharma"
                  className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-3.5 py-2.5 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/65 focus:outline-none focus:border-[#4f4091]"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number"
                  className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-3.5 py-2.5 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/65 focus:outline-none focus:border-[#4f4091]"
                />
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Target molecule, ELISA kit, NGS service, or delivery timeline..."
                  className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-3.5 py-2.5 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/65 focus:outline-none focus:border-[#4f4091]"
                />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="sticky bottom-0 border-t border-[#3f3372]/12 bg-[#eae8f6] p-5 space-y-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#22c57b] px-5 py-3.5 text-[15px] font-semibold text-[#0f0f0f] hover:bg-[#1db36e] transition-colors shadow-[0_10px_24px_rgba(34,197,123,0.3)]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Send Enquiry via WhatsApp</span>
              </a>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#766ba2] pt-1">
                <a
                  href={`tel:+91${BRAND_INFO.contact.mobile}`}
                  className="tnum hover:text-[#0f0f0f]"
                >
                  Phone / WhatsApp: {BRAND_INFO.contact.mobile}
                </a>
                <a
                  href={`mailto:${BRAND_INFO.contact.email}`}
                  className="font-medium text-[#4f4091] hover:underline"
                >
                  {BRAND_INFO.contact.email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
