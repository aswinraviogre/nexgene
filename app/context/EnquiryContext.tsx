"use client";

import React, { createContext, useContext, useState } from "react";
import { BRAND_INFO, SupplierItem } from "../data/nexgeneData";

export interface SelectedEnquiryItem {
  id: string;
  name: string;
  category: string;
  note?: string;
}

interface EnquiryContextValue {
  items: SelectedEnquiryItem[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  toggleItem: (item: SelectedEnquiryItem) => void;
  addSupplier: (supplier: SupplierItem) => void;
  removeItem: (id: string) => void;
  updateItemNote: (id: string, note: string) => void;
  clearItems: () => void;
  isSelected: (id: string) => boolean;
  buildWhatsAppUrl: (details?: {
    name?: string;
    institution?: string;
    phone?: string;
    email?: string;
    message?: string;
    extraItems?: SelectedEnquiryItem[];
  }) => string;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<SelectedEnquiryItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleItem = (item: SelectedEnquiryItem) => {
    setItems((prev) => {
      const exists = prev.some((x) => x.id === item.id);
      if (exists) {
        return prev.filter((x) => x.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const addSupplier = (s: SupplierItem) => {
    toggleItem({
      id: s.id,
      name: s.supplier,
      category: s.coreFocus,
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  const updateItemNote = (id: string, note: string) => {
    setItems((prev) =>
      prev.map((x) => (x.id === id ? { ...x, note } : x))
    );
  };

  const clearItems = () => setItems([]);

  const isSelected = (id: string) => items.some((x) => x.id === id);

  const buildWhatsAppUrl = (details?: {
    name?: string;
    institution?: string;
    phone?: string;
    email?: string;
    message?: string;
    extraItems?: SelectedEnquiryItem[];
  }) => {
    const list = details?.extraItems ?? items;
    const lines: string[] = [
      `Hello *${BRAND_INFO.name}* Team,`,
      `I would like to request a quote / technical enquiry:`,
      "",
    ];

    if (list.length > 0) {
      lines.push("*Selected Products / OEM Suppliers:*");
      list.forEach((it, idx) => {
        lines.push(
          `${idx + 1}. *${it.name}* (${it.category})${it.note ? ` — Note: ${it.note}` : ""}`
        );
      });
      lines.push("");
    }

    if (details?.name) lines.push(`*Name:* ${details.name}`);
    if (details?.institution) lines.push(`*Institution / Lab:* ${details.institution}`);
    if (details?.phone) lines.push(`*Phone:* ${details.phone}`);
    if (details?.email) lines.push(`*Email:* ${details.email}`);
    if (details?.message) {
      lines.push("");
      lines.push(`*Enquiry Details:* ${details.message}`);
    }

    if (list.length === 0 && !details?.message) {
      lines.push("Please share product catalog & institutional pricing details.");
    }

    const encoded = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/91${BRAND_INFO.contact.mobile}?text=${encoded}`;
  };

  return (
    <EnquiryContext.Provider
      value={{
        items,
        drawerOpen,
        setDrawerOpen,
        toggleItem,
        addSupplier,
        removeItem,
        updateItemNote,
        clearItems,
        isSelected,
        buildWhatsAppUrl,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used inside EnquiryProvider");
  }
  return ctx;
}
