"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { BRAND_INFO, SUPPLIERS } from "../data/nexgeneData";
import { useEnquiry } from "../context/EnquiryContext";
import { ArrowUpRightIcon, WhatsAppIcon } from "../components/BioGenPrimitives";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialSupplier = searchParams.get("supplier") || "";
  const { items, addSupplier, isSelected, buildWhatsAppUrl } = useEnquiry();

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    institution: "",
    interest: null as string | null,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedInterest = formState.interest ?? initialSupplier;

  const extraItemsForMessage =
    items.length > 0
      ? items
      : selectedInterest
        ? [
            {
              id: "form-interest",
              name: selectedInterest,
              category: "Direct Inquiry",
            },
          ]
        : [];

  const whatsappUrl = buildWhatsAppUrl({
    name: `${formState.firstName} ${formState.lastName}`.trim() || undefined,
    institution: formState.institution || undefined,
    phone: formState.phone || undefined,
    email: formState.email || undefined,
    message: formState.message || undefined,
    extraItems: extraItemsForMessage,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[24px] bg-[#eae8f6] border border-[#4f4091]/25 p-8 sm:p-10 space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#ded7ff] px-3.5 py-1.5 text-xs font-semibold text-[#4f4091]">
          <span className="h-2 w-2 rounded-full bg-[#22c57b]" />
          Enquiry Ready to Send
        </div>
        <h2 className="text-[28px] font-medium tracking-[-0.02em] text-[#0f0f0f]">
          Thank you, {formState.firstName || "Researcher"}.
        </h2>
        <p className="text-[15px] leading-relaxed text-[#0f0f0f]/80">
          Your enquiry
          {extraItemsForMessage.length > 0
            ? ` for ${extraItemsForMessage.map((x) => x.name).join(", ")}`
            : ""}{" "}
          is formatted and ready. Choose WhatsApp (fastest response) or Email
          to dispatch it immediately:
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#22c57b] px-6 py-3.5 text-sm font-semibold text-[#0f0f0f] hover:bg-[#1db36e] transition-colors shadow-[0_8px_22px_rgba(34,197,123,0.28)]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Send on WhatsApp (+91 {BRAND_INFO.contact.mobile})</span>
          </a>
          <a
            href={`mailto:${BRAND_INFO.contact.email}?subject=${encodeURIComponent(
              `Inquiry: ${
                extraItemsForMessage.map((x) => x.name).join(", ") ||
                "OEM Quote / Scientific Services"
              }`
            )}&body=${encodeURIComponent(
              `Name: ${formState.firstName} ${formState.lastName}\nInstitution: ${formState.institution}\nPhone: ${formState.phone}\nEmail: ${formState.email}\nSelected Products/OEMs: ${
                extraItemsForMessage.map((x) => x.name).join(", ") || "General"
              }\n\nMessage:\n${formState.message}`
            )}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#4f4091] px-5 py-3.5 text-sm font-medium text-white hover:bg-[#3e3177] transition-colors"
          >
            <span>Send via Email</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full border border-[#3f3372]/20 bg-white px-5 py-3.5 text-sm font-medium text-[#0f0f0f] hover:bg-[#ded7ff] transition-colors cursor-pointer"
          >
            Edit Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] bg-[#eae8f6] border border-[#3f3372]/14 p-7 sm:p-9 space-y-6"
    >
      {/* Interactive Multi-Select OEM / Product Chips */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-[#766ba2]">
            Select Products / OEM Suppliers ({items.length} selected)
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SUPPLIERS.map((s) => {
            const active = isSelected(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => addSupplier(s)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#4f4091] text-white"
                    : "bg-white border border-[#3f3372]/14 text-[#0f0f0f]/85 hover:bg-[#ded7ff]"
                }`}
              >
                {active ? `✓ ${s.shortName}` : `+ ${s.shortName}`}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="firstName"
            className="block text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-2"
          >
            First name
          </label>
          <input
            id="firstName"
            type="text"
            required
            value={formState.firstName}
            onChange={(e) =>
              setFormState({ ...formState, firstName: e.target.value })
            }
            placeholder="Dr. Ananya"
            className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-4 py-3 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/60 focus:outline-none focus:border-[#4f4091]"
          />
        </div>
        <div>
          <label
            htmlFor="lastName"
            className="block text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-2"
          >
            Last name
          </label>
          <input
            id="lastName"
            type="text"
            required
            value={formState.lastName}
            onChange={(e) =>
              setFormState({ ...formState, lastName: e.target.value })
            }
            placeholder="Sharma"
            className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-4 py-3 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/60 focus:outline-none focus:border-[#4f4091]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-2"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={formState.email}
            onChange={(e) =>
              setFormState({ ...formState, email: e.target.value })
            }
            placeholder="researcher@institute.edu.in"
            className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-4 py-3 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/60 focus:outline-none focus:border-[#4f4091]"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-2"
          >
            Phone / WhatsApp number
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={formState.phone}
            onChange={(e) =>
              setFormState({ ...formState, phone: e.target.value })
            }
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-4 py-3 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/60 focus:outline-none focus:border-[#4f4091]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="institution"
            className="block text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-2"
          >
            Institution / Company
          </label>
          <input
            id="institution"
            type="text"
            value={formState.institution}
            onChange={(e) =>
              setFormState({ ...formState, institution: e.target.value })
            }
            placeholder="University / Hospital / Biotech Lab"
            className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-4 py-3 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/60 focus:outline-none focus:border-[#4f4091]"
          />
        </div>

        <div>
          <label
            htmlFor="interest"
            className="block text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-2"
          >
            Primary Service / OEM Focus
          </label>
          <select
            id="interest"
            value={selectedInterest}
            onChange={(e) =>
              setFormState({ ...formState, interest: e.target.value })
            }
            className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-4 py-3 text-sm text-[#0f0f0f] focus:outline-none focus:border-[#4f4091]"
          >
            <option value="">General Inquiry / Selected OEMs</option>
            <option value="NGS & Bioinformatics Services">
              NGS &amp; Bioinformatics Services
            </option>
            <option value="Patent & IP Advisory Services">
              Patent &amp; IP Advisory Services
            </option>
            <option value="Wet-Lab Facilities & Research Infrastructure">
              Wet-Lab Facilities &amp; Research Infrastructure
            </option>
            {SUPPLIERS.map((s) => (
              <option key={s.id} value={s.supplier}>
                OEM: {s.supplier}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium uppercase tracking-wider text-[#766ba2] mb-2"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          required
          value={formState.message}
          onChange={(e) =>
            setFormState({ ...formState, message: e.target.value })
          }
          placeholder="Share catalog numbers, pack sizes, cold-chain requirements, NGS sample count, or project goals..."
          className="w-full rounded-xl bg-white border border-[#3f3372]/15 px-4 py-3 text-sm text-[#0f0f0f] placeholder:text-[#766ba2]/60 focus:outline-none focus:border-[#4f4091]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#22c57b] px-7 py-4 text-[15px] font-semibold text-[#0f0f0f] hover:bg-[#1db36e] transition-colors shadow-[0_10px_28px_rgba(34,197,123,0.28)]"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>Send Enquiry via WhatsApp</span>
        </a>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#4f4091] px-7 py-4 text-[15px] font-medium text-white hover:bg-[#3e3177] transition-colors cursor-pointer shadow-[0_10px_28px_rgba(79,64,145,0.25)]"
        >
          <span>Prepare Email / Submit</span>
          <ArrowUpRightIcon className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
