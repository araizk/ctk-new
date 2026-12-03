import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/ai-agent-development");

const data: ProServiceData = {
  path: "/ai-agent-development",
  hero: {
    eyebrow: "AI agent development company",
    title: "AI agent development that takes your agents from demo to production.",
    highlight: "from demo to production",
    intro:
      "CodetoKloud builds custom AI agents that plan, call your tools and APIs, and take approved actions in your CRM, ERP, help desk, and internal systems. Every agent ships with scoped permissions, human approval for sensitive steps, an audit trail, and evaluations, then runs on infrastructure you own with CI/CD, tracing, and cost controls.",
    primaryCta: { label: "Book an AI strategy call", href: "/contact" },
    secondaryCta: { label: "See agent use cases", href: "#svc-uses" },
  },
  console: {
    title: "example trace · invoice-exception-agent",
    lines: [
      { kind: "cmd", text: 'agent.run("Resolve invoice exceptions in AP queue")' },
      { kind: "step", text: "plan: match, investigate, propose fix", meta: "planner" },
      { kind: "step", text: "tool: erp.get_purchase_order (read-only)", meta: "mcp" },
      { kind: "step", text: "tool: email.search_vendor_thread", meta: "mcp" },
      { kind: "step", text: "compare: invoice lines vs PO and receipt", meta: "llm" },
      { kind: "warn", text: "action: update payment terms → approval requested", meta: "human-in-loop" },
      { kind: "ok", text: "approved by AP lead, ERP record updated", meta: "audited" },
      { kind: "info", text: "trace stored, scenario evals passing", meta: "ci" },
    ],
    footerLeft: "scoped tools · approvals on · traced",
    footerRight: "EXAMPLE TRACE",
  },
  answer: {
    question: "What is AI agent development?",
    answer:
      "AI agent development is the work of designing, building, and operating software agents that use a large language model to plan steps, call tools and APIs, and complete multi-step tasks toward a goal, such as resolving a support ticket or reconciling an invoice. Unlike a chatbot that only answers, an AI agent takes actions in business systems, so production agent development also covers permissions, human approvals, audit logging, evaluation, and monitoring.",
    detail:
      "CodetoKloud is an AI automation, software development, and DevOps company and an AWS Advanced Tier Partner based in Hyderabad, India. Many agent vendors stop at the demo. Our team also runs CI/CD, cloud infrastructure, and observability, so your agents ship with evaluations, tracing, and cost controls on infrastructure you own, and you keep the code.",
    facts: [
      { label: "What agents do", value: "Plan multi-step tasks, call tools and APIs, and take approved actions in your systems" },
      { label: "Systems we connect", value: "CRM, ERP, help desk, email, databases, and internal APIs, including through Model Context Protocol" },
      { label: "Controls", value: "Scoped permissions, human approval steps, audit trails, and evaluation suites" },
      { label: "Models", value: "OpenAI, Anthropic Claude, Amazon Bedrock, and open-weight models such as Llama and Mistral" },
    ],
  },
  capabilities: {
    eyebrow: "Agent development services",
    heading: "Custom AI agents with the controls production requires.",
    intro:
      "We design each agent around one clear job, connect it to the systems it needs, and build in the permissions, approvals, and evaluation that let your team trust it with real work.",
    items: [
      {
        icon: "bot",
        title: "Custom AI agents for business",
        body: "Agents designed around a specific workflow, with a clear goal, defined inputs, stopping conditions, and a handoff to people when the case falls outside the rules.",
        points: ["Task and goal design with your team", "Structured outputs validated by schema", "Escalation when the agent is unsure"],
        href: "/what-is-an-ai-agent",
      },
      {
        icon: "plug",
        title: "Tool, API, and MCP integrations",
        body: "Connect agents to your CRM, ERP, help desk, email, databases, and internal APIs through typed tool definitions or Model Context Protocol servers.",
        points: ["Model Context Protocol servers and clients", "Typed tools with input validation", "Read and write access scoped per tool"],
        href: "/custom-software-development",
      },
      {
        icon: "users",
        title: "Human-in-the-loop approvals",
        body: "Agents propose sensitive actions and wait for a person to approve, edit, or reject them in Slack, email, or the tools your team already uses.",
        points: ["Approval rules and thresholds you define", "Reviewers see the evidence the agent used", "Every decision written to the audit trail"],
      },
      {
        icon: "network",
        title: "Single-agent and multi-agent design",
        body: "Most workflows need one well-scoped agent. When distinct steps need different tools, permissions, or models, we coordinate specialized agents under an explicit supervisor.",
        points: ["Start simple, add agents only when evals justify it", "Durable state, retries, and timeouts", "Step, time, and budget limits"],
      },
      {
        icon: "flask",
        title: "Agent evaluation and tracing",
        body: "Test agents against realistic scenarios before release, and trace every step, tool call, and decision once they are live.",
        points: ["Scenario-based evaluation suites", "Tool-call and outcome checks", "Evals run in CI/CD on every change"],
        href: "/llmops",
      },
      {
        icon: "shield",
        title: "Secure agent infrastructure",
        body: "Agents deployed in your cloud account with least-privilege credentials, secrets management, network controls, and logging that fits your compliance needs.",
        points: ["Least-privilege IAM and scoped API keys", "Prompt injection defenses on tool inputs", "SOC 2 and HIPAA-aware design"],
        href: "/security-and-compliance",
      },
    ],
  },
  useCases: {
    eyebrow: "AI agents for business",
    heading: "Where AI agents earn their keep.",
    intro:
      "Agents fit best on frequent, multi-step tasks that follow rules your team can explain and touch systems the agent can reach through APIs. These are the patterns we see most often.",
    items: [
      {
        icon: "users",
        tag: "Sales ops",
        title: "Account research and CRM updates",
        body: "Research accounts before calls, enrich new leads, summarize meetings, update CRM fields, and draft follow-ups for a seller to review and send.",
      },
      {
        icon: "headset",
        tag: "Support",
        title: "Support ticket resolution",
        body: "Look up orders and account history, apply your policies, resolve routine requests end to end, and escalate the rest with a summary and a suggested next step.",
      },
      {
        icon: "receipt",
        tag: "Finance ops",
        title: "Invoice and payment exceptions",
        body: "Match invoices to purchase orders and receipts, investigate mismatches across email and ERP records, and prepare corrections for approval before anything posts.",
      },
      {
        icon: "server",
        tag: "IT and DevOps",
        title: "IT and DevOps operations",
        body: "Triage alerts, gather logs and recent deploys, draft incident summaries, and handle routine access requests, with approval gates on any production change.",
      },
      {
        icon: "file",
        tag: "Research",
        title: "Research and reporting",
        body: "Pull data from internal systems and approved sources, compile recurring reports, and show where each figure came from so reviewers can check it quickly.",
      },
      {
        icon: "timer",
        tag: "Operations",
        title: "Scheduling and operations",
        body: "Coordinate schedules, bookings, and shift changes across calendars and line-of-business systems, following your rules and confirming changes with people when needed.",
      },
    ],
  },
  process: {
    eyebrow: "How we build agents",
    heading: "From one workflow to a production agent in five steps.",
    intro:
      "We start narrow, prove the agent on real cases from your systems, and widen its scope only when the evaluation results support it.",
    steps: [
      {
        title: "Workflow and risk mapping",
        body: "Choose one workflow and define the goal, the tools the agent needs, and which actions require human approval.",
        output: "an agent spec and permission map",
      },
      {
        title: "Proof of value",
        body: "Build a single agent on a thin slice of the workflow and test it on real cases from your systems.",
        output: "a working agent and baseline scores",
      },
      {
        title: "Evaluate and harden",
        body: "Expand the scenario set, add guardrails, approval steps, prompt injection tests, and a per-task cost model.",
        output: "go or no-go evidence",
      },
      {
        title: "Ship to production",
        body: "Deploy through CI/CD and infrastructure as code with tracing, alerts, and a staged rollout.",
        output: "a monitored production agent",
      },
      {
        title: "Operate and extend",
        body: "Review traces and quality, tune prompts and tools, and give the agent more scope when the evidence supports it.",
        output: "a regular quality and cost report",
      },
    ],
  },
  comparison: {
    eyebrow: "Why CodetoKloud",
    heading: "A demo agent impresses. A production agent has to be trusted.",
    intro:
      "Getting an agent to call a tool in a demo is the easy part. Running it against live systems every day takes the same engineering discipline as any critical software, which is where our DevOps and cloud background matters.",
    columns: ["Demo agent", "Production agent by CodetoKloud"],
    rows: [
      {
        label: "Scope",
        them: "Open-ended autonomy across many tools",
        us: "One well-defined workflow first, with scope widened as evaluations support it",
      },
      {
        label: "Permissions",
        them: "A broad API key with write access everywhere",
        us: "Least-privilege credentials scoped per tool and per action",
      },
      {
        label: "Sensitive actions",
        them: "Executed without review",
        us: "Human approval for actions you define, such as refunds, payments, or production changes",
      },
      {
        label: "Quality",
        them: "Tested on a few happy-path prompts",
        us: "Scenario-based evaluation suite built from your real cases and run in CI/CD",
      },
      {
        label: "Visibility",
        them: "Hard to explain what the agent did or why",
        us: "A trace of every step and tool call, plus an audit trail of actions and approvals",
      },
      {
        label: "Failure handling",
        them: "Loops, stalls, or fails silently",
        us: "Step and budget limits, retries, timeouts, and escalation to a person",
      },
      {
        label: "Ownership",
        them: "Tied to one vendor's agent platform",
        us: "You own the code, prompts, tools, evaluations, and infrastructure",
      },
    ],
  },
  stack: {
    eyebrow: "Agent technology stack",
    heading: "Model-agnostic agents on infrastructure you control.",
    intro:
      "We choose models and frameworks by measured tool-use reliability, latency, privacy, and cost on your workflow, and keep tools and approvals independent of the model so you can switch later.",
    groups: [
      { label: "Models", items: ["OpenAI GPT", "Anthropic Claude", "Amazon Bedrock", "Llama", "Mistral"] },
      { label: "Agents and tools", items: ["LangGraph", "LangChain", "Model Context Protocol", "Amazon Bedrock Agents", "Pydantic"] },
      { label: "Systems agents connect to", items: ["CRM and ERP APIs", "Help desk and ticketing", "Slack and email", "SQL databases", "REST and webhooks"] },
      { label: "Application and state", items: ["Python", "FastAPI", "TypeScript", "PostgreSQL", "Redis", "AWS Step Functions"] },
      { label: "Operations and quality", items: ["Langfuse", "OpenTelemetry", "CloudWatch", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
    ],
  },
  bestFit: {
    heading: "An AI agent is a strong fit when…",
    intro:
      "If two or more of these sound familiar, there is likely a workflow where an agent can take real work off your team's plate.",
    items: [
      "People spend hours each week moving information between CRM, email, ERP, and help desk systems to finish the same task.",
      "The work follows rules your team can explain, but each case needs a few lookups and judgment calls.",
      "The systems involved have APIs, or could expose them through a Model Context Protocol server.",
      "You tried an agent demo or framework and it was not reliable, auditable, or safe enough for production.",
      "You need clear control over which actions an AI system can take and who approves them.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "Agents we have built, with people in the loop.",
    intro:
      "Each agent works inside real business systems and stops for a person where a decision matters.",
    items: [
      {
        href: "/ai-leasing-renewal-agent-case-study",
        tag: "AI agent · Property management",
        title: "AI leasing renewal agent",
        body: "Finds leases entering a 100-day renewal window in AppFolio, drafts owner and tenant emails, and pushes approved pricing back once staff record each decision.",
        metrics: ["AppFolio integration", "Staff decide at every step"],
      },
      {
        href: "/ai-lead-conversion-agent-case-study",
        tag: "AI agent · Sales",
        title: "AI lead conversion with human takeover",
        body: "An SMS agent works leads from Yelp, Google, and other sources through GoHighLevel, escalates defined conditions, and stops the moment staff take over.",
        metrics: ["One lead model across sources", "One-click takeover"],
      },
      {
        href: "/secure-ai-coding-agent-sandbox-case-study",
        tag: "Proof of concept · Agent safety",
        title: "Secure sandbox for AI coding agents",
        body: "Coding agents run in short-lived Docker sandboxes behind a job queue, with a session time limit, audit logs, and a reviewable diff of every change.",
        metrics: ["5-minute session limit", "Audit log per session"],
      },
    ],
  },
  testimonial: {
    quote:
      "Working with CodetoKloud has been an outstanding experience. Their team is knowledgeable, dependable, and delivers exactly what they promise. I highly recommend them to any organization seeking a reliable technology partner.",
    name: "Jason Bales",
    title: "CEO & Founder, PhoneFilter",
  },
  faq: {
    heading: "AI agent development FAQs",
    intro: "Straight answers to what buyers ask before putting an AI agent into a real workflow.",
    items: [
      {
        question: "What does an AI agent development company do?",
        answer:
          "An AI agent development company designs, builds, and operates software agents that complete multi-step tasks using a language model, tools, and your business data. At CodetoKloud that covers workflow selection, tool and API integration, permissions, human approval steps, evaluation, deployment through CI/CD, and monitoring after launch, so the agent keeps working as your systems and data change.",
      },
      {
        question: "What is the difference between an AI agent and a chatbot?",
        answer:
          "A chatbot answers questions in a conversation. An AI agent works toward a goal: it plans steps, calls tools and APIs, reads the results, and takes actions such as updating a CRM record or opening a ticket. Because agents act in real systems, they need scoped permissions, approval steps for sensitive actions, and an audit trail that a chatbot usually does not.",
      },
      {
        question: "Should we build a single agent or a multi-agent system?",
        answer:
          "Start with a single agent on one well-defined workflow. Most business tasks work well with one agent, a focused set of tools, and clear rules. Multi-agent designs add coordination overhead, cost, and new failure modes, so we introduce them only when evaluation shows a single agent cannot handle the task, for example when steps need different tools, permissions, or models.",
      },
      {
        question: "How do you keep AI agents from taking the wrong action?",
        answer:
          "Each agent gets only the permissions its task requires, every tool input is validated against a schema, and actions you define, such as payments, refunds, or production changes, require human approval. Agents run with step, time, and budget limits, and every step is traced and logged. An evaluation suite built from your real cases runs before each release.",
      },
      {
        question: "What is Model Context Protocol, and do you use it?",
        answer:
          "Model Context Protocol (MCP) is an open standard for connecting AI models and agents to tools and data sources through a consistent interface. We build and use MCP servers when they fit, so the same tool definitions can be reused across agents and models. We also integrate directly with REST APIs, webhooks, and databases when that is simpler or more secure.",
      },
      {
        question: "Which AI models do you use to build agents?",
        answer:
          "We are model-agnostic. We build agents on OpenAI, Anthropic Claude, Amazon Bedrock, and open-weight models such as Llama and Mistral, and choose based on measured tool-use reliability, latency, privacy requirements, and cost for your workflow. Agents are designed so the model can be swapped later without rewriting the tools, approval steps, or evaluation suite.",
      },
      {
        question: "How long does it take to build a custom AI agent?",
        answer:
          "It depends on the workflow, the number of systems involved, and your security review. A proof of value on one workflow, tested against real cases, is designed to fit within a few weeks. Production timing then depends on integrations, approval design, and evaluation results. We share a timeline after a short assessment rather than guessing up front.",
      },
      {
        question: "Who owns the AI agent and its code?",
        answer:
          "You do. We build in your repositories and deploy to your cloud account or existing infrastructure. You own the source code, prompts, tool definitions, evaluation datasets, and infrastructure as code, and can run, change, or move the agent without us. If you prefer, we can also operate and improve it for you under an ongoing engagement.",
      },
    ],
  },
  related: {
    heading: "AI agent services and guides",
    links: [
      { label: "AI Automation and Development", href: "/ai", description: "Our full set of AI services, from strategy to operations." },
      { label: "Generative AI and LLM Apps", href: "/generative-ai-development", description: "RAG assistants, copilots, and AI product features." },
      { label: "AI Workflow Automation", href: "/ai-workflow-automation", description: "Automate documents, triage, and back-office work." },
      { label: "LLMOps and AI Infrastructure", href: "/llmops", description: "Evals, tracing, guardrails, and cost control." },
      { label: "What is an AI agent?", href: "/what-is-an-ai-agent", description: "A plain-English definition with business examples." },
      { label: "AI agents vs RPA", href: "/ai-agents-vs-rpa", description: "When to use each, and when to combine them." },
      { label: "GoHighLevel AI automation", href: "/gohighlevel-ai-automation", description: "AI SMS and voice agents with one-click takeover." },
      { label: "AppFolio AI automation", href: "/appfolio-ai-automation", description: "A renewal agent and tools around AppFolio." },
    ],
  },
  cta: {
    heading: "Pick the workflow your first agent should own.",
    body: "Bring one multi-step task your team handles every day. In a 30-minute call we will map the tools and approvals it needs, the risks to control, and how to measure whether an agent is worth building.",
    label: "Book an AI strategy call",
  },
};

export default function AiAgentDevelopmentPage() {
  return <ProServicePage data={data} />;
}
