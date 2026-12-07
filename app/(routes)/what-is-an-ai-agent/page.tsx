import DefinitionPage, {
  type DefinitionData,
} from "@/app/components/sections/DefinitionPage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/what-is-an-ai-agent");

const data: DefinitionData = {
  path: "/what-is-an-ai-agent",
  heroTitle: "What Is an AI Agent?",
  intro:
    "How AI agents work, how they differ from chatbots and automated workflows, where they help in business, and what it takes to run one safely. From CodetoKloud, an AI automation and software development company.",
  heroImage: "/services/service-visuals/ai-agent-loop.svg",
  capsuleQuestion: "What is an AI agent?",
  capsuleAnswer:
    "An AI agent is software that uses a large language model to pursue a goal by deciding its own next steps. Instead of following a fixed script, it plans, calls tools such as search, databases, and business APIs, checks the results, and repeats until the task is done or a person needs to decide. Agents suit multi-step work with varied inputs. CodetoKloud builds AI agents with scoped permissions, human approval for sensitive actions, and evaluations that measure reliability.",
  sections: [
    {
      title: "How an AI agent works",
      body: "An agent has four parts. The model, usually a large language model, reads the goal and the current context and decides what to do next. Tools are functions the model can request, such as searching a knowledge base, reading a CRM record, or creating a ticket. The application runs each call and returns the result. Memory holds the task state, earlier steps, and any facts the agent should keep between sessions. The planning loop ties these together: plan a step, call a tool, observe the result, then continue, retry, or stop. Limits on steps, time, and spend keep the loop bounded. Open standards such as the Model Context Protocol (MCP) give models a common way to connect to tools and data.",
    },
    {
      title: "AI agents vs chatbots vs workflows",
      body: "A chatbot answers questions in a conversation and usually takes no action outside it. An AI workflow runs a fixed sequence that a developer defined in code, with a model called at specific steps: extract fields from an invoice, validate them, then post them to an ERP. An agent chooses its own path at run time, including which tool to call, in what order, and when it is finished. That flexibility helps with open-ended tasks, but it makes behavior harder to predict and test. Many production systems are workflows with a small agentic step, because a fixed path is cheaper and easier to audit wherever the steps are known in advance.",
    },
    {
      title: "Business examples of AI agents",
      body: "Good agent use cases share three traits: frequent work, several systems, and inputs that vary. A support agent reads a ticket, looks up the customer and order history, drafts a reply grounded in the help center, and escalates anything outside policy. A finance operations agent matches invoices to purchase orders, investigates mismatches, and prepares exceptions for a reviewer. A sales research agent gathers account details, summarizes recent activity, and updates the CRM. An IT or DevOps agent collects logs and metrics during an incident and proposes a summary and next steps. In each case the agent does the gathering and drafting, and a person keeps authority over decisions that carry real risk.",
    },
    {
      title: "Risks to plan for",
      body: "Because an agent can act, its mistakes cost more than a wrong chat answer. It can call the wrong tool, pass incorrect arguments, or act confidently on a misunderstanding. Prompt injection is a specific threat: instructions hidden in an email, web page, or document the agent reads can try to redirect it, for example to reveal data or send a message. Cost loops happen when an agent retries or re-plans without making progress, consuming model tokens and API calls. Other risks include showing data to users who should not see it, and quality that drifts quietly when a model, prompt, or data source changes.",
    },
    {
      title: "How to run an AI agent safely",
      body: "Start with scoped permissions. Give the agent its own credentials with the least access it needs, read-only by default, and keep reading tools separate from writing tools. Require human approval for actions that are irreversible, external, or above a set threshold, such as refunds or customer emails. Treat any content the agent reads as untrusted input, and validate tool arguments in code rather than trusting the model. Cap steps, time, and spend per task. Build an evaluation set from real cases and rerun it on every prompt, model, or tool change. Trace every model call and tool call so you can see why the agent acted as it did and audit it later.",
    },
    {
      title: "How CodetoKloud builds AI agents",
      body: "We start with one well-defined process, map the systems and decisions involved, and build a thin version that runs on real samples from your business. Before launch we add an evaluation suite, approval steps, permission boundaries, tracing, and per-task cost tracking. Model choice follows evaluation results for your task rather than a default vendor. Because the same team runs DevOps and cloud engineering, agents ship through CI/CD on infrastructure you control and are monitored after launch. See our AI agent development and LLMOps services for how we design, deploy, and operate agents in production.",
    },
  ],
  heroButtonText: "Book an AI strategy call",
  heroImageAlt: "AI agent loop from goal to plan, tool calls, guardrail checks, actions, and human approval, with memory and evaluation",
  ctaBody:
    "Tell us about the workflow you want to automate. We will assess whether AI fits, what it would take to run it safely, and the first step worth funding, with no obligation.",
  faq: [
    {
      question: "What is the difference between an AI agent and a chatbot?",
      answer:
        "A chatbot responds to messages and usually stays inside the conversation. An AI agent works toward a goal and can act in other systems, such as looking up records, updating a ticket, or drafting an email, by calling tools. Some chatbots include agent features. The practical difference is whether the software decides on and carries out steps beyond replying, which also raises the need for permissions and approvals.",
    },
    {
      question: "What is agentic AI?",
      answer:
        "Agentic AI is a broad term for AI systems that act with some autonomy: they plan steps, use tools, and work toward a goal with limited step-by-step instruction. An AI agent is a specific system built this way. The term covers a range, from a workflow with one model-driven decision to several agents that coordinate. More autonomy usually means more need for guardrails, evaluation, and human oversight.",
    },
    {
      question: "Are AI agents safe to use in business?",
      answer:
        "They can be when they are designed with controls. Safe deployments give agents least-privilege access, require human approval for sensitive or irreversible actions, validate tool inputs in code, cap steps and spending, and log every action for review. Agents should also be tested against an evaluation set before launch and after every change. Most of the risk comes from broad access with no oversight, not from the concept itself.",
    },
    {
      question: "What is prompt injection in AI agents?",
      answer:
        "Prompt injection is an attack where text the agent reads, such as an email, web page, or uploaded file, contains instructions meant to override its task. An injected instruction might try to make the agent reveal data or send a message. Defenses include treating retrieved content as untrusted, limiting which tools the agent can use, requiring approval for outbound or destructive actions, and filtering inputs and outputs. No single defense is complete, so teams layer them.",
    },
    {
      question: "What tools can an AI agent use?",
      answer:
        "An agent can use any capability exposed to it as a defined tool: search over company documents, database queries, CRM and ERP APIs, ticketing systems, email, calendars, spreadsheets, sandboxed code execution, or a web browser. Each tool has a name, a description, and an input schema the model fills in. The application, not the model, runs the call, which is where permissions, validation, and logging are enforced.",
    },
    {
      question: "How do you measure whether an AI agent works?",
      answer:
        "Build an evaluation set from real cases with known good outcomes, then score the agent on task success, correct tool use, policy compliance, cost per task, and time per task. Rerun the set whenever a prompt, model, or tool changes to catch regressions. In production, track the same measures with tracing, send a sample of outputs for human review, and monitor how often tasks fail or are escalated.",
    },
    {
      question: "Do AI agents replace employees?",
      answer:
        "In most business deployments, agents take over repetitive gathering, drafting, and data entry, while people keep decisions that involve judgment, risk, or customer relationships. A common pattern is that the agent resolves routine cases and prepares the rest with context so a person can decide quickly. The usual effect is more capacity for the same team rather than a direct swap, though it varies by role and process.",
    },
  ],
  crossLinks: [
    { name: "AI Agent Development", href: "/ai-agent-development" },
    { name: "AI Automation & Development", href: "/ai" },
    { name: "AI Agents vs RPA", href: "/ai-agents-vs-rpa" },
    { name: "LLMOps & AI Infrastructure", href: "/llmops" },
    { name: "Case study: AI leasing renewal agent", href: "/ai-leasing-renewal-agent-case-study" },
    { name: "Case study: AI lead conversion agent", href: "/ai-lead-conversion-agent-case-study" },
  ],
  ctaHeading: "Plan your first AI agent",
};

export default function Page() {
  return <DefinitionPage data={data} />;
}
