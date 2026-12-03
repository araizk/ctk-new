import ProCaseStudy, { type ProCaseStudyData } from "@/app/components/sections/ProCaseStudy";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/ai-invoice-capture-odoo-case-study");

const data: ProCaseStudyData = {
  path: "/ai-invoice-capture-odoo-case-study",
  title: "AI Invoice Capture App for Field Teams, Synced to Odoo",
  metaDescription:
    "A React Native field app that reads supplier invoices with AI, validates totals, works offline, and syncs to Odoo without creating duplicate vendor bills.",
  published: "2026-11-30",
  hero: {
    eyebrow: "Case study · Field operations",
    title: "AI invoice capture for field teams, synced to Odoo.",
    highlight: "AI invoice capture",
    intro:
      "A React Native app where field staff photograph supplier invoices and delivery notes, AI reads the details, validation catches mistakes, and confirmed documents sync to Odoo, even after time offline.",
    status: "Mobile app project",
  },
  flow: {
    title: "document flow · invoice capture to Odoo",
    steps: [
      {
        icon: "mobile",
        title: "Photograph the document",
        meta: "Supplier invoice or delivery note",
        body: "Field staff take a photo of a supplier invoice or delivery note in the app, right where the paperwork arrives.",
      },
      {
        icon: "scan",
        title: "AI extracts the details",
        meta: "Supplier, date, line items, quantities, totals",
        body: "AI reads the supplier, the date, each line item with its quantity, and the totals, and turns the photo into structured data.",
      },
      {
        icon: "check",
        title: "Validate the totals",
        meta: "Flags documents that don't add up",
        body: "Validation compares the line items with the totals. When a quantity has been misread and the numbers do not add up, the app flags it.",
      },
      {
        icon: "users",
        title: "Confirm and correct",
        meta: "Staff fix flagged values before sending",
        body: "The user reviews the flagged values, corrects the misread quantity, and confirms the document before it is sent.",
        human: true,
      },
      {
        icon: "repeat",
        title: "Queue while offline",
        meta: "Stored on the device until it can sync",
        body: "Confirmed documents wait on the device when there is no connection, then sync automatically. If Odoo is unavailable, the app retries.",
      },
      {
        icon: "plug",
        title: "Match and post to Odoo",
        meta: "Supplier by VAT, product by SKU, one key per document",
        body: "The Node.js backend matches the supplier by VAT number and products by SKU, then creates the vendor bill in Odoo. Each document carries an idempotency key, so a retry or double tap never creates a duplicate bill.",
      },
    ],
  },
  glance: [
    {
      label: "Client",
      value: "A business whose field staff receive supplier invoices and delivery notes",
    },
    { label: "Platform", value: "React Native mobile app with a Node.js backend" },
    { label: "Integrates with", value: "Odoo, for vendor bills" },
    { label: "Status", value: "Mobile app project" },
  ],
  challenge: {
    heading: "Supplier paperwork arrives in the field. The books live in Odoo.",
    paragraphs: [
      "Supplier invoices and delivery notes reach staff in the field. The supplier, date, line items, quantities, and totals on each one have to end up in Odoo as a vendor bill.",
      "A misread number or a repeated submission can put a wrong or duplicate bill into the accounting system, and staff are not always online when the paperwork arrives. The app had to capture documents quickly, catch errors before they are sent, work without a connection, and never post the same bill twice.",
    ],
    before: [
      "Paper invoices and delivery notes collected in the field",
      "A misread quantity can slip into the vendor bill",
      "No connection means documents cannot be sent",
      "A retry or double tap risks a duplicate bill",
    ],
    after: [
      "AI extracts supplier, date, line items, quantities, and totals from a photo",
      "Validation flags totals that don't add up so the user can correct them",
      "Confirmed documents wait on the device and sync automatically",
      "An idempotency key per document prevents duplicate vendor bills",
    ],
  },
  built: {
    heading: "A field app and backend built around clean, single entries in Odoo.",
    intro:
      "Each part of the system protects the accuracy of what reaches the accounting team.",
    items: [
      {
        icon: "mobile",
        title: "React Native field app",
        body: "Staff capture supplier invoices and delivery notes with the phone camera and review the extracted data before confirming it.",
      },
      {
        icon: "scan",
        title: "AI document extraction",
        body: "AI reads the supplier, date, line items, quantities, and totals from each photo and returns structured data the app can check.",
      },
      {
        icon: "check",
        title: "Totals validation",
        body: "The app checks that line items and totals agree. A misread quantity is caught when the totals don't add up, and the user corrects it before sending.",
      },
      {
        icon: "repeat",
        title: "Offline-first sync",
        body: "Confirmed documents are stored on the device while offline and sync to Odoo automatically, with retries when Odoo is unavailable.",
      },
      {
        icon: "shield",
        title: "Duplicate protection",
        body: "Every document gets an idempotency key, so a retry or an accidental double tap never creates a second vendor bill.",
      },
      {
        icon: "database",
        title: "Node.js backend and Supabase",
        body: "The backend matches suppliers by VAT number and products by SKU. A Supabase PostgreSQL schema stores the data with role-based access.",
      },
    ],
  },
  howItWorks: {
    heading: "From a photo in the field to a vendor bill in Odoo.",
    intro:
      "Every document follows the same path, with a person confirming the data before it is sent.",
  },
  safeguards: {
    heading: "Designed so accounting only gets clean data.",
    intro:
      "The app assumes AI can misread a number and connections can drop, and it handles both.",
    items: [
      "Validation checks line items against totals before a document can be sent.",
      "A person confirms and corrects the extracted data before it goes to Odoo.",
      "Idempotency keys make retries and double taps safe, so Odoo never receives a duplicate vendor bill.",
      "Offline documents are queued on the device and retried when Odoo is unavailable.",
      "Suppliers are matched by VAT number and products by SKU in the backend.",
      "Role-based access in the Supabase PostgreSQL schema controls access to the data.",
    ],
  },
  results: {
    heading: "Field paperwork that reaches Odoo once, and correctly.",
    intro: "What the app delivers for the field team and the accounting team.",
    items: [
      "Supplier invoices and delivery notes captured from a phone photo",
      "AI extraction of supplier, date, line items, quantities, and totals",
      "Mismatched totals flagged and corrected before submission",
      "Offline capture with automatic sync and retries to Odoo",
      "No duplicate vendor bills from retries or double taps, using per-document idempotency keys",
      "Supplier matching by VAT number and product matching by SKU",
    ],
    metrics: [
      "Offline-first sync",
      "Idempotent posting to Odoo",
      "VAT and SKU matching",
      "Role-based access",
    ],
  },
  stack: [
    { label: "Mobile", items: ["React Native"] },
    { label: "Backend and data", items: ["Node.js", "Supabase", "PostgreSQL"] },
    { label: "AI and integration", items: ["AI document extraction", "Odoo"] },
    {
      label: "Reliability",
      items: ["Offline queue", "Automatic retries", "Idempotency keys"],
    },
  ],
  related: [
    {
      label: "Mobile app development",
      href: "/mobile-app",
      description: "Native and cross-platform apps with secure backends.",
    },
    {
      label: "AI workflow automation",
      href: "/ai-workflow-automation",
      description: "Document and invoice processing connected to your systems.",
    },
    {
      label: "Custom software development",
      href: "/custom-software-development",
      description: "APIs, integrations, and internal tools.",
    },
    {
      label: "AI truss drawing extraction",
      href: "/ai-truss-drawing-extraction-case-study",
      description: "AI reads engineering drawings and flags uncertain values for review.",
    },
  ],
  cta: {
    heading: "Have paperwork that should go straight into your ERP?",
    body: "Tell us which documents you handle and where they need to end up. We will scope capture, validation, and integration with you.",
  },
};

export default function Page() {
  return <ProCaseStudy data={data} />;
}
