import { SITE_URL } from "@/lib/structured-data";

/**
 * Per-page social share cards (Open Graph and X), rendered as PNGs at build
 * time by `app/og/[slug]/route.tsx`. Pages listed here get their own share
 * image through `pageMetadata()`; every other page keeps the default image.
 *
 * Keep text factual and consistent with the page it describes.
 */
export interface OgCard {
  /** Small label above the title, e.g. "Case study · Property management". */
  eyebrow: string;
  /** Headline, usually the page H1 without the trailing period. */
  title: string;
  /** Up to three short facts shown as chips. */
  chips: string[];
}

export const OG_CARDS: Record<string, OgCard> = {
  "/case-studies": {
    eyebrow: "Client work and results",
    title: "AI agents, software, and cloud platforms we have shipped",
    chips: ["AI agents and automation", "Software and SaaS", "AWS and DevOps"],
  },
  "/appfolio-ai-automation": {
    eyebrow: "Integrations · AppFolio",
    title: "AppFolio AI automation for property management teams",
    chips: ["Lease renewal agent", "Staff approval", "AppFolio API sync"],
  },
  "/gohighlevel-ai-automation": {
    eyebrow: "Integrations · GoHighLevel",
    title: "GoHighLevel AI automation that answers every lead and knows when to stop",
    chips: ["AI SMS agents", "One-click takeover", "Calendar booking"],
  },
  "/quickbooks-ai-automation": {
    eyebrow: "Integrations · QuickBooks",
    title: "QuickBooks AI automation for invoices, bills, and data entry",
    chips: ["Invoice extraction", "Duplicate checks", "Bookkeeper review"],
  },
  "/odoo-ai-automation": {
    eyebrow: "Integrations · Odoo",
    title: "Odoo AI automation and integrations that post clean data, once",
    chips: ["AI vendor bill capture", "VAT and SKU matching", "No duplicate records"],
  },
  "/n8n-ai-automation": {
    eyebrow: "Integrations · n8n",
    title: "n8n automation and AI workflows, built to run in production",
    chips: ["Self-hosted in your cloud", "Error workflows and retries", "AI agents with approval"],
  },
  "/ai-leasing-renewal-agent-case-study": {
    eyebrow: "Case study · Property management",
    title: "An AI leasing renewal agent inside a property operations platform",
    chips: ["100-day renewal window", "Staff approval", "AppFolio API sync"],
  },
  "/ai-lead-conversion-agent-case-study": {
    eyebrow: "Case study · Lead conversion",
    title: "AI lead conversion over SMS, with a human takeover button",
    chips: ["Automated follow-ups", "One-click human takeover", "GoHighLevel CRM"],
  },
  "/ai-truss-drawing-extraction-case-study": {
    eyebrow: "Case study · Construction manufacturing",
    title: "AI drawing extraction for truss estimating that never guesses",
    chips: ["5 design programs", "Shop vs engineering cross-check", "Textract OCR"],
  },
  "/multi-tenant-saas-pos-platform-case-study": {
    eyebrow: "Case study · SaaS platform",
    title: "A multi-tenant SaaS that runs the barbershop, from booking to payout",
    chips: ["Booking and POS", "Split tips", "Stripe payouts"],
  },
  "/ai-invoice-capture-odoo-case-study": {
    eyebrow: "Case study · Field operations",
    title: "AI invoice capture for field teams, synced to Odoo",
    chips: ["Offline-first", "Idempotent Odoo posting", "VAT and SKU matching"],
  },
  "/secure-ai-coding-agent-sandbox-case-study": {
    eyebrow: "Case study · AI agent infrastructure",
    title: "An AI coding agent sandbox with queues, time limits, and audit logs",
    chips: ["5-minute sessions", "Docker sandboxes", "Audit logs"],
  },
};

/** "/ai-leasing-renewal-agent-case-study" -> "ai-leasing-renewal-agent-case-study" */
export function ogSlug(path: string): string {
  return path.replace(/^\//, "");
}

/** Absolute URL of a page's generated share image, if it has one. */
export function ogCardImageUrl(path: string): string | undefined {
  return OG_CARDS[path] ? `${SITE_URL}/og/${ogSlug(path)}` : undefined;
}

export function ogCardForSlug(slug: string): OgCard | undefined {
  return OG_CARDS[`/${slug}`];
}
