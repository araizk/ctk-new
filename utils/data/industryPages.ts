import type { IndustryPageContent } from "@/app/components/sections/industry/IndustryPage";

export const industryPages: Record<string, IndustryPageContent> = {
  nonprofits: {
    eyebrow: "Cloud engineering for nonprofits",
    title: "AWS Cloud Consulting for Nonprofits",
    description:
      "Modernize donor, program, and operations systems on AWS while protecting sensitive data and keeping cloud spending understandable to leadership, boards, and funders.",
    primaryCta: "Review our nonprofit AWS priorities",
    visualTitle: "Mission systems with accountable operations",
    visualLabel:
      "A nonprofit cloud priority map connecting mission systems, a governed AWS foundation, and reliable service delivery",
    visualSteps: [
      {
        title: "Mission and donor systems",
        description: "Program delivery, fundraising, payments, reporting, and staff workflows",
      },
      {
        title: "Governed AWS foundation",
        description: "Identity, encryption, backups, deployment controls, budgets, and ownership",
      },
      {
        title: "Reliable service delivery",
        description: "Available applications, traceable changes, useful alerts, and explainable cost",
      },
    ],
    overview: {
      question: "How does CodetoKloud help nonprofits use AWS effectively?",
      answer:
        "CodetoKloud assesses and improves the AWS infrastructure behind donor services, program applications, internal operations, and public digital experiences. The work can include migration planning, infrastructure as code, release automation, security controls, recovery planning, and cost governance, with documentation that a lean internal team can own.",
      bestFit:
        "Nonprofits with important cloud workloads, limited platform capacity, rising AWS cost, or a modernization project that needs senior engineering support.",
      firstConversation:
        "Bring one mission-critical system, reliability concern, security requirement, or AWS bill. We will identify the most useful place to start.",
    },
    problems: [
      {
        title: "Critical services are fragile",
        description:
          "Donation campaigns, enrollment windows, and public programs can create traffic peaks that expose single points of failure or weak recovery plans.",
      },
      {
        title: "Sensitive data lacks clear boundaries",
        description:
          "Donor, beneficiary, volunteer, and payment data may span disconnected tools with inconsistent access, retention, and audit trails.",
      },
      {
        title: "Cloud spending is hard to explain",
        description:
          "Missing tags, owners, budgets, and environment policies make it difficult to connect AWS cost to programs or plan future funding.",
      },
    ],
    capabilities: [
      {
        title: "Reliable AWS foundations",
        description:
          "Build practical networking, identity, backup, monitoring, and recovery patterns around the systems that support your mission.",
        href: "/cloud-service",
        label: "Explore cloud infrastructure",
      },
      {
        title: "Low-risk cloud migration",
        description:
          "Inventory dependencies, choose an appropriate migration path, and move workloads in phases with rollback and validation plans.",
        href: "/cloud-migration",
        label: "Explore cloud migration",
      },
      {
        title: "Security control implementation",
        description:
          "Improve access control, encryption, logging, vulnerability management, and evidence collection around sensitive systems.",
        href: "/security-and-compliance",
        label: "Explore security services",
      },
      {
        title: "AWS cost governance",
        description:
          "Introduce allocation tags, budgets, utilization reviews, and savings options without compromising service reliability.",
        href: "/finops",
        label: "Explore FinOps",
      },
    ],
    caveat: {
      title: "Compliance depends on your data and programs",
      description:
        "Payment card, health, education, grant, and privacy obligations vary by program, geography, contracts, and the people you serve. CodetoKloud implements and documents technical safeguards, but legal counsel, leadership, and qualified assessors determine applicable requirements and attest compliance.",
    },
    engagement: [
      {
        title: "Map the mission-critical path",
        description:
          "Identify key systems, data flows, owners, deadlines, existing controls, and the operational impact of downtime.",
      },
      {
        title: "Prioritize a realistic plan",
        description:
          "Separate immediate risk reduction from longer modernization work, with scope and tradeoffs your stakeholders can understand.",
      },
      {
        title: "Implement and transfer ownership",
        description:
          "Deliver the selected changes in phases, validate them in production, and leave your team with documentation and runbooks.",
      },
    ],
    related: [
      {
        title: "Cloud Infrastructure Services",
        description:
          "See how we design and improve secure, observable, and maintainable AWS environments.",
        href: "/cloud-service",
        label: "Service",
      },
      {
        title: "FinOps and AWS Cost Optimization",
        description:
          "Learn how allocation, utilization, commitments, and governance can make cloud spending more predictable.",
        href: "/finops",
        label: "Service",
      },
      {
        title: "Scalable and Secure AWS Setup",
        description:
          "Review an implementation example combining private networking, Kubernetes, delivery automation, and monitoring.",
        href: "/scalable-secure-aws",
        label: "Implementation example",
      },
    ],
  },

  smb: {
    eyebrow: "Cloud engineering for growing businesses",
    title: "AWS Cloud Consulting for Small and Mid Size Businesses",
    description:
      "Replace fragile infrastructure and manual releases with a practical AWS platform that supports growth, protects customer data, and keeps operating costs visible.",
    primaryCta: "Plan my next AWS step",
    visualTitle: "A maintainable path from growth to scale",
    visualLabel:
      "A small and mid size business cloud priority map connecting customer systems, a right-sized AWS platform, and predictable operations",
    visualSteps: [
      {
        title: "Customer and business systems",
        description: "Web applications, internal tools, integrations, databases, and reporting",
      },
      {
        title: "Right-sized AWS platform",
        description: "Infrastructure as code, automated delivery, security, monitoring, and backups",
      },
      {
        title: "Predictable operations",
        description: "Fewer manual steps, clearer ownership, controlled spend, and a path to scale",
      },
    ],
    overview: {
      question: "What AWS support does a growing business actually need?",
      answer:
        "Most growing businesses need a dependable cloud foundation, a repeatable way to release software, useful monitoring, tested recovery, and enough cost governance to avoid surprises. CodetoKloud scopes those capabilities around the current team and product, without introducing a larger platform than the business can maintain.",
      bestFit:
        "Businesses outgrowing a first cloud setup, preparing to launch or migrate a product, or relying on a small engineering team for production operations.",
      firstConversation:
        "We review your most important application, current delivery process, reliability concerns, and AWS cost, then identify three priorities.",
    },
    problems: [
      {
        title: "Growth exposes single points of failure",
        description:
          "A production environment that worked for early demand may depend on one instance, one engineer, or a recovery process that has never been tested.",
      },
      {
        title: "Releases rely on manual knowledge",
        description:
          "Hand-built deployments and configuration drift slow delivery and make routine changes more stressful than they need to be.",
      },
      {
        title: "AWS cost grows without ownership",
        description:
          "Unused resources, oversized services, and unclear environment policies create waste while decision makers lack a reliable cost view.",
      },
    ],
    capabilities: [
      {
        title: "Practical AWS architecture",
        description:
          "Choose managed services, resilience patterns, and operational controls that match the workload, budget, and internal skills.",
        href: "/cloud-service",
        label: "Explore cloud infrastructure",
      },
      {
        title: "Migration with business continuity",
        description:
          "Plan dependencies, data movement, testing, cutover, and rollback around real operating constraints.",
        href: "/cloud-migration",
        label: "Explore cloud migration",
      },
      {
        title: "Automated software delivery",
        description:
          "Use CI/CD and infrastructure as code to make application and environment changes repeatable and reviewable.",
        href: "/devops",
        label: "Explore DevOps",
      },
      {
        title: "Cost visibility and optimization",
        description:
          "Connect spend to environments and owners, remove waste, and select commitments only after usage is understood.",
        href: "/finops",
        label: "Explore FinOps",
      },
    ],
    caveat: {
      title: "The right control set depends on your business",
      description:
        "Security and compliance obligations depend on the data you handle, your customers, industry, contracts, and operating regions. We can engineer and document relevant technical controls, but certification and legal determinations remain with your organization and its qualified advisors.",
    },
    engagement: [
      {
        title: "Assess the current bottleneck",
        description:
          "Review architecture, delivery, recovery, security, and cost around the application that matters most.",
      },
      {
        title: "Choose the smallest useful change",
        description:
          "Define a sequenced roadmap that protects business continuity and fits your team, budget, and deadline.",
      },
      {
        title: "Build with your team",
        description:
          "Implement, test, document, and hand over the platform so daily operations do not depend on an outside vendor.",
      },
    ],
    related: [
      {
        title: "AI Lead Conversion with Human Takeover",
        description:
          "See an SMS agent that works new leads from Yelp and Google through GoHighLevel, follows up on its own, and hands off to staff with one click.",
        href: "/ai-lead-conversion-agent-case-study",
        label: "Case study",
      },
      {
        title: "AWS Cloud Migration",
        description:
          "See how we plan discovery, landing zones, data movement, cutover, rollback, and post-migration validation.",
        href: "/cloud-migration",
        label: "Service",
      },
      {
        title: "Scalable AWS Architecture for a Monolithic Application",
        description:
          "Review a reference implementation using managed AWS services for deployment, data, security, monitoring, and backup.",
        href: "/monolithic-structure",
        label: "Implementation example",
      },
    ],
  },

  saas: {
    eyebrow: "Platform engineering for SaaS and ISVs",
    title: "AWS DevOps and Kubernetes Consulting for SaaS and ISVs",
    description:
      "Build a SaaS platform that can release safely, isolate tenant workloads, explain cloud cost, and scale without turning product engineers into full-time infrastructure operators.",
    primaryCta: "Review my SaaS platform",
    visualTitle: "A product delivery platform built for repeatability",
    visualLabel:
      "A SaaS platform priority map connecting product code, automated delivery, and reliable multi-tenant operations",
    visualSteps: [
      {
        title: "Product and platform code",
        description: "Application services, infrastructure definitions, policies, and deployment configuration",
      },
      {
        title: "Automated delivery",
        description: "CI checks, artifact security, GitOps, environment promotion, and rollback",
      },
      {
        title: "Tenant-aware operations",
        description: "Isolation, observability, scaling, recovery, and cost allocation by product context",
      },
    ],
    overview: {
      question: "How does CodetoKloud improve AWS platforms for SaaS products?",
      answer:
        "CodetoKloud designs and improves the platform layer between a SaaS product and AWS. That can include Amazon EKS or ECS, CI/CD, GitOps, infrastructure as code, tenant-aware observability, security controls, recovery, and FinOps. The goal is a supported delivery path that product teams can use without bypassing operational guardrails.",
      bestFit:
        "SaaS and ISV teams with a growing product, slow or risky releases, Kubernetes complexity, enterprise security requirements, or rising infrastructure cost.",
      firstConversation:
        "We trace one release from commit to production and review the platform risks affecting roadmap speed, reliability, and enterprise readiness.",
    },
    problems: [
      {
        title: "Delivery speed has plateaued",
        description:
          "Pipelines are slow or inconsistent, environments drift, and releases depend on platform specialists to diagnose routine failures.",
      },
      {
        title: "Tenant and service boundaries are unclear",
        description:
          "Rapid product growth can leave identity, network, data, and workload isolation decisions implicit or difficult to verify.",
      },
      {
        title: "Reliability and cost lack product context",
        description:
          "Teams see infrastructure metrics and AWS charges, but cannot connect them to tenants, services, releases, or customer experience.",
      },
    ],
    capabilities: [
      {
        title: "Amazon EKS and Kubernetes platforms",
        description:
          "Build cluster, workload, policy, ingress, secrets, autoscaling, and observability patterns that product teams can use consistently.",
        href: "/kubernetes",
        label: "Explore Kubernetes consulting",
      },
      {
        title: "CI/CD and GitOps",
        description:
          "Create a traceable route from commit to production with automated checks, controlled promotion, and practical rollback.",
        href: "/devops",
        label: "Explore DevOps",
      },
      {
        title: "Enterprise security readiness",
        description:
          "Implement access, logging, encryption, vulnerability, change, and evidence controls around the production platform.",
        href: "/security-and-compliance",
        label: "Explore security services",
      },
      {
        title: "SaaS cloud economics",
        description:
          "Allocate cost by service or environment, find inefficient usage, and evaluate architecture changes against product value.",
        href: "/finops",
        label: "Explore FinOps",
      },
    ],
    caveat: {
      title: "Technical readiness is not a certification",
      description:
        "SOC 2, ISO 27001, HIPAA, PCI DSS, and customer security requirements depend on product scope, data flows, policies, people, and independent review. We implement and document technical controls that support your program. Your organization and its auditor or assessor determine scope and issue any attestation or certification.",
    },
    engagement: [
      {
        title: "Trace the platform path",
        description:
          "Review architecture, tenant boundaries, delivery, production access, observability, recovery, and cost allocation.",
      },
      {
        title: "Create a platform backlog",
        description:
          "Prioritize work by customer impact, delivery friction, operational risk, and the product roadmap.",
      },
      {
        title: "Ship incremental improvements",
        description:
          "Implement the highest-value platform changes with product teams, test adoption, and document the supported path.",
      },
    ],
    related: [
      {
        title: "Multi-Tenant SaaS with Booking, POS, and Stripe",
        description:
          "See a multi-tenant, multi-location platform with role-based access, point of sale, split tips, reporting, and Stripe payouts.",
        href: "/multi-tenant-saas-pos-platform-case-study",
        label: "Case study",
      },
      {
        title: "CI/CD with Argo CD and Helm on Amazon EKS",
        description:
          "See a GitOps delivery example connecting source control, images, Helm releases, and EKS environments.",
        href: "/helm-pipeline",
        label: "Case study",
      },
      {
        title: "Four-Brand AWS Modernization",
        description:
          "See how four application brands moved to a consistent ECS Fargate platform with Aurora Multi-AZ, automated delivery, and phased cutovers.",
        href: "/multi-brand-aws-fargate-modernization-case-study",
        label: "Case study",
      },
    ],
  },

  healthcare: {
    eyebrow: "Cloud engineering for healthcare and HealthTech",
    title: "AWS Cloud and DevOps Consulting for Healthcare",
    description:
      "Design reliable healthcare platforms on AWS with clear data boundaries, controlled delivery, recovery planning, and technical safeguards that support your HIPAA program.",
    primaryCta: "Review my healthcare AWS platform",
    visualTitle: "Protected health workflows with operational evidence",
    visualLabel:
      "A healthcare cloud priority map connecting care applications, protected AWS services, and reliable evidence-ready operations",
    visualSteps: [
      {
        title: "Care and workforce applications",
        description: "Patient, provider, scheduling, data exchange, analytics, and operational workflows",
      },
      {
        title: "Protected AWS services",
        description: "Private access, encryption, identity, logging, backups, and controlled deployment",
      },
      {
        title: "Resilient operations",
        description: "Availability, recovery tests, alerting, change history, and usable evidence",
      },
    ],
    overview: {
      question: "What does healthcare cloud engineering on AWS include?",
      answer:
        "Healthcare cloud engineering connects architecture, delivery, security, resilience, and evidence. CodetoKloud helps healthcare and HealthTech teams map protected health information flows, establish AWS account and network boundaries, automate controlled releases, improve recovery, and document technical safeguards for internal risk and compliance teams.",
      bestFit:
        "Healthcare software, workforce, analytics, interoperability, and patient service teams preparing to scale, modernize, recover reliably, or strengthen technical safeguards.",
      firstConversation:
        "We start with one workflow involving sensitive health data, its AWS boundary, availability target, change process, and current control gaps.",
    },
    problems: [
      {
        title: "Protected data crosses unclear boundaries",
        description:
          "Applications, integrations, analytics, and support workflows can expand access to health data without a current, testable data flow model.",
      },
      {
        title: "Recovery assumptions are untested",
        description:
          "Backups may exist while failover, restore time, dependency recovery, and staff responsibilities remain uncertain.",
      },
      {
        title: "Delivery and evidence are disconnected",
        description:
          "Teams ship changes, manage access, and respond to alerts, but producing a clear record for risk reviews requires manual reconstruction.",
      },
    ],
    capabilities: [
      {
        title: "HIPAA-aligned AWS safeguards",
        description:
          "Implement identity, encryption, network segmentation, logging, backup, and monitoring controls around in-scope systems.",
        href: "/hipaa-compliance",
        label: "Explore HIPAA support",
      },
      {
        title: "Resilient healthcare architecture",
        description:
          "Design availability and recovery around workflow criticality, dependencies, recovery objectives, and tested operating procedures.",
        href: "/cloud-service",
        label: "Explore cloud infrastructure",
      },
      {
        title: "Controlled DevOps delivery",
        description:
          "Add review, testing, artifact, approval, deployment, and rollback controls without making every release a manual event.",
        href: "/devops",
        label: "Explore DevOps",
      },
      {
        title: "Healthcare cloud migration",
        description:
          "Plan data movement, cutover, validation, rollback, and operating ownership for sensitive workloads moving to AWS.",
        href: "/cloud-migration",
        label: "Explore cloud migration",
      },
    ],
    caveat: {
      title: "Technical safeguards support HIPAA compliance",
      description:
        "No infrastructure configuration alone makes an organization HIPAA compliant. Compliance also depends on risk analysis, policies, training, vendor management, Business Associate Agreements, breach processes, and the organization operating the controls. CodetoKloud implements and documents technical safeguards within an agreed scope. Your organization and qualified legal or compliance advisors determine compliance.",
    },
    engagement: [
      {
        title: "Define the sensitive workflow",
        description:
          "Map data, identities, integrations, environments, availability needs, current controls, and responsible owners.",
      },
      {
        title: "Prioritize risk and reliability",
        description:
          "Create a plan that separates immediate exposure, recovery gaps, and evidence needs from longer modernization work.",
      },
      {
        title: "Implement, test, and document",
        description:
          "Deliver safeguards and platform improvements, validate recovery and alerts, and produce maintainable operating evidence.",
      },
    ],
    related: [
      {
        title: "GoAgalia Healthcare Workforce Platform",
        description:
          "See an AWS and Amazon EKS platform built for a healthcare workforce management product.",
        href: "/goagalia-healthcare-workforce-management",
        label: "Case study",
      },
      {
        title: "HIPAA Hardening for a Healthcare Data Platform",
        description:
          "Review an implementation focused on private networking, encryption, managed data services, and production milestones.",
        href: "/hipaa-aws-hardening-case-study",
        label: "Case study",
      },
      {
        title: "SOC 2 Multi-AZ Healthcare Platform on AWS",
        description:
          "See a healthcare platform rebuild focused on failover, segmentation, audit trails, and containerized services.",
        href: "/soc-2-healthcare-aws-case-study",
        label: "Case study",
      },
    ],
  },

  ecommerce: {
    eyebrow: "Cloud engineering for digital commerce",
    title: "AWS Cloud and DevOps Consulting for E-commerce",
    description:
      "Keep storefront, checkout, inventory, and fulfillment workflows responsive through demand spikes with AWS architecture, delivery automation, security, observability, and cost controls.",
    primaryCta: "Prepare my platform for peak demand",
    visualTitle: "A commerce path designed for busy moments",
    visualLabel:
      "An e-commerce cloud priority map connecting the customer journey, resilient AWS services, and order operations",
    visualSteps: [
      {
        title: "Customer journey",
        description: "Storefront, search, catalog, cart, checkout, account, and mobile traffic",
      },
      {
        title: "Resilient AWS services",
        description: "Edge delivery, workload scaling, protected APIs, data services, and observability",
      },
      {
        title: "Order operations",
        description: "Payments, inventory, fulfillment, notifications, integrations, and recovery",
      },
    ],
    overview: {
      question: "How can AWS engineering improve an e-commerce platform?",
      answer:
        "AWS engineering can protect the revenue path by addressing capacity, failure isolation, deployment safety, payment boundaries, integration reliability, monitoring, and cost together. CodetoKloud maps the flow from customer request to completed order, then improves the infrastructure and delivery controls behind the highest-risk steps.",
      bestFit:
        "Commerce teams preparing for seasonal demand, seeing intermittent checkout or integration issues, modernizing a store, or struggling to release safely.",
      firstConversation:
        "We trace one purchase from edge to payment and fulfillment, including traffic patterns, dependencies, failure modes, security scope, and AWS cost.",
    },
    problems: [
      {
        title: "Peak traffic reaches hidden limits",
        description:
          "Storefront capacity may scale while sessions, databases, search, queues, rate limits, or third-party services become the actual bottleneck.",
      },
      {
        title: "Checkout changes carry revenue risk",
        description:
          "Large releases, limited preview environments, and weak rollback controls make it difficult to change the purchase path confidently.",
      },
      {
        title: "Security and cost expand with the stack",
        description:
          "Payment flows, customer data, marketing tools, and duplicated environments can increase control scope and AWS spend without clear ownership.",
      },
    ],
    capabilities: [
      {
        title: "Peak-ready AWS architecture",
        description:
          "Design edge, caching, scaling, queueing, data, and recovery patterns around measured customer and order traffic.",
        href: "/cloud-service",
        label: "Explore cloud infrastructure",
      },
      {
        title: "Safer commerce releases",
        description:
          "Automate build, testing, preview, promotion, deployment, and rollback for storefront and backend services.",
        href: "/devops",
        label: "Explore DevOps",
      },
      {
        title: "Payment and customer data safeguards",
        description:
          "Reduce unnecessary exposure and improve identity, secrets, logging, segmentation, and evidence around sensitive workflows.",
        href: "/pci-dss-compliance",
        label: "Explore PCI DSS support",
      },
      {
        title: "Commerce cost control",
        description:
          "Connect spend to traffic, environments, services, and business cycles so optimization does not undermine customer experience.",
        href: "/finops",
        label: "Explore FinOps",
      },
    ],
    caveat: {
      title: "Payment architecture affects PCI DSS scope",
      description:
        "Using a payment provider can reduce direct card data exposure, but it does not automatically remove every PCI DSS responsibility. Scope depends on the payment flow, integrations, administrative access, and current standard. CodetoKloud implements scoped technical controls. A qualified assessor and your organization determine applicability and validate compliance.",
    },
    engagement: [
      {
        title: "Map the revenue path",
        description:
          "Trace customer requests, checkout, payment, order, inventory, and fulfillment dependencies under normal and peak load.",
      },
      {
        title: "Test the critical assumptions",
        description:
          "Prioritize capacity, failure, rollback, observability, security, and cost questions using available evidence and targeted tests.",
      },
      {
        title: "Improve before the next peak",
        description:
          "Deliver changes in a sequence that protects current operations, then validate dashboards, alerts, runbooks, and recovery.",
      },
    ],
    related: [
      {
        title: "Scalable AWS Architecture for a Monolithic Application",
        description:
          "Review a managed AWS pattern for teams improving scale and reliability before a larger application rewrite.",
        href: "/monolithic-structure",
        label: "Implementation example",
      },
      {
        title: "Secure Automated Deployment on AWS ECS",
        description:
          "See an implementation using containers, infrastructure as code, edge protection, secrets, monitoring, and CI/CD.",
        href: "/security-and-deployment",
        label: "Case study",
      },
      {
        title: "FinOps and AWS Cost Optimization",
        description:
          "Learn how usage analysis and cost ownership can support sustainable platform growth.",
        href: "/finops",
        label: "Service",
      },
    ],
  },

  manufacturing: {
    eyebrow: "AI document and drawing processing for manufacturing",
    title: "AI for Manufacturing Estimating, Takeoff, and Quoting",
    description:
      "Read drawings, schedules, and documents with AI, cross-check every value, and send anything uncertain to your team for review, so quotes start from verified quantities instead of hours of manual copying.",
    primaryCta: "Review my estimating workflow",
    visualTitle: "From drawing set to verified quantities",
    visualLabel:
      "A manufacturing AI priority map connecting drawing and document intake, AI extraction with cross-checks, and estimator review before quoting",
    visualSteps: [
      {
        title: "Drawings and documents in",
        description: "Shop and engineering drawings, architectural and MEP sheets, schedules, and supplier documents",
      },
      {
        title: "AI extraction with checks",
        description: "Quantities, dimensions, symbols, and members read, recalculated, and cross-checked",
      },
      {
        title: "Estimator review, then quote",
        description: "Uncertain values flagged for a person, approved data passed to estimating and quoting",
      },
    ],
    overview: {
      question: "How can AI speed up estimating and takeoff in manufacturing?",
      answer:
        "AI can read the drawings and documents that estimators copy by hand, such as truss shop drawings or architectural plans, and turn quantities, dimensions, and members into structured data. The reliable approach pairs extraction with deterministic checks: recalculate derived values, compare drawings that should agree, and send anything uncertain to a person. CodetoKloud builds these readers as web applications connected to your estimating process and runs them on secure cloud or hybrid infrastructure.",
      bestFit:
        "Manufacturers, component suppliers, and construction companies whose estimators spend hours copying quantities from drawing sets, schedules, or documents before every quote.",
      firstConversation:
        "We look at a sample drawing set or document batch, the data your estimate needs, where errors cost the most, and who signs off today.",
    },
    problems: [
      {
        title: "Estimators copy data by hand",
        description:
          "Quantities, pitches, spans, and counts are read from drawing sets that can run to hundreds of pages, then typed into estimating tools one value at a time.",
      },
      {
        title: "Drawings arrive in many formats",
        description:
          "Different design programs, scanned pages, and values embedded as images make simple text extraction unreliable.",
      },
      {
        title: "A wrong number reaches the quote",
        description:
          "A misread quantity or dimension can flow into labor, material, and pricing calculations before anyone notices.",
      },
    ],
    capabilities: [
      {
        title: "AI drawing and document extraction",
        description:
          "Readers that identify the source program, find the pages that matter, and extract quantities, dimensions, and members, with OCR for values stored as images.",
        href: "/ai-workflow-automation",
        label: "Explore AI workflow automation",
      },
      {
        title: "Validation and human review",
        description:
          "Recalculate derived values, compare drawings that should agree, and route anything uncertain to an estimator to approve instead of guessing.",
        href: "/ai",
        label: "Explore AI development",
      },
      {
        title: "Estimating and internal tools",
        description:
          "Web applications where estimators review extracted data, correct detections, and see totals update before a quote goes out.",
        href: "/custom-software-development",
        label: "Explore custom software",
      },
      {
        title: "Hybrid cloud and secure infrastructure",
        description:
          "Run AI applications on AWS or across sites with Kubernetes, access control, logging, and recovery planned with your plant and IT teams.",
        href: "/kubernetes",
        label: "Explore Kubernetes consulting",
      },
    ],
    caveat: {
      title: "Estimators keep the final say",
      description:
        "AI extraction reduces manual copying, but it does not replace engineering or estimating judgment. Values that fail a check or come from OCR stay flagged until a person approves them, and pricing and labor rules remain under your team's control. Plant safety, quality, and change processes still apply to any system that connects to production environments.",
    },
    engagement: [
      {
        title: "Start with a sample drawing set",
        description:
          "Review real drawings or documents, the fields your estimate needs, and the checks that prove a value is right.",
      },
      {
        title: "Build the reader and the review screen",
        description:
          "Extract, validate, and flag values on real jobs, with estimators approving anything the system cannot confirm.",
      },
      {
        title: "Connect it to how you quote",
        description:
          "Pass approved data into estimating, labor, or quoting steps, then add drawing formats and document types as the team gains confidence.",
      },
    ],
    related: [
      {
        title: "AI Drawing Extraction for Truss Estimating",
        description:
          "See an AI reader that pulls quantities, pitch, span, plates, and members from truss drawings and routes uncertain values to a person for approval.",
        href: "/ai-truss-drawing-extraction-case-study",
        label: "Case study",
      },
      {
        title: "AI Quantity Takeoff from Architectural Drawings",
        description:
          "See an estimating application that reads very large architectural and MEP sheets and produces a quantity takeoff, with about 95% model accuracy and estimators reviewing the rest.",
        href: "/case-studies#ai-construction-takeoff",
        label: "Project",
      },
      {
        title: "Hybrid Cloud Kubernetes over a WireGuard Mesh",
        description:
          "See a hybrid implementation joining sites with encrypted networking, GitOps, distributed storage, and Kubernetes.",
        href: "/hybrid-cloud-kubernetes-case-study",
        label: "Case study",
      },
    ],
  },

  edtech: {
    eyebrow: "Cloud engineering for learning platforms",
    title: "AWS Cloud and DevOps Consulting for EdTech",
    description:
      "Keep learning, assessment, enrollment, and educator workflows available through predictable demand peaks while protecting student data and controlling seasonal cloud cost.",
    primaryCta: "Review my learning platform",
    visualTitle: "Learning experiences backed by reliable operations",
    visualLabel:
      "An EdTech cloud priority map connecting learners and educators, a secure learning platform, and dependable academic operations",
    visualSteps: [
      {
        title: "Learners and educators",
        description: "Enrollment, classrooms, content, assessments, progress, and administration",
      },
      {
        title: "Secure learning platform",
        description: "Identity, applications, APIs, data services, integrations, and automated delivery",
      },
      {
        title: "Academic operations",
        description: "Peak capacity, observability, recovery, support, data controls, and cost governance",
      },
    ],
    overview: {
      question: "How does cloud engineering support an EdTech product?",
      answer:
        "Cloud engineering helps an EdTech team prepare for enrollment and assessment peaks, release without interrupting classes, protect student and educator data, recover key workflows, and align infrastructure cost with the academic calendar. CodetoKloud improves those capabilities across AWS architecture, DevOps, observability, security, and FinOps.",
      bestFit:
        "Learning platform, assessment, classroom, student information, content, and education operations teams with important AWS workloads.",
      firstConversation:
        "We review one high-impact learner or educator journey, its demand pattern, data, integrations, release process, support model, and recovery needs.",
    },
    problems: [
      {
        title: "Academic peaks are unforgiving",
        description:
          "Enrollment, first-day access, live classes, and timed assessments concentrate demand into windows when degraded performance has immediate impact.",
      },
      {
        title: "Student data spans many systems",
        description:
          "Identity providers, institutions, content tools, analytics, and support workflows can create unclear access and retention boundaries.",
      },
      {
        title: "Delivery and spend ignore the calendar",
        description:
          "Teams need safe release windows and seasonal capacity plans, but environments and cloud commitments may remain static all year.",
      },
    ],
    capabilities: [
      {
        title: "Elastic learning platform architecture",
        description:
          "Design workload scaling, caching, queues, databases, and recovery around measured learning and assessment demand.",
        href: "/cloud-service",
        label: "Explore cloud infrastructure",
      },
      {
        title: "Academic-calendar DevOps",
        description:
          "Automate testing, preview, deployment, and rollback while planning changes around high-impact teaching and assessment windows.",
        href: "/devops",
        label: "Explore DevOps",
      },
      {
        title: "Student data safeguards",
        description:
          "Improve identity, least privilege, encryption, logging, retention implementation, and evidence for in-scope systems.",
        href: "/security-and-compliance",
        label: "Explore security services",
      },
      {
        title: "Seasonal cloud economics",
        description:
          "Match capacity and commitments to demand cycles while preserving headroom for known academic events.",
        href: "/finops",
        label: "Explore FinOps",
      },
    ],
    caveat: {
      title: "Student privacy obligations vary",
      description:
        "FERPA, COPPA, state privacy laws, institution agreements, and regional requirements may apply differently based on student age, product role, geography, and data use. CodetoKloud implements scoped technical safeguards. Your organization, institutions, and qualified legal or compliance advisors determine obligations and policies.",
    },
    engagement: [
      {
        title: "Map the learning journey",
        description:
          "Identify users, peak events, data flows, integrations, release constraints, support ownership, and recovery expectations.",
      },
      {
        title: "Prioritize before the next key date",
        description:
          "Create a capacity, reliability, delivery, security, and cost plan tied to the academic calendar.",
      },
      {
        title: "Implement and rehearse",
        description:
          "Deliver the selected improvements, test load and recovery assumptions, and prepare dashboards and runbooks before demand arrives.",
      },
    ],
    related: [
      {
        title: "Scalable and Secure AWS Setup",
        description:
          "Review a platform implementation combining Kubernetes, delivery automation, private access, and monitoring.",
        href: "/scalable-secure-aws",
        label: "Case study",
      },
      {
        title: "DevOps Services",
        description:
          "See how delivery automation, infrastructure as code, observability, and operating practices support safer releases.",
        href: "/devops",
        label: "Service",
      },
      {
        title: "Security and Compliance Engineering",
        description:
          "Learn how we turn control requirements into scoped cloud and delivery implementation work.",
        href: "/security-and-compliance",
        label: "Service",
      },
    ],
  },

  fintech: {
    eyebrow: "Cloud engineering for financial technology",
    title: "AWS Cloud, DevOps, and Security Consulting for FinTech",
    description:
      "Build and operate financial products on AWS with controlled releases, resilient transaction paths, traceable access, useful evidence, and cost visibility.",
    primaryCta: "Review my FinTech platform",
    visualTitle: "Financial product delivery with explicit controls",
    visualLabel:
      "A FinTech cloud priority map connecting financial product workflows, controlled AWS services, and evidence-ready operations",
    visualSteps: [
      {
        title: "Financial product workflows",
        description: "Customer onboarding, payments, accounts, transactions, data, and partner integrations",
      },
      {
        title: "Controlled AWS services",
        description: "Identity, segmentation, encryption, delivery, secrets, observability, and recovery",
      },
      {
        title: "Evidence-ready operations",
        description: "Traceable changes, access review support, alerts, tested response, and cost ownership",
      },
    ],
    overview: {
      question: "What does AWS platform engineering for FinTech include?",
      answer:
        "FinTech platform engineering combines reliable architecture, secure delivery, access and data controls, observability, recovery, evidence, and cost governance. CodetoKloud helps product and risk teams translate a defined financial workflow into an AWS environment and release process that engineers can operate consistently.",
      bestFit:
        "FinTech teams launching regulated workflows, preparing for enterprise review, modernizing AWS, improving PCI or SOC 2 readiness, or reducing release and reliability risk.",
      firstConversation:
        "We trace one financial workflow, the data and external services it touches, production access, release controls, recovery requirements, and current evidence.",
    },
    problems: [
      {
        title: "Delivery and control processes compete",
        description:
          "Manual approvals and evidence collection slow releases, while bypassing them creates risk and leaves changes difficult to reconstruct.",
      },
      {
        title: "Transaction reliability spans dependencies",
        description:
          "Queues, ledgers, payment processors, identity, data stores, and partner APIs require explicit timeout, retry, recovery, and reconciliation behavior.",
      },
      {
        title: "Cloud cost lacks product context",
        description:
          "AWS charges may grow across environments and data services without clear allocation to products, transaction volume, or control requirements.",
      },
    ],
    capabilities: [
      {
        title: "Secure AWS foundations",
        description:
          "Design account, identity, network, encryption, secrets, logging, monitoring, backup, and recovery controls around in-scope workflows.",
        href: "/cloud-service",
        label: "Explore cloud infrastructure",
      },
      {
        title: "PCI DSS and SOC 2 readiness",
        description:
          "Translate scoped control needs into technical implementation, validation, documentation, and maintainable evidence workflows.",
        href: "/security-and-compliance",
        label: "Explore security services",
      },
      {
        title: "Controlled CI/CD",
        description:
          "Automate review, testing, artifact handling, approvals, deployment, rollback, and change records around product releases.",
        href: "/devops",
        label: "Explore DevOps",
      },
      {
        title: "Reliability and FinOps",
        description:
          "Connect architecture and cost decisions to transaction criticality, service objectives, environment use, and product growth.",
        href: "/finops",
        label: "Explore FinOps",
      },
    ],
    caveat: {
      title: "Financial requirements depend on product and jurisdiction",
      description:
        "PCI DSS, SOC 2, GLBA, state rules, partner obligations, and other requirements may apply based on the product, licenses, data, payment flow, customers, and operating regions. CodetoKloud implements scoped technical controls. Your legal, risk, compliance, and assessor teams determine applicability and approve the overall program.",
    },
    engagement: [
      {
        title: "Scope the financial workflow",
        description:
          "Map data, transactions, dependencies, production access, changes, evidence, recovery needs, and responsible teams.",
      },
      {
        title: "Build a control-aware roadmap",
        description:
          "Prioritize platform work by customer impact, operational risk, regulatory commitments, and delivery constraints.",
      },
      {
        title: "Implement with evidence",
        description:
          "Automate and document the selected controls, test recovery and alerts, and hand over repeatable operating procedures.",
      },
    ],
    related: [
      {
        title: "Zero-Downtime Automated Deployment for a Financial App",
        description:
          "See a GitLab CI and AWS ECS delivery implementation designed for safer application updates.",
        href: "/automated_deployment",
        label: "Case study",
      },
      {
        title: "PCI DSS-Aligned Cloud Workstations Foundation",
        description:
          "Review a Google Cloud design with hardened Ubuntu workstations, private networking, Shielded VMs, customer-managed encryption keys, and Terraform control modules.",
        href: "/pci-dss-enterprise-case-study",
        label: "Case study",
      },
      {
        title: "Strengthening AWS Security with DevSecOps",
        description:
          "See a defense-in-depth implementation covering private networking, identity, delivery, detection, encryption, and secrets.",
        href: "/strengthening-aws",
        label: "Case study",
      },
    ],
  },

  professionalServices: {
    eyebrow: "Cloud engineering for professional services",
    title: "AWS Engineering for Professional Services Firms",
    description:
      "Modernize client portals, delivery workflows, data platforms, and internal systems with AWS architecture and automation that improve reliability without disrupting billable work.",
    primaryCta: "Review my delivery platform",
    visualTitle: "Client delivery supported by dependable systems",
    visualLabel:
      "A professional services cloud priority map connecting client work, an automated AWS platform, and controlled operations",
    visualSteps: [
      {
        title: "Client and team workflows",
        description: "Portals, projects, documents, data exchange, reporting, and internal operations",
      },
      {
        title: "Automated AWS platform",
        description: "Applications, integrations, identity, delivery pipelines, monitoring, and backups",
      },
      {
        title: "Controlled operations",
        description: "Clear access, reliable releases, client data boundaries, recovery, and predictable cost",
      },
    ],
    overview: {
      question: "How can AWS engineering improve professional services delivery?",
      answer:
        "AWS engineering can make client-facing applications, data exchange, project workflows, and internal tools more reliable and easier to change. CodetoKloud helps professional services firms assess the systems behind delivery, modernize the highest-value workflows, automate releases, strengthen client data controls, and establish an operating model the internal team can support.",
      bestFit:
        "Consulting, legal, accounting, engineering, staffing, and specialist firms with client portals, data-heavy workflows, custom applications, or growing AWS operations.",
      firstConversation:
        "We review one client or delivery workflow, the systems and data it depends on, current manual work, release risk, and the impact of downtime.",
    },
    problems: [
      {
        title: "Client work depends on manual handoffs",
        description:
          "Documents, approvals, data, and project status move across disconnected systems, increasing delay and making ownership unclear.",
      },
      {
        title: "Client-facing systems are difficult to change",
        description:
          "Fragile deployments and limited test environments turn portal and workflow improvements into operational events.",
      },
      {
        title: "Data boundaries vary by engagement",
        description:
          "Client, project, contractor, and internal access can accumulate without a consistent model for separation, review, retention, and evidence.",
      },
    ],
    capabilities: [
      {
        title: "Application and workflow modernization",
        description:
          "Assess custom systems and integrations, then choose targeted migration, managed service, or redesign work based on business value.",
        href: "/cloud-migration",
        label: "Explore cloud migration",
      },
      {
        title: "Reliable AWS operations",
        description:
          "Improve identity, networking, monitoring, backups, recovery, and support ownership around client-facing services.",
        href: "/cloud-service",
        label: "Explore cloud infrastructure",
      },
      {
        title: "Automated delivery workflows",
        description:
          "Use CI/CD and infrastructure as code to reduce release friction and make environment changes traceable.",
        href: "/devops",
        label: "Explore DevOps",
      },
      {
        title: "Architecture and operating guidance",
        description:
          "Get an evidence-based assessment and sequenced plan before committing to a major platform or transformation program.",
        href: "/consulting-and-advisory",
        label: "Explore cloud advisory",
      },
    ],
    caveat: {
      title: "Client obligations shape the control scope",
      description:
        "Security, privacy, retention, residency, and sector requirements often come from client contracts and the data handled on each engagement. CodetoKloud implements and documents agreed technical controls. Your legal, risk, and client governance teams determine contractual and regulatory obligations.",
    },
    engagement: [
      {
        title: "Map one delivery workflow",
        description:
          "Identify users, data, systems, handoffs, access boundaries, pain points, and the business impact of delay or failure.",
      },
      {
        title: "Design a focused improvement",
        description:
          "Choose the smallest architecture, automation, or migration step that produces measurable operational value.",
      },
      {
        title: "Implement around client commitments",
        description:
          "Deliver in controlled phases, validate the workflow, and hand over documentation without disrupting active engagements.",
      },
    ],
    related: [
      {
        title: "Cloud Consulting and Advisory",
        description:
          "Get a practical architecture assessment, risk view, and sequenced roadmap for a cloud or platform priority.",
        href: "/consulting-and-advisory",
        label: "Service",
      },
      {
        title: "Engagement Models",
        description:
          "Compare focused assessments, projects, and ongoing engineering support for your team.",
        href: "/engagement-models",
        label: "Planning guide",
      },
      {
        title: "AWS Cloud Migration",
        description:
          "Review our discovery, dependency, landing zone, data, cutover, rollback, and validation approach.",
        href: "/cloud-migration",
        label: "Service",
      },
    ],
  },

  financialServices: {
    eyebrow: "Cloud engineering for regulated financial services",
    title: "AWS Cloud Engineering for Financial Services",
    description:
      "Modernize banking, lending, insurance, wealth, and financial operations on AWS with resilient architecture, controlled delivery, technical safeguards, and evidence that risk teams can use.",
    primaryCta: "Review my financial platform",
    visualTitle: "Modern delivery within a controlled financial environment",
    visualLabel:
      "A financial services cloud priority map connecting customer and core workflows, a governed AWS platform, and resilient operations",
    visualSteps: [
      {
        title: "Customer and core workflows",
        description: "Accounts, lending, policies, claims, payments, reporting, data, and integrations",
      },
      {
        title: "Governed AWS platform",
        description: "Identity, segmentation, encryption, change control, logging, resilience, and evidence",
      },
      {
        title: "Resilient operations",
        description: "Service monitoring, recovery tests, traceable access, incident readiness, and cost ownership",
      },
    ],
    overview: {
      question: "How does CodetoKloud support financial services workloads on AWS?",
      answer:
        "CodetoKloud helps financial services teams assess, migrate, build, and operate AWS platforms around a defined business workflow and control scope. The work can include landing zones, network and identity boundaries, delivery automation, data services, resilience, observability, disaster recovery, evidence collection, and FinOps.",
      bestFit:
        "Banks, lenders, insurers, wealth platforms, payment teams, and financial operations groups modernizing important workloads or strengthening cloud delivery and controls.",
      firstConversation:
        "We review one business-critical workflow, its data and dependencies, current control owners, recovery objectives, release process, and modernization constraints.",
    },
    problems: [
      {
        title: "Legacy dependencies complicate migration",
        description:
          "Core systems, batch processes, partner links, and reporting workloads require more than moving servers to preserve timing and reconciliation.",
      },
      {
        title: "Access and change evidence is fragmented",
        description:
          "Identity, privileged activity, deployments, exceptions, and approvals may span tools that do not produce a coherent operating record.",
      },
      {
        title: "Resilience is assumed rather than tested",
        description:
          "Multi-AZ resources and backups are useful, but service recovery also depends on data consistency, integrations, runbooks, and practiced teams.",
      },
    ],
    capabilities: [
      {
        title: "Controlled cloud migration",
        description:
          "Plan workload dependencies, data movement, parallel operation, reconciliation, cutover, rollback, and post-migration support.",
        href: "/cloud-migration",
        label: "Explore cloud migration",
      },
      {
        title: "Financial workload safeguards",
        description:
          "Implement identity, segmentation, encryption, logging, vulnerability, change, backup, and evidence controls within scope.",
        href: "/security-and-compliance",
        label: "Explore security services",
      },
      {
        title: "Automated and traceable delivery",
        description:
          "Build release paths with review, testing, artifact controls, approvals, deployment records, and rollback.",
        href: "/devops",
        label: "Explore DevOps",
      },
      {
        title: "Resilience and cost governance",
        description:
          "Align service objectives, recovery investment, monitoring, capacity, ownership, and AWS cost with workflow criticality.",
        href: "/finops",
        label: "Explore FinOps",
      },
    ],
    caveat: {
      title: "Regulatory scope requires organization-specific review",
      description:
        "GLBA, PCI DSS, SOX, state rules, regulator guidance, contractual obligations, and other frameworks may apply based on entity, product, data, jurisdiction, and control ownership. CodetoKloud implements and documents scoped technical controls. Your legal, compliance, risk, regulator, and assessor teams determine applicability and approve the program.",
    },
    engagement: [
      {
        title: "Define the workload and control boundary",
        description:
          "Map business processes, systems, data, identities, dependencies, control owners, evidence, and recovery expectations.",
      },
      {
        title: "Design a sequenced target state",
        description:
          "Prioritize risk reduction and modernization with explicit decisions for migration, resilience, delivery, and operations.",
      },
      {
        title: "Deliver in controlled phases",
        description:
          "Implement, validate, reconcile, test recovery, document evidence, and transfer ownership at agreed milestones.",
      },
    ],
    related: [
      {
        title: "PCI DSS-Aligned Cloud Workstations Foundation",
        description:
          "Review a Google Cloud design with hardened workstations, private networking, Shielded VMs, customer-managed encryption keys, and QSA support documentation.",
        href: "/pci-dss-enterprise-case-study",
        label: "Case study",
      },
      {
        title: "Zero-Downtime Deployment for a Financial App",
        description:
          "See a container delivery implementation using GitLab CI, AWS ECS, availability zones, and rollback support.",
        href: "/automated_deployment",
        label: "Case study",
      },
      {
        title: "Strengthening AWS Security with DevSecOps",
        description:
          "Review a security implementation spanning network, access, delivery, monitoring, encryption, and secrets.",
        href: "/strengthening-aws",
        label: "Case study",
      },
    ],
  },

  realEstate: {
    eyebrow: "AI automation for property management and real estate",
    title: "AI Automation for Property Management and Real Estate Teams",
    description:
      "Automate lease renewals, owner and tenant emails, lead follow-up, and listing work with AI agents that connect to systems such as AppFolio, keep staff in control of every decision, and run on secure cloud infrastructure.",
    primaryCta: "Find my first AI workflow",
    visualTitle: "From property data to a decision staff approve",
    visualLabel:
      "A real estate AI priority map connecting property systems, an AI agent that prepares the work, and staff who approve each action",
    visualSteps: [
      {
        title: "Property systems of record",
        description: "AppFolio or another property platform, leases, owners, tenants, listings, and spreadsheets",
      },
      {
        title: "AI agent prepares the work",
        description: "Flags upcoming renewals, gathers lease details, drafts emails, and scores and summarizes leads",
      },
      {
        title: "Staff approve and act",
        description: "Approved decisions sync back to the system of record with a full history",
      },
    ],
    overview: {
      question: "How can AI help property management and real estate teams?",
      answer:
        "AI helps real estate teams with the repetitive work around leases, owners, tenants, and leads. An AI agent can watch a property system for leases entering a renewal window, gather the details, and draft owner and tenant emails, while staff send them, record decisions, and approve pricing. CodetoKloud builds these agents into role-based web apps connected to platforms such as AppFolio, and runs them on secure, monitored cloud infrastructure.",
      bestFit:
        "Property managers, real estate operators, brokerages, and PropTech teams with repetitive leasing, owner, tenant, or lead work, and a property system or spreadsheets they rely on today.",
      firstConversation:
        "We pick one workflow, such as renewals, owner updates, or lead follow-up, and review the systems, data, people, and approval steps behind it.",
    },
    problems: [
      {
        title: "Renewals and follow-ups live in spreadsheets",
        description:
          "Teams track leases, owners, and tenants in growing spreadsheets, so renewal dates and follow-ups slip when someone is busy or out.",
      },
      {
        title: "The same emails are written by hand",
        description:
          "Owner renewal requests, tenant offers, confirmations, and lead replies are written one at a time, even though most follow the same pattern.",
      },
      {
        title: "Property data sits in several places",
        description:
          "Leases, pricing, listings, leads, and documents are split across the property platform, inboxes, and spreadsheets, so updates get entered more than once.",
      },
    ],
    capabilities: [
      {
        title: "AppFolio integration and automation",
        description:
          "Sync property, lease, owner, and tenant data from AppFolio into the tools your team works in, and push approved updates such as renewal pricing back through its API.",
        href: "/appfolio-ai-automation",
        label: "Explore AppFolio automation",
      },
      {
        title: "AI agents with staff approval",
        description:
          "Agents that flag work, gather context, and draft emails or next steps, with staff approving every action that reaches an owner, a tenant, or the system of record.",
        href: "/ai-agent-development",
        label: "Explore AI agent development",
      },
      {
        title: "Property operations and listing platforms",
        description:
          "Role-based operations apps, owner and tenant portals, listing marketplaces, and AI search that ranks homes by how well they match a buyer's request.",
        href: "/custom-software-development",
        label: "Explore custom software",
      },
      {
        title: "Secure cloud and data safeguards",
        description:
          "Access control, encryption, logging, backups, and monitoring for tenant, owner, and payment data, on infrastructure you own.",
        href: "/security-and-compliance",
        label: "Explore security services",
      },
    ],
    caveat: {
      title: "People keep authority over pricing, offers, and housing decisions",
      description:
        "Rent pricing, renewal offers, tenant communication, and lead handling can carry fair housing, privacy, consumer, and regional obligations. The AI systems we build draft and prepare the work, and staff approve decisions before anything reaches an owner, a tenant, or the system of record. CodetoKloud implements the technical safeguards. Your legal, compliance, and business teams set policy and regulatory obligations.",
    },
    engagement: [
      {
        title: "Map one property workflow",
        description:
          "Trace the steps, systems, data, people, and approvals behind renewals, owner updates, or lead follow-up.",
      },
      {
        title: "Build a working first version",
        description:
          "Connect your property system, add the AI steps, and test them on real records with staff reviewing every output.",
      },
      {
        title: "Expand what works",
        description:
          "Add the next workflow on the same platform, with monitoring, audit history, and access controls already in place.",
      },
    ],
    related: [
      {
        title: "AI Leasing Renewal Agent for Property Operations",
        description:
          "See a property operations platform synced with AppFolio, with an AI agent that flags upcoming renewals and drafts owner and tenant emails for staff approval.",
        href: "/ai-leasing-renewal-agent-case-study",
        label: "Case study",
      },
      {
        title: "AI-Powered Real Estate Brokerage Website",
        description:
          "A white-label product where buyers search in plain English, a 24/7 assistant answers from listing data and books viewings, and agents see every lead scored and summarized.",
        href: "/case-studies#ai-real-estate-brokerage",
        label: "White-label product",
      },
      {
        title: "Global Property Listing Marketplace",
        description:
          "A live marketplace where owners list homes for rent or sale and pay to boost listings, and buyers search by country, save favorites, and chat with sellers.",
        href: "/case-studies#property-listing-marketplace",
        label: "Live project",
      },
    ],
  },

  pevc: {
    eyebrow: "Cloud diligence and engineering for investors",
    title: "Cloud Due Diligence and Engineering for PE and VC Portfolios",
    description:
      "Assess cloud risk, delivery maturity, security, reliability, and AWS cost before investment, then turn findings into a practical value plan for portfolio engineering teams.",
    primaryCta: "Review a portfolio company",
    visualTitle: "From technical evidence to an executable value plan",
    visualLabel:
      "A PE and VC cloud priority map connecting a portfolio company's evidence, prioritized findings, and post-investment engineering",
    visualSteps: [
      {
        title: "Portfolio company evidence",
        description: "Architecture, access, delivery, incidents, recovery, cloud bills, backlog, and team ownership",
      },
      {
        title: "Prioritized findings",
        description: "Business impact, technical risk, cost opportunity, dependencies, and confidence level",
      },
      {
        title: "Post-investment execution",
        description: "A sequenced plan for reliability, security, delivery, cost, and platform ownership",
      },
    ],
    overview: {
      question: "What should cloud due diligence cover for a portfolio company?",
      answer:
        "Cloud due diligence should connect architecture and engineering evidence to business impact. CodetoKloud reviews AWS foundations, delivery practices, security controls, reliability, recovery, observability, cost, technical ownership, and material dependencies. Findings are ranked by severity, value creation relevance, effort, and confidence, with a practical path for the company after close.",
      bestFit:
        "PE and VC firms evaluating cloud-dependent businesses or helping portfolio companies improve margins, enterprise readiness, reliability, and engineering execution.",
      firstConversation:
        "We align on the investment thesis, transaction stage, available evidence, management access, decision deadline, and the risks or value levers that matter most.",
    },
    problems: [
      {
        title: "Diligence evidence is incomplete",
        description:
          "Architecture diagrams and policy answers may not match deployed resources, recent incidents, access patterns, delivery workflows, or cloud bills.",
      },
      {
        title: "Cloud cost obscures margin opportunity",
        description:
          "Commitments, shared services, data transfer, idle capacity, and product growth can make apparent savings difficult to validate quickly.",
      },
      {
        title: "Post-close priorities compete",
        description:
          "Reliability, security, enterprise requirements, delivery speed, and cost all matter, but the portfolio company needs a sequenced plan it can execute.",
      },
    ],
    capabilities: [
      {
        title: "Technical cloud due diligence",
        description:
          "Review evidence and management input across architecture, delivery, security, resilience, cost, ownership, and material dependencies.",
        href: "/consulting-and-advisory",
        label: "Explore cloud advisory",
      },
      {
        title: "AWS cost and unit economics review",
        description:
          "Separate immediate waste, rate opportunities, architecture questions, and growth-linked cost before assigning a savings target.",
        href: "/finops",
        label: "Explore FinOps",
      },
      {
        title: "Security and enterprise readiness",
        description:
          "Identify material technical control gaps and translate them into a prioritized implementation and evidence plan.",
        href: "/security-and-compliance",
        label: "Explore security services",
      },
      {
        title: "Post-close platform engineering",
        description:
          "Implement selected reliability, DevOps, Kubernetes, cloud foundation, and cost improvements with the portfolio team.",
        href: "/devops",
        label: "Explore DevOps",
      },
    ],
    caveat: {
      title: "Technical diligence is scoped and point in time",
      description:
        "Findings depend on the evidence, access, interviews, systems, and time available during the review. CodetoKloud technical diligence is not a financial audit, legal opinion, penetration test, or compliance attestation unless a separate scope explicitly states otherwise. Investment, legal, cyber, and regulatory decisions remain with the appropriate advisors and decision makers.",
    },
    engagement: [
      {
        title: "Align scope to the investment thesis",
        description:
          "Define decision questions, material workloads, evidence access, management sessions, timeline, and report expectations.",
      },
      {
        title: "Test evidence and rank findings",
        description:
          "Review available artifacts, validate material claims, and distinguish confirmed issues from assumptions requiring follow-up.",
      },
      {
        title: "Build and support the value plan",
        description:
          "Translate findings into a sequenced roadmap and, when useful, help the portfolio engineering team execute it after close.",
      },
    ],
    related: [
      {
        title: "Cloud Consulting and Advisory",
        description:
          "Review our approach to architecture assessment, decision support, risk prioritization, and practical roadmaps.",
        href: "/consulting-and-advisory",
        label: "Service",
      },
      {
        title: "FinOps and AWS Cost Optimization",
        description:
          "See how cost allocation, utilization, commitments, and operating ownership inform an optimization plan.",
        href: "/finops",
        label: "Service",
      },
      {
        title: "Strengthening AWS Security with DevSecOps",
        description:
          "Review an implementation example spanning network, access, delivery, monitoring, encryption, and secrets.",
        href: "/strengthening-aws",
        label: "Case study",
      },
    ],
  },
};
