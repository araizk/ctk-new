import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/llmops");

const data: ProServiceData = {
  path: "/llmops",
  hero: {
    eyebrow: "LLMOps and AI infrastructure on AWS",
    title: "LLMOps for AI that has to hold up in production.",
    highlight: "hold up in production",
    intro:
      "CodetoKloud brings DevOps discipline to large language model applications: evaluation pipelines in CI/CD, versioned prompts and models, tracing, guardrails, cost controls, and secure AWS infrastructure. Your team ships AI changes with evidence, sees what the system is doing, and knows what it costs.",
    primaryCta: { label: "Book an AI production review", href: "/contact" },
    secondaryCta: { label: "See what LLMOps covers", href: "#svc-caps" },
  },
  console: {
    title: "example run · prompt-release-pipeline",
    lines: [
      { kind: "cmd", text: 'release prompt "support-answer" v14' },
      { kind: "step", text: "eval: regression set against v13 and v14", meta: "ci" },
      { kind: "step", text: "score: groundedness, format, policy checks", meta: "judge" },
      { kind: "warn", text: "regression: citation missing on billing cases", meta: "blocked" },
      { kind: "step", text: "fix: v15 pushed, eval suite rerun", meta: "ci" },
      { kind: "ok", text: "eval gate passed, canary release started", meta: "deploy" },
      { kind: "info", text: "traces: latency, tokens, cost per request", meta: "otel" },
    ],
    footerLeft: "bedrock · eks · langfuse",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What is LLMOps?",
    answer:
      "LLMOps (large language model operations) is the set of practices and tooling used to deploy, evaluate, monitor, secure, and improve applications built on large language models in production. It extends DevOps and MLOps with LLM-specific needs: evaluation sets that run on every prompt or model change, versioning for prompts and models, tracing of each request and tool call, guardrails on inputs and outputs, and controls on token cost and latency.",
    detail:
      "CodetoKloud is an AWS Advanced Tier Services Partner and a DevOps and cloud engineering team that also builds AI applications, so LLMOps sits where our two practices meet. We run AI on the same foundations we use for any production system: infrastructure as code, CI/CD, observability, least-privilege security, and incident response, all in your AWS account.",
    facts: [
      { label: "What it covers", value: "Evals in CI/CD, prompt and model versioning, tracing, guardrails, cost control, hosting, and AI incident response" },
      { label: "Model hosting", value: "Amazon Bedrock, Amazon SageMaker, and vLLM on Amazon EKS with GPU nodes" },
      { label: "Observability", value: "Langfuse, OpenTelemetry, and Amazon CloudWatch, connected to your existing alerting" },
      { label: "Best fit", value: "Teams with an LLM feature or agent in production, or about to launch one" },
    ],
  },
  capabilities: {
    eyebrow: "LLMOps services",
    heading: "The operating layer between a working model and a dependable product.",
    intro:
      "We can stand up the full LLMOps layer for a new AI application or add the missing pieces to one already in production. Everything is delivered as code in your repositories and your AWS account.",
    items: [
      {
        icon: "flask",
        title: "Evaluation pipelines in CI/CD",
        body: "Turn real cases into an evaluation set, then run it on every prompt, model, retrieval, or code change so regressions block a release instead of reaching users.",
        points: ["Evaluation sets built from real traffic", "Deterministic checks plus LLM-as-judge scoring", "Release gates in GitHub Actions or GitLab CI"],
        href: "/devops",
      },
      {
        icon: "git",
        title: "Prompt and model versioning",
        body: "Treat prompts, model IDs, retrieval settings, and tool definitions as versioned configuration, reviewed in pull requests and promoted through environments.",
        points: ["Prompts stored and reviewed as code", "Pinned model versions per environment", "Canary releases and fast rollback"],
        href: "/what-is-gitops",
      },
      {
        icon: "eye",
        title: "Tracing and observability",
        body: "Trace every request across retrieval, model calls, and tool calls, with latency, token use, and cost attached, and send it to the monitoring your team already watches.",
        points: ["Langfuse and OpenTelemetry traces", "CloudWatch metrics, logs, and alarms", "Quality and drift dashboards"],
      },
      {
        icon: "shield",
        title: "Guardrails and output validation",
        body: "Filter unsafe inputs and outputs, defend against prompt injection, redact sensitive data, and validate structured outputs before anything downstream acts on them.",
        points: ["Amazon Bedrock Guardrails", "Schema validation and controlled retries", "Human approval for high-risk actions"],
      },
      {
        icon: "gauge",
        title: "Cost control",
        body: "Know what each feature, tenant, and request costs, then bring it down with caching, model routing, and budgets that alert before spend gets out of hand.",
        points: ["Prompt and response caching", "Smaller models where quality allows", "Per-tenant usage and budget alerts"],
        href: "/finops",
      },
      {
        icon: "server",
        title: "Model hosting and inference",
        body: "Run models where they fit best: managed APIs through Amazon Bedrock, custom endpoints on Amazon SageMaker, or open-weight models served with vLLM on Amazon EKS GPU nodes.",
        points: ["Autoscaling GPU node groups", "Capacity planning for steady and spiky load", "Fallback between models and providers"],
        href: "/kubernetes",
      },
      {
        icon: "lock",
        title: "Security and access control",
        body: "Keep model traffic private and access tight with IAM roles, VPC endpoints and AWS PrivateLink, managed secrets, and audit logging for every call.",
        points: ["Least-privilege IAM per service", "No public paths for model traffic", "AWS CloudTrail and request audit logs"],
        href: "/security-and-compliance",
      },
      {
        icon: "activity",
        title: "AI incident response",
        body: "Alerts and runbooks for AI-specific failures such as quality drops, provider outages, runaway cost, and unsafe outputs, with kill switches and fallbacks ready before they are needed.",
        points: ["Alerts on quality, latency, and spend", "Feature flags and model fallbacks", "Failed cases added to the eval set"],
        href: "/blogs/ai-incident-response-cloud-kubernetes",
      },
      {
        icon: "brain",
        title: "MLOps for custom models",
        body: "When a use case needs a fine-tuned or classical ML model, we add training pipelines, a model registry, and repeatable deployment so it is managed like the rest of the stack.",
        points: ["Training and fine-tuning pipelines", "Model registry and lineage", "Batch and real-time inference"],
        href: "/rag-vs-fine-tuning",
      },
    ],
  },
  useCases: {
    eyebrow: "When teams call us",
    heading: "Common reasons teams bring us in for LLMOps.",
    intro:
      "Most LLMOps work starts with one of these moments: a launch, a regression, a bill, or a review that the current setup cannot answer.",
    items: [
      {
        icon: "rocket",
        tag: "Launch",
        title: "Moving a prototype to production",
        body: "A promising proof of concept needs evaluation, security review, deployment pipelines, and monitoring before it can serve real customers.",
      },
      {
        icon: "flask",
        tag: "Quality",
        title: "Answers changed after an update",
        body: "A prompt tweak, model upgrade, or new set of documents changed behavior, and nobody can say exactly what broke or when. Evals and tracing make it visible.",
      },
      {
        icon: "receipt",
        tag: "Cost",
        title: "Model spend growing faster than usage",
        body: "Token costs climb with no breakdown by feature or customer. We add cost attribution, caching, model routing, and budgets.",
      },
      {
        icon: "lock",
        tag: "Security",
        title: "A security or compliance review",
        body: "A customer, auditor, or internal security team needs to know where data goes, who can call which model, and what gets logged.",
      },
      {
        icon: "server",
        tag: "Hosting",
        title: "Self-hosting open-weight models",
        body: "Data residency, cost at scale, or customization calls for open-weight models on your own GPU infrastructure, served and scaled on Amazon EKS.",
      },
      {
        icon: "users",
        tag: "Multi-tenant",
        title: "AI features in a multi-tenant SaaS product",
        body: "Per-tenant usage limits, data isolation in retrieval, and cost reporting by customer, so you can price and support AI features with confidence.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver LLMOps",
    heading: "How we put an AI system under operational control.",
    intro:
      "We start with a review of what is running today, then add controls in the order that removes the most risk first.",
    steps: [
      {
        title: "Production review",
        body: "Assess architecture, data flow, security, quality measurement, and spend for the AI system as it runs today.",
        output: "a prioritized gap list",
      },
      {
        title: "Instrument",
        body: "Add tracing, cost attribution, and logging so behavior and spend are visible for every request.",
        output: "traces and dashboards",
      },
      {
        title: "Build the eval gate",
        body: "Assemble an evaluation set from real cases and wire it into CI/CD as a release gate.",
        output: "an automated eval suite",
      },
      {
        title: "Harden",
        body: "Add guardrails, private networking, IAM, secrets management, and fallbacks, all defined as code.",
        output: "infrastructure as code and runbooks",
      },
      {
        title: "Operate",
        body: "Watch quality, latency, and cost, respond to incidents, and tune routing and caching over time.",
        output: "a regular operations report",
      },
    ],
  },
  comparison: {
    eyebrow: "Why it matters",
    heading: "The demo works. Operations decide whether it keeps working.",
    intro:
      "Many AI vendors stop once the model answers well in a demo. We come from DevOps and cloud engineering, so we treat an LLM application like any production system: tested, observed, secured, and budgeted.",
    columns: ["AI without operations", "AI with LLMOps"],
    rows: [
      {
        label: "Releases",
        them: "Prompts edited live, with no record of what changed",
        us: "Versioned prompts and models, reviewed and promoted through CI/CD",
      },
      {
        label: "Quality",
        them: "Spot-checked by hand after users complain",
        us: "An evaluation suite runs on every change and blocks regressions",
      },
      {
        label: "Visibility",
        them: "Only the final answer is logged, if anything",
        us: "Traces for every retrieval, model call, and tool call, with latency and cost",
      },
      {
        label: "Safety",
        them: "Relies on the prompt asking the model to behave",
        us: "Guardrails, output validation, and approval gates enforced in code",
      },
      {
        label: "Cost",
        them: "One monthly bill with no breakdown",
        us: "Cost per feature, tenant, and request, with caching, routing, and budgets",
      },
      {
        label: "Security",
        them: "API keys in app config and public endpoints",
        us: "IAM roles, VPC endpoints, PrivateLink, managed secrets, and audit logs",
      },
      {
        label: "Incidents",
        them: "Found by customers and fixed by guesswork",
        us: "Alerts, runbooks, fallbacks, and new eval cases after every incident",
      },
    ],
  },
  stack: {
    eyebrow: "LLMOps stack",
    heading: "Production AI tooling, run on AWS.",
    intro:
      "We favor open standards and AWS-native services, so traces, evaluations, and infrastructure stay portable and in your account.",
    groups: [
      { label: "Model platforms", items: ["Amazon Bedrock", "Amazon SageMaker", "vLLM", "Anthropic Claude", "OpenAI GPT", "Open-weight models"] },
      { label: "Infrastructure", items: ["Amazon EKS", "GPU node groups", "Karpenter", "Terraform", "Docker", "Helm"] },
      { label: "Evaluation and tracing", items: ["Langfuse", "OpenTelemetry", "Amazon CloudWatch", "Prometheus", "Grafana", "Pytest"] },
      { label: "Guardrails and security", items: ["Amazon Bedrock Guardrails", "Pydantic", "AWS IAM", "AWS PrivateLink", "AWS Secrets Manager", "AWS CloudTrail"] },
      { label: "Delivery", items: ["GitHub Actions", "GitLab CI", "ArgoCD", "Feature flags"] },
      { label: "Cost control", items: ["Prompt caching", "Redis", "Model routing", "AWS Budgets", "AWS Cost Explorer"] },
    ],
  },
  bestFit: {
    heading: "LLMOps is worth the investment when…",
    intro:
      "If one or more of these are true, it is time to put real operations around your AI.",
    items: [
      "An LLM feature or agent serves customers or staff, and you cannot say how its quality has changed since launch.",
      "Prompt or model changes ship without a test that would catch a regression.",
      "Your model bill is growing and nobody can break it down by feature or customer.",
      "Security, compliance, or a large customer is asking how AI requests are logged, secured, and kept private.",
      "You want to run open-weight models on your own GPUs and need them served, scaled, and monitored properly.",
    ],
  },
  proof: {
    eyebrow: "Proof",
    heading: "The DevOps foundation production AI depends on.",
    intro:
      "LLMOps is DevOps and platform engineering applied to AI. These client engagements show the delivery, observability, and GPU infrastructure work behind it.",
    items: [
      {
        href: "/kubernetes-compliance-platform-case-study",
        tag: "GPU infrastructure",
        title: "Kubernetes platform with dedicated GPU workers",
        body: "A four-node RKE2 Kubernetes platform with two control-plane nodes and two dedicated GPU workers, GitOps delivery, self-hosted observability, and runtime security: the foundation self-hosted models need.",
        metrics: ["Two dedicated GPU workers", "GitOps delivery"],
      },
      {
        href: "/aws-scalable-secure",
        tag: "AI in production",
        title: "Real-time AI service with full observability",
        body: "A Python voice-verification service that flags suspected scam calls in real time, deployed alongside a highly available FusionPBX VoIP platform on Kubernetes with GitOps and Prometheus, Grafana, and Loki observability.",
        metrics: ["50% faster releases", "40% faster issue resolution"],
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
      "CodetoKloud quickly identified and resolved critical infrastructure challenges, including security, performance optimization, and cloud cost management. Their expertise significantly improved the stability and efficiency of our environment.",
    name: "Anonymous",
    title: "VP, TopsysIT",
  },
  faq: {
    heading: "LLMOps FAQs",
    intro: "Straight answers for engineering and platform leaders running AI in production.",
    items: [
      {
        question: "What is the difference between LLMOps and MLOps?",
        answer:
          "MLOps covers the lifecycle of machine learning models you train yourself: data pipelines, training, a model registry, deployment, and drift monitoring. LLMOps applies the same discipline to applications built on large language models, which are often hosted by a provider and steered with prompts and retrieval. It adds evaluation of open-ended outputs, prompt versioning, tracing of multi-step calls, guardrails, and token cost control.",
      },
      {
        question: "What do LLMOps consulting services include?",
        answer:
          "LLMOps consulting usually starts with a production review of an AI system's architecture, data flow, quality measurement, security, and spend. The consultant then implements the missing controls: evaluation pipelines, prompt and model versioning, tracing, guardrails, cost attribution, secure infrastructure, and incident runbooks. At CodetoKloud, all of it is delivered as code in your repositories and AWS account, so your team can run it.",
      },
      {
        question: "How do you evaluate LLM applications before release?",
        answer:
          "We build an evaluation set from real, representative cases, including known edge cases and past failures. Each change to a prompt, model, retrieval setting, or code runs against it in CI/CD, using deterministic checks such as schema and citation checks plus LLM-as-judge scoring calibrated against human review. Releases that regress on the agreed metrics are blocked until fixed.",
      },
      {
        question: "Should we use Amazon Bedrock, SageMaker, or self-host models on EKS?",
        answer:
          "Amazon Bedrock is usually the fastest path: managed access to several model families through your AWS account, with IAM, VPC endpoints, and built-in Guardrails. Amazon SageMaker fits custom or fine-tuned models that need dedicated endpoints. Self-hosting open-weight models with vLLM on Amazon EKS GPU nodes makes sense at steady high volume or when you need full control. We decide using measured quality, latency, and cost.",
      },
      {
        question: "How do you monitor LLM applications in production?",
        answer:
          "We trace every request through retrieval, model calls, and tool calls using Langfuse or OpenTelemetry, recording inputs, outputs, latency, token use, and cost. Metrics and alarms flow into Amazon CloudWatch or your existing monitoring. On top of that, we sample production traffic for quality scoring, watch for drift and rising error or refusal rates, and alert on spend.",
      },
      {
        question: "How can we reduce LLM costs without hurting quality?",
        answer:
          "First, measure cost per feature, tenant, and request so you know where spend goes. Then apply the changes that fit: prompt and response caching, shorter prompts, routing simple requests to smaller models, batching work that is not urgent, and per-tenant budgets. Every change runs through the evaluation suite, so savings never come from a silent drop in quality.",
      },
      {
        question: "How do you secure AI applications on AWS?",
        answer:
          "We give each service a least-privilege IAM role, keep model traffic private with VPC endpoints and AWS PrivateLink, store keys in AWS Secrets Manager, and log calls with AWS CloudTrail and application audit logs. On the content side, we add Amazon Bedrock Guardrails, prompt injection defenses, PII redaction, and output validation, with human approval for high-risk actions.",
      },
      {
        question: "What happens when an AI system fails in production?",
        answer:
          "AI incidents include quality drops, provider outages, latency spikes, runaway cost, and unsafe outputs. We prepare for them with alerts, runbooks, feature flags, kill switches, and fallback models or providers. After an incident, we trace the root cause, fix it, and add the failing cases to the evaluation set so the same problem is caught before the next release.",
      },
    ],
  },
  related: {
    heading: "Related services and guides",
    links: [
      { label: "AI Automation and Development", href: "/ai", description: "The full range of AI services we build and run." },
      { label: "AI Agent Development", href: "/ai-agent-development", description: "Agents that take approved actions across your systems." },
      { label: "Generative AI and LLM Apps", href: "/generative-ai-development", description: "RAG assistants, copilots, and AI product features." },
      { label: "DevOps Services", href: "/devops", description: "CI/CD, infrastructure as code, and observability." },
      { label: "Kubernetes Consulting", href: "/kubernetes", description: "Amazon EKS platforms, including GPU workloads." },
      { label: "FinOps", href: "/finops", description: "Cloud and AI cost visibility and optimization." },
      { label: "AI incident response", href: "/blogs/ai-incident-response-cloud-kubernetes", description: "Handling AI failures in cloud and Kubernetes systems." },
      { label: "Securing AI coding agents in CI/CD", href: "/blogs/securing-ai-coding-agents-ci-cd", description: "Controls for AI tools that touch your pipelines." },
    ],
  },
  cta: {
    heading: "Find out what your AI system is missing before users do.",
    body: "Show us an AI application that is live or close to launch. In a 30-minute call we will walk through how it is tested, observed, secured, and paid for, and name the gaps worth closing first.",
    label: "Book an AI production review",
  },
};

export default function LlmopsPage() {
  return <ProServicePage data={data} />;
}
