"use client";

import Link from "next/link";
import BookCall from "@/app/components/sections/BookCall";

/**
 * Confirmation page only. The conversion is deliberately NOT fired here.
 *
 * It fires in ContactUsSection the moment /api/lead confirms the submission,
 * because only that response knows whether the enquiry was a genuine lead or a
 * vendor pitch. Firing here as well would double-count, and would also count a
 * refresh or a direct visit to this URL as a conversion.
 */
export default function ThankYouContent() {

  return (
    <section className="min-h-[70vh] px-4 md:px-8 py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#16212e] text-white text-3xl">
          ✓
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Thank you, we&apos;ve got your request
        </h1>
        <p className="text-lg text-gray-600 mb-2">
          A member of our AWS Advanced Tier Partner team will review your details
          and reply within <strong>1 business day</strong>.
        </p>
        <p className="text-gray-600 mb-10">
          Prefer to talk sooner? Grab a time that works for you below.
        </p>

        {/* Calendly embed, appears once NEXT_PUBLIC_CALENDLY_URL is configured. */}
        <BookCall inline />

        <div className="mt-10">
          <Link
            href="/"
            className="text-[#16212e] font-medium underline hover:no-underline"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
