import type { Metadata } from "next";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SectionHairlineShape } from "../components/BioGenPrimitives";
import { BRAND_INFO } from "../data/nexgeneData";

export const metadata: Metadata = {
  title: "Privacy Policy — NEXGENE BIOTECH",
  description:
    "Privacy Policy for NEXGENE BIOTECH product sourcing, NGS bioinformatics, and consultancy services.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f3f1ff] text-[#0f0f0f]">
      <Navbar darkHero={false} />

      <main className="flex-1 pt-32 pb-20">
        <div className="biogen-container space-y-10">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h1 className="text-[36px] sm:text-[48px] font-medium leading-[1.08] tracking-[-0.03em] text-[#0f0f0f]">
                Privacy Policy
              </h1>
              <span className="text-[15px] font-medium text-[#766ba2]">
                /Privacy
              </span>
            </div>
            <SectionHairlineShape />
          </div>

          <div className="rounded-[24px] bg-[#eae8f6] border border-[#3f3372]/14 p-7 sm:p-10 space-y-6 text-[15px] leading-relaxed text-[#0f0f0f]/85">
            <p>
              {BRAND_INFO.name} respects the privacy and confidentiality of all
              researchers, academic institutions, hospitals, and corporate
              partners engaging with our website and scientific services.
            </p>
            <div className="space-y-2">
              <h2 className="text-[20px] font-medium text-[#0f0f0f]">
                1. Information We Collect
              </h2>
              <p>
                When you submit an OEM quote request, scientific service inquiry
                (including Next-Generation Sequencing, bioinformatics, or patent
                support), or newsletter subscription, we collect only the contact
                and institutional details you voluntarily provide.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-[20px] font-medium text-[#0f0f0f]">
                2. Confidentiality &amp; Research Data Integrity
              </h2>
              <p>
                All project specifications, experimental inquiries, and
                institutional procurement requests are handled strictly for
                delivering authentic OEM reagents, cold-chain logistics, and
                technical consultancy.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-[20px] font-medium text-[#0f0f0f]">
                3. Contact Us
              </h2>
              <p>
                For privacy inquiries or data requests, contact{" "}
                <a
                  href={`mailto:${BRAND_INFO.contact.email}`}
                  className="text-[#4f4091] font-medium underline"
                >
                  {BRAND_INFO.contact.email}
                </a>{" "}
                or call{" "}
                <a
                  href={`tel:+91${BRAND_INFO.contact.mobile}`}
                  className="text-[#4f4091] font-medium tnum"
                >
                  {BRAND_INFO.contact.mobileFormatted}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
