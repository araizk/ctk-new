import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/odoo-ai-automation");

const data: ProServiceData = {
  path: "/odoo-ai-automation",
  hero: {
    eyebrow: "Odoo AI automation and integrations",
    title: "Odoo AI automation and integrations that post clean data, once.",
    highlight: "Odoo AI automation",
    intro:
      "CodetoKloud builds AI document capture, custom integrations, and mobile and web apps that connect to Odoo. AI reads supplier invoices and other paperwork, code validates and matches the result, a person confirms anything uncertain, and records reach Odoo through its external API without duplicates.",
    primaryCta: { label: "Book an AI strategy call", href: "/contact" },
    secondaryCta: { label: "See the Odoo case study", href: "/ai-invoice-capture-odoo-case-study" },
  },
  console: {
    title: "example run · vendor-bill-capture",
    lines: [
      { kind: "cmd", text: 'capture.submit("supplier invoice photo")' },
      { kind: "step", text: "extract: supplier, date, line items, totals", meta: "ai" },
      { kind: "step", text: "validate: line items add up to the invoice total", meta: "code" },
      { kind: "warn", text: "quantity on line 3 looks misread → user confirms", meta: "review" },
      { kind: "step", text: "match: supplier by VAT number, products by SKU", meta: "odoo" },
      { kind: "ok", text: "vendor bill created in Odoo with an idempotency key", meta: "done" },
      { kind: "info", text: "retry after timeout: same key, no duplicate bill", meta: "safe" },
    ],
    footerLeft: "mobile app · node.js · odoo api",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What does Odoo AI automation involve?",
    answer:
      "Odoo AI automation uses AI models for the work around Odoo that needs reading or judgment, such as turning supplier invoices into vendor bills or classifying incoming documents, while code validates the data and writes it to Odoo through its external API. CodetoKloud builds these automations with matching rules, human review for uncertain values, and idempotent writes, so a retry never creates a duplicate record.",
    detail:
      "CodetoKloud is an AI automation, software development, and DevOps company based in Hyderabad, India, and an AWS Advanced Tier Services Partner. We build the AI, apps, and integrations around the Odoo instance you already run, alongside your Odoo administrator or partner, and you own the code.",
    facts: [
      { label: "What we build", value: "AI document capture, vendor bill automation, custom integrations, and mobile and web apps connected to Odoo" },
      { label: "How we connect", value: "Odoo's external API (JSON-2 on Odoo 19 and later, XML-RPC or JSON-RPC on earlier versions), or custom modules where your hosting allows them" },
      { label: "Data safeguards", value: "Validation before posting, confirmation for flagged values, and idempotency keys against duplicate records" },
      { label: "Before we scope", value: "We confirm your Odoo version, hosting type, and plan, since external API access depends on the plan" },
    ],
  },
  capabilities: {
    eyebrow: "Odoo services",
    heading: "AI reads the paperwork. Code decides what reaches Odoo.",
    intro:
      "Accounting data has to be right the first time. Every Odoo automation we build separates extraction, validation, review, and posting, so a misread number or a dropped connection never turns into a wrong or duplicate record.",
    items: [
      {
        icon: "scan",
        title: "AI document capture for vendor bills",
        body: "Read supplier invoices, delivery notes, and receipts from photos, scans, PDFs, or email, extract the supplier, dates, line items, quantities, and totals, and prepare vendor bills for Odoo.",
        points: ["Photos, scans, and PDFs", "Header and line-item extraction", "Source document kept with the record"],
      },
      {
        icon: "check",
        title: "Validation and matching",
        body: "Check that line items add up to the totals, match suppliers by VAT number and products by SKU, and stop anything that does not reconcile before it reaches accounting.",
        points: ["Totals and tax checks", "Supplier and product matching", "Flagged fields shown to the user"],
      },
      {
        icon: "users",
        title: "Human confirmation",
        body: "Uncertain or mismatched values go to the person holding the paperwork, who corrects and confirms them before anything posts. Review can be reduced as quality evidence builds.",
        points: ["Confirm or correct in one screen", "Reasons shown for every flag", "Reviewer changes logged"],
      },
      {
        icon: "plug",
        title: "Custom Odoo integrations",
        body: "Connect Odoo to your CRM, online store, field service tools, or internal systems through Odoo's external API, with field mappings, error handling, and retries you can audit.",
        points: ["Two-way sync where it is needed", "Least-privilege API keys", "Retries and failure alerts"],
        href: "/custom-software-development",
      },
      {
        icon: "mobile",
        title: "Mobile and web apps for Odoo",
        body: "Field and warehouse apps for teams that do not sit at a desk. Documents are captured on the phone, queued while offline, and synced to Odoo when the connection returns.",
        points: ["Offline-first capture", "Automatic sync and retries", "Role-based access"],
        href: "/mobile-app",
      },
      {
        icon: "shield",
        title: "Duplicate-safe, auditable sync",
        body: "Every write carries an idempotency key and every run is logged, so timeouts, retries, and double taps never create a second vendor bill, and any record can be traced to its source.",
        points: ["One key per document", "Run history with inputs and outputs", "Safe to retry"],
      },
    ],
  },
  useCases: {
    eyebrow: "Odoo use cases",
    heading: "Where AI and integrations save time around Odoo.",
    intro:
      "Good candidates are documents and records that someone currently reads and re-types into Odoo, or data that has to move between Odoo and another system by hand.",
    items: [
      {
        icon: "receipt",
        tag: "Accounts payable",
        title: "Supplier invoices to vendor bills",
        body: "Capture supplier invoices from a phone, scanner, or inbox, extract and validate the details, and create vendor bills in Odoo for accounting to review and post.",
      },
      {
        icon: "route",
        tag: "Field operations",
        title: "Delivery notes captured on site",
        body: "Staff photograph delivery notes and invoices where goods arrive. The app checks the totals, asks for corrections when something does not add up, and syncs when it is back online.",
      },
      {
        icon: "mail",
        tag: "Shared inboxes",
        title: "Documents from email into Odoo",
        body: "Read attachments arriving in a shared mailbox, classify them by document type, and create draft records in Odoo, with anything unclear sent to a person.",
      },
      {
        icon: "plug",
        tag: "Sales and CRM",
        title: "Orders and customers from other systems",
        body: "Sync orders, customers, and leads from web stores, forms, or a CRM into Odoo with field mappings, duplicate checks, and a log of every change.",
      },
      {
        icon: "chart",
        tag: "Reporting",
        title: "Written summaries from Odoo data",
        body: "Pull figures from Odoo with code and have AI draft the written summary for managers. The numbers come from queries, and the model only writes the words around them.",
      },
      {
        icon: "database",
        tag: "Data quality",
        title: "Supplier and product data cleanup",
        body: "Find near-duplicate partners and products, missing VAT numbers, or inconsistent units, and propose fixes for a person to approve before anything changes in Odoo.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver",
    heading: "From a stack of paperwork to a monitored Odoo integration.",
    intro:
      "We start with your Odoo setup and real documents, prove the extraction and validation, and only then write to a production database.",
    steps: [
      {
        title: "Odoo and workflow review",
        body: "Confirm your Odoo version, hosting type, plan, and installed apps, and map how documents and data reach Odoo today.",
        output: "an integration plan and scope",
      },
      {
        title: "Proof on your documents",
        body: "Run extraction and validation on a sample of your real invoices or records and compare the results with what your team entered.",
        output: "measured accuracy and review rate",
      },
      {
        title: "Build against staging",
        body: "Build the capture flow, matching rules, and integration against a test database or staging environment, with all code in your repository.",
        output: "an end-to-end flow in staging",
      },
      {
        title: "Supervised launch",
        body: "Go live with every document confirmed by a person, then reduce review on the fields and suppliers where results stay accurate.",
        output: "a production release with review rules",
      },
      {
        title: "Operate and extend",
        body: "Monitor failures, exception rates, and duplicates prevented, keep up with Odoo version changes, and add the next document type or system.",
        output: "a regular quality report",
      },
    ],
  },
  stack: {
    eyebrow: "Odoo stack",
    heading: "Built on Odoo's API, with the AI and app layers you own.",
    intro:
      "We connect through the interface your Odoo version and plan support, and pick the model that reads your documents best.",
    groups: [
      { label: "Odoo", items: ["Odoo external API (JSON-2)", "XML-RPC and JSON-RPC on earlier versions", "Odoo Accounting vendor bills", "Odoo Online, Odoo.sh, and on-premise"] },
      { label: "AI and document processing", items: ["Anthropic Claude", "OpenAI GPT", "Amazon Bedrock", "Amazon Textract"] },
      { label: "Apps and backend", items: ["React Native", "Node.js", "TypeScript", "Python", "Supabase", "PostgreSQL"] },
      { label: "Reliability", items: ["Idempotency keys", "Offline queues", "Retries and failure alerts", "Run logs"] },
      { label: "Delivery", items: ["GitHub Actions", "Docker", "Terraform", "AWS"] },
    ],
  },
  bestFit: {
    heading: "This is a good fit when…",
    intro: "If several of these sound familiar, Odoo automation is likely worth scoping.",
    items: [
      "Your team types supplier invoices or delivery notes into Odoo by hand.",
      "Paperwork arrives in the field, at a warehouse, or in a shared inbox rather than at an accounting desk.",
      "You have seen wrong or duplicate vendor bills from misread or re-submitted documents.",
      "Odoo needs to exchange data with systems it does not connect to out of the box.",
      "You want the integration code and logs in your own repository and cloud account.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "Document AI and accounting integrations we have shipped.",
    intro:
      "The Odoo app is a client project. The other two apply the same capture, validation, and review pattern to other systems.",
    items: [
      {
        href: "/ai-invoice-capture-odoo-case-study",
        tag: "Odoo · Mobile app",
        title: "AI invoice capture for field teams, synced to Odoo",
        body: "Field staff photograph supplier invoices, AI extracts the line items, validation catches misread totals, and documents sync to Odoo offline-first, matched by VAT number and SKU, without duplicate vendor bills.",
        metrics: ["Offline-first sync", "Idempotent posting to Odoo"],
      },
      {
        href: "/case-studies#ai-invoice-intake-quickbooks",
        tag: "Workflow automation · Finance",
        title: "AI invoice intake from email to QuickBooks",
        body: "New invoices in Outlook are classified and extracted by Claude, filed to Dropbox, and created as bills in QuickBooks.",
        metrics: ["About 10 to 15 hours of data entry removed weekly"],
        cta: "See the project",
      },
      {
        href: "/ai-truss-drawing-extraction-case-study",
        tag: "Document AI · Manufacturing",
        title: "AI drawing extraction for truss estimating",
        body: "Reads quantities, pitch, span, plates, and members from engineering and shop drawings, cross-checks the two, and sends anything uncertain to a person.",
        metrics: ["5 design programs", "Uncertain values reviewed"],
      },
    ],
  },
  faq: {
    heading: "Odoo AI automation FAQs",
    intro: "Direct answers to what finance and operations teams ask before automating work around Odoo.",
    items: [
      {
        question: "Can AI create vendor bills in Odoo automatically?",
        answer:
          "Yes. AI extracts the supplier, dates, line items, and totals from the document, code checks that the totals add up and matches the supplier and products to existing Odoo records, and the integration creates the vendor bill through Odoo's external API. We usually start with a person confirming each document and reduce review where results stay accurate.",
      },
      {
        question: "Odoo already digitizes vendor bills. When do we need a custom solution?",
        answer:
          "Odoo's own document digitization is a paid In-App Purchase service that reads scanned or PDF vendor bills, and for many teams it is the right first step. A custom solution fits when documents are captured in the field or offline, when you need your own validation or matching rules, when documents arrive from other systems, or when the same flow must update systems outside Odoo. If the built-in feature covers your case, we will say so.",
      },
      {
        question: "Which Odoo versions and hosting types do you work with?",
        answer:
          "We work with Odoo Online, Odoo.sh, and on-premise installations. On Odoo 19 and later we use the JSON-2 external API, and on earlier versions the XML-RPC or JSON-RPC endpoints, which Odoo has scheduled for removal in a future release. Odoo Online does not allow custom Python modules, so for Online we build outside Odoo and connect through the API.",
      },
      {
        question: "Does our Odoo plan include API access?",
        answer:
          "It depends on the plan. Odoo's documentation states that access to data through the external API is available on Custom pricing plans. We check your plan, version, and hosting type in the first call, before scoping, so there are no surprises later.",
      },
      {
        question: "How do you prevent wrong or duplicate records in Odoo?",
        answer:
          "Validation checks every document before it can be sent, a person confirms flagged values, suppliers and products are matched to existing records, and every write carries an idempotency key so a retry or double tap cannot create a second record. Each run is logged with its inputs, outputs, and the person who confirmed it.",
      },
      {
        question: "Are you an Odoo partner?",
        answer:
          "No. CodetoKloud is not an Odoo partner and does not sell Odoo subscriptions. We build the AI, apps, and integrations that connect to your Odoo instance, and we work alongside your Odoo administrator or Odoo partner when you have one.",
      },
      {
        question: "Who owns the integration, and where does it run?",
        answer:
          "You do. The code, prompts, and infrastructure definitions live in your repository, and the integration runs in your cloud account with API keys stored in your secrets manager. You can change providers, or take the work in-house, without rebuilding it.",
      },
    ],
  },
  related: {
    heading: "Related services and case studies",
    links: [
      { label: "AI Workflow Automation", href: "/ai-workflow-automation", description: "Document processing, triage, and back-office automation." },
      { label: "QuickBooks AI Automation", href: "/quickbooks-ai-automation", description: "AI invoice intake and bookkeeping automation for QuickBooks." },
      { label: "n8n Automation and AI Workflows", href: "/n8n-ai-automation", description: "n8n workflows and AI agents, built for production." },
      { label: "Mobile App Development", href: "/mobile-app", description: "Offline-first field apps with secure backends." },
      { label: "Custom Software Development", href: "/custom-software-development", description: "APIs, integrations, and internal tools." },
      { label: "AI invoice capture for Odoo", href: "/ai-invoice-capture-odoo-case-study", description: "The full case study behind this page." },
      { label: "LLMOps and AI Infrastructure", href: "/llmops", description: "Evals, tracing, guardrails, and cost control." },
      { label: "DevOps and CI/CD", href: "/devops", description: "Delivery pipelines and infrastructure as code." },
    ],
  },
  cta: {
    heading: "Show us the paperwork that ends up in Odoo.",
    body: "Bring a few sample documents and a description of how they reach Odoo today. In a 30-minute call we will map capture, validation, and the integration path for your Odoo version and plan.",
    label: "Book an AI strategy call",
  },
};

export default function OdooAiAutomationPage() {
  return <ProServicePage data={data} />;
}
