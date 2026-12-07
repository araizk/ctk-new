import ProCaseStudy, { type ProCaseStudyData } from "@/app/components/sections/ProCaseStudy";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/ai-leasing-renewal-agent-case-study");

const data: ProCaseStudyData = {
  path: "/ai-leasing-renewal-agent-case-study",
  title: "AI Leasing Renewal Agent and Property Operations Platform",
  metaDescription:
    "A property operations platform with an AI renewal agent that flags expiring leases, drafts owner and tenant emails, and pushes approved pricing to AppFolio.",
  published: "2026-11-30",
  hero: {
    eyebrow: "Case study · Property management",
    title: "An AI leasing renewal agent inside a property operations platform.",
    highlight: "AI leasing renewal agent",
    intro:
      "A property management company ran its portfolio from Google Sheets that kept growing new and duplicate tabs. We replaced them with one role-based web app synced from AppFolio, then added an AI agent that prepares every lease renewal for staff to approve.",
    status: "Client project · in active development",
  },
  flow: {
    title: "lease renewal agent · simplified",
    steps: [
      {
        icon: "database",
        title: "Sync from AppFolio",
        meta: "Server-side, on demand",
        body: "Property and lease data syncs from AppFolio into the platform's database. The sync runs on the server, so the browser never connects to AppFolio directly.",
      },
      {
        icon: "search",
        title: "Flag expiring leases",
        meta: "100-day expiration window",
        body: "The agent scans active leases on a schedule, and on demand with Run scan now, and flags every lease entering the 100-day expiration window. It pulls the property address, current rent, tenant details, and owner contact automatically.",
      },
      {
        icon: "mail",
        title: "Owner approves rates",
        meta: "AI drafts the email, staff record the decision",
        body: "The agent drafts the renewal email to the owner. Staff send it, record the owner's decision, and approve the rates before anything goes to the tenant.",
        human: true,
      },
      {
        icon: "handshake",
        title: "Tenant offer",
        meta: "AI drafts the offer, staff record the reply",
        body: "The agent drafts the tenant offer from the approved rates. Staff send it, then record the tenant's decision, such as a 12-month or 15-month renewal.",
        human: true,
      },
      {
        icon: "chat",
        title: "Owner confirmation",
        meta: "Drafted by the agent",
        body: "The agent drafts the confirmation email back to the owner, so the leasing team doesn't write it by hand.",
      },
      {
        icon: "plug",
        title: "Push to AppFolio",
        meta: "Pricing and renewal date via API",
        body: "Staff push the approved pricing to AppFolio through its API, upload the signed renewal, and mark it executed, which updates the lease renewal date. Leases marked do not renew move to the archive.",
      },
    ],
  },
  glance: [
    { label: "Client", value: "A property management company" },
    {
      label: "Challenge",
      value: "Portfolio data scattered across Google Sheets with duplicate tabs and no real access control",
    },
    {
      label: "What we built",
      value: "A role-based property operations platform with an AI lease renewal agent",
    },
    { label: "Platform", value: "Web app, Supabase PostgreSQL, AppFolio API" },
  ],
  challenge: {
    heading: "A growing portfolio had outgrown its spreadsheets.",
    paragraphs: [
      "The company tracked its properties in Google Sheets, with separate tabs for move-outs, make-ready, listings, renewals, onboarding, and more. As the portfolio grew, duplicate tabs appeared and the sheets became hard to manage.",
      "Sheets also couldn't enforce who saw what. The company needed admins to control access by role, and to remove a user so that person could no longer log in or see any data.",
      "Lease renewals were manual from start to finish. A leasing agent wrote each owner email, waited for the response, wrote the tenant offer, entered the results into AppFolio, and updated the team by hand.",
    ],
    before: [
      "Property data spread across many Google Sheets tabs",
      "Duplicate tabs appearing as the portfolio grew",
      "No role-based control over who could view or edit data",
      "Every renewal email written and every AppFolio update entered by hand",
    ],
    after: [
      "One web app holding the whole portfolio, synced from AppFolio",
      "Roles assigned by admins, with every action in an audit log",
      "Expiring leases flagged automatically at 100 days",
      "Renewal emails drafted by AI and pricing pushed to AppFolio through its API",
    ],
  },
  built: {
    heading: "One platform for daily operations, plus an agent for renewals.",
    intro:
      "We built the operations platform first, then added the renewal agent on top of the same data, roles, and audit trail.",
    items: [
      {
        icon: "dashboard",
        title: "Workboard with Today's focus",
        body: "Properties are organized around the work the team does every day. Today's focus shows only what needs attention now across leasing, portfolio management, and services, instead of every row in every sheet.",
      },
      {
        icon: "repeat",
        title: "Move-outs, make-ready, and renewals",
        body: "Tabs for leasing (renewals and early terminations), move-outs and make-ready, onboarding, and more. Completed items move to an archive for 30 days and can be restored.",
      },
      {
        icon: "database",
        title: "AppFolio sync",
        body: "A Sync latest from AppFolio button pulls current data into Supabase PostgreSQL on the server, so the team gets fresh data without losing the work it has already done in the app.",
      },
      {
        icon: "lock",
        title: "Role-based access and invitations",
        body: "Admins invite users by email and assign roles such as property manager, leasing agent, accounting, or read-only. Invitees can't change their role, read-only users can't edit, and removed users lose access.",
      },
      {
        icon: "eye",
        title: "Escalations and audit log",
        body: "Staff log issues in an escalations tab, and the audit log records who did what, from invitations to every property update.",
      },
      {
        icon: "bot",
        title: "AI lease renewal agent",
        body: "The agent flags leases entering the 100-day window, gathers the lease details, drafts the owner, tenant, and confirmation emails, and prepares the pricing push to AppFolio, with staff approving each step.",
      },
    ],
  },
  howItWorks: {
    heading: "How a renewal moves from flagged to executed.",
    intro:
      "The agent prepares each step. Staff make the decisions and send the messages.",
  },
  safeguards: {
    heading: "Automation where it saves time, people where it matters.",
    intro:
      "Renewals involve owners' income and tenants' homes, so the agent drafts and prepares while staff decide.",
    items: [
      "Staff record every owner and tenant decision. The agent never decides a renewal on its own.",
      "A practice renewal mode runs the same agent against test scenarios, so the team can try every path before running live.",
      "The AppFolio sync runs on the server, and the browser never connects to AppFolio directly.",
      "Role-based access controls who can view and edit, and admins assign each role at invitation.",
      "Every action lands in the audit log, including property updates and invitations.",
      "Leases marked do not renew move to an archive instead of being deleted.",
    ],
  },
  results: {
    heading: "Renewals prepared by the agent, approved by the team.",
    intro:
      "The platform is in active development with the client, with more AI agents planned. This is what it does today.",
    items: [
      "The whole portfolio lives in one access-controlled platform instead of scattered Google Sheets.",
      "Expiring leases are found automatically at the 100-day mark, with lease, rent, tenant, and owner details already pulled.",
      "Owner, tenant, and confirmation emails are drafted by AI instead of written by the leasing team.",
      "Approved pricing and renewal dates go to AppFolio through its API instead of manual entry.",
      "Admins control access by role, and the audit log shows who changed what.",
    ],
    metrics: ["100-day renewal window", "30-day archive", "AppFolio API sync"],
  },
  stack: [
    { label: "Data and integrations", items: ["AppFolio API", "Supabase", "PostgreSQL"] },
    { label: "AI", items: ["AI lease renewal agent", "AI email drafting"] },
    {
      label: "Platform",
      items: [
        "Web application",
        "Role-based access control",
        "Email invitations",
        "Audit logging",
      ],
    },
  ],
  related: [
    {
      label: "AI agent development",
      href: "/ai-agent-development",
      description: "Agents that take approved actions in your systems.",
    },
    {
      label: "Custom software development",
      href: "/custom-software-development",
      description: "Internal platforms and portals built to run in production.",
    },
    {
      label: "AI workflow automation",
      href: "/ai-workflow-automation",
      description: "Back-office work automated with people in the loop.",
    },
    {
      label: "Real estate",
      href: "/real-estate",
      description: "Technology for real estate and property businesses.",
    },
    {
      label: "AI lead conversion agent",
      href: "/ai-lead-conversion-agent-case-study",
      description: "Another agent with a human takeover built in.",
    },
  ],
  cta: {
    heading: "Still running operations from spreadsheets?",
    body: "Tell us which workflows live in sheets today and which systems hold the source data. We'll map what a single platform and an AI agent could take off your team's plate.",
  },
};

export default function Page() {
  return <ProCaseStudy data={data} />;
}
