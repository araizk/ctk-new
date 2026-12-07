import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/ai-workflow-automation");

const data: ProServiceData = {
  path: "/ai-workflow-automation",
  hero: {
    eyebrow: "AI workflow automation services",
    title: "AI workflow automation for the work your team still does by hand.",
    highlight: "still does by hand",
    intro:
      "CodetoKloud automates the reading, routing, and re-keying behind invoices, intake forms, shared inboxes, and reports. AI handles the judgment step, deterministic code and your existing systems handle the rest, exceptions reach the right person with context, and every run is logged.",
    primaryCta: { label: "Book an AI strategy call", href: "/contact" },
    secondaryCta: { label: "See what we automate", href: "#svc-uses" },
  },
  console: {
    title: "example run · ap-invoice-intake",
    lines: [
      { kind: "cmd", text: 'workflow.run("Process new AP inbox messages")' },
      { kind: "step", text: "fetch: new emails and PDF attachments", meta: "m365" },
      { kind: "step", text: "extract: vendor, PO number, line items, totals", meta: "llm" },
      { kind: "step", text: "validate: totals, PO match, vendor record", meta: "code" },
      { kind: "warn", text: "mismatch: line total differs from PO → AP review", meta: "exception" },
      { kind: "ok", text: "matched invoices created as draft bills in ERP", meta: "done" },
      { kind: "info", text: "run logged: inputs, outputs, decisions, cost", meta: "audit" },
    ],
    footerLeft: "step functions · bedrock · logged",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What is AI workflow automation?",
    answer:
      "AI workflow automation is the use of large language models and machine learning inside a business process to handle the steps that need judgment, such as reading a document, classifying a request, or extracting fields, while deterministic code and existing systems handle routing, validation, and updates. Unlike rules-only automation, it works with unstructured inputs like emails, PDFs, and free-text forms, and it sends low-confidence cases to a person instead of guessing.",
    detail:
      "CodetoKloud is an AI automation, software development, and DevOps company based in Hyderabad, India, and an AWS Advanced Tier Services Partner. We build each automation as versioned code with tests, CI/CD, logging, and monitoring, deployed in your cloud account or existing stack, so it can be audited and changed safely after launch and you own every part of it.",
    facts: [
      { label: "What we automate", value: "Document processing, inbox and ticket triage, intake and onboarding, data entry, reconciliation, and reporting" },
      { label: "Systems we integrate with", value: "Microsoft 365, Google Workspace, Salesforce, HubSpot, NetSuite, QuickBooks, Zendesk, Slack, and internal databases and APIs" },
      { label: "Human in the loop", value: "Low-confidence and high-value cases routed to a reviewer with the source and reason attached" },
      { label: "Where it runs", value: "Your AWS account or existing stack, with code and run logs you own" },
    ],
  },
  capabilities: {
    eyebrow: "AI automation services",
    heading: "AI for the judgment step. Reliable code for everything else.",
    intro:
      "Every automation we build splits the work on purpose: models handle reading and classification, deterministic code handles validation, routing, and system updates, and people handle the exceptions. That split is what makes the result predictable enough to trust.",
    items: [
      {
        icon: "scan",
        title: "Intelligent document processing",
        body: "Extract structured data from invoices, receipts, forms, contracts, and scanned PDFs, then validate it against your records before anything is posted.",
        points: ["Layout-aware extraction and OCR", "Schema validation on every field", "Source page and value kept for review"],
      },
      {
        icon: "mail",
        title: "Inbox and request triage",
        body: "Read shared inboxes, web forms, and ticket queues, classify each request by intent and urgency, and route it to the right team with a summary.",
        points: ["Intent and priority classification", "Routing rules you control", "Drafted replies for review"],
      },
      {
        icon: "plug",
        title: "Integrations with your systems",
        body: "Connect the workflow to the tools your team already uses. We integrate with Microsoft 365, Google Workspace, Salesforce, HubSpot, NetSuite, QuickBooks, Zendesk, Slack, and internal databases and APIs.",
        points: ["API-first, with writes that are safe to retry", "Least-privilege service accounts", "Retries and dead-letter handling"],
        href: "/custom-software-development",
      },
      {
        icon: "users",
        title: "Human review and exceptions",
        body: "Low-confidence results, rule violations, and high-value transactions go to a person in the tool they already use, with the source document and the reason attached.",
        points: ["Confidence thresholds per field or step", "Approve, edit, or reject in one place", "Reviewer decisions added to the evaluation set"],
      },
      {
        icon: "bot",
        title: "Agent steps where they earn it",
        body: "When a workflow needs research or multi-step decisions, we add an AI agent with a narrow set of tools and approval gates, rather than handing it the whole process.",
        points: ["Scoped tools and permissions", "Step limits and timeouts", "Approval before external actions"],
        href: "/ai-agent-development",
      },
      {
        icon: "activity",
        title: "Logging, monitoring, and cost",
        body: "Every run records inputs, outputs, model calls, decisions, and cost, so you can audit any result, catch quality drift early, and see what each item costs to process.",
        points: ["Run history and audit trail", "Quality and exception-rate dashboards", "Per-run cost and budget alerts"],
        href: "/llmops",
      },
    ],
  },
  useCases: {
    eyebrow: "Automation use cases",
    heading: "Back-office workflows we automate most often.",
    intro:
      "Strong candidates are high-volume, repetitive tasks where someone reads something, makes a routine decision, and types the result into another system.",
    items: [
      {
        icon: "receipt",
        tag: "Finance ops",
        title: "Invoice and accounts payable processing",
        body: "Capture invoices from email or a vendor portal, extract header and line items, match them to purchase orders and vendor records, and create draft bills in NetSuite or QuickBooks. Mismatches go to AP with the difference highlighted.",
      },
      {
        icon: "users",
        tag: "Onboarding",
        title: "Intake forms and customer onboarding",
        body: "Read applications, intake forms, and supporting documents, check them for missing or conflicting details, create records in Salesforce or HubSpot, and request anything missing from the customer.",
      },
      {
        icon: "mail",
        tag: "Operations",
        title: "Shared inbox triage",
        body: "Classify messages in shared mailboxes by request type and urgency, pull out order numbers and account IDs, route each one to the right queue in Zendesk or Slack, and draft a first reply.",
      },
      {
        icon: "file",
        tag: "Legal and procurement",
        title: "Contract and document review",
        body: "Extract parties, dates, renewal terms, and key clauses, compare them with your standard positions, and flag deviations for a reviewer instead of making the call.",
      },
      {
        icon: "chart",
        tag: "Reporting",
        title: "Report generation",
        body: "Pull data from databases and business systems, calculate the figures with code, and have AI draft the written summary. Numbers come from queries, and the model only writes the words around them.",
      },
      {
        icon: "repeat",
        tag: "Data ops",
        title: "Data entry and reconciliation",
        body: "Match records across bank statements, ERP exports, and spreadsheets, resolve formatting differences and near-duplicates, and send only the true mismatches to a person.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver automation",
    heading: "From one manual workflow to a monitored automation.",
    intro:
      "We start by learning how the work happens today, prove the AI steps on your real documents, and only then wire the automation into production systems.",
    steps: [
      {
        title: "Workflow mapping",
        body: "Document each step, input, decision, system, and exception in the current process, along with its volume.",
        output: "an automation map and scope",
      },
      {
        title: "Proof of value",
        body: "Run the AI steps on a sample of your real documents or requests and compare the results with your team's decisions.",
        output: "baseline quality and cost per item",
      },
      {
        title: "Build and integrate",
        body: "Add validation, integrations, the review queue, and logging, with all code in your repository.",
        output: "an end-to-end workflow in staging",
      },
      {
        title: "Supervised launch",
        body: "Run alongside your team with every result reviewed, then reduce review as the quality evidence supports it.",
        output: "a production release with review thresholds",
      },
      {
        title: "Operate and extend",
        body: "Monitor quality, exceptions, and cost, retune thresholds, and move on to the next workflow.",
        output: "a regular quality and cost report",
      },
    ],
  },
  comparison: {
    eyebrow: "Rules vs AI",
    heading: "Rules move data. AI workflow automation can also read it.",
    intro:
      "Rules-only tools are excellent when inputs are structured and predictable. They struggle when the input is a PDF, an email, or a form someone filled in their own way. Many of the workflows we build use both.",
    columns: ["Rules-only automation (RPA, Zapier)", "AI workflow automation"],
    rows: [
      {
        label: "Inputs",
        them: "Structured fields and fixed formats",
        us: "Emails, PDFs, scans, and free-text forms, plus structured data",
      },
      {
        label: "Decisions",
        them: "If-then rules written in advance",
        us: "Model judgment for classification and extraction, inside rules you set",
      },
      {
        label: "Format changes",
        them: "Breaks when a vendor changes a template or a screen moves",
        us: "Handles layout variation, with validation that catches what it misses",
      },
      {
        label: "Exceptions",
        them: "The run fails or stops, sometimes silently",
        us: "Routed to a person with the source, extracted values, and reason attached",
      },
      {
        label: "Audit trail",
        them: "A log of which steps ran",
        us: "Inputs, outputs, model calls, confidence, reviewer actions, and cost for every run",
      },
      {
        label: "Ownership",
        them: "Flows live inside a vendor platform account",
        us: "Code, prompts, and evaluation sets in your repository, deployed to your cloud",
      },
    ],
  },
  stack: {
    eyebrow: "Automation stack",
    heading: "The right tool for the volume, risk, and complexity.",
    intro:
      "A no-code platform is sometimes the right answer, and we will say so. When volume, security, or complexity demands more, we build in code you own, and the AI steps use whichever model performs best on your documents.",
    groups: [
      { label: "Systems we integrate with", items: ["Microsoft 365", "Google Workspace", "Salesforce", "HubSpot", "NetSuite", "QuickBooks", "Zendesk", "Slack", "Internal databases and APIs"] },
      { label: "Models and document AI", items: ["Amazon Bedrock", "Anthropic Claude", "OpenAI GPT", "Amazon Textract", "Open-weight models"] },
      { label: "Orchestration", items: ["AWS Step Functions", "Amazon EventBridge", "Amazon SQS", "AWS Lambda", "LangGraph"] },
      { label: "Low-code, when it fits", items: ["n8n", "Make", "Zapier"] },
      { label: "Application and data", items: ["Python", "TypeScript", "FastAPI", "Pydantic", "PostgreSQL", "Amazon S3"] },
      { label: "Operations", items: ["Langfuse", "OpenTelemetry", "CloudWatch", "Terraform", "GitHub Actions", "Docker"] },
    ],
  },
  bestFit: {
    heading: "A workflow is ready to automate when…",
    intro:
      "If several of these describe a process on your team, it is likely a good first candidate.",
    items: [
      "People spend hours each week reading documents or emails and typing what they find into another system.",
      "The work follows a known process, but inputs arrive in many formats from many senders.",
      "Existing rules-based automations keep breaking on edge cases or template changes.",
      "Backlogs build at month-end, during onboarding peaks, or whenever a key person is out.",
      "You need an audit trail showing what was decided, by a person or by the system, and why.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "Automations that took manual work off the team.",
    intro:
      "Document and back-office automation from client projects, with a person reviewing anything uncertain.",
    items: [
      {
        href: "/case-studies#ai-invoice-intake-quickbooks",
        tag: "Workflow automation · Finance",
        title: "AI invoice intake to QuickBooks",
        body: "New invoices in Outlook are classified and extracted by Claude, filed to Dropbox, and created as bills in QuickBooks.",
        metrics: ["10 to 15 hours saved per week"],
        cta: "See the project",
      },
      {
        href: "/ai-truss-drawing-extraction-case-study",
        tag: "Document AI · Manufacturing",
        title: "AI drawing extraction for truss estimating",
        body: "Reads quantity, pitch, span, plates, and members from engineering and shop drawings, cross-checks the two, and flags anything uncertain for a person.",
        metrics: ["5 design programs", "AWS Textract OCR fallback"],
      },
      {
        href: "/ai-invoice-capture-odoo-case-study",
        tag: "Mobile · Document AI",
        title: "Offline-first AI invoice capture for Odoo",
        body: "Field staff photograph supplier invoices, AI extracts the line items, validation catches misread totals, and documents sync to Odoo without duplicate bills.",
        metrics: ["Works offline", "No duplicate vendor bills"],
      },
    ],
  },
  testimonial: {
    quote:
      "CodetoKloud paid close attention to every detail and consistently delivered high-quality work. Their thorough approach and commitment to excellence were evident throughout the project.",
    name: "Daniel Pegues",
    title: "Owner, Vertical Square, LLC",
  },
  faq: {
    heading: "AI workflow automation FAQs",
    intro: "Direct answers to what operations and finance leaders ask before automating a process.",
    items: [
      {
        question: "What is the difference between AI workflow automation and RPA?",
        answer:
          "RPA and tools like Zapier follow fixed rules on structured inputs, so they work well for predictable, repetitive steps. AI workflow automation adds models that can read unstructured inputs such as emails, PDFs, and scanned forms, and make routine judgment calls like classification and extraction. In practice the two are often combined: AI handles the reading and deciding, and rules handle the predictable system updates.",
      },
      {
        question: "Should we use n8n, Make, or Zapier instead of custom code?",
        answer:
          "Sometimes, yes. For low-volume workflows with standard connectors and no sensitive data, a no-code platform such as n8n, Make, or Zapier is often the fastest and least expensive option, and we will tell you so. Custom code fits better when volume is high, data is sensitive or regulated, the logic is complex, or you need testing, version control, and deployment in your own cloud account.",
      },
      {
        question: "What is intelligent document processing?",
        answer:
          "Intelligent document processing (IDP) is the automated extraction of structured data from documents such as invoices, receipts, forms, and contracts, using OCR, layout analysis, and AI models. A production IDP pipeline also validates the extracted values against business rules and existing records, routes low-confidence fields to a reviewer, and posts clean data to systems such as an ERP or CRM.",
      },
      {
        question: "Which business processes should we automate with AI first?",
        answer:
          "Start with high-volume, repetitive work where someone reads an input, makes a routine decision, and enters the result in another system. Invoice processing, inbox triage, intake forms, data entry, and reconciliation are common first projects. Good candidates also have a clear way to check the result, so quality can be measured against your team's decisions before the automation goes live.",
      },
      {
        question: "How does AI automation handle errors and exceptions?",
        answer:
          "Every AI output passes through validation, such as schema checks, totals that must add up, and lookups against your records. Results below a confidence threshold, or that break a business rule, go to a person in the tool they already use, with the source document, extracted values, and reason attached. Reviewer decisions are logged and added to the evaluation set used to test future changes.",
      },
      {
        question: "Which systems can AI automations integrate with?",
        answer:
          "We integrate with the systems clients already run, including Microsoft 365, Google Workspace, Salesforce, HubSpot, NetSuite, QuickBooks, Zendesk, and Slack, as well as internal databases and APIs. Where a system has no usable API, we can work with exports, shared folders, or email. Integrations use least-privilege credentials, and writes are designed to be safe to retry.",
      },
      {
        question: "How long does it take to automate a workflow with AI?",
        answer:
          "It depends on the number of steps and integrations and how much review the process needs. A proof of value on your real documents is designed to fit within a few weeks. Production rollout then depends on system access, security review, and how quickly results meet the agreed quality bar during supervised operation. We estimate after mapping the workflow, not before.",
      },
      {
        question: "Is our data secure, and who owns the automation?",
        answer:
          "We design the data path first. Automations can run in your AWS account using Amazon Bedrock, or use enterprise API terms that exclude training on your data, with personal information redacted where required. Run logs stay in your environment. You own the code, prompts, evaluation sets, and infrastructure definitions, so you are not locked into us or into a platform.",
      },
    ],
  },
  related: {
    heading: "Related services and guides",
    links: [
      { label: "AI Automation and Development", href: "/ai", description: "The full range of AI services, from agents to LLMOps." },
      { label: "AI Agent Development", href: "/ai-agent-development", description: "Agents that take approved actions across your systems." },
      { label: "LLMOps and AI Infrastructure", href: "/llmops", description: "Evals, tracing, guardrails, and cost control." },
      { label: "Custom Software Development", href: "/custom-software-development", description: "Internal tools, APIs, and system integrations." },
      { label: "AI agents vs RPA", href: "/ai-agents-vs-rpa", description: "When to use each, and when to combine them." },
      { label: "What is an AI agent?", href: "/what-is-an-ai-agent", description: "A plain-English definition with business examples." },
      { label: "AI development cost", href: "/ai-development-cost", description: "What drives the price of an AI project." },
      { label: "Engagement models", href: "/engagement-models", description: "Ways to work with us, from assessment to ongoing support." },
      { label: "QuickBooks AI automation", href: "/quickbooks-ai-automation", description: "Invoices from email to bills in QuickBooks Online." },
      { label: "Odoo AI automation", href: "/odoo-ai-automation", description: "AI document capture and duplicate-safe Odoo sync." },
      { label: "n8n automation", href: "/n8n-ai-automation", description: "n8n workflows and AI agents built for production." },
      { label: "AppFolio AI automation", href: "/appfolio-ai-automation", description: "Renewals, owner emails, and AppFolio sync." },
    ],
  },
  cta: {
    heading: "Bring us the process your team re-keys every week.",
    body: "Walk us through one manual workflow, from where the work arrives to where it ends up. In a 30-minute call we will show which steps AI should handle, which should stay as rules or with people, and how to measure the result.",
    label: "Book an AI strategy call",
  },
};

export default function AiWorkflowAutomationPage() {
  return <ProServicePage data={data} />;
}
