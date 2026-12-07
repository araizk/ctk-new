import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/n8n-ai-automation");

const data: ProServiceData = {
  path: "/n8n-ai-automation",
  hero: {
    eyebrow: "n8n automation and AI workflow development",
    title: "n8n automation and AI workflows, built to run in production.",
    highlight: "n8n automation",
    intro:
      "CodetoKloud builds n8n workflows and AI agent automations for teams that want n8n's speed with production habits: hosting in your own cloud when needed, error workflows and retries, monitoring, credentials kept out of workflow nodes, and a clear line for when logic belongs in code instead.",
    primaryCta: { label: "Book an AI strategy call", href: "/contact" },
    secondaryCta: { label: "See n8n projects", href: "#svc-proof" },
  },
  console: {
    title: "example run · n8n invoice-intake",
    lines: [
      { kind: "cmd", text: 'trigger: new email in "AP inbox"' },
      { kind: "step", text: "classify attachment: invoice", meta: "claude" },
      { kind: "step", text: "extract: vendor, invoice number, date, total", meta: "claude" },
      { kind: "step", text: "save source PDF to document storage", meta: "node" },
      { kind: "warn", text: "vendor not found → sent to review queue", meta: "exception" },
      { kind: "ok", text: "bill created in the accounting system", meta: "done" },
      { kind: "info", text: "failures go to the error workflow and alert an owner", meta: "monitor" },
    ],
    footerLeft: "self-hosted n8n · queue mode",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What does an n8n automation developer do?",
    answer:
      "An n8n automation developer designs, builds, and runs workflows in n8n, a workflow automation platform that can be used as a cloud service or self-hosted, to connect business apps, APIs, and AI models. CodetoKloud builds n8n workflows and AI agent automations with error workflows, retries, human approval steps, and monitoring, hosts n8n in the client's own cloud when needed, and moves logic into tested code when a workflow outgrows the visual editor.",
    detail:
      "CodetoKloud is an AI automation, software development, and DevOps company based in Hyderabad, India, and an AWS Advanced Tier Services Partner. We have built n8n automations for client projects, including an AI invoice intake workflow that removed about 10 to 15 hours of manual data entry per week.",
    facts: [
      { label: "What we build", value: "n8n workflows, AI agent automations, custom integrations, and self-hosted n8n platforms" },
      { label: "AI in n8n", value: "AI Agent nodes with tools, Claude and other models, vector search, and human review before sensitive tool calls" },
      { label: "Where it runs", value: "n8n Cloud, or self-hosted n8n in your AWS account with PostgreSQL, backups, and queue mode when volume grows" },
      { label: "Production habits", value: "Error workflows, retries, alerts, metrics, and workflow versions kept in Git" },
    ],
  },
  capabilities: {
    eyebrow: "n8n services",
    heading: "n8n for orchestration. Production discipline around it.",
    intro:
      "n8n makes it fast to connect systems and add AI steps. What decides whether a workflow survives its first busy month is everything around it: hosting, credentials, failure handling, monitoring, and knowing when part of the job should move into code.",
    items: [
      {
        icon: "workflow",
        title: "n8n workflow development",
        body: "Workflows that connect your email, CRM, accounting, storage, and internal APIs, with clear naming, sub-workflows for shared steps, and test data for every path.",
        points: ["Triggers, webhooks, and schedules", "Sub-workflows for reused logic", "Documented inputs and outputs"],
      },
      {
        icon: "bot",
        title: "AI agents and AI steps in n8n",
        body: "n8n's AI Agent node connects a chat model to a narrow set of tools, or a single AI step handles classification or extraction. Tool calls that change data or contact customers can require human approval in Slack, Microsoft Teams, or email before they run.",
        points: ["Claude, OpenAI, or Bedrock models", "Vector search for grounded answers", "Human review on sensitive tool calls"],
        href: "/ai-agent-development",
      },
      {
        icon: "server",
        title: "Self-hosted n8n in your cloud",
        body: "n8n running in your own AWS account with PostgreSQL, a managed encryption key, private networking, and backups. When volume grows, queue mode adds Redis and worker instances, with binary data stored in Amazon S3.",
        points: ["Docker on Amazon ECS, EKS, or EC2", "Queue mode with Redis and workers", "Upgrades tested before production"],
        href: "/devops",
      },
      {
        icon: "shield",
        title: "Error handling and safe reruns",
        body: "Retries on flaky API calls, error workflows that catch failures and alert the right person, and idempotent writes so a rerun does not create duplicate records in the target system.",
        points: ["Retry on fail for transient errors", "Error Trigger workflows with alerts", "Bad inputs sent to a review queue"],
      },
      {
        icon: "activity",
        title: "Monitoring and operations",
        body: "Execution history, alerts on failure rates and backlogs, and Prometheus metrics from self-hosted instances, so problems show up before someone notices missing data.",
        points: ["Prometheus metrics and Grafana dashboards", "Failure and backlog alerts", "Backup and upgrade routine"],
        href: "/llmops",
      },
      {
        icon: "code",
        title: "Code where n8n stops fitting",
        body: "When a workflow carries heavy logic, high volume, or strict testing needs, we move that part into a tested service or API that n8n calls, and keep n8n for orchestration.",
        points: ["Code node for small transforms", "Tested services for core logic", "n8n stays the orchestrator"],
        href: "/custom-software-development",
      },
    ],
  },
  useCases: {
    eyebrow: "n8n use cases",
    heading: "Workflows we build in n8n.",
    intro:
      "n8n fits best where the work is mostly moving data between systems, with a few steps that need AI to read, classify, or draft.",
    items: [
      {
        icon: "receipt",
        tag: "Finance operations",
        title: "Invoice intake from email to accounting",
        body: "Watch an inbox, have AI classify invoices and extract the vendor and totals, file the document, and create the bill in your accounting system. We built this with n8n, Claude, Outlook, Dropbox, and QuickBooks.",
      },
      {
        icon: "file",
        tag: "Sales",
        title: "Proposals from call transcripts",
        body: "After a sales call, pull the transcript, search it through a vector store, match the client's goals to your packages, and have AI draft a proposal from your own templates.",
      },
      {
        icon: "users",
        tag: "Lead handling",
        title: "Lead routing and follow-up",
        body: "Score new leads from forms and ad platforms, assign an owner, create the CRM record, and schedule follow-ups, with a person taking over when the lead replies.",
      },
      {
        icon: "mail",
        tag: "Operations",
        title: "Shared inbox triage",
        body: "Classify incoming messages by request type and urgency, pull out order or account numbers, route each one to the right queue, and draft a first reply for review.",
      },
      {
        icon: "chart",
        tag: "Reporting",
        title: "Scheduled reports with AI summaries",
        body: "Collect figures from your systems on a schedule, calculate them in code, and have AI write the summary. The numbers come from queries, not from the model.",
      },
      {
        icon: "repeat",
        tag: "Data sync",
        title: "Keeping systems in sync",
        body: "Sync customers, orders, and records between apps on a schedule or by webhook, with field mapping, duplicate checks, and a log of every change.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver",
    heading: "From a manual process to a monitored n8n workflow.",
    intro:
      "We prototype in n8n quickly on your real data, then harden what works before it runs unattended.",
    steps: [
      {
        title: "Workflow mapping",
        body: "Document the trigger, each step, the systems involved, the exceptions, and the volume, and decide which parts need AI.",
        output: "a workflow map and scope",
      },
      {
        title: "Prototype on real data",
        body: "Build the workflow in n8n and run it on a sample of real emails, documents, or records, comparing the results with your team's work.",
        output: "a working prototype with measured results",
      },
      {
        title: "Harden",
        body: "Add retries, error workflows, idempotent writes, scoped credentials, and review steps, and move heavy logic into tested code where it belongs.",
        output: "a workflow ready to run unattended",
      },
      {
        title: "Deploy and monitor",
        body: "Run on n8n Cloud or self-hosted n8n in your account, with alerts, metrics, backups, and workflow versions in Git.",
        output: "a production workflow with monitoring",
      },
      {
        title: "Operate and hand over",
        body: "Watch failures and exceptions, tune prompts and thresholds, and give your team documentation and a runbook so they can make changes safely.",
        output: "a runbook and regular reports",
      },
    ],
  },
  comparison: {
    eyebrow: "Production n8n",
    heading: "The difference between a quick n8n flow and one you can rely on.",
    intro:
      "A quick n8n setup is often the right way to prove an idea. These are the things we add before a workflow handles real money, customers, or records unattended.",
    columns: ["A quick n8n setup", "n8n built for production"],
    rows: [
      {
        label: "Hosting",
        them: "A single instance set up once and rarely updated",
        us: "n8n Cloud, or self-hosted in your AWS account with PostgreSQL, backups, and queue mode when volume grows",
      },
      {
        label: "Failures",
        them: "Found when someone notices missing data",
        us: "Retries on transient errors, error workflows that alert an owner, and safe reruns",
      },
      {
        label: "Credentials",
        them: "Personal API keys added by whoever built the flow",
        us: "Scoped service accounts, encrypted credentials, and an external secrets store where your n8n plan supports it",
      },
      {
        label: "AI steps",
        them: "A prompt in a node with no checks on the output",
        us: "Structured outputs, validation in code, and human review before sensitive tool calls",
      },
      {
        label: "Changes",
        them: "Edits made directly in the live workflow",
        us: "Changes tested on sample data first, with workflow versions kept in Git",
      },
      {
        label: "Complex logic",
        them: "Long chains of nodes and expressions that are hard to test",
        us: "Core logic in a tested service, with n8n handling the orchestration",
      },
    ],
  },
  stack: {
    eyebrow: "n8n stack",
    heading: "n8n at the center, with the right pieces around it.",
    intro:
      "We use n8n's built-in nodes where they fit and add code, models, and infrastructure where the workflow needs them.",
    groups: [
      { label: "n8n", items: ["n8n Cloud", "Self-hosted n8n", "AI Agent node", "Code node (JavaScript and Python)", "Error Trigger workflows", "Queue mode"] },
      { label: "Models and AI", items: ["Anthropic Claude", "OpenAI GPT", "Amazon Bedrock", "Pinecone"] },
      { label: "Apps we have connected", items: ["Microsoft Outlook", "Dropbox", "QuickBooks", "Airtable", "Google Docs", "Read AI", "Make"] },
      { label: "Hosting and operations", items: ["Docker", "Amazon ECS or EKS", "PostgreSQL", "Redis", "Amazon S3", "Prometheus", "Grafana", "Terraform"] },
      { label: "Code we add when needed", items: ["TypeScript", "Python", "AWS Lambda", "FastAPI"] },
    ],
  },
  bestFit: {
    heading: "We are a good fit when…",
    intro: "If several of these describe your situation, it is worth a conversation.",
    items: [
      "You use n8n, or plan to, and want workflows that someone else can maintain.",
      "Workflows fail quietly and someone finds out days later from missing data.",
      "You want AI steps such as classification, extraction, or drafting inside existing automations.",
      "Data rules or security reviews mean n8n should run in your own cloud account.",
      "A workflow has grown so large that every change feels risky.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "n8n automations from client projects.",
    intro:
      "Two client workflows built with n8n, one of them added to the client's existing Make setup instead of replacing it.",
    items: [
      {
        href: "/case-studies#ai-invoice-intake-quickbooks",
        tag: "n8n · Finance operations",
        title: "AI invoice intake from email to QuickBooks",
        body: "An n8n workflow watches an Outlook inbox, uses Claude to classify invoices and extract details such as the vendor, saves the document to Dropbox, and creates the bill in QuickBooks.",
        metrics: ["About 10 to 15 hours of data entry removed weekly"],
        cta: "See the project",
      },
      {
        href: "/case-studies#ai-sales-proposals",
        tag: "n8n and Make · Sales",
        title: "Personalized sales proposals from call transcripts",
        body: "One button after a sales call pulls the transcript, searches it through a Pinecone vector store, matches the client's goals to packages in Airtable, and has Claude write a tailored proposal.",
        metrics: ["14 to 15 Google Docs templates", "Added to an existing Make setup"],
        cta: "See the project",
      },
    ],
  },
  faq: {
    heading: "n8n automation FAQs",
    intro: "Direct answers to what teams ask before hiring someone to build or fix n8n workflows.",
    items: [
      {
        question: "Should we use n8n or custom code for our automation?",
        answer:
          "Often both. n8n fits workflows that mostly move data between systems with standard connectors and a few AI steps, and it is fast to change. Custom code fits better when volume is high, the logic is complex, the data is sensitive, or you need thorough automated tests. A common pattern is n8n for orchestration, calling a tested service for the core logic.",
      },
      {
        question: "Can you self-host n8n in our AWS account?",
        answer:
          "Yes. We run n8n in Docker on Amazon ECS, EKS, or EC2 with PostgreSQL, keep the encryption key in a secrets manager, and set up private networking, backups, and monitoring. For higher volume we enable queue mode with Redis and worker instances, with binary data stored in Amazon S3. Self-hosting is covered by n8n's Sustainable Use License, and some features need an n8n Enterprise license, so we review the terms for your use.",
      },
      {
        question: "Can n8n run AI agents?",
        answer:
          "Yes. n8n's AI Agent node connects a chat model to tools and lets the model decide which tool to call. We keep each agent's tools narrow, validate its outputs in code, and add human review steps before tool calls that change records or contact customers. n8n can send those approval requests through Slack, Microsoft Teams, Gmail, and other channels.",
      },
      {
        question: "How do you handle errors in n8n workflows?",
        answer:
          "We turn on retries for nodes that call flaky APIs, attach an error workflow that alerts an owner with a link to the failed execution, and make writes idempotent so a rerun does not create duplicates. Inputs the workflow cannot process go to a review queue instead of failing silently, and failure rates are monitored.",
      },
      {
        question: "Can you fix or take over our existing n8n workflows?",
        answer:
          "Yes. We start with a review of your workflows and instance: credentials, failure history, duplicated logic, missing error handling, and hosting. You get a prioritized list of fixes, and we work through them in order, so the most likely failures are addressed first.",
      },
      {
        question: "Should we use n8n Cloud or self-host it?",
        answer:
          "n8n Cloud means n8n operates the platform for you, which is the least work. Self-hosting keeps data and credentials in your environment and gives you control over networking, upgrades, and metrics, but someone has to operate it. We help you choose based on your data rules, volume, and team, and we can run the self-hosted option for you.",
      },
      {
        question: "Do you also work with Make or Zapier?",
        answer:
          "Yes. If you already run automations in Make or Zapier, we can extend them instead of rebuilding everything in n8n. In one client project we added an AI proposal workflow to the client's existing Make setup. We recommend moving platforms only when there is a clear reason, such as cost at your volume, hosting requirements, or features you need.",
      },
    ],
  },
  related: {
    heading: "Related services and integrations",
    links: [
      { label: "AI Workflow Automation", href: "/ai-workflow-automation", description: "Document processing, triage, and back-office automation." },
      { label: "QuickBooks AI Automation", href: "/quickbooks-ai-automation", description: "AI invoice intake and bookkeeping automation for QuickBooks." },
      { label: "GoHighLevel AI Automation", href: "/gohighlevel-ai-automation", description: "AI lead follow-up and booking inside GoHighLevel." },
      { label: "Odoo AI Automation", href: "/odoo-ai-automation", description: "AI document capture and integrations for Odoo." },
      { label: "AI Agent Development", href: "/ai-agent-development", description: "Agents that take approved actions across your systems." },
      { label: "LLMOps and AI Infrastructure", href: "/llmops", description: "Evals, tracing, guardrails, and cost control." },
      { label: "DevOps and CI/CD", href: "/devops", description: "Hosting, pipelines, and infrastructure as code." },
      { label: "AI agents vs RPA", href: "/ai-agents-vs-rpa", description: "When to use each, and when to combine them." },
    ],
  },
  cta: {
    heading: "Show us the workflow you want in n8n.",
    body: "Walk us through one process, or share an existing n8n workflow. In a 30-minute call we will show what belongs in n8n, what belongs in code, and how to run it reliably in production.",
    label: "Book an AI strategy call",
  },
};

export default function N8nAiAutomationPage() {
  return <ProServicePage data={data} />;
}
