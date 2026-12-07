import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/appfolio-ai-automation");

const data: ProServiceData = {
  path: "/appfolio-ai-automation",
  hero: {
    eyebrow: "AppFolio AI automation and integrations",
    title: "AppFolio AI automation for property management teams.",
    highlight: "AppFolio AI automation",
    intro:
      "CodetoKloud builds AI agents and custom tools around AppFolio for property managers who have outgrown spreadsheets and manual re-keying. Software prepares lease renewals, owner and tenant emails, and daily operations work. Your staff approve the decisions, and approved changes go back to AppFolio where your API access allows.",
    primaryCta: { label: "Book an AI strategy call", href: "/contact" },
    secondaryCta: {
      label: "See the renewal agent",
      href: "/ai-leasing-renewal-agent-case-study",
    },
  },
  console: {
    title: "example run · lease-renewal-prep",
    lines: [
      { kind: "cmd", text: 'renewals.scan("leases entering the renewal window")' },
      { kind: "step", text: "sync: leases, rent, tenants, owner contacts", meta: "appfolio" },
      { kind: "step", text: "flag: leases inside the 100-day window", meta: "rules" },
      { kind: "step", text: "draft: owner renewal emails with current rent", meta: "llm" },
      { kind: "warn", text: "owner decision pending → task for leasing agent", meta: "review" },
      { kind: "ok", text: "approved pricing ready to push to AppFolio", meta: "staff" },
      { kind: "info", text: "every step logged with user and time", meta: "audit" },
    ],
    footerLeft: "appfolio sync · staff approval · logged",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What can AI automate in AppFolio?",
    answer:
      "AI can prepare the repetitive work around AppFolio: finding leases due for renewal, pulling the rent, tenant, and owner details, drafting owner and tenant emails, and preparing updates to send back. CodetoKloud builds these as agents and internal tools that read AppFolio data through its API, keep staff in charge of every owner and tenant decision, and log each step.",
    detail:
      "AppFolio includes its own AI features, branded Realm-X. Custom automation fits when your process runs across AppFolio, spreadsheets, email, and owner approvals, or when you need rules, roles, and dashboards specific to your company. API access depends on your AppFolio plan and on AppFolio's approval, so we confirm what your account can read and write before we scope a build.",
    facts: [
      {
        label: "What we automate",
        value: "Lease renewals, owner and tenant emails, move-out and make-ready tracking, portfolio dashboards, and reporting",
      },
      {
        label: "How we connect",
        value: "AppFolio API through a server-side sync, never from the browser",
      },
      {
        label: "Human in the loop",
        value: "Staff approve rates, send messages, and record every owner and tenant decision",
      },
      {
        label: "Proof",
        value: "An AI lease renewal agent built for a property management company",
      },
    ],
  },
  capabilities: {
    eyebrow: "What we build around AppFolio",
    heading: "AppFolio stays the system of record. The busywork moves to software.",
    intro:
      "We don't replace AppFolio. We build the layer around it: a reliable copy of your data, agents that prepare the routine steps, and tools your team uses for the work AppFolio screens and spreadsheets handle poorly.",
    items: [
      {
        icon: "database",
        title: "AppFolio data sync",
        body: "Properties, units, leases, tenants, and owners sync from AppFolio into a database you control, on a schedule or on demand. The sync runs on the server, and the work your team has already done in the app is kept when fresh data arrives.",
        points: [
          "Server-side sync, credentials never in the browser",
          "Your own PostgreSQL copy for reporting",
          "Sync on a schedule or with one button",
        ],
      },
      {
        icon: "bot",
        title: "Lease renewal agent",
        body: "The agent flags every lease entering the renewal window you choose, gathers the lease, rent, tenant, and owner details, drafts the owner, tenant, and confirmation emails, and prepares the pricing update for AppFolio.",
        points: [
          "Renewal window you set (100 days in one client build)",
          "Practice mode to test every path first",
          "Staff approve each step",
        ],
        href: "/ai-leasing-renewal-agent-case-study",
      },
      {
        icon: "mail",
        title: "Owner and tenant communications",
        body: "Emails are drafted from approved data, not invented. The agent writes the owner request, the tenant offer with the approved terms, and the confirmation, and staff review, send, and record each reply.",
        points: [
          "Drafts based on current lease and rent data",
          "Offer terms such as 12 or 15 months",
          "Every decision recorded against the lease",
        ],
      },
      {
        icon: "dashboard",
        title: "An operations platform instead of spreadsheets",
        body: "Workboards for renewals, early terminations, move-outs, make-ready, onboarding, and escalations, with a Today's focus view that shows only what needs attention now. Completed items go to an archive that can be restored.",
        points: [
          "One place for work that used to live in sheet tabs",
          "Today's focus across teams",
          "Archive instead of delete",
        ],
        href: "/custom-software-development",
      },
      {
        icon: "lock",
        title: "Roles, access, and audit",
        body: "Admins invite users by email and assign roles such as property manager, leasing agent, accounting, or read-only. Removed users lose access, and the audit log records who changed what.",
        points: [
          "Role assigned at invitation",
          "Read-only users can't edit",
          "Audit log for every update",
        ],
      },
      {
        icon: "plug",
        title: "Approved updates back to AppFolio",
        body: "Once staff approve, pricing and renewal dates go back to AppFolio through its API where your access allows it. Where it doesn't, the platform prepares the update so staff can enter it in AppFolio.",
        points: [
          "Only approved values are sent",
          "Each update logged with who approved it",
          "Prepared update when write access isn't available",
        ],
      },
    ],
  },
  useCases: {
    eyebrow: "AppFolio automation use cases",
    heading: "Where property management teams lose the most hours.",
    intro:
      "Good candidates are recurring tasks where someone looks up data in AppFolio, writes a message or makes a routine decision, and records the result somewhere else.",
    items: [
      {
        icon: "repeat",
        tag: "Leasing",
        title: "Lease renewals",
        body: "Flag leases as they enter the renewal window, pull the current terms, draft the owner request and tenant offer, and track each renewal from flagged to executed without a spreadsheet.",
      },
      {
        icon: "handshake",
        tag: "Owner relations",
        title: "Owner requests and approvals",
        body: "Draft owner emails for renewals and other decisions from current AppFolio data, record each owner's answer, and keep the decision history with the property.",
      },
      {
        icon: "wrench",
        tag: "Maintenance",
        title: "Maintenance request triage",
        body: "Read requests that arrive by email or form, identify the property and unit, suggest a priority and category, and route the request to the right coordinator with a summary.",
      },
      {
        icon: "timer",
        tag: "Turnover",
        title: "Move-outs and make-ready",
        body: "Track every move-out and make-ready job on one board, with due dates, owners, and status, so units don't sit vacant because a step was missed.",
      },
      {
        icon: "chart",
        tag: "Reporting",
        title: "Portfolio reporting and owner summaries",
        body: "Calculate figures from your synced AppFolio data with code, then have AI draft the written summary. The numbers come from queries, and the model only writes the words around them.",
      },
      {
        icon: "mail",
        tag: "Shared inbox",
        title: "Tenant and owner inbox triage",
        body: "Classify incoming messages by request type and urgency, match them to the right property and lease, and route them to the right person with a suggested reply.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver",
    heading: "From one manual AppFolio workflow to a monitored automation.",
    intro:
      "We start with the data path and one workflow, prove it on your real portfolio, and add more only once the team trusts the first one.",
    steps: [
      {
        title: "Workflow and access review",
        body: "Map how the work happens today across AppFolio, spreadsheets, and email, and confirm what your AppFolio account can read and write through the API.",
        output: "a scoped workflow and data access plan",
      },
      {
        title: "Data sync first",
        body: "Build the server-side sync into your own database and check it against AppFolio, so every later step works from data you can trust.",
        output: "a verified copy of your portfolio data",
      },
      {
        title: "Practice mode",
        body: "Run the agent on test scenarios and past leases, and compare its drafts with what your team actually sent.",
        output: "drafts your team has reviewed and approved",
      },
      {
        title: "Supervised launch",
        body: "Go live with staff approving every step, and adjust templates, rules, and thresholds based on what they change.",
        output: "a production workflow with approvals in place",
      },
      {
        title: "Operate and extend",
        body: "Monitor runs and exceptions, then add the next workflow, such as move-outs or owner reporting, on the same data and roles.",
        output: "a roadmap of the next workflows",
      },
    ],
  },
  comparison: {
    eyebrow: "Before and after",
    heading: "Spreadsheets and manual entry vs an AppFolio automation layer.",
    intro:
      "Many property management teams run AppFolio alongside a growing set of spreadsheets. This is what changes when that work moves into a tool built around AppFolio data.",
    columns: ["Spreadsheets and manual entry", "AppFolio automation we build"],
    rows: [
      {
        label: "Finding renewals",
        them: "Someone checks expiration dates and copies them into a sheet",
        us: "Leases flagged automatically when they enter the renewal window",
      },
      {
        label: "Owner and tenant emails",
        them: "Written by hand for every lease",
        us: "Drafted from current lease data, reviewed and sent by staff",
      },
      {
        label: "Data freshness",
        them: "Copied once and out of date by next week",
        us: "Synced from AppFolio on a schedule or on demand",
      },
      {
        label: "Access control",
        them: "Anyone with the link can see and edit",
        us: "Roles assigned by admins, removed users lose access",
      },
      {
        label: "Updates to AppFolio",
        them: "Re-keyed after every decision",
        us: "Approved values pushed through the API where access allows",
      },
      {
        label: "Audit trail",
        them: "Sheet history, if anyone checks it",
        us: "A log of who did what, for every property update",
      },
    ],
  },
  stack: {
    eyebrow: "Technology",
    heading: "Built on AppFolio data, in code you own.",
    intro:
      "The platform and agents run in your environment, with your data in a database you control. Models are chosen per task, and nothing is locked to one AI vendor.",
    groups: [
      { label: "Property management", items: ["AppFolio API", "AppFolio reports and exports"] },
      { label: "Data", items: ["Supabase", "PostgreSQL"] },
      { label: "AI", items: ["Anthropic Claude", "OpenAI GPT", "Amazon Bedrock"] },
      { label: "Application", items: ["TypeScript", "Python", "Role-based access control", "Audit logging"] },
      { label: "Email", items: ["Microsoft 365", "Google Workspace"] },
      { label: "Operations", items: ["Your cloud account", "CI/CD", "Monitoring and alerts"] },
    ],
  },
  bestFit: {
    heading: "AppFolio automation is a good fit when…",
    intro: "If several of these sound familiar, there is likely a strong first workflow to automate.",
    items: [
      "Your team tracks renewals, move-outs, or make-ready in spreadsheets next to AppFolio.",
      "Leasing agents write the same owner and tenant emails by hand every week.",
      "Decisions made in email have to be re-entered into AppFolio afterward.",
      "You need to control who sees which data, and remove access cleanly when someone leaves.",
      "The portfolio is growing faster than the team that manages it.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "Built for a property management company on AppFolio.",
    intro:
      "A role-based operations platform synced from AppFolio, with an AI agent that prepares every lease renewal for staff to approve. The client stays anonymous.",
    items: [
      {
        href: "/ai-leasing-renewal-agent-case-study",
        tag: "AI agent · Property management",
        title: "AI lease renewal agent on AppFolio data",
        body: "Flags leases entering the 100-day window, drafts owner, tenant, and confirmation emails, and pushes approved pricing to AppFolio through its API after staff decisions.",
        metrics: ["100-day renewal window", "Staff approve every step"],
      },
      {
        href: "/ai-leasing-renewal-agent-case-study",
        tag: "Custom software · Property operations",
        title: "Property operations platform that replaced Google Sheets",
        body: "One role-based web app synced from AppFolio, with workboards for leasing, move-outs, make-ready, and onboarding, email invitations, and an audit log.",
        metrics: ["AppFolio API sync", "Role-based access"],
      },
    ],
  },
  faq: {
    heading: "AppFolio AI automation FAQs",
    intro: "Direct answers to what property managers ask before automating work around AppFolio.",
    items: [
      {
        question: "Does AppFolio have an API we can use for automation?",
        answer:
          "AppFolio offers API access, but what your account can use depends on your plan and on AppFolio's approval, and access may be read-only or include write access. We confirm what your account can read and write before scoping a build. Where the API doesn't cover a step, we can work from AppFolio reports and exports, or prepare the update for staff to enter.",
      },
      {
        question: "How is this different from AppFolio's built-in AI features?",
        answer:
          "AppFolio has its own AI features, branded Realm-X, and for many teams that is the right place to start. Custom automation fits when your process spans AppFolio and other tools, such as spreadsheets, email, and owner approvals, or when you need company-specific rules, roles, and dashboards that a general product doesn't provide. If a built-in feature already covers your need, we will tell you.",
      },
      {
        question: "Can the AI email owners and tenants on its own?",
        answer:
          "It can, but we don't recommend it for decisions that affect an owner's income or a tenant's home. In our lease renewal build, the agent drafts the owner, tenant, and confirmation emails, and staff send them and record each decision. Lower-risk messages can be automated later, once your team has reviewed enough drafts to trust them.",
      },
      {
        question: "Will our team still work in AppFolio?",
        answer:
          "Yes. AppFolio stays your system of record. The automation reads from it and, where your access allows, writes approved changes back. What changes is the time your team spends copying data between AppFolio, spreadsheets, and email.",
      },
      {
        question: "Is our tenant and owner data secure?",
        answer:
          "The AppFolio connection runs on the server, so credentials never reach the browser. Data is stored in a database you control, access is role-based, removed users lose access, and every action is logged. AI models are used under API terms that exclude training on your data, or through Amazon Bedrock in your own AWS account.",
      },
      {
        question: "Do you work with property management software other than AppFolio?",
        answer:
          "Our property management client work so far has been built on AppFolio. The same approach applies to other systems that offer an API or dependable exports, and we assess each one before committing to a scope.",
      },
      {
        question: "Where should we start?",
        answer:
          "Start with one workflow that repeats every week and has a clear outcome, such as lease renewals. We map it, confirm your AppFolio data access, and prove the agent in practice mode on your real leases before anything goes live.",
      },
    ],
  },
  related: {
    heading: "Related services and case studies",
    links: [
      { label: "AI leasing renewal agent case study", href: "/ai-leasing-renewal-agent-case-study", description: "The full write-up of the AppFolio renewal agent and platform." },
      { label: "AI agent development", href: "/ai-agent-development", description: "Agents that take approved actions in your systems." },
      { label: "AI workflow automation", href: "/ai-workflow-automation", description: "Back-office work automated with people in the loop." },
      { label: "GoHighLevel AI automation", href: "/gohighlevel-ai-automation", description: "AI SMS and voice agents for lead follow-up." },
      { label: "n8n AI automation", href: "/n8n-ai-automation", description: "Workflow automation built on n8n." },
      { label: "Custom software development", href: "/custom-software-development", description: "Internal platforms and portals built to run in production." },
      { label: "Real estate", href: "/real-estate", description: "Technology for real estate and property businesses." },
      { label: "What is an AI agent?", href: "/what-is-an-ai-agent", description: "A plain-English definition with business examples." },
    ],
  },
  cta: {
    heading: "Bring us the AppFolio workflow your team does by hand.",
    body: "Show us how renewals, owner updates, or turnover work today, from AppFolio to the spreadsheet to the email. In a 30-minute call we will map what AI can prepare, what staff should approve, and what your AppFolio access allows.",
    label: "Book an AI strategy call",
  },
};

export default function AppFolioAiAutomationPage() {
  return <ProServicePage data={data} />;
}
