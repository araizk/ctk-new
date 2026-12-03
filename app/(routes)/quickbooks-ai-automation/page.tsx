import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/quickbooks-ai-automation");

const data: ProServiceData = {
  path: "/quickbooks-ai-automation",
  hero: {
    eyebrow: "QuickBooks AI automation",
    title: "QuickBooks AI automation for invoices, bills, and the data entry in between.",
    highlight: "QuickBooks AI automation",
    intro:
      "CodetoKloud builds AI automations that read invoices from email and shared folders, extract the vendor, amounts, and line items, check them against your QuickBooks records, and create the bill. Anything uncertain goes to your bookkeeper with the source document instead of being guessed.",
    primaryCta: { label: "Book an AI strategy call", href: "/contact" },
    secondaryCta: {
      label: "See the invoice project",
      href: "/case-studies#ai-invoice-intake-quickbooks",
    },
  },
  console: {
    title: "example run · ap-inbox-to-quickbooks",
    lines: [
      { kind: "cmd", text: 'inbox.watch("accounts payable")' },
      { kind: "step", text: "classify: invoice, statement, or other", meta: "llm" },
      { kind: "step", text: "extract: vendor, invoice no., date, total, lines", meta: "llm" },
      { kind: "step", text: "check: vendor exists, totals add up, not a duplicate", meta: "code" },
      { kind: "warn", text: "vendor not found in QuickBooks → bookkeeper review", meta: "exception" },
      { kind: "ok", text: "bill created in QuickBooks Online", meta: "qbo api" },
      { kind: "info", text: "source PDF filed and linked to the run", meta: "storage" },
    ],
    footerLeft: "inbox · ai extraction · quickbooks online",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "How does QuickBooks AI automation work?",
    answer:
      "QuickBooks AI automation uses a language model to read documents such as vendor invoices, then creates the matching records in QuickBooks Online through its Accounting API. CodetoKloud builds the workflow so code validates every extracted value against your vendors, totals, and existing bills before anything is posted, and a person reviews whatever doesn't pass.",
    detail:
      "In one client build, invoices arriving in an Outlook inbox are classified and extracted by Claude, saved to Dropbox, and created as bills in QuickBooks. The team estimates it removed about 10 to 15 hours of manual data entry per week. Connections are authorized with OAuth 2.0 through Intuit's QuickBooks Online Accounting API, and nothing is posted without passing validation.",
    facts: [
      {
        label: "What we automate",
        value: "Vendor invoices and bills, receipts, statements, and the data entry between email, storage, and QuickBooks",
      },
      {
        label: "How we connect",
        value: "QuickBooks Online Accounting API, authorized with OAuth 2.0",
      },
      {
        label: "Human in the loop",
        value: "Unknown vendors, mismatched totals, possible duplicates, and low-confidence fields go to a reviewer",
      },
      {
        label: "Client result",
        value: "About 10 to 15 hours of manual data entry removed per week in one build",
      },
    ],
  },
  capabilities: {
    eyebrow: "What we build around QuickBooks",
    heading: "AI reads the invoice. Code checks it. QuickBooks gets clean data.",
    intro:
      "Every automation splits the work on purpose: the model reads and extracts, deterministic checks decide whether a record is safe to post, and your bookkeeper handles the exceptions.",
    items: [
      {
        icon: "mail",
        title: "Inbox and folder intake",
        body: "Watch an accounts payable inbox in Outlook or Gmail, or a shared folder, collect invoice PDFs and images as they arrive, and set aside anything that isn't an invoice.",
        points: [
          "Triggered by new emails or files",
          "Attachments and inline invoices",
          "Non-invoices classified and skipped",
        ],
      },
      {
        icon: "scan",
        title: "AI extraction",
        body: "Pull the vendor, invoice number, dates, totals, tax, and line items from each document, including scans and photos, into a structured record your checks can test.",
        points: [
          "Header and line items",
          "OCR for scanned documents",
          "Source value kept for review",
        ],
      },
      {
        icon: "check",
        title: "Validation before posting",
        body: "Before anything reaches QuickBooks, code checks that line items add up to the total, that the vendor matches an existing vendor, and that the invoice number hasn't already been billed.",
        points: [
          "Totals and tax checks",
          "Vendor matching",
          "Duplicate detection",
        ],
      },
      {
        icon: "receipt",
        title: "Bills created in QuickBooks Online",
        body: "Invoices that pass are created as bills through the QuickBooks Online Accounting API, coded by the account and category rules you set, with the source document attached in QuickBooks or linked from your document storage.",
        points: [
          "Posted through Intuit's API",
          "Account rules you control",
          "Source document kept with the bill",
        ],
      },
      {
        icon: "users",
        title: "Bookkeeper review queue",
        body: "Exceptions go to a person with the source document, the extracted values, and the reason they were held. Approve, correct, or reject in one place, and corrections inform future tests.",
        points: [
          "Reason shown for every exception",
          "Approve, edit, or reject",
          "Corrections tracked",
        ],
      },
      {
        icon: "activity",
        title: "Audit trail and monitoring",
        body: "Every document is logged from receipt to posting, with what was extracted, which checks ran, who approved it, and what was created in QuickBooks.",
        points: [
          "Run history per document",
          "Exception rate over time",
          "Alerts when runs fail",
        ],
        href: "/llmops",
      },
    ],
  },
  useCases: {
    eyebrow: "QuickBooks automation use cases",
    heading: "The bookkeeping work AI handles best.",
    intro:
      "Good candidates are documents that arrive in volume, in many layouts, and end up typed into QuickBooks by hand.",
    items: [
      {
        icon: "receipt",
        tag: "Accounts payable",
        title: "Vendor invoices to bills",
        body: "Read invoices from email or folders, check them, and create bills in QuickBooks, with exceptions sent to the bookkeeper.",
      },
      {
        icon: "file",
        tag: "Expenses",
        title: "Receipts and expenses",
        body: "Capture receipts sent by email or uploaded by staff, extract the merchant, date, and amount, and record them against the right account.",
      },
      {
        icon: "scale",
        tag: "Month-end",
        title: "Vendor statement checks",
        body: "Compare vendor statements with the bills already in QuickBooks and flag missing, duplicate, or mismatched items before month-end close.",
      },
      {
        icon: "database",
        tag: "Bookkeeping firms",
        title: "Documents for several companies",
        body: "Route each document to the right client company, where each QuickBooks company is connected and authorized separately, with one review queue for the team.",
      },
      {
        icon: "workflow",
        tag: "Operations",
        title: "Records from other systems",
        body: "Turn orders, job records, or field paperwork from your other tools into the matching QuickBooks records, instead of re-keying them.",
      },
      {
        icon: "chart",
        tag: "Reporting",
        title: "Financial summaries",
        body: "Pull figures from QuickBooks with code and have AI draft the written commentary. The numbers come from your books, and the model only writes the words around them.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver",
    heading: "From a pile of invoices to an automation your bookkeeper trusts.",
    intro:
      "We prove extraction on your own documents before connecting to your books, and launch with every bill reviewed until the numbers support less review.",
    steps: [
      {
        title: "Process mapping",
        body: "Walk through how invoices arrive, who enters them, how they are coded, and what goes wrong today.",
        output: "a scoped workflow and coding rules",
      },
      {
        title: "Proof on past invoices",
        body: "Run extraction on a sample of past invoices and compare the results with what your bookkeeper actually entered.",
        output: "measured accuracy on your documents",
      },
      {
        title: "Build and connect",
        body: "Add validation, the review queue, and logging, and connect to a QuickBooks sandbox company before your live books.",
        output: "an end-to-end workflow in a sandbox",
      },
      {
        title: "Supervised launch",
        body: "Go live with every bill reviewed, then reduce review for the vendors and document types that prove reliable.",
        output: "a live workflow with review thresholds",
      },
      {
        title: "Operate and extend",
        body: "Track exceptions and failures, adjust rules, and add the next document type or workflow.",
        output: "a regular exception and accuracy report",
      },
    ],
  },
  comparison: {
    eyebrow: "Manual vs automated",
    heading: "Typing invoices into QuickBooks vs AI-assisted entry.",
    intro:
      "The goal isn't to remove your bookkeeper. It is to stop spending their time on typing and keep it for the decisions.",
    columns: ["Manual data entry", "AI-assisted entry we build"],
    rows: [
      {
        label: "Reading the invoice",
        them: "A person opens each email and reads each PDF",
        us: "AI extracts the vendor, totals, and line items as invoices arrive",
      },
      {
        label: "Vendor matching",
        them: "Looked up by memory or search",
        us: "Matched to existing vendors, with unknown vendors sent for review",
      },
      {
        label: "Duplicates",
        them: "Caught if someone remembers the invoice",
        us: "Checked against existing bills before anything is created",
      },
      {
        label: "Exceptions",
        them: "Mixed in with everything else",
        us: "Held in a queue with the reason and source attached",
      },
      {
        label: "Audit trail",
        them: "Whatever notes the bookkeeper kept",
        us: "A log of every document, check, approval, and record created",
      },
    ],
  },
  stack: {
    eyebrow: "Technology",
    heading: "QuickBooks Online on one end, your inbox on the other.",
    intro:
      "We pick the orchestration that fits your volume and who will maintain it, from n8n to custom code in your cloud account.",
    groups: [
      { label: "Accounting", items: ["QuickBooks Online", "QuickBooks Online Accounting API", "OAuth 2.0"] },
      { label: "Intake", items: ["Microsoft Outlook", "Gmail", "Dropbox", "Google Drive", "SharePoint"] },
      { label: "AI and OCR", items: ["Anthropic Claude", "OpenAI GPT", "Amazon Textract"] },
      { label: "Orchestration", items: ["n8n", "Make", "AWS Step Functions", "Custom code"] },
      { label: "Operations", items: ["Run logs", "Alerts", "Version control"] },
    ],
  },
  bestFit: {
    heading: "QuickBooks automation is a good fit when…",
    intro: "If several of these describe your finance team, there is likely a strong first workflow.",
    items: [
      "Someone spends hours each week typing vendor invoices into QuickBooks.",
      "Invoices arrive by email from many vendors, each with its own layout.",
      "Duplicate or miscoded bills are found at month-end instead of at entry.",
      "Your bookkeeper is the bottleneck when invoice volume spikes.",
      "You need a record of where every bill came from and who approved it.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "Invoice automation from client projects.",
    intro:
      "A client automation that enters invoices into QuickBooks, and related invoice work on another accounting system. Clients stay anonymous.",
    items: [
      {
        href: "/case-studies#ai-invoice-intake-quickbooks",
        tag: "Workflow automation · QuickBooks",
        title: "AI invoice intake from email to QuickBooks",
        body: "New invoices in Outlook are classified and extracted by Claude, saved to Dropbox, and created as bills in QuickBooks, built on n8n.",
        metrics: ["About 10 to 15 hours saved per week"],
        cta: "See the project",
      },
      {
        href: "/ai-invoice-capture-odoo-case-study",
        tag: "Related invoice work · Odoo",
        title: "Offline-first AI invoice capture for Odoo",
        body: "Not a QuickBooks project. Field staff photograph supplier invoices, AI extracts the line items, validation catches misread totals, and documents sync to Odoo without duplicate vendor bills.",
        metrics: ["No duplicate vendor bills"],
      },
    ],
  },
  faq: {
    heading: "QuickBooks AI automation FAQs",
    intro: "Direct answers to what finance teams and bookkeepers ask before automating QuickBooks entry.",
    items: [
      {
        question: "Can AI enter bills into QuickBooks automatically?",
        answer:
          "Yes. The automation can create bills in QuickBooks Online through Intuit's Accounting API. We recommend posting automatically only when every check passes, such as totals adding up, a known vendor, and no existing bill with the same invoice number, and sending everything else to a person for review.",
      },
      {
        question: "Does this work with QuickBooks Desktop?",
        answer:
          "Most of our QuickBooks work targets QuickBooks Online, which has a cloud API. QuickBooks Desktop connects differently, so we assess it case by case before committing to a scope.",
      },
      {
        question: "How accurate is AI invoice extraction?",
        answer:
          "It depends on your documents. Clean digital PDFs are easier than phone photos or handwritten notes. Before launch we measure accuracy on a sample of your past invoices against what your bookkeeper entered, and the validation checks catch errors that extraction misses.",
      },
      {
        question: "How do you prevent duplicate bills?",
        answer:
          "Before creating a bill, the workflow checks QuickBooks for an existing bill from the same vendor with the same invoice number and amount. Possible duplicates go to review instead of being posted, and retries are designed so a failed run doesn't post the same invoice twice.",
      },
      {
        question: "What happens with vendors that aren't in QuickBooks yet?",
        answer:
          "By default they go to a person, who either matches them to an existing vendor or creates the new one. Creating vendors automatically is possible, but it tends to fill the vendor list with near-duplicates, so we only turn it on when you want it.",
      },
      {
        question: "Do we need n8n, Make, or custom code?",
        answer:
          "Any of them can work. The client build in our portfolio runs on n8n, which suits many small finance teams. For higher volume or stricter controls, we build the same workflow in code in your cloud account. We recommend the option that fits your volume, risk, and who will maintain it.",
      },
      {
        question: "Is our financial data secure?",
        answer:
          "Access is granted through Intuit's OAuth 2.0 consent flow and can be revoked. Tokens are stored on the server and never in a browser, documents stay in storage you control, and AI models are used under API terms that exclude training on your data. Every run is logged.",
      },
    ],
  },
  related: {
    heading: "Related services and guides",
    links: [
      { label: "AI workflow automation", href: "/ai-workflow-automation", description: "Back-office work automated with people in the loop." },
      { label: "n8n AI automation", href: "/n8n-ai-automation", description: "Workflow automation built on n8n." },
      { label: "Odoo AI automation", href: "/odoo-ai-automation", description: "AI document capture and automation for Odoo." },
      { label: "AI invoice capture for Odoo case study", href: "/ai-invoice-capture-odoo-case-study", description: "Offline-first invoice capture with idempotent sync." },
      { label: "GoHighLevel AI automation", href: "/gohighlevel-ai-automation", description: "AI SMS and voice agents for lead follow-up." },
      { label: "AI agent development", href: "/ai-agent-development", description: "Agents that take approved actions in your systems." },
      { label: "AI agents vs RPA", href: "/ai-agents-vs-rpa", description: "When to use each, and when to combine them." },
      { label: "AI development cost", href: "/ai-development-cost", description: "What drives the price of an AI project." },
    ],
  },
  cta: {
    heading: "Show us the invoices your team types into QuickBooks.",
    body: "Bring a handful of sample invoices and walk us through how they reach QuickBooks today. In a 30-minute call we will show which steps AI can handle, which checks protect your books, and what a pilot would measure.",
    label: "Book an AI strategy call",
  },
};

export default function QuickBooksAiAutomationPage() {
  return <ProServicePage data={data} />;
}
