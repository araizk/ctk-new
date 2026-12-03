import type { Blog, Category } from "@/lib/blogs";
import { aiGeneratedInfrastructureAsCodeReviewChecklistContent } from "@/lib/local-blog-content/ai-generated-infrastructure-as-code-review-checklist";
import { aiIncidentResponseCloudKubernetesContent } from "@/lib/local-blog-content/ai-incident-response-cloud-kubernetes";
import { howAiIsChangingDevopsContent } from "@/lib/local-blog-content/how-ai-is-changing-devops";
import { securingAiCodingAgentsCiCdContent } from "@/lib/local-blog-content/securing-ai-coding-agents-ci-cd";
import { aiLeaseRenewalsPropertyManagementContent } from "@/lib/local-blog-content/ai-lease-renewals-property-management";
import { aiLeadFollowUpSmsContent } from "@/lib/local-blog-content/ai-lead-follow-up-sms";
import { automateInvoiceEntryQuickbooksAiContent } from "@/lib/local-blog-content/automate-invoice-entry-quickbooks-ai";
import { n8nVsMakeAiAutomationContent } from "@/lib/local-blog-content/n8n-vs-make-ai-automation";

export const LOCAL_BLOG_CATEGORY: Category = {
  id: "local-ai-devops",
  name: "AI and DevOps",
  description:
    "Practical guidance for using AI safely in software delivery, infrastructure, and cloud operations.",
  created_at: "2026-08-20T12:00:00.000Z",
};

export const LOCAL_AUTOMATION_CATEGORY: Category = {
  id: "local-ai-automation",
  name: "AI Automation",
  description:
    "Practical guides to automating business workflows with AI, from invoices and lead follow-up to property operations.",
  created_at: "2026-11-30T12:00:00.000Z",
};

/** Categories that exist only in code (merged with Supabase categories). */
export const LOCAL_BLOG_CATEGORIES: Category[] = [
  LOCAL_BLOG_CATEGORY,
  LOCAL_AUTOMATION_CATEGORY,
];

export const LOCAL_BLOGS: Blog[] = [
  {
    id: "local-how-ai-is-changing-devops",
    title: "How AI Is Changing DevOps: Gains, Risks, and Controls",
    slug: "how-ai-is-changing-devops",
    excerpt:
      "AI is increasing code and change volume, but DevOps gains depend on review capacity, small batches, strong testing, access controls, and reliable measurement.",
    content: howAiIsChangingDevopsContent,
    poster_url: "/blogs/ai-devops/how-ai-is-changing-devops.svg",
    poster_alt:
      "AI-assisted DevOps lifecycle showing faster creation balanced by review, security, delivery, and reliability controls",
    author_id: "CodetoKloud Editorial Team",
    created_at: "2026-08-20T23:59:00.000Z",
    updated_at: "2026-08-20T23:59:00.000Z",
    category_id: LOCAL_BLOG_CATEGORY.id,
    categories: { name: LOCAL_BLOG_CATEGORY.name },
    seo_keywords: [
      "AI in DevOps",
      "AI DevOps risks",
      "DevOps automation",
      "AI software delivery",
      "DORA metrics",
    ],
    related_slugs: [
      "ai-generated-infrastructure-as-code-review-checklist",
      "securing-ai-coding-agents-ci-cd",
      "ai-incident-response-cloud-kubernetes",
    ],
    cta: {
      heading: "Review how AI fits your delivery system",
      body: "Map the highest-value use cases, the controls they need, and the delivery metrics that will show whether AI is helping your engineering system.",
      primaryLabel: "Book an AI and DevOps review",
      primaryHref: "/contact",
      secondaryLabel: "Explore DevOps services",
      secondaryHref: "/devops",
    },
  },
  {
    id: "local-ai-generated-infrastructure-as-code-review-checklist",
    title: "AI-Generated Terraform and Kubernetes Review Checklist",
    slug: "ai-generated-infrastructure-as-code-review-checklist",
    excerpt:
      "Review AI-generated Terraform, CloudFormation, Kubernetes, Helm, and pipeline changes with deterministic validation, approval gates, and tested recovery.",
    content: aiGeneratedInfrastructureAsCodeReviewChecklistContent,
    poster_url:
      "/blogs/ai-devops/ai-generated-infrastructure-as-code-review-checklist.svg",
    poster_alt:
      "Infrastructure as code review flow from AI draft through validation, security policy, plan review, approval, and controlled deployment",
    author_id: "CodetoKloud Editorial Team",
    created_at: "2026-08-20T23:58:00.000Z",
    updated_at: "2026-08-20T23:58:00.000Z",
    category_id: LOCAL_BLOG_CATEGORY.id,
    categories: { name: LOCAL_BLOG_CATEGORY.name },
    seo_keywords: [
      "AI-generated Terraform",
      "Kubernetes manifest review",
      "infrastructure as code security",
      "Terraform review checklist",
      "AI infrastructure code",
    ],
    related_slugs: [
      "how-ai-is-changing-devops",
      "securing-ai-coding-agents-ci-cd",
      "ai-incident-response-cloud-kubernetes",
    ],
    cta: {
      heading: "Review your AI-assisted infrastructure workflow",
      body: "Identify where deterministic validation, policy checks, approval boundaries, and recovery tests belong before AI-generated changes reach a cloud environment.",
      primaryLabel: "Book an infrastructure review",
      primaryHref: "/contact",
      secondaryLabel: "Explore infrastructure as code",
      secondaryHref: "/what-is-infrastructure-as-code",
    },
  },
  {
    id: "local-ai-incident-response-cloud-kubernetes",
    title: "AI for Cloud and Kubernetes Incident Response",
    slug: "ai-incident-response-cloud-kubernetes",
    excerpt:
      "Learn where AI can assist cloud and Kubernetes incident response, which production actions require approval, and how to measure safety and operational value.",
    content: aiIncidentResponseCloudKubernetesContent,
    poster_url:
      "/blogs/ai-devops/ai-incident-response-cloud-kubernetes.svg",
    poster_alt:
      "Cloud and Kubernetes incident response workflow showing telemetry, AI analysis, human approval, bounded action, and audit evidence",
    author_id: "CodetoKloud Editorial Team",
    created_at: "2026-08-20T23:57:00.000Z",
    updated_at: "2026-08-20T23:57:00.000Z",
    category_id: LOCAL_BLOG_CATEGORY.id,
    categories: { name: LOCAL_BLOG_CATEGORY.name },
    seo_keywords: [
      "AI incident response",
      "Kubernetes incident response",
      "cloud operations AI",
      "AI SRE",
      "AI observability",
    ],
    related_slugs: [
      "how-ai-is-changing-devops",
      "securing-ai-coding-agents-ci-cd",
      "ai-generated-infrastructure-as-code-review-checklist",
    ],
    cta: {
      heading: "Strengthen your cloud incident operating model",
      body: "Review the telemetry, permissions, runbooks, approval boundaries, and recovery controls required before AI assists production response.",
      primaryLabel: "Book an incident readiness review",
      primaryHref: "/contact",
      secondaryLabel: "Explore Kubernetes services",
      secondaryHref: "/kubernetes",
    },
  },
  {
    id: "local-securing-ai-coding-agents-ci-cd",
    title: "Securing AI Coding Agents in CI/CD",
    slug: "securing-ai-coding-agents-ci-cd",
    excerpt:
      "Secure AI coding agents with separate identities, short-lived credentials, isolated runners, deterministic checks, and human-controlled production gates.",
    content: securingAiCodingAgentsCiCdContent,
    poster_url: "/blogs/ai-devops/securing-ai-coding-agents-ci-cd.svg",
    poster_alt:
      "Secure CI/CD path for an AI coding agent with isolated execution, short-lived identity, automated checks, approval, and production boundary",
    author_id: "CodetoKloud Editorial Team",
    created_at: "2026-08-20T23:56:00.000Z",
    updated_at: "2026-08-20T23:56:00.000Z",
    category_id: LOCAL_BLOG_CATEGORY.id,
    categories: { name: LOCAL_BLOG_CATEGORY.name },
    seo_keywords: [
      "AI coding agent security",
      "AI CI/CD security",
      "secure coding agents",
      "CI/CD access controls",
      "AI DevSecOps",
    ],
    related_slugs: [
      "how-ai-is-changing-devops",
      "ai-generated-infrastructure-as-code-review-checklist",
      "ai-incident-response-cloud-kubernetes",
    ],
    cta: {
      heading: "Constrain AI agents before they reach production",
      body: "Review agent identities, runner isolation, secrets, pull request controls, security checks, and production approval boundaries for your delivery pipeline.",
      primaryLabel: "Book an AI pipeline security review",
      primaryHref: "/contact",
      secondaryLabel: "Explore security services",
      secondaryHref: "/security-and-compliance",
    },
  },
  {
    id: "local-ai-lease-renewals-property-management",
    title: "How Property Managers Can Use AI for Lease Renewals",
    slug: "ai-lease-renewals-property-management",
    excerpt:
      "A practical renewal workflow for property managers: AI flags leases and drafts owner and tenant emails, while staff set rates and approve every step.",
    content: aiLeaseRenewalsPropertyManagementContent,
    poster_url: "/blogs/ai-automation/ai-lease-renewals-property-management.svg",
    poster_alt:
      "Lease renewal workflow from flagging an expiring lease to writing approved pricing back to the property management system, with AI preparing each step and staff deciding",
    author_id: "CodetoKloud Editorial Team",
    created_at: "2026-11-30T12:00:00.000Z",
    updated_at: "2026-11-30T12:00:00.000Z",
    category_id: LOCAL_AUTOMATION_CATEGORY.id,
    categories: { name: LOCAL_AUTOMATION_CATEGORY.name },
    seo_keywords: [
      "AI lease renewals",
      "property management AI",
      "lease renewal automation",
      "AppFolio automation",
      "AI for property managers",
    ],
    related_slugs: [
      "ai-lead-follow-up-sms",
      "automate-invoice-entry-quickbooks-ai",
      "n8n-vs-make-ai-automation",
    ],
    cta: {
      heading: "Plan an AI renewal workflow for your portfolio",
      body: "We map your renewal steps, your property management system's API access, and where staff approval belongs, then build the agent around your team.",
      primaryLabel: "Book a strategy call",
      primaryHref: "/contact",
      secondaryLabel: "See the renewal agent case study",
      secondaryHref: "/ai-leasing-renewal-agent-case-study",
    },
  },
  {
    id: "local-ai-lead-follow-up-sms",
    title: "AI Lead Follow-Up by SMS: Respond Fast Without Losing the Human Touch",
    slug: "ai-lead-follow-up-sms",
    excerpt:
      "How service businesses can answer and follow up with every lead by SMS using AI, with escalation rules, human takeover, and US texting compliance basics.",
    content: aiLeadFollowUpSmsContent,
    poster_url: "/blogs/ai-automation/ai-lead-follow-up-sms.svg",
    poster_alt:
      "SMS lead workflow from intake and normalization to AI replies, follow-ups, and hand-off to staff, with compliance steps and escalation triggers",
    author_id: "CodetoKloud Editorial Team",
    created_at: "2026-11-30T12:00:00.000Z",
    updated_at: "2026-11-30T12:00:00.000Z",
    category_id: LOCAL_AUTOMATION_CATEGORY.id,
    categories: { name: LOCAL_AUTOMATION_CATEGORY.name },
    seo_keywords: [
      "AI lead follow-up",
      "AI SMS agent",
      "speed to lead",
      "GoHighLevel AI",
      "A2P 10DLC",
    ],
    related_slugs: [
      "ai-lease-renewals-property-management",
      "n8n-vs-make-ai-automation",
      "automate-invoice-entry-quickbooks-ai",
    ],
    cta: {
      heading: "Answer every lead without losing control",
      body: "We design the lead pipeline, conversation rules, escalation conditions, and CRM sync, and build an SMS agent your team can take over at any time.",
      primaryLabel: "Book a strategy call",
      primaryHref: "/contact",
      secondaryLabel: "See the lead conversion case study",
      secondaryHref: "/ai-lead-conversion-agent-case-study",
    },
  },
  {
    id: "local-automate-invoice-entry-quickbooks-ai",
    title: "How to Automate Invoice Entry into QuickBooks with AI",
    slug: "automate-invoice-entry-quickbooks-ai",
    excerpt:
      "A practical guide to AI invoice entry for QuickBooks Online: the flow, validation rules, duplicate checks, human review, and build vs buy.",
    content: automateInvoiceEntryQuickbooksAiContent,
    poster_url: "/blogs/ai-automation/automate-invoice-entry-quickbooks-ai.svg",
    poster_alt:
      "Five-step flow from a new invoice email to a bill in QuickBooks, with validation checks before posting and exceptions routed to a person",
    author_id: "CodetoKloud Editorial Team",
    created_at: "2026-11-30T12:00:00.000Z",
    updated_at: "2026-11-30T12:00:00.000Z",
    category_id: LOCAL_AUTOMATION_CATEGORY.id,
    categories: { name: LOCAL_AUTOMATION_CATEGORY.name },
    seo_keywords: [
      "automate invoice entry QuickBooks",
      "AI invoice processing",
      "QuickBooks Online automation",
      "accounts payable automation",
      "AI data entry",
    ],
    related_slugs: [
      "n8n-vs-make-ai-automation",
      "ai-lease-renewals-property-management",
      "ai-lead-follow-up-sms",
    ],
    cta: {
      heading: "Stop retyping invoices into QuickBooks",
      body: "We map your invoice sources, validation rules, and review steps, then build an automation that posts clean bills and routes only the exceptions to your team.",
      primaryLabel: "Book a strategy call",
      primaryHref: "/contact",
      secondaryLabel: "QuickBooks AI automation",
      secondaryHref: "/quickbooks-ai-automation",
    },
  },
  {
    id: "local-n8n-vs-make-ai-automation",
    title: "n8n vs Make for AI Automation: How to Choose",
    slug: "n8n-vs-make-ai-automation",
    excerpt:
      "How n8n and Make compare on hosting, licensing, pricing model, AI agents, custom code, and error handling, and when to move a workflow to custom code.",
    content: n8nVsMakeAiAutomationContent,
    poster_url: "/blogs/ai-automation/n8n-vs-make-ai-automation.svg",
    poster_alt:
      "Side-by-side comparison of n8n and Make on hosting, billing, code, and AI features, with signs that a workflow should move to custom code",
    author_id: "CodetoKloud Editorial Team",
    created_at: "2026-11-30T12:00:00.000Z",
    updated_at: "2026-11-30T12:00:00.000Z",
    category_id: LOCAL_AUTOMATION_CATEGORY.id,
    categories: { name: LOCAL_AUTOMATION_CATEGORY.name },
    seo_keywords: [
      "n8n vs Make",
      "AI workflow automation",
      "n8n AI agents",
      "Make AI Agents",
      "workflow automation platform",
    ],
    related_slugs: [
      "automate-invoice-entry-quickbooks-ai",
      "ai-lead-follow-up-sms",
      "ai-lease-renewals-property-management",
    ],
    cta: {
      heading: "Choose the right platform for your AI workflows",
      body: "We review your workflows, data location needs, and expected volume, then build on n8n, Make, or custom code, whichever fits the job.",
      primaryLabel: "Book a strategy call",
      primaryHref: "/contact",
      secondaryLabel: "n8n AI automation",
      secondaryHref: "/n8n-ai-automation",
    },
  },
];
