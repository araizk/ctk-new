/**
 * Centralized JSON-LD structured data for GEO (Generative Engine Optimization).
 *
 * Verbatim business facts live here so every schema stays consistent. Placeholder
 * values are marked with `TODO:`, fill these in and they propagate everywhere.
 */

export const SITE_URL = "https://codetokloud.com";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const HOME_PAGE_ID = `${SITE_URL}/#webpage`;
const HOME_SERVICE_ID = `${SITE_URL}/#service`;
const HOME_FAQ_ID = `${SITE_URL}/#faq`;

/**
 * Sitewide Organization schema. Rendered once in the root layout.
 * `sameAs` links are placeholders, fill in the real profile URLs.
 */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: "CodetoKloud",
  legalName: "CodetoKloud Inc",
  url: SITE_URL,
  priceRange: "$$",
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/Images/logo.svg`,
  },
  slogan: "AI automation and software, engineered for production.",
  description:
    "CodetoKloud is an AI automation, software development, and DevOps company and AWS Advanced Tier Services Partner based in Hyderabad, India. It builds AI agents, LLM and RAG applications, AI workflow automation, custom software and SaaS products, and the secure AWS, DevOps, and Kubernetes platforms they run on.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  areaServed: "US",
  // Aggregate of 9 verified Clutch reviews (see utils/data/testimonials.ts).
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "9",
    bestRating: "5",
    worstRating: "1",
  },
  knowsAbout: [
    "AI automation",
    "AI agent development",
    "Generative AI",
    "Large language model applications",
    "Retrieval-augmented generation",
    "LLMOps",
    "Custom software development",
    "SaaS development",
    "Web application development",
    "Mobile app development",
    "DevOps",
    "Kubernetes",
    "Amazon EKS",
    "AWS cloud infrastructure",
    "Amazon Bedrock",
    "SOC 2 compliance",
    "HIPAA compliance",
    "PCI DSS compliance",
  ],
  sameAs: [
    "https://clutch.co/profile/codetokloud",
    "https://partners.amazonaws.com/partners/001aq000008YFg0AAG/",
    "https://www.linkedin.com/company/codetokloud-inc/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "info@codetokloud.com",
    areaServed: "US",
    availableLanguage: "English",
  },
};

/** Site identity for search engines and generative answer systems. */
export const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "CodetoKloud",
  description:
    "AI automation, AI agent development, custom software development, DevOps, and AWS cloud engineering services from CodetoKloud.",
  inLanguage: "en-US",
  publisher: { "@id": ORG_ID },
  copyrightHolder: { "@id": ORG_ID },
};

/** The canonical homepage and its relationship to the site and primary service. */
export const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": HOME_PAGE_ID,
  url: `${SITE_URL}/`,
  name: "AI Automation, Software Development & DevOps | CodetoKloud",
  description:
    "CodetoKloud builds AI agents, LLM applications, AI workflow automation, and custom software, and runs the DevOps and AWS cloud platforms behind them, for companies in the United States and other countries.",
  inLanguage: "en-US",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORG_ID },
  mainEntity: { "@id": HOME_SERVICE_ID },
  hasPart: { "@id": HOME_FAQ_ID },
};

const homeServiceItems = [
  {
    name: "AI agent development",
    description:
      "Custom AI agents that call tools and APIs and complete multi-step business tasks with approvals, audit logs, and evaluation.",
    path: "/ai-agent-development",
  },
  {
    name: "Generative AI and LLM applications",
    description:
      "RAG knowledge assistants, copilots, and generative AI product features grounded in company data with citations.",
    path: "/generative-ai-development",
  },
  {
    name: "AI workflow automation",
    description:
      "Document processing, request triage, data entry, and back-office automation connected to existing business systems.",
    path: "/ai-workflow-automation",
  },
  {
    name: "Custom software and SaaS development",
    description:
      "Web platforms, SaaS products, internal tools, APIs, and integrations built with CI/CD and secure cloud infrastructure.",
    path: "/custom-software-development",
  },
  {
    name: "Mobile app development",
    description:
      "Native and cross-platform mobile applications with secure AWS backends, analytics, and release automation.",
    path: "/mobile-app",
  },
  {
    name: "DevOps and CI/CD",
    description:
      "Automated build, test, release, rollback, infrastructure, and GitOps workflows.",
    path: "/devops",
  },
  {
    name: "Kubernetes and Amazon EKS",
    description:
      "Amazon EKS design, migration, security, operations, observability, autoscaling, and cost controls.",
    path: "/kubernetes",
  },
  {
    name: "LLMOps and AI infrastructure",
    description:
      "Evaluation pipelines, tracing, guardrails, cost controls, and secure AWS infrastructure for AI in production.",
    path: "/llmops",
  },
  {
    name: "Security and compliance engineering",
    description:
      "Technical cloud controls and evidence for SOC 2, HIPAA, and PCI DSS programs.",
    path: "/security-and-compliance",
  },
] as const;

/** Homepage service catalog, limited to services visibly presented on the page. */
export const homeServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": HOME_SERVICE_ID,
  name: "AI Automation, Software Development, and DevOps Services",
  serviceType: "AI development, software development, and DevOps consulting",
  url: `${SITE_URL}/`,
  description:
    "CodetoKloud builds AI agents, LLM applications, AI workflow automation, and custom software, and designs, secures, and operates the DevOps and AWS cloud platforms they run on.",
  provider: { "@id": ORG_ID },
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "CodetoKloud AI, software, and DevOps services",
    itemListElement: homeServiceItems.map((item) => ({
      "@type": "Offer",
      url: `${SITE_URL}${item.path}`,
      itemOffered: {
        "@type": "Service",
        name: item.name,
        description: item.description,
        url: `${SITE_URL}${item.path}`,
        provider: { "@id": ORG_ID },
        areaServed: {
          "@type": "Country",
          name: "United States",
        },
      },
    })),
  },
};

export interface BreadcrumbItem {
  name: string;
  /** Absolute URL */
  url: string;
}

/** Builds BreadcrumbList schema from an ordered list of crumbs. */
export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface ReviewInput {
  quote: string;
  name: string;
}

/** Builds Review schema items for client testimonials of the Organization. */
export function reviewsSchema(items: ReviewInput[]) {
  return items.map((item) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewBody: item.quote,
    author: { "@type": "Person", name: item.name },
    itemReviewed: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "CodetoKloud",
      url: SITE_URL,
    },
  }));
}

export interface ServiceSchemaInput {
  name: string;
  description: string;
  /** Route path, e.g. "/devops" */
  path: string;
  /** schema.org serviceType label */
  serviceType: string;
}

/** Builds a Service schema tied back to the Organization as provider. */
export function serviceSchema({
  name,
  description,
  path,
  serviceType,
}: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: `${SITE_URL}${path}`,
    provider: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "CodetoKloud",
      url: SITE_URL,
    },
    areaServed: "US",
  };
}

export interface OfferItem {
  name: string;
  description: string;
}

/** Builds a Service + OfferCatalog schema for engagement models / service offers. */
export function offerCatalogSchema(offers: OfferItem[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#offers`,
    name: "CodetoKloud Consulting Engagements",
    url: `${SITE_URL}${path}`,
    provider: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "CodetoKloud",
      url: SITE_URL,
    },
    areaServed: "US",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Consulting engagement models",
      itemListElement: offers.map((o) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: o.name,
          description: o.description,
        },
      })),
    },
  };
}

export interface BlogPostingInput {
  title: string;
  description: string;
  slug: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  categoryName?: string;
}

/** Builds a BlogPosting schema for an individual article. */
export function blogPostingSchema({
  title,
  description,
  slug,
  image,
  datePublished,
  dateModified,
  categoryName,
}: BlogPostingInput) {
  const url = `${SITE_URL}/blogs/${slug}`;
  const normalizedImage = image
    ? /^https?:\/\//i.test(image)
      ? image
      : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`
    : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    ...(normalizedImage ? { image: normalizedImage } : {}),
    datePublished,
    dateModified: dateModified || datePublished,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "CodetoKloud",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "CodetoKloud",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/Images/logo.svg`,
      },
    },
    ...(categoryName ? { articleSection: categoryName } : {}),
  };
}

export interface CaseStudyInput {
  title: string;
  description: string;
  /** Route path, e.g. "/ecs-pr-preview-environments" */
  path: string;
  image?: string;
  /** ISO date, e.g. "2026-11-30" */
  datePublished?: string;
  /** ISO date; defaults to datePublished when omitted */
  dateModified?: string;
}

/** Builds an Article schema for a case study, authored by the Organization. */
export function caseStudySchema({
  title,
  description,
  path,
  image,
  datePublished,
  dateModified,
}: CaseStudyInput) {
  const url = `${SITE_URL}${path}`;
  const normalizedImage = image
    ? /^https?:\/\//i.test(image)
      ? image
      : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`
    : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    ...(normalizedImage ? { image: normalizedImage } : {}),
    ...(datePublished
      ? { datePublished, dateModified: dateModified ?? datePublished }
      : {}),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "CodetoKloud",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "CodetoKloud",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/Images/logo.svg`,
      },
    },
  };
}

export interface LocalBusinessInput {
  /** City label, e.g. "Naperville, IL" */
  city: string;
  /** Route path, e.g. "/devops-consulting-naperville-il" */
  path: string;
  description: string;
}

/**
 * Builds a LocalBusiness (ProfessionalService) schema for a local landing page,
 * with areaServed set to the target city + Illinois, tied to the Organization.
 */
export function localBusinessSchema({
  city,
  path,
  description,
}: LocalBusinessInput) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}${path}#localbusiness`,
    name: `CodetoKloud, DevOps & Kubernetes Consulting in ${city}`,
    url: `${SITE_URL}${path}`,
    description,
    telephone: "+1-309-590-3617",
    priceRange: "$$",
    parentOrganization: { "@id": ORG_ID },
    address: {
      "@type": "PostalAddress",
      postOfficeBoxNumber: "9165",
      addressLocality: "Naperville",
      addressRegion: "IL",
      postalCode: "60567",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.7508,
      longitude: -88.1535,
    },
    areaServed: [
      { "@type": "City", name: city },
      { "@type": "State", name: "Illinois" },
    ],
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Builds a FAQPage schema from question/answer pairs. */
export function faqPageSchema(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Homepage FAQ source of truth. The homepage UI imports this same array so the
 * visible content and structured data always remain identical.
 */
export const homepageFaqItems = [
  {
    question: "What does CodetoKloud do?",
    answer:
      "CodetoKloud is an AI automation, software development, and DevOps company. We build AI agents, LLM and RAG applications, AI workflow automation, custom software, SaaS products, and mobile apps, and we design, secure, and operate the AWS, DevOps, and Kubernetes platforms they run on.",
  },
  {
    question: "What kinds of AI automation does CodetoKloud build?",
    answer:
      "Common projects include document and invoice processing, support ticket triage and resolution, internal knowledge assistants with cited answers, sales and CRM automation, voice and call intelligence, and AI features inside SaaS products. Each one is built with evaluations, guardrails, human approval for sensitive actions, and monitoring.",
  },
  {
    question: "Why choose an AI partner that also does DevOps?",
    answer:
      "Most AI projects stall between demo and production because reliability, security, deployment, and cost control are missing. CodetoKloud's DevOps and cloud engineering background means AI ships with CI/CD, infrastructure as code, evaluation pipelines, tracing, and budgets, on infrastructure your company owns.",
  },
  {
    question: "Which AI models and platforms do you work with?",
    answer:
      "CodetoKloud is model-agnostic. We work with OpenAI, Anthropic Claude, Amazon Bedrock, and open-weight models such as Llama and Mistral, and choose by measured quality, latency, privacy, and cost on each use case. We are an AWS Advanced Tier Services Partner, so AWS is our primary cloud.",
  },
  {
    question: "Do you build custom software and SaaS products?",
    answer:
      "Yes. CodetoKloud builds web platforms, customer portals, internal tools, APIs and integrations, SaaS products, and mobile apps, using stacks such as React, Next.js, TypeScript, Node.js, Python, and PostgreSQL. Delivery includes CI/CD, cloud infrastructure, and documentation, and clients own the code.",
  },
  {
    question: "How does an engagement start?",
    answer:
      "Start with a 30-minute strategy call about the workflow, product, or platform you want to improve. CodetoKloud confirms fit within one business day and recommends a focused first step, such as an AI opportunity assessment, a proof of value on real data, or a scoped build.",
  },
  {
    question: "Where is CodetoKloud based, and who do you work with?",
    answer:
      "CodetoKloud is based in Hyderabad, India, and works remotely with companies in the United States and other countries, including SaaS and software companies, healthcare, fintech and financial services, professional services, and growing businesses with operations-heavy teams.",
  },
] as const satisfies readonly FaqItem[];

/** FAQ entity for the visible homepage FAQ section. */
export const homeFaqSchema = {
  ...faqPageSchema(homepageFaqItems),
  "@id": HOME_FAQ_ID,
  url: `${SITE_URL}/#homepage-faq`,
  isPartOf: { "@id": HOME_PAGE_ID },
  inLanguage: "en-US",
};

/** Connected homepage entities emitted together in one server-rendered script. */
export const homepageSchemas = [
  webSiteSchema,
  homePageSchema,
  homeServiceSchema,
  homeFaqSchema,
];

/**
 * Service schema definitions for each core service, keyed by route path.
 * Descriptions use only verbatim business facts.
 */
export const coreServiceSchemas: Record<string, ReturnType<typeof serviceSchema>> = {
  "/cloud-service": serviceSchema({
    name: "Cloud Infrastructure (AWS)",
    serviceType: "Cloud infrastructure consulting",
    path: "/cloud-service",
    description:
      "AWS cloud infrastructure design, migration, and management from CodetoKloud, an AWS Advanced Tier Partner, delivering secure and scalable cloud platforms for US businesses.",
  }),
  "/devops": serviceSchema({
    name: "DevOps",
    serviceType: "DevOps consulting",
    path: "/devops",
    description:
      "DevOps consulting and implementation from CodetoKloud, CI/CD pipelines, automation, and infrastructure-as-code to accelerate delivery and improve reliability.",
  }),
  "/kubernetes": serviceSchema({
    name: "Kubernetes and Amazon EKS Consulting",
    serviceType: "Kubernetes and Amazon EKS consulting",
    path: "/kubernetes",
    description:
      "Kubernetes and Amazon EKS consulting from CodetoKloud, an AWS Advanced Tier Partner, EKS cluster design, GitOps with ArgoCD, Helm packaging, autoscaling, observability, cost optimization, and security hardening.",
  }),
  "/ai": serviceSchema({
    name: "AI Automation and AI Development Services",
    serviceType: "AI development and automation",
    path: "/ai",
    description:
      "CodetoKloud designs, builds, and operates AI agents, LLM applications, and AI workflow automation with evaluations, guardrails, integrations, and secure cloud deployment.",
  }),
  "/ai-agent-development": serviceSchema({
    name: "AI Agent Development",
    serviceType: "AI agent development",
    path: "/ai-agent-development",
    description:
      "CodetoKloud builds custom AI agents that plan, call tools and APIs, and complete multi-step business tasks with permissions, human approval steps, audit logs, and evaluation.",
  }),
  "/generative-ai-development": serviceSchema({
    name: "Generative AI and LLM Application Development",
    serviceType: "Generative AI development",
    path: "/generative-ai-development",
    description:
      "CodetoKloud builds retrieval-augmented generation (RAG) assistants, copilots, and generative AI product features grounded in company data, with citations, access control, and evaluation.",
  }),
  "/ai-workflow-automation": serviceSchema({
    name: "AI Workflow Automation",
    serviceType: "Business process automation with AI",
    path: "/ai-workflow-automation",
    description:
      "CodetoKloud automates document processing, request triage, data entry, and back-office workflows with AI connected to existing business systems and human review for exceptions.",
  }),
  "/appfolio-ai-automation": serviceSchema({
    name: "AppFolio AI Automation and Integrations",
    serviceType: "AppFolio integration and AI automation",
    path: "/appfolio-ai-automation",
    description:
      "CodetoKloud builds AI agents and custom tools around AppFolio for property management teams, including lease renewal preparation, owner and tenant email drafting, server-side data sync, and approved updates back to AppFolio, with staff approving every decision.",
  }),
  "/gohighlevel-ai-automation": serviceSchema({
    name: "GoHighLevel AI Automation",
    serviceType: "GoHighLevel integration and AI agent development",
    path: "/gohighlevel-ai-automation",
    description:
      "CodetoKloud builds AI SMS agents, AI voice booking, multi-source lead intake, and control dashboards around GoHighLevel (HighLevel), with business rules, escalation conditions, and one-click human takeover.",
  }),
  "/quickbooks-ai-automation": serviceSchema({
    name: "QuickBooks AI Automation",
    serviceType: "QuickBooks integration and AI workflow automation",
    path: "/quickbooks-ai-automation",
    description:
      "CodetoKloud builds AI automations that read vendor invoices and receipts from email and shared folders, validate vendors, totals, and duplicates, and create bills in QuickBooks Online through the Accounting API, with exceptions routed to a bookkeeper.",
  }),
  "/odoo-ai-automation": serviceSchema({
    name: "Odoo AI Automation and Integrations",
    serviceType: "Odoo integration and AI automation",
    path: "/odoo-ai-automation",
    description:
      "CodetoKloud builds AI document capture, vendor bill automation, custom integrations, and offline-first mobile apps for Odoo, with validation, human review, and idempotent writes through Odoo's external API.",
  }),
  "/n8n-ai-automation": serviceSchema({
    name: "n8n Automation and AI Workflow Development",
    serviceType: "Workflow automation development",
    path: "/n8n-ai-automation",
    description:
      "CodetoKloud builds n8n workflows and AI agent automations with error workflows, retries, human approval steps, and monitoring, and self-hosts n8n in the client's AWS account when required.",
  }),
  "/llmops": serviceSchema({
    name: "LLMOps and AI Infrastructure on AWS",
    serviceType: "LLMOps and MLOps consulting",
    path: "/llmops",
    description:
      "CodetoKloud runs AI applications in production with evaluation pipelines, prompt and model versioning, tracing, guardrails, cost controls, CI/CD, and secure AWS infrastructure.",
  }),
  "/custom-software-development": serviceSchema({
    name: "Custom Software Development",
    serviceType: "Custom software development",
    path: "/custom-software-development",
    description:
      "CodetoKloud builds custom web platforms, internal tools, APIs, and system integrations with CI/CD, secure cloud infrastructure, and AI features designed into the architecture.",
  }),
  "/saas-development": serviceSchema({
    name: "SaaS Product Development",
    serviceType: "SaaS development",
    path: "/saas-development",
    description:
      "CodetoKloud plans, builds, and scales SaaS products with multi-tenant architecture, authentication, billing, AI features, observability, and AWS infrastructure.",
  }),
  "/web-solutions": serviceSchema({
    name: "Custom Web Application Development",
    serviceType: "Web application development",
    path: "/web-solutions",
    description:
      "CodetoKloud builds customer portals, SaaS products, internal tools, dashboards, and marketplaces with TypeScript and Next.js on AWS, with CI/CD, accessibility, performance, and AI features in scope.",
  }),
  "/security-and-compliance": serviceSchema({
    name: "Compliance & Security",
    serviceType: "Cloud security and compliance consulting",
    path: "/security-and-compliance",
    description:
      "AWS security engineering and technical controls from CodetoKloud for SOC 2, HIPAA, and PCI DSS readiness, including IAM, encryption, logging, segmentation, and evidence workflows.",
  }),
  "/hipaa-compliance": serviceSchema({
    name: "AWS and Kubernetes Infrastructure for HIPAA-Regulated Workloads",
    serviceType: "HIPAA compliance consulting",
    path: "/hipaa-compliance",
    description:
      "CodetoKloud implements and documents encryption, access controls, audit logging, private networking, backup, and recovery safeguards for HIPAA-regulated workloads on AWS and Amazon EKS.",
  }),
  "/soc-2-compliance": serviceSchema({
    name: "SOC 2 Readiness and Technical Controls on AWS",
    serviceType: "SOC 2 compliance consulting",
    path: "/soc-2-compliance",
    description:
      "CodetoKloud assesses AWS control gaps, implements access, logging, change, monitoring, recovery, and encryption controls, and organizes technical evidence for independent SOC 2 audit review.",
  }),
  "/pci-dss-compliance": serviceSchema({
    name: "PCI DSS Readiness and Cardholder Data Controls on AWS",
    serviceType: "PCI DSS compliance consulting",
    path: "/pci-dss-compliance",
    description:
      "CodetoKloud helps teams define PCI scope, segment cardholder data environments on AWS, implement access, encryption, logging, and vulnerability controls, and prepare technical evidence for assessor review.",
  }),
  "/cloud-migration": serviceSchema({
    name: "AWS Cloud Migration",
    serviceType: "Cloud migration consulting",
    path: "/cloud-migration",
    description:
      "AWS cloud migration from CodetoKloud, an AWS Advanced Tier Partner, assessment, re-platforming, and low-downtime cutover to secure, scalable infrastructure on AWS.",
  }),
  "/finops": serviceSchema({
    name: "FinOps & AWS Cost Optimization",
    serviceType: "Cloud cost optimization (FinOps) consulting",
    path: "/finops",
    description:
      "FinOps and AWS cost optimization from CodetoKloud, cost visibility, forecasting, rightsizing, Savings Plans, and cost-aware architecture to keep cloud spend predictable.",
  }),
  "/consulting-and-advisory": serviceSchema({
    name: "Cloud Consulting & Advisory",
    serviceType: "Cloud and DevOps consulting and advisory",
    path: "/consulting-and-advisory",
    description:
      "Cloud and DevOps consulting and advisory from CodetoKloud, an AWS Advanced Tier Partner, architecture reviews, roadmaps, and hands-on guidance for teams building on AWS.",
  }),
  "/mobile-app": serviceSchema({
    name: "Mobile App Development for iOS and Android",
    serviceType: "Mobile application development",
    path: "/mobile-app",
    description:
      "CodetoKloud builds native and cross-platform iOS and Android apps with React Native, Expo, and SwiftUI, plus secure backends, offline sync, AI features, store releases, and CI/CD.",
  }),
  "/ui-ux": serviceSchema({
    name: "UI/UX Design for SaaS, Web, and Mobile",
    serviceType: "UI/UX design",
    path: "/ui-ux",
    description:
      "CodetoKloud turns complex product workflows into clear user journeys, accessible interfaces, tested prototypes, and practical design systems for SaaS, web, and mobile products.",
  }),
};

/** Industry-specific service pages, keyed by their canonical route. */
export const industryServiceSchemas: Record<
  string,
  ReturnType<typeof serviceSchema>
> = {
  "/e-commerce": serviceSchema({
    name: "AWS Cloud and DevOps for E-Commerce",
    serviceType: "E-commerce cloud engineering",
    path: "/e-commerce",
    description:
      "AWS architecture, DevOps, observability, security, and cost controls for e-commerce platforms that need reliable checkout, integrations, and peak traffic readiness.",
  }),
  "/ed-tech": serviceSchema({
    name: "AWS Cloud and DevOps for EdTech",
    serviceType: "EdTech cloud engineering",
    path: "/ed-tech",
    description:
      "AWS infrastructure, delivery automation, security, and observability for learning platforms that need reliable releases and capacity for enrollment and assessment peaks.",
  }),
  "/fin-tech": serviceSchema({
    name: "AWS Cloud, DevOps, and Security for FinTech",
    serviceType: "FinTech cloud engineering",
    path: "/fin-tech",
    description:
      "AWS infrastructure, DevOps automation, security controls, and technical readiness support for FinTech products handling sensitive data and regulated payment workflows.",
  }),
  "/financial-services": serviceSchema({
    name: "AWS Engineering for Financial Services",
    serviceType: "Financial services cloud engineering",
    path: "/financial-services",
    description:
      "AWS architecture, delivery automation, resilience, observability, and technical controls for modern financial services platforms and regulated workloads.",
  }),
  "/healthcare": serviceSchema({
    name: "AWS Cloud and DevOps for Healthcare",
    serviceType: "Healthcare cloud engineering",
    path: "/healthcare",
    description:
      "AWS infrastructure for healthcare and HealthTech with encryption, access controls, audit logging, resilience, and technical safeguards that support HIPAA programs.",
  }),
  "/manufacturing": serviceSchema({
    name: "AI Estimating and Drawing Extraction for Manufacturing",
    serviceType: "Manufacturing AI document processing",
    path: "/manufacturing",
    description:
      "AI that extracts quantities, dimensions, and members from manufacturing and construction drawings, cross-checks the values, and routes uncertain ones to estimators, running on secure cloud or hybrid infrastructure.",
  }),
  "/non-profits": serviceSchema({
    name: "AWS Cloud and DevOps for Nonprofits",
    serviceType: "Nonprofit cloud engineering",
    path: "/non-profits",
    description:
      "Practical AWS architecture, migration, automation, security, and cost optimization for nonprofits that need reliable technology and accountable cloud spending.",
  }),
  "/pe-vc": serviceSchema({
    name: "Cloud Engineering for PE and VC Portfolios",
    serviceType: "Portfolio cloud engineering advisory",
    path: "/pe-vc",
    description:
      "Cloud risk, delivery maturity, security, reliability, and AWS cost assessments for portfolio companies, followed by prioritized technical improvements.",
  }),
  "/powering-business": serviceSchema({
    name: "Cloud and DevOps for Professional Services",
    serviceType: "Professional services cloud engineering",
    path: "/powering-business",
    description:
      "AWS architecture, DevOps automation, security, and managed support for client portals, delivery workflows, data platforms, and cloud operations.",
  }),
  "/real-estate": serviceSchema({
    name: "AI Automation and Software for Real Estate",
    serviceType: "Real estate AI automation and software development",
    path: "/real-estate",
    description:
      "AI agents, workflow automation, and software for property management and real estate teams, including AppFolio integrations, lease renewal automation, and lead follow-up, with staff approval and secure cloud infrastructure.",
  }),
  "/saas-isv": serviceSchema({
    name: "AWS, DevOps, and Amazon EKS for SaaS and ISVs",
    serviceType: "SaaS cloud platform engineering",
    path: "/saas-isv",
    description:
      "AWS architecture, CI/CD, Amazon EKS, observability, FinOps, security, and ongoing platform engineering for SaaS and ISV product teams.",
  }),
  "/small-and-mid-size-business": serviceSchema({
    name: "AWS Cloud and DevOps for Growing Businesses",
    serviceType: "Small and mid-sized business cloud engineering",
    path: "/small-and-mid-size-business",
    description:
      "Practical AWS architecture, migration, DevOps, security, and cost optimization for growing businesses that need reliable systems without unnecessary complexity.",
  }),
};
