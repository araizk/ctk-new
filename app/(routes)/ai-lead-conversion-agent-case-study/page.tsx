import ProCaseStudy, { type ProCaseStudyData } from "@/app/components/sections/ProCaseStudy";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/ai-lead-conversion-agent-case-study");

const data: ProCaseStudyData = {
  path: "/ai-lead-conversion-agent-case-study",
  title: "AI Lead Conversion Agent over SMS with Human Takeover",
  metaDescription:
    "An AI SMS agent that works new leads from Yelp, Google, and other sources through GoHighLevel, follows up on its own, and hands off to staff with one click.",
  published: "2026-11-30",
  hero: {
    eyebrow: "Case study · Lead conversion",
    title: "AI lead conversion over SMS, with a human takeover button.",
    highlight: "human takeover",
    intro:
      "A service business needed every new lead answered and followed up without losing control of the conversation. We built an AI orchestration layer around GoHighLevel that works leads over SMS and stops when a person needs to step in.",
    status: "Client project",
  },
  flow: {
    title: "lead conversion agent · simplified",
    steps: [
      {
        icon: "plug",
        title: "Lead arrives",
        meta: "Yelp, Google, and other sources via webhook",
        body: "New leads from Yelp, Google, and other sources arrive by webhook at our backend first, not directly in the CRM.",
      },
      {
        icon: "layers",
        title: "Normalize and store",
        meta: "One lead model, source preserved",
        body: "Each lead is normalized into a single lead model and stored with its state. The original source is kept for reporting, and the contact is created or updated in GoHighLevel.",
      },
      {
        icon: "timer",
        title: "Check it can be contacted",
        meta: "No usable phone, no automation",
        body: "Leads without a usable phone number stay in a pending state instead of starting automation blindly, and move forward once they can be contacted.",
      },
      {
        icon: "chat",
        title: "AI conversation over SMS",
        meta: "Lead context, service and pricing rules",
        body: "The AI writes each reply with the lead's details, business information, service rules, pricing rules, and the current conversation state. GoHighLevel sends the SMS.",
      },
      {
        icon: "repeat",
        title: "Automated follow-ups",
        meta: "AI nudges leads who go quiet",
        body: "If a lead stops replying, the AI follows up on its own with the full conversation in view. In the live system, one lead had already received three AI follow-ups.",
      },
      {
        icon: "users",
        title: "Escalate or take over",
        meta: "Rules stop automation, staff step in",
        body: "Defined conditions stop the automation and escalate the conversation to a person. Staff can also click Take over at any time, which pauses the AI for that lead while keeping the conversation visible. The bot can be resumed later.",
        human: true,
      },
    ],
  },
  glance: [
    { label: "Client", value: "A service business" },
    {
      label: "Challenge",
      value: "Answer and follow up with every lead over SMS without losing human control",
    },
    {
      label: "What we built",
      value: "An AI orchestration layer and control-room dashboard around GoHighLevel",
    },
    { label: "Platform", value: "GoHighLevel CRM and SMS, custom backend, webhooks" },
  ],
  challenge: {
    heading: "Every lead needed a reply, and every reply needed guardrails.",
    paragraphs: [
      "Leads arrived from several channels, including Yelp and Google. The business needed each one contacted and followed up over SMS, with replies that reflected its real services, pricing, and rules rather than a generic script.",
      "It also needed a clear line on what the AI should not handle. Certain questions and situations had to stop the automation and go straight to a person, and staff needed to see and step into any conversation.",
      "The business already ran GoHighLevel as its CRM and messaging tool, so the solution had to work with it instead of replacing it.",
    ],
    before: [
      "Leads from Yelp, Google, and other sources arriving in different formats",
      "Incomplete leads could start automation with no way to reach them",
      "No single view of which leads needed a person",
      "No safe way for staff to step into an automated conversation",
    ],
    after: [
      "Every source normalized into one lead model, with the source kept for reporting",
      "Incomplete leads held as pending until they can be contacted",
      "A control-room dashboard showing what the AI is handling and what needs a person",
      "One-click human takeover that pauses the AI for that lead",
    ],
  },
  built: {
    heading: "An AI orchestration layer around the CRM, not a replacement for it.",
    intro:
      "GoHighLevel stays the CRM and SMS layer. Our backend owns the AI conversation, lead state, routing, escalation, and business rules.",
    items: [
      {
        icon: "plug",
        title: "Multi-channel lead intake",
        body: "Webhooks from Yelp, Google, and other sources land in our backend first. Each lead is normalized, stored with its state, and created or updated as a contact in GoHighLevel.",
      },
      {
        icon: "dashboard",
        title: "Control-room dashboard",
        body: "A live pipeline shows active leads, leads today, who has been messaged, who the team is waiting on, active conversations, and closed leads, split by what the AI is handling and what needs a person.",
      },
      {
        icon: "chat",
        title: "Context-aware AI conversations",
        body: "Every reply draws on the lead's details, the business information, service and pricing rules, and the conversation state, so the AI isn't answering from a generic prompt.",
      },
      {
        icon: "shield",
        title: "Escalation rules",
        body: "Configured conditions stop the automation and hand the conversation to a person, instead of letting the AI attempt answers outside its scope.",
      },
      {
        icon: "users",
        title: "Human takeover",
        body: "A Take over button pauses the AI for one lead. The full conversation stays visible to the team, and automation can resume when staff are done.",
      },
      {
        icon: "chart",
        title: "Conversation history and reporting",
        body: "Each conversation shows the original lead information, its source, the full message history, and the current state, with reporting by lead source.",
      },
    ],
  },
  howItWorks: {
    heading: "How a lead moves from first contact to a person.",
    intro:
      "The AI handles the routine back-and-forth. The rules decide when it stops, and staff can step in whenever they choose.",
  },
  safeguards: {
    heading: "The AI knows when to stop.",
    intro:
      "An AI that tries to answer everything is a liability. This system was designed around clear limits and visible control.",
    items: [
      "Defined escalation conditions stop the automation and route the conversation to a person.",
      "Take over pauses the AI for that lead, and the team keeps the full conversation history.",
      "Leads without a usable phone number stay pending instead of triggering automation blindly.",
      "The AI works from the business's own service, pricing, and business rules plus the live conversation state.",
      "GoHighLevel remains the system of record for contacts, SMS, and pipeline stages, so the team's existing setup keeps working.",
      "Business rules are designed to be configurable per location, with the goal that a new location launches without a rebuild.",
    ],
  },
  results: {
    heading: "Automated lead follow-up the team can see and override.",
    intro: "What the system delivers for the business:",
    items: [
      "New leads from multiple channels enter one pipeline with their source preserved.",
      "The AI replies over SMS using the business's real services, pricing, and rules, and follows up automatically.",
      "Staff see at a glance which leads the AI is handling and which need a person.",
      "Any conversation can be taken over with one click and handed back to the AI later.",
      "GoHighLevel stays in place as the CRM, with the AI layer working around it.",
    ],
    metrics: ["Automated follow-ups", "One-click human takeover", "GoHighLevel CRM and SMS"],
  },
  stack: [
    { label: "CRM and messaging", items: ["GoHighLevel", "SMS"] },
    { label: "Lead sources", items: ["Yelp", "Google", "Webhooks"] },
    {
      label: "AI and backend",
      items: [
        "AI conversation engine",
        "Lead state and routing",
        "Escalation rules",
        "Operations dashboard",
      ],
    },
  ],
  related: [
    {
      label: "AI agent development",
      href: "/ai-agent-development",
      description: "Agents with scoped permissions and human approval.",
    },
    {
      label: "AI workflow automation",
      href: "/ai-workflow-automation",
      description: "Automation connected to the tools you already use.",
    },
    {
      label: "AI automation and development",
      href: "/ai",
      description: "Our full AI practice, from agents to LLMOps.",
    },
    {
      label: "AI leasing renewal agent",
      href: "/ai-leasing-renewal-agent-case-study",
      description: "An agent that drafts while staff approve each step.",
    },
  ],
  cta: {
    heading: "Want AI to work your leads without losing control?",
    body: "Tell us where your leads come from and which CRM you run. We'll show you where AI can reply and follow up, and where your team should stay in charge.",
  },
};

export default function Page() {
  return <ProCaseStudy data={data} />;
}
