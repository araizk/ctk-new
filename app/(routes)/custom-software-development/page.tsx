import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/custom-software-development");

const data: ProServiceData = {
  path: "/custom-software-development",
  hero: {
    eyebrow: "Custom software development company",
    title: "Custom software development that ships ready to run.",
    highlight: "ready to run",
    intro:
      "Senior CodetoKloud engineers build your web platform, internal tools, APIs, and integrations, along with the CI/CD pipeline, infrastructure as code, security controls, and monitoring the software runs on. It launches ready for real users and ready for AI features, and you own every repository, cloud account, and document from the first commit.",
    primaryCta: { label: "Book a strategy call", href: "/contact" },
    secondaryCta: { label: "See what we build", href: "#svc-caps" },
  },
  console: {
    title: "example run · pull request to production",
    lines: [
      { kind: "cmd", text: "git push origin feature/invoice-export" },
      { kind: "step", text: "ci: lint, type-check, unit tests", meta: "actions" },
      { kind: "step", text: "security: dependency and secret scan", meta: "sast" },
      { kind: "ok", text: "preview environment ready for review", meta: "terraform" },
      { kind: "step", text: "e2e: critical user journeys on preview", meta: "playwright" },
      { kind: "warn", text: "schema migration detected → manual approval", meta: "gate" },
      { kind: "ok", text: "approved, deployed with rollback ready", meta: "done" },
      { kind: "info", text: "release tagged in logs, traces, and alerts", meta: "otel" },
    ],
    footerLeft: "github actions · terraform · aws",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What is custom software development?",
    answer:
      "Custom software development is the design, engineering, and operation of software built around one organization's users, workflows, data, and rules instead of bought off the shelf. It covers web platforms, customer portals, internal tools, APIs, system integrations, and mobile apps. A complete engagement includes discovery, architecture, UX, coding, testing, deployment automation, cloud infrastructure, security, documentation, and support after launch.",
    detail:
      "CodetoKloud is a custom software development company and AWS Advanced Tier Services Partner based in Hyderabad, India. The same senior engineers build the application and the delivery pipeline and cloud it runs on, so your software ships with CI/CD, infrastructure as code, security, and observability from day one, and you keep full ownership of the code, cloud accounts, and documentation.",
    facts: [
      { label: "What we build", value: "Web platforms, customer portals, internal tools, APIs, integrations, mobile apps, and AI features" },
      { label: "Core stack", value: "TypeScript, React, Next.js, Node.js, Python, PostgreSQL, and AWS" },
      { label: "Shipped with", value: "CI/CD, infrastructure as code, automated tests, security controls, and monitoring" },
      { label: "Ownership", value: "Your repositories, your cloud accounts, and your documentation from the start" },
    ],
  },
  capabilities: {
    eyebrow: "Development services",
    heading: "One senior team for the product, the pipeline, and the cloud.",
    intro:
      "Start with a single application or a set of connected systems. Every build includes the engineering practices that keep software reliable, secure, and easy to change long after launch.",
    items: [
      {
        icon: "globe",
        title: "Web platforms and customer portals",
        body: "Browser-based products for customers, partners, and staff, with role-based access, responsive interfaces, and the integrations behind them.",
        points: ["Customer and partner portals", "Role-based access and audit trails", "Performance and accessibility checks"],
        href: "/web-solutions",
      },
      {
        icon: "dashboard",
        title: "Internal tools and dashboards",
        body: "Replace spreadsheets, email chains, and manual re-keying with tools built around how your operations team actually works.",
        points: ["Admin consoles and back-office apps", "Operational and reporting dashboards", "Approval steps and change history"],
      },
      {
        icon: "plug",
        title: "APIs and system integrations",
        body: "Documented APIs and dependable connections between your CRM, ERP, billing, identity provider, and internal systems.",
        points: ["REST APIs and webhooks", "Retries, idempotency, and error handling", "Versioned, documented contracts"],
      },
      {
        icon: "repeat",
        title: "Legacy modernization",
        body: "Move aging applications to a maintainable codebase and managed cloud services in stages, without a risky all-at-once rewrite.",
        points: ["Codebase and architecture assessment", "Module-by-module replacement", "Containers and managed databases"],
        href: "/cloud-migration",
      },
      {
        icon: "mobile",
        title: "Mobile apps",
        body: "iOS and Android apps, native or cross-platform, connected to the same APIs, identity, and cloud backend as your web product.",
        points: ["React Native and Flutter", "Shared backend and authentication", "App Store and Google Play releases"],
        href: "/mobile-app",
      },
      {
        icon: "sparkles",
        title: "AI features",
        body: "Add smart search, summaries, document processing, and assistants to your software, on an architecture designed to support them.",
        points: ["Retrieval over your own data", "Evaluations before every release", "Per-feature cost tracking"],
        href: "/ai",
      },
      {
        icon: "users",
        title: "Product discovery and UX",
        body: "User flows, wireframes, and interface design validated with stakeholders before the largest engineering investment.",
        points: ["Journey mapping and wireframes", "Clickable prototypes", "Reusable component systems"],
        href: "/ui-ux",
      },
      {
        icon: "git",
        title: "CI/CD and cloud infrastructure",
        body: "The delivery pipeline and cloud environments are part of the build, not an afterthought handed to someone else at launch.",
        points: ["Automated build, test, and deploy", "Terraform-defined environments", "Logs, metrics, traces, and alerts"],
        href: "/devops",
      },
      {
        icon: "shield",
        title: "Security built in",
        body: "Access control, secrets management, encryption, and dependency scanning designed in from the first sprint, not bolted on before an audit.",
        points: ["Least-privilege cloud access", "Secrets kept out of code", "SOC 2 and HIPAA-aware design"],
        href: "/security-and-compliance",
      },
    ],
  },
  useCases: {
    eyebrow: "Common projects",
    heading: "Where custom software earns its cost.",
    intro:
      "Custom development makes the most sense when off-the-shelf tools force workarounds, or when the software itself is part of how you serve customers. These are common starting points.",
    items: [
      {
        icon: "users",
        tag: "Customers",
        title: "Self-service customer portal",
        body: "Give customers one place to see orders, documents, invoices, and support history, connected to the systems that already hold that data.",
      },
      {
        icon: "workflow",
        tag: "Operations",
        title: "Replacing spreadsheet workflows",
        body: "Turn the spreadsheets and email threads that run a core process into an application with validation, permissions, history, and reporting.",
      },
      {
        icon: "network",
        tag: "Integration",
        title: "Connecting systems that do not talk",
        body: "Sync data between CRM, ERP, billing, and line-of-business tools through an integration layer with logging and clear failure handling.",
      },
      {
        icon: "wrench",
        tag: "Modernization",
        title: "Rescuing a fragile legacy app",
        body: "Stabilize an application that only one person understands, add tests and a deployment pipeline, then modernize it piece by piece.",
      },
      {
        icon: "rocket",
        tag: "New product",
        title: "Launching a new digital product",
        body: "Take a new product from scope to first release with the architecture, environments, and release process in place before real users arrive.",
      },
      {
        icon: "brain",
        tag: "AI",
        title: "Adding AI to an existing system",
        body: "Add document processing, search, or an assistant to software you already run, with data access, evaluation, and monitoring designed alongside it.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver",
    heading: "How a custom build moves from idea to production.",
    intro:
      "Each stage ends with something you can review, so decisions are made on working software and evidence rather than slide decks.",
    steps: [
      {
        title: "Discovery and scope",
        body: "Map users, workflows, integrations, data, and constraints, then separate launch needs from later ideas.",
        output: "a prioritized scope and delivery plan",
      },
      {
        title: "Foundations first",
        body: "Set up repositories, environments, CI/CD, and infrastructure as code before feature work starts.",
        output: "a working pipeline to a live environment",
      },
      {
        title: "Build in working slices",
        body: "Ship features in short increments, each with tests, code review, and a preview environment for stakeholders.",
        output: "reviewable software every sprint",
      },
      {
        title: "Harden and launch",
        body: "Run security, performance, and failure-mode checks, then release with monitoring and a rollback plan.",
        output: "a monitored production release",
      },
      {
        title: "Hand off or operate",
        body: "Transfer ownership with documentation and runbooks, or keep us on for support and new features.",
        output: "runbooks, docs, and a support plan",
      },
    ],
  },
  comparison: {
    eyebrow: "Why CodetoKloud",
    heading: "Working features are only part of what you are buying.",
    intro:
      "Many outsourced builds deliver features and leave the client to sort out deployment, hosting, and security. We treat those as part of the product, because they decide how quickly and safely you can change it later.",
    columns: ["Typical outsourced build", "CodetoKloud engineering"],
    rows: [
      {
        label: "Ownership",
        them: "Code and hosting sit in the vendor's accounts until a handover that may never fully happen",
        us: "Your repositories and cloud accounts from the first commit, with access you control",
      },
      {
        label: "CI/CD",
        them: "Manual deployments added late, often known by one person",
        us: "Automated build, test, and deploy pipeline in place before feature work begins",
      },
      {
        label: "Infrastructure",
        them: "Servers configured by hand and hard to reproduce",
        us: "Infrastructure as code with Terraform, so every environment can be reviewed and rebuilt",
      },
      {
        label: "Security",
        them: "Reviewed at the end, if a customer asks",
        us: "Least-privilege access, secrets management, dependency scanning, and encryption from the start",
      },
      {
        label: "Observability",
        them: "Problems discovered when users report them",
        us: "Logs, metrics, traces, and alerts tied to each release",
      },
      {
        label: "Documentation and handoff",
        them: "Sparse notes and a knowledge gap when the vendor leaves",
        us: "Architecture docs, runbooks, and a planned handoff your team can operate from",
      },
      {
        label: "AI readiness",
        them: "Tangled data and tightly coupled code that turn AI features into a rewrite",
        us: "Clean APIs, structured data, and monitoring that let you add AI features without starting over",
      },
    ],
  },
  stack: {
    eyebrow: "Technology",
    heading: "Mainstream technology your next hire already knows.",
    intro:
      "We choose widely adopted, well-supported tools so the software is easy to hire for, maintain, and extend. If you already have a stack, we work within it.",
    groups: [
      { label: "Frontend", items: ["React", "Next.js", "TypeScript"] },
      { label: "Backend and APIs", items: ["Node.js", "Python", "FastAPI", "REST and webhooks"] },
      { label: "Data", items: ["PostgreSQL", "Amazon Aurora", "Amazon S3"] },
      { label: "Mobile", items: ["React Native", "Flutter"] },
      { label: "Cloud and delivery", items: ["AWS", "Docker", "Terraform", "GitHub Actions"] },
    ],
  },
  bestFit: {
    heading: "Custom software is a strong fit when…",
    intro:
      "If two or more of these apply, a short scoping call will usually show whether to build, buy, or extend what you already have.",
    items: [
      "Off-the-shelf tools force your team into workarounds, duplicate data entry, or spreadsheets on the side.",
      "The software is part of how you serve customers or compete, so you need control over how it works.",
      "An existing application is hard to change, deploy, or support, and the original developers have moved on.",
      "Several systems need to share data reliably, with clear ownership of the integration logic.",
      "You want one accountable team for the application, its cloud infrastructure, and its release process.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "Software we have designed and built.",
    intro:
      "Web platforms, internal tools, and mobile apps from client projects.",
    items: [
      {
        href: "/ai-leasing-renewal-agent-case-study",
        tag: "Web platform · Property management",
        title: "Property operations platform",
        body: "Replaced scattered spreadsheets with one role-based web app synced to AppFolio, with a workboard, escalations, invitations, and a full audit log.",
        metrics: ["Role-based access", "AppFolio sync"],
      },
      {
        href: "/case-studies#enterprise-operations-workspace",
        tag: "Internal tools",
        title: "Enterprise operations workspace",
        body: "Subscriptions, HR, payroll, leave, and internal resources in one place, with AI and OCR invoice checks against purchase orders and per-area permissions.",
        metrics: ["View and edit permissions", "Audit logs"],
        cta: "See the project",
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
      "The CodetoKloud team demonstrated excellent collaboration, strong technical expertise, and clear communication throughout the project. Their professionalism made the entire engagement smooth and efficient.",
    name: "Shadab Husain",
    title: "President, eTechLogix Inc.",
  },
  faq: {
    heading: "Custom software development FAQs",
    intro: "Straight answers to what buyers ask before commissioning custom software.",
    items: [
      {
        question: "How much does custom software development cost?",
        answer:
          "Custom software development cost depends on the number of user roles and workflows, integrations with other systems, data migration, design depth, platforms such as web and mobile, compliance requirements, and the support you need after launch. A short discovery phase turns those factors into a scoped estimate, which is more reliable than a number given before anyone understands the work.",
      },
      {
        question: "Who owns the code and infrastructure after the project?",
        answer:
          "You do. With CodetoKloud, repositories, cloud accounts, domains, and third-party services are set up under your organization from the start, or moved there under an agreed plan. Infrastructure as code, architecture documentation, and runbooks are part of the deliverables, so your team or another vendor can operate and change the system without depending on us.",
      },
      {
        question: "How long does it take to build custom software?",
        answer:
          "Timeline depends on scope, the number and quality of integrations, data readiness, compliance review, and how quickly decisions get made. We deliver in working slices, so stakeholders review real software early and often instead of waiting for a single launch date. A phased plan with realistic milestones follows discovery, once the scope and technical risks are clear.",
      },
      {
        question: "Which tech stack is best for custom software development?",
        answer:
          "The best stack is one your team can hire for, maintain, and extend. For most projects we recommend TypeScript with React and Next.js on the frontend, Node.js or Python with FastAPI on the backend, PostgreSQL for data, and AWS for hosting. We adjust for your existing systems, integration needs, performance requirements, and in-house skills.",
      },
      {
        question: "Can you take over or extend an existing codebase?",
        answer:
          "Yes. We start with an assessment of code quality, test coverage, dependencies, deployment process, and infrastructure. Usually the first step is to stabilize: add CI/CD, automated tests, and monitoring so changes become safe. Then we extend or modernize the application in stages, and recommend a rewrite only when the current foundation blocks safe progress.",
      },
      {
        question: "Do you provide support and maintenance after launch?",
        answer:
          "Yes. Options include a warranty period after release, a managed retainer for monitoring, updates, and incident response, ongoing feature development, or a documented handoff to your in-house team. The right model depends on how often you release, who owns the system internally, and the response times your users expect.",
      },
      {
        question: "Should we build custom software or buy an off-the-shelf product?",
        answer:
          "Buy when a proven product covers your process without heavy workarounds and the process does not set you apart. Build when the workflow is specific to your business, when several systems must work together, or when the software is part of your customer experience. Many organizations combine both, using custom software to connect and extend purchased tools.",
      },
      {
        question: "What makes CodetoKloud different from other custom software development companies?",
        answer:
          "CodetoKloud builds the application and the delivery pipeline, cloud infrastructure, and security controls it runs on, with the same senior team. Software ships with CI/CD, infrastructure as code, and observability from day one, is ready for AI features, and lives in accounts you own. We are an AWS Advanced Tier Services Partner rated 4.9/5 on Clutch.",
      },
    ],
  },
  related: {
    heading: "Development services and guides",
    links: [
      { label: "SaaS Development", href: "/saas-development", description: "Multi-tenant SaaS products, from MVP to enterprise-ready." },
      { label: "Web Application Development", href: "/web-solutions", description: "Customer portals, dashboards, and web platforms on AWS." },
      { label: "Mobile App Development", href: "/mobile-app", description: "iOS and Android apps with secure cloud backends." },
      { label: "UI and UX Design", href: "/ui-ux", description: "User journeys, prototypes, and design systems." },
      { label: "AI Automation and Development", href: "/ai", description: "AI agents, LLM apps, and workflow automation." },
      { label: "DevOps Services", href: "/devops", description: "CI/CD, infrastructure as code, and GitOps." },
      { label: "Engagement Models", href: "/engagement-models", description: "Fixed-scope projects, managed retainers, and assessments." },
      { label: "Case Studies", href: "/case-studies", description: "Production results across cloud, DevOps, and security." },
    ],
  },
  cta: {
    heading: "Bring the system you need built, or the one you need fixed.",
    body: "In a 30-minute call we will talk through the users, workflows, and systems involved, then outline a sensible first scope, the main technical decisions, and how ownership will work.",
    label: "Book a strategy call",
  },
};

export default function CustomSoftwareDevelopmentPage() {
  return <ProServicePage data={data} />;
}
