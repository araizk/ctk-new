import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/web-solutions");

const data: ProServiceData = {
  path: "/web-solutions",
  hero: {
    eyebrow: "Custom web application development",
    title: "Web application development for portals, dashboards, and SaaS.",
    highlight: "portals, dashboards, and SaaS",
    intro:
      "CodetoKloud designs and builds customer portals, internal tools, dashboards, marketplaces, and SaaS products with TypeScript, React, and Next.js, then ships them with CI/CD, infrastructure as code, and monitoring on AWS. AI features such as document checks, smart search, and assistants fit into the same architecture, and you own the code and cloud accounts from the first commit.",
    primaryCta: { label: "Discuss a web application", href: "/contact" },
    secondaryCta: { label: "See what we build", href: "#svc-caps" },
  },
  console: {
    title: "example run · feature to production",
    lines: [
      { kind: "cmd", text: "git push origin feature/portal-invoice-history" },
      { kind: "step", text: "ci: type-check, unit and integration tests", meta: "actions" },
      { kind: "step", text: "a11y: keyboard and contrast checks on preview", meta: "axe" },
      { kind: "warn", text: "LCP budget exceeded on /orders → fix required", meta: "lighthouse" },
      { kind: "ok", text: "image sizing fixed, performance budgets pass", meta: "ci" },
      { kind: "step", text: "e2e: sign-in, search, and export journeys", meta: "playwright" },
      { kind: "ok", text: "deployed to production with rollback ready", meta: "done" },
      { kind: "info", text: "release tagged in logs, metrics, and alerts", meta: "otel" },
    ],
    footerLeft: "next.js · github actions · aws",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What is custom web application development?",
    answer:
      "Custom web application development is the design and engineering of browser-based software around specific users, workflows, data, and business rules. Unlike a template website, the interface, integrations, application logic, and infrastructure are built to support how the organization actually operates, whether that is a customer portal, an internal tool, a dashboard, or a SaaS product.",
    detail:
      "CodetoKloud combines product discovery, UI and UX design, full-stack engineering, AWS deployment, and release automation. The same senior team builds the application and the pipeline and cloud it runs on, so the result is a web product your team can own, operate, and improve after launch.",
    facts: [
      { label: "What we build", value: "Customer portals, SaaS products, internal tools, dashboards, and marketplaces" },
      { label: "Core stack", value: "TypeScript, React, Next.js, Node.js, PostgreSQL, and AWS" },
      { label: "Built in", value: "Accessibility, performance budgets, technical SEO, CI/CD, and monitoring" },
      { label: "Ownership", value: "Your repositories, cloud accounts, and documentation from the start" },
    ],
  },
  capabilities: {
    eyebrow: "Web development services",
    heading: "Web products built around your users, data, and rules.",
    intro:
      "Every engagement connects user experience, software engineering, cloud operations, and a practical ownership model, so the application keeps working well after launch.",
    items: [
      {
        icon: "users",
        title: "Customer and partner portals",
        body: "Self-service portals where customers and partners see orders, documents, invoices, and requests, connected to the systems that hold that data.",
        points: ["Role-based access", "Document and invoice history", "Single sign-on options"],
      },
      {
        icon: "layers",
        title: "SaaS products",
        body: "Multi-tenant web products with tenant settings, roles, subscriptions, and payments, built to grow from the first release.",
        points: ["Tenant isolation and roles", "Billing and payments", "Admin and customer views"],
        href: "/saas-development",
      },
      {
        icon: "dashboard",
        title: "Internal tools and admin consoles",
        body: "Replace spreadsheets and email chains with tools built around how your team works, with approvals, history, and permissions.",
        points: ["Workboards and queues", "Approval steps and audit logs", "Per-area view and edit rights"],
      },
      {
        icon: "chart",
        title: "Dashboards and reporting",
        body: "Bring data from CRM, marketing, and operations systems into one view with charts, filters, and exports people can act on.",
        points: ["Data from several APIs", "Campaign and operations views", "CSV and Excel exports"],
      },
      {
        icon: "globe",
        title: "Marketplaces and listing platforms",
        body: "Listings with search, maps, saved favorites, buyer and seller chat, and paid placement, with authentication and payments built in.",
        points: ["Search and map views", "Messaging between users", "Payments and paid boosts"],
      },
      {
        icon: "plug",
        title: "APIs and business integrations",
        body: "Connect payment, identity, CRM, accounting, messaging, and internal systems through documented interfaces with controlled error handling.",
        points: ["REST APIs and webhooks", "Retries and idempotency", "Versioned, documented contracts"],
        href: "/custom-software-development",
      },
      {
        icon: "sparkles",
        title: "AI features",
        body: "Add AI where it removes manual work: checking invoices against purchase orders, searching in plain language, or answering questions from your data.",
        points: ["Document checks with OCR", "AI search and assistants", "Evaluations before release"],
        href: "/ai",
      },
      {
        icon: "gauge",
        title: "Performance, accessibility, and technical SEO",
        body: "Test loading behavior, responsive layouts, semantic markup, keyboard access, metadata, crawlability, and Core Web Vitals where they affect users.",
        points: ["Performance budgets in CI", "Keyboard and screen reader checks", "Crawlable, structured pages"],
      },
      {
        icon: "cloud",
        title: "AWS deployment and handover",
        body: "Deployment automation, hosting, observability, environment documentation, and a practical handoff so your team keeps control.",
        points: ["Infrastructure as code", "Logs, metrics, and alerts", "Runbooks and documentation"],
        href: "/devops",
      },
    ],
  },
  useCases: {
    eyebrow: "Common projects",
    heading: "Where a custom web application pays off.",
    intro:
      "Custom development is most valuable when a template site or a stack of plug-ins forces workarounds. These are common starting points.",
    items: [
      {
        icon: "workflow",
        tag: "Operations",
        title: "Replacing a spreadsheet that runs the business",
        body: "Turn growing spreadsheets into a role-based application with validation, history, escalations, and data synced from the systems you already use.",
      },
      {
        icon: "users",
        tag: "Customers",
        title: "Self-service customer portal",
        body: "Give customers one place for orders, documents, bookings, and support, so your staff answer fewer status questions.",
      },
      {
        icon: "chart",
        tag: "Reporting",
        title: "One dashboard across many tools",
        body: "Pull metrics from CRM and marketing platform APIs into a single dashboard instead of exporting and merging reports by hand.",
      },
      {
        icon: "globe",
        tag: "Marketplace",
        title: "Listing and marketplace platforms",
        body: "Let sellers publish listings, buyers search and message them, and the business earn from paid placement.",
      },
      {
        icon: "repeat",
        tag: "Modernization",
        title: "Modernizing a slow legacy web app",
        body: "Stabilize an aging application with tests, a deployment pipeline, and monitoring, then modernize it in stages instead of a risky rewrite.",
      },
      {
        icon: "brain",
        tag: "AI",
        title: "Adding AI to an existing web app",
        body: "Add document checks, plain-language search, or an assistant to software you already run, with data access and evaluation designed alongside it.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver",
    heading: "How we take a web product to launch.",
    intro:
      "Each stage produces something your stakeholders can review before the next level of investment.",
    steps: [
      {
        title: "Define users, outcomes, and scope",
        body: "Map the primary users, jobs, integrations, content, constraints, and business measures, then separate launch needs from later ideas.",
        output: "a prioritized launch scope",
      },
      {
        title: "Validate experience and architecture",
        body: "Review user flows, interface direction, data model, security needs, and AWS architecture before full implementation.",
        output: "approved flows and architecture",
      },
      {
        title: "Set up the foundations",
        body: "Create repositories, environments, CI/CD, and infrastructure as code in your accounts before feature work starts.",
        output: "a working pipeline to a live environment",
      },
      {
        title: "Build in reviewable increments",
        body: "Deliver working slices with tests, code review, and a preview environment, checked against acceptance criteria.",
        output: "reviewable software every iteration",
      },
      {
        title: "Launch, measure, and transfer",
        body: "Complete production checks, monitor the release, document the system, and plan improvements from real usage.",
        output: "a monitored release and handoff docs",
      },
    ],
  },
  comparison: {
    eyebrow: "Why custom",
    heading: "When a template or plug-in stack stops fitting.",
    intro:
      "Website builders and plug-ins are a good fit for simple sites. Once the product depends on roles, workflows, integrations, and data, a custom application is usually cheaper to run and easier to change.",
    columns: ["Template site or plug-in stack", "Custom web application"],
    rows: [
      {
        label: "Roles and workflows",
        them: "Limited to what the theme or plug-ins support",
        us: "Modeled on your actual roles, approvals, and data",
      },
      {
        label: "Integrations",
        them: "Plug-ins with unclear error handling",
        us: "Documented APIs with retries, logging, and alerts",
      },
      {
        label: "Performance",
        them: "Page weight grows with every plug-in",
        us: "Performance budgets checked before each release",
      },
      {
        label: "Accessibility",
        them: "Depends on the theme",
        us: "Semantic markup and keyboard access built and tested",
      },
      {
        label: "Data and security",
        them: "Data spread across third-party services",
        us: "Your database and cloud account, with least-privilege access",
      },
      {
        label: "Change over time",
        them: "Upgrades can break customizations",
        us: "Tests and a deployment pipeline make changes safe",
      },
      {
        label: "AI readiness",
        them: "Data locked inside plug-ins",
        us: "Clean APIs and structured data that AI features can use",
      },
    ],
  },
  stack: {
    eyebrow: "Technology",
    heading: "Mainstream web technology your team can maintain.",
    intro:
      "We select a maintainable stack around the product, team, integrations, performance needs, and AWS operating model. If you already have a stack, we work within it.",
    groups: [
      { label: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
      { label: "Backend and APIs", items: ["Node.js", "Python", "REST and webhooks", "GraphQL"] },
      { label: "Data", items: ["PostgreSQL", "Supabase", "Amazon Aurora", "Amazon S3"] },
      { label: "Auth and payments", items: ["Clerk", "SSO and SAML", "Stripe"] },
      { label: "Cloud and delivery", items: ["AWS", "Docker", "Terraform", "GitHub Actions"] },
    ],
  },
  bestFit: {
    heading: "Custom web development is the right fit when…",
    intro:
      "A custom build is most valuable when the product needs more than a standard marketing template or a collection of plug-ins.",
    items: [
      "You are launching a SaaS product, customer portal, or internal application with specific user roles and workflows.",
      "A slow or fragile legacy application is limiting releases, integrations, or customer experience.",
      "The product needs to connect business systems, APIs, payments, identity, or regulated data.",
      "Technical SEO, accessibility, or Core Web Vitals are being blocked by the current platform.",
      "You want ownership of the code and AWS infrastructure instead of long-term platform lock-in.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "Web applications we have built.",
    intro:
      "Selected web platforms from client projects. Clients stay anonymous unless they agreed to be named.",
    items: [
      {
        href: "/ai-leasing-renewal-agent-case-study",
        tag: "Web platform · Property management",
        title: "Property operations platform with an AI agent",
        body: "Replaced growing spreadsheets with one role-based web app synced from AppFolio, then added an AI agent that prepares lease renewals for staff to approve.",
        metrics: ["Role-based access", "AppFolio API sync"],
      },
      {
        href: "/multi-tenant-saas-pos-platform-case-study",
        tag: "SaaS · Multi-tenant",
        title: "Multi-tenant SaaS with booking, POS, and Stripe",
        body: "Each shop gets its own admin, locations, staff roles, booking, walk-in queue, point of sale, inventory, and reports, with Stripe payments and payouts.",
        metrics: ["Multi-location tenants", "Split tips"],
      },
      {
        href: "/case-studies#property-listing-marketplace",
        tag: "Marketplace · Real estate",
        title: "Global property listing marketplace",
        body: "Owners list homes for rent or sale and pay to boost listings. Buyers search by country, view maps, save favorites, and chat with sellers.",
        metrics: ["Live", "Paid listing boosts"],
        cta: "See the project",
      },
    ],
  },
  testimonial: {
    quote:
      "CodetoKloud consistently delivered high-quality results and proved to be a trusted technology partner. We look forward to continuing our collaboration on future projects.",
    name: "Anonymous",
    title: "CEO, IT Services Company",
  },
  faq: {
    heading: "Web application development FAQs",
    intro: "Answers about scope, cost, modernization, ownership, AI features, technical SEO, and support.",
    items: [
      {
        question: "What types of web products does CodetoKloud build?",
        answer:
          "CodetoKloud builds customer portals, SaaS applications, internal operations tools, dashboards, marketplaces, and API-backed websites. The recommended architecture depends on user roles, data, integrations, traffic, compliance needs, and the team that will operate it.",
      },
      {
        question: "How much does custom web application development cost?",
        answer:
          "Cost depends on the number of user roles and workflows, integrations, data migration, design depth, compliance requirements, and the support you need after launch. A short discovery phase turns those factors into a scoped estimate, which is more reliable than a number given before the work is understood.",
      },
      {
        question: "Which technologies do you use for web applications?",
        answer:
          "For most projects we recommend TypeScript with React and Next.js on the frontend, Node.js or Python on the backend, PostgreSQL for data, and AWS for hosting, deployed through CI/CD with infrastructure as code. We adjust for your existing systems, integration needs, performance requirements, and in-house skills.",
      },
      {
        question: "Can you improve an existing web application instead of rebuilding it?",
        answer:
          "Yes. We first identify whether the main constraint is performance, usability, maintainability, security, search visibility, or infrastructure. We can then improve targeted areas, modernize the application in stages, or recommend a rebuild when incremental work would keep too much risk in place.",
      },
      {
        question: "Can you add AI features to our web application?",
        answer:
          "Yes. Common examples are checking invoices against purchase orders with OCR and AI, plain-language search over your own data, assistants that answer from approved sources, and AI-drafted text that a person reviews. We design data access, evaluation, cost tracking, and monitoring alongside the feature so it can be released and maintained safely.",
      },
      {
        question: "Do you include technical SEO and accessibility?",
        answer:
          "We include semantic page structure, crawlable content, metadata support, responsive behavior, keyboard access, and performance checks in the build. Broader content strategy, ongoing search optimization, and formal accessibility certification require a defined scope.",
      },
      {
        question: "Who owns the code and AWS infrastructure?",
        answer:
          "The engagement is designed so your organization keeps control of the source code, cloud accounts, deployment configuration, and project documentation. We agree on repository access, environments, and handoff responsibilities at the start.",
      },
      {
        question: "What happens after the web application launches?",
        answer:
          "We can provide a structured warranty period, planned enhancements, operational support, or a documented handoff to your team. The right model depends on release frequency, internal ownership, response expectations, and the complexity of the system.",
      },
    ],
  },
  related: {
    heading: "Related services and projects",
    links: [
      { label: "Custom Software Development", href: "/custom-software-development", description: "Web platforms, internal tools, APIs, and integrations." },
      { label: "SaaS Development", href: "/saas-development", description: "Multi-tenant SaaS products from first release onward." },
      { label: "Mobile App Development", href: "/mobile-app", description: "iOS and Android apps with secure cloud backends." },
      { label: "UI and UX Design", href: "/ui-ux", description: "User journeys, prototypes, and design systems." },
      { label: "AI Automation and Development", href: "/ai", description: "AI agents, LLM apps, and workflow automation." },
      { label: "DevOps Services", href: "/devops", description: "CI/CD, infrastructure as code, and GitOps." },
      { label: "Multi-Tenant SaaS Case Study", href: "/multi-tenant-saas-pos-platform-case-study", description: "Booking, point of sale, and Stripe payouts per tenant." },
      { label: "More AI and Software Projects", href: "/case-studies#portfolio", description: "Web platforms, dashboards, mobile apps, and AI automation." },
    ],
  },
  cta: {
    heading: "Turn the product idea into a buildable plan.",
    body: "Share the users, workflows, current platform, integrations, and launch goal. We will help you identify the right first scope and the main technical decisions.",
    label: "Book a product review",
  },
};

export default function WebSolutionsPage() {
  return <ProServicePage data={data} />;
}
