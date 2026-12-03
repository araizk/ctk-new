import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/ai");

const data: ProServiceData = {
  path: "/ai",
  hero: {
    eyebrow: "AI automation and development company",
    title: "AI automation and development services that reach production.",
    highlight: "reach production",
    intro:
      "CodetoKloud designs and builds AI agents, LLM applications, and intelligent workflow automation, then runs them on secure cloud infrastructure with evaluations, guardrails, and monitoring. Fewer manual hours, faster responses, and AI your team can trust with real work.",
    primaryCta: { label: "Book an AI strategy call", href: "/contact" },
    secondaryCta: { label: "See AI use cases", href: "#svc-uses" },
  },
  console: {
    title: "example run · support-triage-agent",
    lines: [
      { kind: "cmd", text: 'agent.run("Triage new support tickets")' },
      { kind: "step", text: "retrieve: help center + order history", meta: "142 ms" },
      { kind: "step", text: "classify: intent, urgency, sentiment", meta: "llm" },
      { kind: "step", text: "draft: reply grounded in 3 cited sources", meta: "rag" },
      { kind: "warn", text: "policy: refund over $500 → human approval", meta: "guardrail" },
      { kind: "ok", text: "routine tickets resolved, edge cases escalated", meta: "done" },
      { kind: "info", text: "eval suite: regression cases passing", meta: "ci" },
    ],
    footerLeft: "bedrock · us-east-1 · traced",
    footerRight: "EXAMPLE TRACE",
  },
  answer: {
    question: "What are AI automation and development services?",
    answer:
      "AI automation and development services design, build, and operate software that uses large language models and machine learning to complete real business work, such as reading documents, answering questions from company knowledge, triaging requests, and taking approved actions in business systems. A production-ready engagement covers the use case, data, model selection, integrations, guardrails, evaluation, deployment, and monitoring.",
    detail:
      "CodetoKloud is an AI automation and software development company, and an AWS Advanced Tier Partner, based in Hyderabad, India. Because the same team also runs DevOps and cloud engineering, we deliver AI as an operated system on infrastructure you own, not as a fragile demo or a black-box subscription.",
    facts: [
      { label: "What we build", value: "AI agents, RAG assistants, workflow automation, and AI features inside software products" },
      { label: "Models", value: "OpenAI, Anthropic Claude, Amazon Bedrock, and open-weight models, chosen by evaluation" },
      { label: "Where it runs", value: "Your AWS account or existing stack, with your data under your control" },
      { label: "Best fit", value: "SaaS, healthcare, fintech, professional services, and operations-heavy teams" },
    ],
  },
  capabilities: {
    eyebrow: "AI services",
    heading: "Everything it takes to put AI to work, under one team.",
    intro:
      "Start with one workflow or a full AI roadmap. Every engagement covers the model, the data, the integrations, and the operating controls that keep AI reliable after launch.",
    items: [
      {
        icon: "bot",
        title: "AI agent development",
        body: "Agents that plan, call tools, and complete multi-step tasks across your CRM, ERP, ticketing, and internal APIs.",
        points: ["Tool and API integrations", "Human approval for sensitive actions", "An audit trail for every step"],
        href: "/ai-agent-development",
      },
      {
        icon: "chat",
        title: "Generative AI and LLM apps",
        body: "Knowledge assistants, copilots, and chat experiences grounded in your documents and data, with citations.",
        points: ["Retrieval-augmented generation", "Permission-aware search", "Source citations in every answer"],
        href: "/generative-ai-development",
      },
      {
        icon: "workflow",
        title: "AI workflow automation",
        body: "Remove manual reading, routing, and re-keying from document, email, and back-office workflows.",
        points: ["Document and invoice processing", "Email and ticket triage", "Exceptions routed to people"],
        href: "/ai-workflow-automation",
      },
      {
        icon: "sparkles",
        title: "AI features in your product",
        body: "Add summaries, smart search, recommendations, and copilots to your SaaS or web product without derailing the roadmap.",
        points: ["Product discovery and UX", "Multi-tenant data isolation", "Usage-based cost tracking"],
        href: "/saas-development",
      },
      {
        icon: "server",
        title: "LLMOps and AI infrastructure",
        body: "Evaluation pipelines, tracing, prompt and model versioning, and cost controls for AI already in production.",
        points: ["Automated evals in CI/CD", "Tracing and quality dashboards", "Budgets and model routing"],
        href: "/llmops",
      },
      {
        icon: "shield",
        title: "Secure and compliant AI",
        body: "AI designed for regulated environments, with access control, PII handling, logging, and human oversight.",
        points: ["Data kept in your cloud account where required", "PII redaction and retention rules", "SOC 2 and HIPAA-aware design"],
        href: "/security-and-compliance",
      },
    ],
  },
  useCases: {
    eyebrow: "AI use cases",
    heading: "Where AI automation pays back first.",
    intro:
      "The best first projects are frequent, rules-heavy tasks with clear inputs and a measurable result. These are the patterns we build most often.",
    items: [
      {
        icon: "receipt",
        tag: "Finance ops",
        title: "Invoice and document processing",
        body: "Extract fields from invoices, forms, and contracts, validate them against your records, and post clean data to your ERP. Exceptions go to a person with the context attached.",
      },
      {
        icon: "headset",
        tag: "Support",
        title: "Support triage and resolution",
        body: "Classify incoming tickets, draft replies grounded in your help center, resolve routine requests, and escalate the rest with a summary.",
      },
      {
        icon: "search",
        tag: "Knowledge",
        title: "Internal knowledge assistant",
        body: "Give employees cited answers from policies, SOPs, contracts, and wikis, respecting the same permissions they already have.",
      },
      {
        icon: "users",
        tag: "Sales",
        title: "Sales and CRM automation",
        body: "Research accounts, enrich leads, summarize calls, update the CRM, and draft follow-ups so sellers spend more time selling.",
      },
      {
        icon: "mic",
        tag: "Voice",
        title: "Voice and call intelligence",
        body: "Screen, transcribe, and summarize calls in real time. We have deployed a production call-verification service that flags suspected scam calls.",
      },
      {
        icon: "code",
        tag: "Engineering",
        title: "AI for software and DevOps teams",
        body: "Pull request review assistants, incident summaries, and AI-assisted infrastructure changes, with deterministic checks that keep production safe.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver AI",
    heading: "From idea to production AI in five deliberate steps.",
    intro:
      "We prove value on your real data before asking for a larger commitment, then harden what works and ship it like any other critical software.",
    steps: [
      {
        title: "AI opportunity assessment",
        body: "Map candidate workflows by volume, value, data readiness, and risk.",
        output: "a prioritized use-case shortlist",
      },
      {
        title: "Proof of value",
        body: "Build a thin end-to-end slice and test it against real samples from your business.",
        output: "a working prototype and baseline scores",
      },
      {
        title: "Evaluate and harden",
        body: "Add an evaluation suite, guardrails, security review, and a per-task cost model.",
        output: "go or no-go evidence",
      },
      {
        title: "Ship to production",
        body: "Integrate with your systems and release through CI/CD and infrastructure as code.",
        output: "a monitored production release",
      },
      {
        title: "Operate and improve",
        body: "Track quality, drift, and cost, then expand to the next workflow.",
        output: "a regular quality and cost report",
      },
    ],
  },
  comparison: {
    eyebrow: "Why CodetoKloud",
    heading: "Most AI projects stall after the demo. Ours are built to run.",
    intro:
      "A prototype proves an idea. Production AI needs the same engineering discipline as any system your business depends on, and that is where our DevOps and cloud background matters.",
    columns: ["Typical AI prototype", "CodetoKloud production AI"],
    rows: [
      {
        label: "Quality",
        them: "Judged by a handful of demo prompts",
        us: "Measured against an evaluation set built from your real cases and rerun on every change",
      },
      {
        label: "Data and security",
        them: "Data pasted into third-party tools",
        us: "Permission-aware retrieval, PII controls, and data kept in your cloud account where required",
      },
      {
        label: "Reliability",
        them: "Fails silently when inputs change",
        us: "Fallbacks, timeouts, retries, and clear human escalation paths",
      },
      {
        label: "Deployment",
        them: "A notebook or no-code flow on one person's account",
        us: "Versioned code, CI/CD, infrastructure as code, and staged releases",
      },
      {
        label: "Cost",
        them: "Unknown until the invoice arrives",
        us: "Per-task cost tracked, with budgets, caching, and model routing",
      },
      {
        label: "Ownership",
        them: "Locked into a vendor's platform",
        us: "You own the code, prompts, evaluations, and infrastructure",
      },
    ],
  },
  stack: {
    eyebrow: "AI technology stack",
    heading: "Model-agnostic, chosen by evaluation.",
    intro:
      "We pick models and tools for measured quality, latency, privacy, and cost on your use case, and design the system so you can switch models as the market moves.",
    groups: [
      { label: "Models", items: ["OpenAI GPT", "Anthropic Claude", "Amazon Bedrock", "Llama", "Mistral"] },
      { label: "Agents and orchestration", items: ["LangGraph", "LangChain", "LlamaIndex", "Model Context Protocol", "Pydantic"] },
      { label: "Data and retrieval", items: ["PostgreSQL + pgvector", "Amazon OpenSearch", "Pinecone", "Amazon S3", "Redis"] },
      { label: "Application and integration", items: ["Python", "FastAPI", "TypeScript", "Next.js", "Node.js", "REST and webhooks"] },
      { label: "Operations and quality", items: ["Langfuse", "OpenTelemetry", "CloudWatch", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
    ],
  },
  bestFit: {
    heading: "AI automation is a strong fit when…",
    intro:
      "If two or more of these sound familiar, there is likely a workflow worth automating this quarter.",
    items: [
      "Your team spends hours each week reading, routing, or re-keying the same kinds of documents or requests.",
      "Answers already exist in your documents, but people still ask colleagues or search manually.",
      "You want AI features in your SaaS product without pulling engineers off the core roadmap.",
      "A prototype impressed stakeholders but is not reliable, secure, or affordable enough for production.",
      "You work in a regulated industry and need AI with access controls, audit logs, and human oversight.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "AI systems we have built for clients.",
    intro:
      "Agents, document AI, and workflow automation from client projects, each with a written case study or project summary.",
    items: [
      {
        href: "/ai-leasing-renewal-agent-case-study",
        tag: "AI agent · Property management",
        title: "AI leasing renewal agent",
        body: "Finds leases entering a 100-day renewal window in AppFolio, drafts owner and tenant emails, and pushes approved pricing back once staff record each decision.",
        metrics: ["AppFolio integration", "Staff decide at every step"],
      },
      {
        href: "/ai-truss-drawing-extraction-case-study",
        tag: "Document AI · Manufacturing",
        title: "AI drawing extraction for truss estimating",
        body: "Reads quantity, pitch, span, plates, and members from engineering and shop drawings, cross-checks the two, and flags anything uncertain for a person.",
        metrics: ["5 design programs", "AWS Textract OCR fallback"],
      },
      {
        href: "/case-studies#ai-invoice-intake-quickbooks",
        tag: "Workflow automation · Finance",
        title: "AI invoice intake to QuickBooks",
        body: "New invoices in Outlook are classified and extracted by Claude, filed to Dropbox, and created as bills in QuickBooks.",
        metrics: ["10 to 15 hours saved per week"],
        cta: "See the project",
      },
    ],
  },
  testimonial: {
    quote:
      "The team delivered exceptional value by completing the project efficiently while staying within budget. Their responsiveness and ability to execute quickly made them a pleasure to work with.",
    name: "Ryan Meredith",
    title: "Managing Director, Bright Solutions AI",
  },
  faq: {
    heading: "AI automation and development FAQs",
    intro: "Straight answers to what buyers ask before starting an AI project.",
    items: [
      {
        question: "What AI services does CodetoKloud offer?",
        answer:
          "CodetoKloud builds AI agents, generative AI and retrieval-augmented generation (RAG) applications, AI workflow automation, and AI features inside SaaS and web products. We also provide LLMOps, which covers evaluation, monitoring, cost control, and secure cloud deployment for AI that is already in production.",
      },
      {
        question: "How long does it take to build an AI automation?",
        answer:
          "Scope drives the timeline. A narrow proof of value tested on real samples is designed to fit within a few weeks. A production rollout then depends on integrations, data access, security review, and evaluation results. We give a timeline after a short assessment rather than guessing up front.",
      },
      {
        question: "Which AI models do you use?",
        answer:
          "We are model-agnostic. We work with OpenAI, Anthropic Claude, Amazon Bedrock, and open-weight models such as Llama and Mistral, and choose by measured quality, latency, privacy, and cost on your use case. Systems are designed so the model can be changed later without a rebuild.",
      },
      {
        question: "Is our data safe, and will it be used to train models?",
        answer:
          "We design the data path before writing code. Options include running models through Amazon Bedrock inside your AWS account, using enterprise API terms that exclude training on your data, redacting personal information, and keeping retrieval indexes and logs in your environment. We document every external service that sees your data.",
      },
      {
        question: "How do you prevent hallucinations and wrong answers?",
        answer:
          "We ground answers in your approved sources with citations, constrain outputs with schemas and validation, add guardrails for sensitive actions, and route uncertain cases to people. Quality is measured with an evaluation set built from your real cases, and that suite runs before every release.",
      },
      {
        question: "How much does AI development cost?",
        answer:
          "Cost depends on the number of workflows, integrations, data preparation, evaluation depth, and compliance requirements, plus ongoing model usage. A focused assessment or proof of value is the lowest-risk way to start. Our AI development cost guide explains each cost driver in detail.",
      },
      {
        question: "Can you add AI to our existing software and tools?",
        answer:
          "Yes. Most of our AI work connects to systems clients already use, such as CRMs, ERPs, help desks, document stores, databases, and internal APIs. We can also add AI features directly to your SaaS or web application codebase.",
      },
    ],
  },
  related: {
    heading: "AI services and guides",
    links: [
      { label: "AI Agent Development", href: "/ai-agent-development", description: "Agents that take approved actions across your systems." },
      { label: "Generative AI and LLM Apps", href: "/generative-ai-development", description: "RAG assistants, copilots, and AI product features." },
      { label: "AI Workflow Automation", href: "/ai-workflow-automation", description: "Automate documents, triage, and back-office work." },
      { label: "LLMOps and AI Infrastructure", href: "/llmops", description: "Evals, tracing, guardrails, and cost control." },
      { label: "What is an AI agent?", href: "/what-is-an-ai-agent", description: "A plain-English definition with business examples." },
      { label: "RAG vs fine-tuning", href: "/rag-vs-fine-tuning", description: "Which approach fits your data and use case." },
      { label: "AI agents vs RPA", href: "/ai-agents-vs-rpa", description: "When to use each, and when to combine them." },
      { label: "AI development cost", href: "/ai-development-cost", description: "What drives the price of an AI project." },
    ],
  },
  cta: {
    heading: "Find the first workflow worth automating.",
    body: "Bring one process your team repeats every day. In a 30-minute call we will assess whether AI fits, what it would take to ship it safely, and what result to measure.",
    label: "Book an AI strategy call",
  },
};

export default function AiPage() {
  return <ProServicePage data={data} />;
}
