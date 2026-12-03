import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/saas-development");

const data: ProServiceData = {
  path: "/saas-development",
  hero: {
    eyebrow: "SaaS development company",
    title: "SaaS development from MVP to enterprise-ready.",
    highlight: "enterprise-ready",
    intro:
      "CodetoKloud plans, builds, and scales SaaS products with senior engineers who also own the cloud underneath. Multi-tenant architecture, SSO, billing, AI features, CI/CD, and observability are designed in from the first release, so growth does not force a rewrite. You own the code, the AWS accounts, and the documentation.",
    primaryCta: { label: "Book a SaaS strategy call", href: "/contact" },
    secondaryCta: { label: "See SaaS capabilities", href: "#svc-caps" },
  },
  console: {
    title: "example run · new tenant provisioning",
    lines: [
      { kind: "cmd", text: 'tenants.create({ plan: "team", sso: "saml" })' },
      { kind: "step", text: "provision: tenant record and row-level policy", meta: "postgres" },
      { kind: "step", text: "auth: SAML connection and default roles", meta: "sso · rbac" },
      { kind: "step", text: "billing: subscription and usage meter", meta: "stripe" },
      { kind: "step", text: "config: feature flags for plan tier", meta: "flags" },
      { kind: "warn", text: "custom domain waiting on DNS verification", meta: "async" },
      { kind: "ok", text: "tenant active, isolation tests passing", meta: "done" },
      { kind: "info", text: "metrics and cost tagged by tenant", meta: "otel" },
    ],
    footerLeft: "aws · multi-tenant · traced",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What is SaaS development?",
    answer:
      "SaaS development is the process of designing, building, and operating software delivered over the internet as a subscription service, where many customer organizations, called tenants, share one application. Beyond product features, it covers multi-tenant architecture and data isolation, authentication and roles, subscription billing, onboarding, security, uptime, and the cloud infrastructure and release process that let the product improve continuously.",
    detail:
      "CodetoKloud is a SaaS development company and AWS Advanced Tier Services Partner based in Hyderabad, India. The senior engineers who build your product also build and run its CI/CD, infrastructure as code, monitoring, and security controls, so the MVP you launch becomes the foundation for enterprise customers, not a demo you have to rebuild.",
    facts: [
      { label: "What we build", value: "SaaS MVPs, multi-tenant platforms, admin consoles, APIs, and AI product features" },
      { label: "Built in", value: "SSO and RBAC, subscription billing, tenant isolation, audit logging, and observability" },
      { label: "Where it runs", value: "Your AWS account, defined in Terraform and deployed through CI/CD" },
      { label: "Best fit", value: "Founders, product teams, and ISVs moving from first customers to enterprise buyers" },
    ],
  },
  capabilities: {
    eyebrow: "SaaS development services",
    heading: "Everything a SaaS product needs beyond its features.",
    intro:
      "Users judge a SaaS product on its features. Enterprise buyers also judge it on security, reliability, and how it handles their data. We build for both from the first release.",
    items: [
      {
        icon: "rocket",
        title: "MVP to first release",
        body: "A focused first version that proves the product with real customers, built on foundations you will not need to throw away.",
        points: ["Scope cut to the core workflow", "Production-grade environments from the start", "Analytics on key product events"],
      },
      {
        icon: "layers",
        title: "Multi-tenant architecture",
        body: "A tenant model chosen for your customers and compliance needs, from a shared schema with row-level security to dedicated databases.",
        points: ["Tenant data isolation with automated tests", "Per-tenant configuration and limits", "Protection from noisy neighbors"],
      },
      {
        icon: "lock",
        title: "Authentication, SSO, and RBAC",
        body: "Sign-up, login, and the enterprise identity features that larger customers ask for during procurement.",
        points: ["SAML and OIDC single sign-on", "Role-based access control", "Audit logs for admin actions"],
      },
      {
        icon: "receipt",
        title: "Subscriptions and billing",
        body: "Plans, trials, usage metering, invoices, and upgrades connected to a billing provider such as Stripe.",
        points: ["Seat-based and usage-based pricing", "Entitlements tied to plan tiers", "Webhook-driven billing state"],
      },
      {
        icon: "sparkles",
        title: "AI features in the product",
        body: "Summaries, smart search, assistants, and copilots added to your product with tenant-aware data access and cost control.",
        points: ["Retrieval scoped to each tenant", "Evaluations before every release", "AI usage and cost per tenant"],
        href: "/generative-ai-development",
      },
      {
        icon: "gauge",
        title: "Scale and reliability",
        body: "Infrastructure and operations that hold up as tenants and traffic grow, with the evidence enterprise security reviews ask for.",
        points: ["Observability and autoscaling", "Cost per tenant visibility", "SOC 2 readiness"],
        href: "/soc-2-compliance",
      },
    ],
  },
  useCases: {
    eyebrow: "SaaS scenarios",
    heading: "Common starting points for SaaS teams.",
    intro:
      "Most SaaS engagements begin at one of these moments. Each calls for a different first step, and we scope the work to match.",
    items: [
      {
        icon: "rocket",
        tag: "New product",
        title: "Building the first version",
        body: "Turn a validated idea into a first release that customers can sign up for, pay for, and rely on.",
      },
      {
        icon: "wrench",
        tag: "Hardening",
        title: "Stabilizing an MVP that grew fast",
        body: "Add tests, CI/CD, tenant isolation, and monitoring to a product that was built for demos and now has paying customers.",
      },
      {
        icon: "shield",
        tag: "Enterprise",
        title: "Passing enterprise security reviews",
        body: "Add SSO, RBAC, audit logs, and the security controls that procurement questionnaires and SOC 2 audits ask about.",
      },
      {
        icon: "cloud",
        tag: "ISV",
        title: "Moving single-tenant installs to SaaS",
        body: "Turn a product deployed separately for each customer into a multi-tenant service with one codebase and one release process.",
      },
      {
        icon: "brain",
        tag: "AI",
        title: "Shipping AI features customers will pay for",
        body: "Add AI features with tenant-scoped data, usage limits, and per-tenant cost tracking, so pricing reflects what each feature costs to run.",
      },
      {
        icon: "chart",
        tag: "Scale",
        title: "Controlling cloud cost as tenants grow",
        body: "Measure cost per tenant, right-size infrastructure, and add autoscaling, so you can see which customers and features drive spend.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver SaaS",
    heading: "From first release to enterprise-ready, in five stages.",
    intro:
      "The goal is to put a real product in front of customers early, without shortcuts that block your first enterprise deal later.",
    steps: [
      {
        title: "Product and tenancy discovery",
        body: "Define the core workflow, pricing model, tenant model, and compliance needs before writing code.",
        output: "an MVP scope and architecture decisions",
      },
      {
        title: "Foundations first",
        body: "Stand up environments, CI/CD, infrastructure as code, authentication, and tenant isolation.",
        output: "a deployable skeleton in your AWS account",
      },
      {
        title: "Build the MVP",
        body: "Ship core features in working slices, with billing and onboarding wired in from the start.",
        output: "a release customers can sign up for",
      },
      {
        title: "Launch and learn",
        body: "Release with monitoring, product analytics, and support paths, then prioritize using real usage.",
        output: "a monitored launch and a usage-driven backlog",
      },
      {
        title: "Scale for enterprise",
        body: "Add SSO, audit logs, autoscaling, cost per tenant, and SOC 2 readiness as buyers require them.",
        output: "an enterprise readiness roadmap",
      },
    ],
  },
  comparison: {
    eyebrow: "Why CodetoKloud",
    heading: "An MVP built to demo is not a product built to sell.",
    intro:
      "Speed matters early, but some shortcuts are expensive to undo once customers depend on the product. We move quickly on features and keep the foundations that enterprise buyers will check.",
    columns: ["MVP built to demo", "SaaS built to scale"],
    rows: [
      {
        label: "Tenancy",
        them: "Customer data separated by a query filter someone might forget",
        us: "Tenant isolation enforced in the data layer and covered by automated tests",
      },
      {
        label: "Identity",
        them: "Email and password only, with roles hard-coded",
        us: "SSO, RBAC, and audit logs designed in for enterprise buyers",
      },
      {
        label: "Billing",
        them: "Manual invoices or a single payment link",
        us: "Subscriptions, usage metering, and plan entitlements driven by the billing system",
      },
      {
        label: "Releases",
        them: "Manual deploys that the whole team dreads",
        us: "CI/CD with tests, preview environments, and rollback for every change",
      },
      {
        label: "Infrastructure",
        them: "Hand-built in a personal cloud account",
        us: "Terraform-defined environments in an AWS account the company owns",
      },
      {
        label: "Operations",
        them: "Outages reported by customers",
        us: "Metrics, traces, alerts, and cost tracked per tenant",
      },
      {
        label: "Compliance",
        them: "Security questionnaires answered with promises",
        us: "Encryption, logging, and access controls that support SOC 2 readiness",
      },
    ],
  },
  stack: {
    eyebrow: "SaaS technology stack",
    heading: "A stack chosen for multi-tenant products.",
    intro:
      "We favor widely used, well-supported technology so your product is easy to hire for and extend, and we work within your existing stack when you have one.",
    groups: [
      { label: "Application", items: ["TypeScript", "React", "Next.js", "Node.js", "Python", "FastAPI"] },
      { label: "Data and tenancy", items: ["PostgreSQL", "Row-level security", "Redis", "Amazon S3"] },
      { label: "Identity and billing", items: ["SAML and OIDC", "Amazon Cognito", "Stripe"] },
      { label: "Cloud and delivery", items: ["AWS", "Docker", "Amazon ECS", "Kubernetes", "Terraform", "GitHub Actions"] },
      { label: "Observability", items: ["OpenTelemetry", "Amazon CloudWatch", "Prometheus", "Grafana"] },
      { label: "AI features", items: ["Amazon Bedrock", "OpenAI", "Anthropic Claude", "pgvector"] },
    ],
  },
  bestFit: {
    heading: "We are a strong fit for your SaaS when…",
    intro:
      "If one or more of these describes your product today, a strategy call will show where to start.",
    items: [
      "You are building a new SaaS product and want the first release to hold up when real customers arrive.",
      "Your MVP found customers, but releases are slow, risky, or dependent on a single developer.",
      "Enterprise prospects are asking for SSO, audit logs, or a SOC 2 report you cannot provide yet.",
      "You sell software installed separately for each customer and want to move to a multi-tenant SaaS model.",
      "You want AI features in your product without losing control of data access or per-tenant cost.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "SaaS products we have built.",
    intro:
      "Multi-tenant platforms, AI-powered SaaS, and the compliance foundations enterprise buyers ask about.",
    items: [
      {
        href: "/multi-tenant-saas-pos-platform-case-study",
        tag: "Multi-tenant SaaS · Payments",
        title: "Multi-tenant SaaS with point of sale",
        body: "Booking, waitlists, kiosk check-in, point of sale with split tips, inventory, reporting, and Stripe payouts, configured per tenant and location.",
        metrics: ["Multi-location tenants", "Stripe payouts"],
      },
      {
        href: "/case-studies#ai-social-dm-sales-agent",
        tag: "MVP · Social selling",
        title: "AI sales agent for Instagram and Facebook DMs",
        body: "A SaaS that answers DMs like a trained sales rep, tracks which ad each lead came from, and follows up automatically.",
        metrics: ["Conversion analytics"],
        cta: "See the project",
      },
      {
        href: "/case-studies#agency-crm-onboarding",
        tag: "Sales CRM · Client portal",
        title: "Agency CRM with automated onboarding",
        body: "Winning a deal sends the contract, invoice, and welcome email, creates a Slack channel, and opens a portal where the client signs, pays, and books kickoff.",
        metrics: ["Automatic reminders"],
        cta: "See the project",
      },
      {
        href: "/soc-2-healthcare-aws-case-study",
        tag: "SOC 2 · Healthcare",
        title: "Rebuilt for a SOC 2 audit",
        body: "A healthcare platform storing patient records and billing data was rebuilt on Multi-AZ AWS with audit logging, encryption, and role-based access, which helped unblock enterprise deals that compliance gaps had stalled.",
        metrics: ["Passed SOC 2 audit", "99.99% uptime"],
      },
    ],
  },
  testimonial: {
    quote:
      "Their combination of deep technical expertise, structured execution, and consistent communication made them a valuable partner throughout the engagement. The collaboration was efficient, organized, and results-driven.",
    name: "Anonymous",
    title: "CEO, Media Company",
  },
  faq: {
    heading: "SaaS development FAQs",
    intro: "Answers to what founders and product leaders ask before building or scaling a SaaS product.",
    items: [
      {
        question: "How much does it cost to build a SaaS product?",
        answer:
          "SaaS development cost depends on the scope of the core workflow, the number of user roles, integrations, billing complexity, the tenant model, enterprise features such as SSO and audit logs, compliance needs, and AI features. Ongoing cloud and third-party service costs come on top. A short discovery phase turns those factors into a scoped estimate you can plan around.",
      },
      {
        question: "How long does SaaS MVP development take?",
        answer:
          "An MVP timeline depends on how tightly the first release is scoped, the integrations it needs, billing and onboarding requirements, and how quickly product decisions get made. Putting CI/CD, infrastructure as code, and tenant isolation in place first is a small early investment that avoids a costly rebuild later. We share a phased plan once discovery is complete.",
      },
      {
        question: "What is multi-tenant SaaS architecture?",
        answer:
          "Multi-tenant SaaS architecture lets many customer organizations share one application while keeping each tenant's data separate. Common models are a shared database with a tenant ID and row-level security, a separate schema per tenant, or a dedicated database per tenant. The right choice balances isolation requirements, compliance, cost, and operational effort, and many products mix models by plan tier.",
      },
      {
        question: "Who owns the code and cloud accounts for our SaaS product?",
        answer:
          "You do. CodetoKloud builds in repositories and AWS accounts owned by your company from the start, or moves them there under an agreed plan. Infrastructure is defined in Terraform and documented with runbooks, so your team, a future hire, or another vendor can operate and extend the product without depending on us.",
      },
      {
        question: "What tech stack is best for SaaS development?",
        answer:
          "Choose a widely used stack your future team can hire for. A common, dependable choice is TypeScript with React and Next.js, a Node.js or Python API, PostgreSQL with row-level security for tenant isolation, Stripe for billing, and AWS with Terraform and CI/CD. We adjust for your existing code, performance needs, and the skills of your in-house engineers.",
      },
      {
        question: "Can you take over and scale an existing SaaS codebase?",
        answer:
          "Yes. We start with a review of the codebase, tenant isolation, authentication, deployment process, infrastructure, and cloud spend. Then we stabilize the product with CI/CD, automated tests, and monitoring before adding features or enterprise capabilities. We recommend rebuilding a component only when the current design blocks security, scale, or safe releases.",
      },
      {
        question: "When does a SaaS company need SSO, audit logs, and SOC 2?",
        answer:
          "Usually when you start selling to larger organizations. Enterprise buyers often require single sign-on, role-based access, audit logs, and a SOC 2 report during procurement. Designing the identity model and logging early makes these far easier to add. We build the technical controls and evidence trail, and work alongside your auditor rather than replacing one.",
      },
      {
        question: "Do you support the SaaS product after launch?",
        answer:
          "Yes. Options include ongoing feature development, a managed retainer for monitoring, scaling, security updates, and incident response, or a documented handoff to your in-house team. Many SaaS teams combine an internal product team with our support for the cloud platform, release pipeline, and enterprise readiness work.",
      },
    ],
  },
  related: {
    heading: "SaaS services, industries, and guides",
    links: [
      { label: "Custom Software Development", href: "/custom-software-development", description: "Web platforms, internal tools, APIs, and integrations." },
      { label: "SaaS and ISVs", href: "/saas-isv", description: "AWS, DevOps, and EKS for software companies." },
      { label: "Generative AI Development", href: "/generative-ai-development", description: "RAG assistants, copilots, and AI product features." },
      { label: "SOC 2 Compliance", href: "/soc-2-compliance", description: "Technical controls and evidence for SOC 2 audits." },
      { label: "DevOps Services", href: "/devops", description: "CI/CD, infrastructure as code, and GitOps." },
      { label: "Kubernetes and Amazon EKS", href: "/kubernetes", description: "Container platforms for multi-service products." },
      { label: "UI and UX Design", href: "/ui-ux", description: "Onboarding flows and product interfaces users understand." },
      { label: "Engagement Models", href: "/engagement-models", description: "Fixed-scope projects, managed retainers, and assessments." },
    ],
  },
  cta: {
    heading: "Plan a SaaS product that is ready for its first enterprise customer.",
    body: "Tell us where the product is today, from idea to paying customers. In a strategy call we will identify the biggest technical risks, the right tenant model, and the first scope worth building.",
    label: "Book a SaaS strategy call",
  },
};

export default function SaasDevelopmentPage() {
  return <ProServicePage data={data} />;
}
