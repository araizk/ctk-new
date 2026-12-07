import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/generative-ai-development");

const data: ProServiceData = {
  path: "/generative-ai-development",
  hero: {
    eyebrow: "Generative AI and LLM application development",
    title: "Generative AI development services, grounded in your data.",
    highlight: "grounded in your data",
    intro:
      "CodetoKloud builds LLM applications, RAG knowledge assistants, copilots, and generative AI product features that answer from your approved content with citations and respect the access controls you already have. We ship them like any critical software: evaluated before release, deployed through CI/CD on infrastructure you own, and monitored for quality and cost.",
    primaryCta: { label: "Book an AI strategy call", href: "/contact" },
    secondaryCta: { label: "See what we build", href: "#svc-caps" },
  },
  console: {
    title: "example run · policy-knowledge-assistant",
    lines: [
      { kind: "cmd", text: 'assistant.ask("Can contractors carry over unused PTO?")' },
      { kind: "step", text: "auth: user groups resolved, HR sources in scope", meta: "acl" },
      { kind: "step", text: "retrieve: hybrid search over approved sources", meta: "rag" },
      { kind: "step", text: "rerank: handbook and policy passages", meta: "rerank" },
      { kind: "step", text: "generate: answer with inline citations", meta: "llm" },
      { kind: "warn", text: "guardrail: personal data redacted from output", meta: "pii" },
      { kind: "ok", text: "grounding check passed, sources attached", meta: "verified" },
      { kind: "info", text: "trace logged, regression evals passing", meta: "ci" },
    ],
    footerLeft: "pgvector · bedrock · traced",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What are generative AI development services?",
    answer:
      "Generative AI development services design, build, and operate applications that use large language models to generate text, answers, summaries, or structured data from business content. Common examples are retrieval-augmented generation (RAG) knowledge assistants, customer-facing chat, copilots inside software products, and document understanding. A production engagement covers data preparation, retrieval, model selection, prompt design, access control, evaluation, deployment, and monitoring.",
    detail:
      "CodetoKloud is an AI automation, software development, and DevOps company and an AWS Advanced Tier Partner based in Hyderabad, India. Because our engineers also run CI/CD, cloud infrastructure, and observability, your LLM application ships with evaluations, guardrails, tracing, and cost controls, runs in your cloud account or existing stack, and stays yours to own and change.",
    facts: [
      { label: "What we build", value: "RAG assistants, customer chat, product copilots, AI features, and document understanding" },
      { label: "Grounding", value: "Answers drawn from your approved sources, with citations and permission-aware retrieval" },
      { label: "Models", value: "OpenAI, Anthropic Claude, Amazon Bedrock, and open-weight models such as Llama and Mistral" },
      { label: "Fine-tuning", value: "Used only when evaluation shows retrieval and prompting are not enough" },
    ],
  },
  capabilities: {
    eyebrow: "Generative AI services",
    heading: "LLM applications built on your content, your rules, and your stack.",
    intro:
      "Whether you need an internal knowledge assistant or AI inside your product, every build covers the data pipeline, the model, the user experience, and the controls that keep answers accurate after launch.",
    items: [
      {
        icon: "search",
        title: "RAG knowledge assistants",
        body: "Assistants that answer from your policies, SOPs, contracts, tickets, and wikis, with citations to the exact source and the same permissions your people already have.",
        points: ["Ingestion, chunking, and hybrid search", "Permission-aware retrieval", "Citations on every answer"],
      },
      {
        icon: "chat",
        title: "Customer-facing assistants and chat",
        body: "Enterprise AI chatbots for your website, app, or support channel that answer from approved content, collect details, and hand off to a person with the conversation attached.",
        points: ["Answers limited to approved sources", "Handoff to your help desk or team", "Tone, brand, and safety guardrails"],
      },
      {
        icon: "sparkles",
        title: "AI copilots and product features",
        body: "Add a copilot inside your SaaS or internal tool, or ship focused features such as summaries, smart search, and drafting that make existing workflows faster.",
        points: ["Copilots that work with the user's context", "Summaries, smart search, and drafting", "Multi-tenant isolation and usage tracking"],
        href: "/saas-development",
      },
      {
        icon: "scan",
        title: "Document understanding",
        body: "Read contracts, forms, invoices, and reports, extract structured fields, classify documents, and summarize long files for faster review.",
        points: ["Schema-validated extraction", "Classification and routing", "Low-confidence results sent to a reviewer"],
        href: "/ai-workflow-automation",
      },
      {
        icon: "brain",
        title: "Model selection and fine-tuning",
        body: "Prompt design, retrieval tuning, and model selection come first. We fine-tune only when evaluation shows retrieval and prompting are not enough for a format, tone, or narrow task.",
        points: ["Models compared on your evaluation set", "Fine-tuning on curated examples when justified", "Smaller, lower-cost models where quality allows"],
        href: "/rag-vs-fine-tuning",
      },
      {
        icon: "flask",
        title: "LLM evaluation and operations",
        body: "Evaluation sets built from your real questions, automated checks in CI/CD, and production tracing for answer quality, latency, and cost.",
        points: ["Groundedness and answer quality checks", "Regression evals on every change", "Quality, latency, and cost dashboards"],
        href: "/llmops",
      },
    ],
  },
  useCases: {
    eyebrow: "Generative AI use cases",
    heading: "Where generative AI delivers value first.",
    intro:
      "The strongest first projects have a clear set of users, a body of content that already holds the answers, and a result you can measure. These are the patterns we build most often.",
    items: [
      {
        icon: "book",
        tag: "Internal knowledge",
        title: "Employee knowledge assistant",
        body: "Cited answers from HR policies, SOPs, and internal wikis, so employees stop digging through shared drives or waiting on the same colleagues.",
      },
      {
        icon: "headset",
        tag: "Customer support",
        title: "Customer help and support chat",
        body: "A website or in-app assistant that answers from your help center and product docs, and escalates to a person with full context when it should.",
      },
      {
        icon: "layers",
        tag: "SaaS product",
        title: "Copilot inside your product",
        body: "Help users draft, search, configure, or analyze inside your application, using their own data and respecting tenant boundaries.",
      },
      {
        icon: "file",
        tag: "Legal and ops",
        title: "Contract and document review",
        body: "Summarize contracts and long documents, extract key terms into structured fields, and flag clauses that need a reviewer's attention.",
      },
      {
        icon: "mail",
        tag: "Sales",
        title: "Proposal and RFP drafting",
        body: "Draft first versions of proposals, RFP responses, and security questionnaires from approved past answers, with the source shown for each section.",
      },
      {
        icon: "database",
        tag: "Analytics",
        title: "Plain-English data questions",
        body: "Let teams ask questions of approved reports and datasets in everyday language, with the query and source shown so results can be checked.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver generative AI",
    heading: "From a sample of your content to a production LLM app.",
    intro:
      "We test on your real documents and questions before asking for a larger commitment, then harden what works and release it through the same pipeline as the rest of your software.",
    steps: [
      {
        title: "Use case and data review",
        body: "Confirm the users, the questions or tasks, and the sources the application may draw from, including access rules.",
        output: "a scoped use case and data map",
      },
      {
        title: "Proof of value",
        body: "Build a thin end-to-end version on a sample of your real content and test it against real questions.",
        output: "a working prototype and baseline scores",
      },
      {
        title: "Evaluate and harden",
        body: "Grow the evaluation set, tune retrieval and prompts, and add guardrails, access checks, and a per-request cost model.",
        output: "go or no-go evidence",
      },
      {
        title: "Ship to production",
        body: "Integrate with your product or tools and release through CI/CD and infrastructure as code.",
        output: "a monitored production release",
      },
      {
        title: "Operate and improve",
        body: "Track answer quality, content freshness, latency, and cost, and keep the index in sync as your content changes.",
        output: "a regular quality and cost report",
      },
    ],
  },
  comparison: {
    eyebrow: "Why custom",
    heading: "When an off-the-shelf chatbot is not enough.",
    intro:
      "General AI tools are a reasonable start for personal productivity. When the assistant needs your data, your permissions, and a place in your product, a custom LLM application is the better fit.",
    columns: ["Off-the-shelf chatbot", "Custom LLM application"],
    rows: [
      {
        label: "Knowledge",
        them: "General model knowledge or manually uploaded files",
        us: "Your approved sources, kept current by an ingestion pipeline",
      },
      {
        label: "Trust",
        them: "Answers without sources that are hard to verify",
        us: "Citations on every answer and a grounding check before it is shown",
      },
      {
        label: "Access control",
        them: "Everyone sees the same content",
        us: "Retrieval filtered by each user's existing permissions",
      },
      {
        label: "Fit to your product",
        them: "A generic widget beside your app",
        us: "Copilots and features designed into your product's UX and data model",
      },
      {
        label: "Quality over time",
        them: "No way to tell whether answers are improving",
        us: "An evaluation set from your real questions, rerun on every change",
      },
      {
        label: "Data and cost",
        them: "Content stored in the vendor's environment, priced per seat or per message",
        us: "Data kept in your cloud account where required, with cost tracked per request",
      },
      {
        label: "Ownership",
        them: "Tied to the vendor's roadmap",
        us: "You own the code, prompts, indexes, evaluations, and infrastructure",
      },
    ],
  },
  stack: {
    eyebrow: "Generative AI technology stack",
    heading: "Model-agnostic, chosen by evaluation.",
    intro:
      "We pick models, retrieval, and tooling by measured answer quality, latency, privacy, and cost on your content, and design the application so you can change models as the market moves.",
    groups: [
      { label: "Models", items: ["OpenAI GPT", "Anthropic Claude", "Amazon Bedrock", "Llama", "Mistral"] },
      { label: "Retrieval and data", items: ["PostgreSQL + pgvector", "Amazon OpenSearch", "Pinecone", "Amazon S3", "Amazon Textract", "Redis"] },
      { label: "Frameworks", items: ["LlamaIndex", "LangChain", "LangGraph", "Pydantic", "Model Context Protocol"] },
      { label: "Application", items: ["Python", "FastAPI", "TypeScript", "Next.js", "React", "Node.js"] },
      { label: "Operations and quality", items: ["Langfuse", "OpenTelemetry", "CloudWatch", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
    ],
  },
  bestFit: {
    heading: "A custom LLM application is a strong fit when…",
    intro:
      "If two or more of these apply, there is likely a generative AI use case worth testing on your own data.",
    items: [
      "Answers already exist in your documents, but people still search manually or ask the same colleagues.",
      "Your support team answers the same questions every day from content you have already written.",
      "You want a copilot or AI features in your product without pulling engineers off the core roadmap.",
      "An off-the-shelf chatbot cannot respect your permissions, cite its sources, or meet your data requirements.",
      "A prototype impressed stakeholders, but no one can say how accurate, secure, or expensive it will be in production.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "Generative AI inside real products.",
    intro:
      "Grounded assistants, retrieval, and AI-written content our team has built into client products.",
    items: [
      {
        href: "/ai-lead-conversion-agent-case-study",
        tag: "AI agent · Sales",
        title: "AI lead conversion with human takeover",
        body: "An SMS agent works leads from Yelp, Google, and other sources through GoHighLevel, escalates defined conditions, and stops the moment staff take over.",
        metrics: ["One lead model across sources", "One-click takeover"],
      },
      {
        href: "/case-studies#ai-sales-proposals",
        tag: "RAG · Sales",
        title: "Proposals written from sales call transcripts",
        body: "Call transcripts are searched through a Pinecone vector store, matched to packages in Airtable, and turned into a tailored proposal by Claude from 14 to 15 document templates.",
        metrics: ["No manual writing"],
        cta: "See the project",
      },
      {
        href: "/case-studies#ai-real-estate-brokerage",
        tag: "White-label product · Real estate",
        title: "AI home search and 24/7 assistant",
        body: "Buyers search in plain English and get ranked matches with reasons, while an assistant answers from listing data, books viewings, and captures leads.",
        metrics: ["AI lead scoring", "AI listing copy"],
        cta: "See the project",
      },
    ],
  },
  testimonial: {
    quote:
      "CodetoKloud exceeded our expectations by delivering a high-quality solution on time and with great attention to detail. Their technical expertise and commitment to client satisfaction made the project a success.",
    name: "Edem E. Elessessi",
    title: "CEO, NexGenGood",
  },
  faq: {
    heading: "Generative AI development FAQs",
    intro: "Straight answers to what buyers ask before building an LLM application.",
    items: [
      {
        question: "What is LLM application development?",
        answer:
          "LLM application development is building software around a large language model so it can do a specific job reliably, such as answering questions from company documents, drafting content, or extracting data. Beyond the model call, it includes retrieval, prompt design, access control, output validation, evaluation, user interface, deployment, and monitoring, which is where most of the engineering effort goes.",
      },
      {
        question: "What is RAG, and why does it matter for business AI?",
        answer:
          "Retrieval-augmented generation (RAG) is a design where the application first searches your approved content for relevant passages, then asks the language model to answer using those passages, with citations. It keeps answers current without retraining a model, lets people verify sources, and makes it possible to respect existing document permissions. It is the usual starting point for business knowledge assistants.",
      },
      {
        question: "Can you build a custom ChatGPT for our business?",
        answer:
          "Yes. We build private assistants that work like ChatGPT but answer from your documents and systems, respect each user's permissions, and cite their sources. They can run on OpenAI, Anthropic Claude, Amazon Bedrock, or open-weight models such as Llama and Mistral, deployed in your cloud account where required, using model access options whose terms exclude training on your data.",
      },
      {
        question: "When should we fine-tune a model instead of using RAG?",
        answer:
          "Fine-tune only when evaluation shows that retrieval and prompting are not enough. RAG is usually better for knowledge that changes or needs citations. Fine-tuning can help with a consistent output format, a specialized tone, or a narrow classification task, or let a smaller model match a larger one at lower cost. We test the options against your evaluation set before recommending one.",
      },
      {
        question: "How do you prevent hallucinations in generative AI applications?",
        answer:
          "We ground answers in retrieved sources, require citations, and check that each answer is supported before it is shown. When the sources do not cover a question, the assistant says so or hands off to a person. Outputs are validated against schemas where structure matters, and an evaluation set built from your real questions runs before every release to catch regressions.",
      },
      {
        question: "Is our data secure in an enterprise AI chatbot?",
        answer:
          "It can be, by design. We set the data path before writing code: models accessed through Amazon Bedrock inside your AWS account or through enterprise APIs that do not train on your data, retrieval filtered by user permissions, personal data redacted where needed, and logs and indexes kept in your environment. We document every external service that sees your data.",
      },
      {
        question: "Can you add generative AI features to our existing product?",
        answer:
          "Yes. We add copilots and features such as summaries, smart search, and drafting directly to existing SaaS and web applications, working in your codebase and release process. We design for multi-tenant data isolation, per-tenant usage tracking, and graceful fallbacks, so an AI feature never blocks the core workflow if a model is slow or unavailable.",
      },
      {
        question: "How much do generative AI development services cost?",
        answer:
          "Cost depends on the number of data sources, ingestion complexity, integrations, user interface, evaluation depth, and compliance requirements, plus ongoing model and hosting usage. A focused proof of value on your real content is the lowest-risk way to start and is designed to fit within a few weeks. Our AI development cost guide explains each cost driver in detail.",
      },
    ],
  },
  related: {
    heading: "Generative AI services and guides",
    links: [
      { label: "AI Automation and Development", href: "/ai", description: "Our full set of AI services, from strategy to operations." },
      { label: "AI Agent Development", href: "/ai-agent-development", description: "Agents that take approved actions across your systems." },
      { label: "AI Workflow Automation", href: "/ai-workflow-automation", description: "Automate documents, triage, and back-office work." },
      { label: "LLMOps and AI Infrastructure", href: "/llmops", description: "Evals, tracing, guardrails, and cost control." },
      { label: "SaaS Development", href: "/saas-development", description: "Multi-tenant products with AI features designed in." },
      { label: "RAG vs fine-tuning", href: "/rag-vs-fine-tuning", description: "Which approach fits your data and use case." },
      { label: "AI development cost", href: "/ai-development-cost", description: "What drives the price of an AI project." },
      { label: "Engagement models", href: "/engagement-models", description: "Assessments, fixed-scope projects, and managed operations." },
    ],
  },
  cta: {
    heading: "Test a generative AI use case on your own data.",
    body: "Bring one set of questions, a document type, or a product feature you have in mind. In a 30-minute call we will review your data, the right architecture, and how to measure whether the answers are good enough to ship.",
    label: "Book an AI strategy call",
  },
};

export default function GenerativeAiDevelopmentPage() {
  return <ProServicePage data={data} />;
}
