import type { Metadata } from "next";
import "./globals.css";
import { EnquiryProvider } from "./context/EnquiryContext";
import { EnquiryDrawer } from "./components/EnquiryDrawer";

export const metadata: Metadata = {
  title: "NEXGENE BIOTECH — Advancing Science. Enabling Discovery.",
  description:
    "Dynamic biotech consultancy and direct OEM sourcing partner connecting Indian research institutions with global life science manufacturers, NGS bioinformatics, and wet-lab infrastructure.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&family=Poppins:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f3f1ff] text-[#0f0f0f] selection:bg-[#4f4091] selection:text-white">
        <EnquiryProvider>
          {children}
          <EnquiryDrawer />
        </EnquiryProvider>
      </body>
    </html>
  );
}
