import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/gohighlevel-ai-automation");

const data: ProServiceData = {
  path: "/gohighlevel-ai-automation",
  hero: {
    eyebrow: "GoHighLevel AI automation and integrations",
    title: "GoHighLevel AI automation that answers every lead and knows when to stop.",
    highlight: "GoHighLevel AI automation",
    intro:
      "CodetoKloud builds AI SMS agents, AI voice booking, lead intake, and custom integrations around GoHighLevel (HighLevel). Your CRM stays the system of record. Our layer handles the AI conversation, lead state, business rules, and escalation, and your team can take over any conversation with one click.",
    primaryCta: { label: "Book an AI strategy call", href: "/contact" },
    secondaryCta: {
      label: "See the lead conversion agent",
      href: "/ai-lead-conversion-agent-case-study",
    },
  },
  console: {
    title: "example run · new-lead-sms",
    lines: [
      { kind: "cmd", text: 'lead.received(source="google")' },
      { kind: "step", text: "normalize: name, phone, service, source", meta: "backend" },
      { kind: "step", text: "upsert: contact in GoHighLevel", meta: "ghl api" },
      { kind: "step", text: "reply: SMS written from services and pricing rules", meta: "llm" },
      { kind: "warn", text: "lead asks for a custom quote → escalate to staff", meta: "rule" },
      { kind: "ok", text: "follow-up scheduled if the lead goes quiet", meta: "ai" },
      { kind: "info", text: "staff can take over this conversation anytime", meta: "control" },
    ],
    footerLeft: "ghl · sms · escalation rules",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What is GoHighLevel AI automation?",
    answer:
      "GoHighLevel AI automation uses language models to reply to leads, follow up, and book appointments through HighLevel's CRM, messaging, and calendars. CodetoKloud builds it as a layer around GoHighLevel: leads from every source are normalized, the AI replies from your real services and pricing rules, defined conditions hand the conversation to a person, and staff can take over at any time.",
    detail:
      "HighLevel has its own Conversation AI and Voice AI features, and for simple bots they are often enough. A custom layer fits when leads arrive from several sources in different formats, when replies must follow detailed business rules, or when you need escalation logic, per-location settings, and a dashboard your team can rely on. We connect through HighLevel's API v2 using OAuth 2.0 or a Private Integration token, plus webhooks.",
    facts: [
      {
        label: "What we build",
        value: "AI SMS agents, AI voice booking, multi-source lead intake, and control dashboards",
      },
      {
        label: "How we connect",
        value: "HighLevel API v2 with OAuth 2.0 or a Private Integration token, plus webhooks",
      },
      {
        label: "Human in the loop",
        value: "Escalation rules plus one-click takeover that pauses the AI for a lead",
      },
      {
        label: "Proof",
        value: "An AI lead conversion agent running on GoHighLevel for a service business",
      },
    ],
  },
  capabilities: {
    eyebrow: "What we build around GoHighLevel",
    heading: "Your CRM stays in place. The AI works around it.",
    intro:
      "GoHighLevel remains the home for contacts, SMS, calendars, and pipelines. We add the parts it isn't designed to own: one clean lead model across sources, rule-driven AI conversations, escalation, and a view of what the AI is doing.",
    items: [
      {
        icon: "plug",
        title: "Multi-source lead intake",
        body: "Leads from Yelp, Google, ad platforms, and your website arrive by webhook at our backend first. Each one is normalized into a single lead model with its source kept for reporting, then created or updated as a GoHighLevel contact.",
        points: [
          "One lead model for every source",
          "Source preserved for reporting",
          "Leads without a usable phone held as pending",
        ],
      },
      {
        icon: "chat",
        title: "AI SMS conversations",
        body: "Every reply draws on the lead's details, your business information, service and pricing rules, and the current conversation state. GoHighLevel sends the message, so it shows up in your conversations view like any other.",
        points: [
          "Rules from your business, not a generic script",
          "Full conversation in view for each reply",
          "Messages sent through GoHighLevel",
        ],
      },
      {
        icon: "repeat",
        title: "Automated follow-ups",
        body: "When a lead stops replying, the AI follows up on its own with the full conversation in view, and stops as soon as the lead answers or a person steps in.",
        points: [
          "Follow-ups written in context",
          "Stops on reply, escalation, or takeover",
          "Every message kept in the history",
        ],
      },
      {
        icon: "shield",
        title: "Escalation and human takeover",
        body: "Defined conditions stop the automation and route the conversation to a person. Staff can also click Take over at any time, which pauses the AI for that lead. The bot can resume when they're done.",
        points: [
          "Escalation rules you define",
          "One-click takeover per lead",
          "Resume automation when ready",
        ],
        href: "/ai-agent-development",
      },
      {
        icon: "mic",
        title: "AI voice booking",
        body: "A phone agent collects the caller's name and number, checks real-time availability in a GoHighLevel calendar, offers the closest open time when the requested one is taken, confirms the time zone, and books the appointment.",
        points: [
          "Contacts created or found in GoHighLevel",
          "Calendar access through scoped credentials",
          "Time and time zone confirmed with the caller",
        ],
      },
      {
        icon: "dashboard",
        title: "Control-room dashboard",
        body: "A live view of active leads, who has been messaged, who the team is waiting on, and closed leads, split by what the AI is handling and what needs a person, with reporting by lead source.",
        points: [
          "AI-handled vs needs-a-person view",
          "Full history for every lead",
          "Reporting by source",
        ],
      },
    ],
  },
  useCases: {
    eyebrow: "GoHighLevel automation use cases",
    heading: "Where AI earns its place in a GoHighLevel account.",
    intro:
      "The strongest use cases are high-volume conversations that follow a known pattern, with a clear point where a person should take over.",
    items: [
      {
        icon: "zap",
        tag: "Speed to lead",
        title: "Instant replies to new leads",
        body: "Reply over SMS as soon as a lead arrives from any source, answer common questions from your services and pricing rules, and move the lead toward a booking.",
      },
      {
        icon: "timer",
        tag: "Appointments",
        title: "Booking into GoHighLevel calendars",
        body: "Check real-time availability, offer the closest open slot when the requested time is taken, and book the appointment by SMS or phone.",
      },
      {
        icon: "headset",
        tag: "Missed calls",
        title: "Missed-call follow-up",
        body: "When a call is missed, text the caller back, find out what they need, and either book them or hand the conversation to staff with a summary.",
      },
      {
        icon: "route",
        tag: "Sales teams",
        title: "Qualification and routing",
        body: "Ask your qualifying questions, update the pipeline stage, and route qualified leads to the right person or location with the conversation attached.",
      },
      {
        icon: "repeat",
        tag: "Database",
        title: "Reactivating past leads",
        body: "Start conversations with past leads who agreed to hear from you, follow your rules on timing and offers, and pass interested replies to staff.",
      },
      {
        icon: "globe",
        tag: "Multi-location",
        title: "Rules per location",
        body: "Keep services, pricing, hours, and escalation rules per location or sub-account, so one AI layer can serve several locations without a rebuild for each.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver",
    heading: "From a GoHighLevel account review to a supervised AI agent.",
    intro:
      "We define what the AI may and may not handle before writing a single prompt, then launch with your team watching every conversation.",
    steps: [
      {
        title: "Account and workflow review",
        body: "Review your pipelines, workflows, calendars, numbers, and lead sources, and agree what the AI handles and where it must stop.",
        output: "a conversation map and escalation rules",
      },
      {
        title: "Rules and test conversations",
        body: "Write down your services, pricing rules, tone, and FAQs, and build a set of test conversations from real past leads.",
        output: "an approved rule set and test set",
      },
      {
        title: "Build and connect",
        body: "Connect webhooks and the HighLevel API, build the lead model, AI replies, follow-ups, takeover, and dashboard, and test in a separate sub-account.",
        output: "an end-to-end flow in a test environment",
      },
      {
        title: "Supervised launch",
        body: "Go live with staff watching conversations and taking over freely, and review transcripts together to adjust rules.",
        output: "a live agent with transcript reviews",
      },
      {
        title: "Tune and expand",
        body: "Add sources, locations, or voice booking once the SMS agent is trusted, using the same rules and controls.",
        output: "a roadmap for the next channels",
      },
    ],
  },
  comparison: {
    eyebrow: "Built-in vs custom",
    heading: "HighLevel's built-in AI or a custom layer around it?",
    intro:
      "HighLevel's built-in AI is a good starting point, and we will tell you if it covers your needs. A custom layer makes sense when the rules, sources, or locations get more complex.",
    columns: ["HighLevel built-in AI bots", "Custom AI layer around GoHighLevel"],
    rows: [
      {
        label: "Best fit",
        them: "Straightforward FAQ answering and appointment booking",
        us: "Detailed business rules, several lead sources, or several locations",
      },
      {
        label: "Configuration",
        them: "Set up inside HighLevel with goals, instructions, and training content",
        us: "Built as versioned code with test conversations and change history",
      },
      {
        label: "Lead sources",
        them: "Conversations that already live in HighLevel",
        us: "Leads from external sources normalized before they reach the CRM",
      },
      {
        label: "Rules and escalation",
        them: "Followed through instructions and FAQ responses",
        us: "Escalation, pricing, and contact rules enforced in code as well as the prompt",
      },
      {
        label: "Ownership",
        them: "Part of your HighLevel subscription",
        us: "Code and lead data in your repository and cloud account",
      },
    ],
  },
  stack: {
    eyebrow: "Technology",
    heading: "GoHighLevel for the CRM. Code you own for the AI.",
    intro:
      "We use HighLevel's supported API and webhooks, keep business logic in our backend, and choose models per task.",
    groups: [
      { label: "CRM and messaging", items: ["GoHighLevel CRM", "SMS", "Calendars", "Pipelines and workflows"] },
      { label: "Integration", items: ["HighLevel API v2", "OAuth 2.0", "Private Integration tokens", "Webhooks"] },
      { label: "Lead sources", items: ["Yelp", "Google", "Website forms", "Ad platforms"] },
      { label: "AI", items: ["Anthropic Claude", "OpenAI GPT", "Voice AI"] },
      { label: "Backend", items: ["TypeScript", "Python", "PostgreSQL", "Queues and schedulers"] },
      { label: "Operations", items: ["Conversation logs", "Monitoring and alerts", "CI/CD"] },
    ],
  },
  bestFit: {
    heading: "GoHighLevel AI automation is a good fit when…",
    intro: "If several of these describe your account, there is likely a strong first agent to build.",
    items: [
      "Leads arrive from several sources, and some wait hours for a first reply.",
      "Your team answers the same questions about services, pricing, and availability every day.",
      "A simple bot gave answers it shouldn't have, so you switched it off.",
      "You need to see which conversations the AI is handling and step in instantly.",
      "You run several locations or client accounts with different services and rules.",
    ],
  },
  proof: {
    eyebrow: "Client work and demos",
    heading: "AI agents we have built on GoHighLevel.",
    intro:
      "A client build that works leads over SMS, and an in-house voice demo that books into GoHighLevel calendars. Clients stay anonymous.",
    items: [
      {
        href: "/ai-lead-conversion-agent-case-study",
        tag: "AI agent · Lead conversion",
        title: "AI lead conversion over SMS with human takeover",
        body: "Leads from Yelp, Google, and other sources are normalized, worked over SMS through GoHighLevel with automated follow-ups, escalated on defined conditions, and taken over by staff with one click.",
        metrics: ["Automated follow-ups", "One-click human takeover"],
      },
      {
        href: "/case-studies#ai-voice-booking-agent",
        tag: "Voice AI · In-house demo",
        title: "AI voice agent that books into GoHighLevel",
        body: "An in-house demo of a phone agent that collects the caller's details, checks real-time calendar availability, offers the closest open time, and books through a private integration with calendar scopes.",
        metrics: ["In-house demo"],
        cta: "See the project",
      },
    ],
  },
  faq: {
    heading: "GoHighLevel AI automation FAQs",
    intro: "Direct answers to what businesses and agencies ask before adding AI to GoHighLevel.",
    items: [
      {
        question: "Why not just use HighLevel's built-in Conversation AI?",
        answer:
          "For straightforward FAQ answering and booking, the built-in Conversation AI and Voice AI are often enough, and we will say so. A custom layer fits when leads come from several outside sources, when replies must follow detailed pricing and service rules, when you need escalation enforced in code, or when you want a control dashboard and conversation data you own.",
      },
      {
        question: "Can the AI book appointments in GoHighLevel calendars?",
        answer:
          "Yes. An agent can check real-time availability in a GoHighLevel calendar, offer the closest open time when the requested slot is taken, confirm the time and time zone, and book it. We built this as an in-house voice agent demo using a private integration with calendar scopes, and the same approach works over SMS.",
      },
      {
        question: "What happens when a lead asks something the AI shouldn't answer?",
        answer:
          "Defined escalation conditions stop the automation and route the conversation to a person, with the full history visible. Staff can also take over any conversation at any time, which pauses the AI for that lead until they hand it back.",
      },
      {
        question: "Does this replace our GoHighLevel workflows?",
        answer:
          "No. GoHighLevel stays the system of record for contacts, messages, calendars, and pipeline stages, and your existing workflows keep running. We agree which tool owns each step so the AI layer and your workflows don't send the same lead duplicate messages.",
      },
      {
        question: "How do you connect to GoHighLevel?",
        answer:
          "Through HighLevel's API v2, authorized with OAuth 2.0 or a Private Integration token limited to the permissions the integration needs, plus webhooks for real-time events. Credentials stay on the server, and every API call and message is logged.",
      },
      {
        question: "Are AI text messages compliant?",
        answer:
          "Consent and opt-out rules for SMS apply whether a person or an AI sends the message. We design the agent to message only contacts you can reach, honor opt-outs, and keep a full transcript of every conversation. Your consent practices and carrier registration stay your responsibility, and we recommend confirming them with your counsel.",
      },
      {
        question: "Do you work with agencies that run GoHighLevel for clients?",
        answer:
          "Yes. Business rules such as services, pricing, hours, and escalation conditions can be configured per location or sub-account, so one AI layer can serve several clients or locations, each with its own rules.",
      },
    ],
  },
  related: {
    heading: "Related services and case studies",
    links: [
      { label: "AI lead conversion case study", href: "/ai-lead-conversion-agent-case-study", description: "The full write-up of the GoHighLevel SMS agent." },
      { label: "AI agent development", href: "/ai-agent-development", description: "Agents with scoped permissions and human approval." },
      { label: "Generative AI development", href: "/generative-ai-development", description: "LLM applications and AI features for your product." },
      { label: "AI workflow automation", href: "/ai-workflow-automation", description: "Automation connected to the tools you already use." },
      { label: "n8n AI automation", href: "/n8n-ai-automation", description: "Workflow automation built on n8n." },
      { label: "AppFolio AI automation", href: "/appfolio-ai-automation", description: "AI agents and tools for property management teams." },
      { label: "QuickBooks AI automation", href: "/quickbooks-ai-automation", description: "Invoices and bills entered into QuickBooks by AI." },
      { label: "What is an AI agent?", href: "/what-is-an-ai-agent", description: "A plain-English definition with business examples." },
    ],
  },
  cta: {
    heading: "Tell us where your leads come from.",
    body: "Show us your GoHighLevel setup, your lead sources, and the conversations your team has every day. In a 30-minute call we will map what the AI should handle, when it should hand off, and how your team stays in control.",
    label: "Book an AI strategy call",
  },
};

export default function GoHighLevelAiAutomationPage() {
  return <ProServicePage data={data} />;
}
