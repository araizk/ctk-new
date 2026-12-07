import React from "react";
import ContactUsSection from "@/app/components/sections/ContactUsSection";
import TrustBadge from "@/app/components/sections/TrustBadge";
import AuditOffer from "@/app/components/sections/AuditOffer";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/contact");
export default function page() {
  // Map social media platforms to their respective Lucide React icons
  return (
    <div>
      <header className="w-full h-[300px] md:h-[350px] lg:h-[400px] bg-[url('/Images/contact/contactHeader.webp')] bg-cover bg-center overflow-hidden">
        <div className="relative w-full h-full flex items-center justify-center lg:justify-end px-5 md:px-[5%] lg:px-[10%] xl:px-[15%]">
          <div className="absolute inset-0 z-[1] bg-gradient-to-br from-[#16212e]/95 via-[#0d5cad]/85 to-[#2b8fe8]/65" />
          <div className="absolute z-[2] w-full max-w-full md:max-w-[600px] lg:w-[60%] lg:max-w-none text-white text-center lg:text-start px-[15px] lg:right-0 lg:mr-[5%]">
            <h1 className="text-[2rem] md:text-[2.5rem] lg:text-[2.5rem] xl:text-[3.5rem] font-semibold mb-4 md:mb-5 lg:mb-6 leading-[1.2]">
              Book a 30-Minute Strategy Call
            </h1>
            <p className="text-base md:text-[1.1rem] lg:text-[1.2rem] leading-[1.5] opacity-90">
              Tell us about the AI workflow, software product, or cloud
              platform on your mind. We will confirm fit within one business
              day and focus the call on three practical priorities.
            </p>
          </div>
        </div>
      </header>

      <div className="px-4 md:px-36 py-8 border-b border-gray-100">
        <TrustBadge align="center" />
      </div>

      <AuditOffer />

      <ContactUsSection />
    </div>
  );
}
