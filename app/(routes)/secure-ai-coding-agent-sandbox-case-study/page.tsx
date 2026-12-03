import ProCaseStudy, { type ProCaseStudyData } from "@/app/components/sections/ProCaseStudy";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/secure-ai-coding-agent-sandbox-case-study");

const data: ProCaseStudyData = {
  path: "/secure-ai-coding-agent-sandbox-case-study",
  title: "Secure AI Coding Agent Sandbox: Proof of Concept",
  metaDescription:
    "A proof of concept that runs AI coding agents in short-lived Docker sandboxes with a job queue, time limits, audit logs, and reviewable code diffs.",
  published: "2026-11-30",
  hero: {
    eyebrow: "Case study · AI agent infrastructure",
    title: "An AI coding agent sandbox with queues, time limits, and audit logs.",
    highlight: "AI coding agent sandbox",
    intro:
      "Coding agents can read code, change files, and run commands. This proof of concept shows how to run them safely: each task runs in a temporary Docker sandbox through a job queue, under a time limit, with every step visible and audited.",
    status: "Proof of concept",
  },
  flow: {
    title: "agent session · secure sandbox",
    steps: [
      {
        icon: "code",
        title: "Submit a task",
        meta: "Title and prompt against a repository",
        body: "A user creates a task with a title and a prompt that describes the work on a repository. In the demo, the task asked the agent to fix a broken calculator's handling of negative numbers, run the tests before and after, and return a short summary and a code diff.",
      },
      {
        icon: "workflow",
        title: "Queue the job",
        meta: "Job queue and worker, not the browser",
        body: "The task goes to a job queue and a worker picks it up. Nothing runs directly from the browser, and the dashboard shows queue health alongside session status.",
      },
      {
        icon: "server",
        title: "Start a temporary sandbox",
        meta: "OpenHands in a short-lived Docker container",
        body: "The worker runs OpenHands, the coding agent, inside a temporary Docker sandbox, so the agent's file changes and commands stay inside that environment.",
      },
      {
        icon: "timer",
        title: "Run under a time limit",
        meta: "5-minute session cap, live step counter",
        body: "The live session view shows an overview, the activity log, and results as they arrive, with a step counter. Each session is capped at 5 minutes, after which the run stops.",
      },
      {
        icon: "eye",
        title: "Review the diff and tests",
        meta: "Before and after diff, raw output, test results",
        body: "The result view shows the files the agent changed as a before and after diff, plus raw output and test output, so a person can check the work before using it.",
        human: true,
      },
      {
        icon: "shield",
        title: "Clean up and audit",
        meta: "Cleanup recorded in the audit log",
        body: "The audit log records key events such as the agent starting and cleanup completing. Session history keeps every run so it can be reopened and reviewed later.",
      },
    ],
  },
  glance: [
    {
      label: "Built for",
      value: "A prospect's problem statement on running coding agents safely",
    },
    { label: "Agent", value: "OpenHands in a temporary Docker sandbox" },
    { label: "App stack", value: "Next.js, PostgreSQL, Prisma, and Redis" },
    { label: "Status", value: "Proof of concept, demonstrated on a test repository" },
  ],
  challenge: {
    heading: "Coding agents can change code and run commands. That needs controls.",
    paragraphs: [
      "A coding agent can read a codebase, change files, and run commands. That is what makes it useful, and it is also what makes it risky to run without guardrails.",
      "The problem statement was to manage that safely: users need to start runs, see what the agent is doing, control who can access the results, and make sure temporary environments are cleaned up afterward. We built this proof of concept against that problem statement and demonstrated it on a test repository.",
    ],
    before: [
      "An agent with file and command access and no isolation",
      "No clear view of what the agent is doing while it runs",
      "No record of key events during a run",
      "Temporary environments left behind after a run",
    ],
    after: [
      "Each task runs in a temporary Docker sandbox through a job queue and worker",
      "A live session view with an activity log, step counter, and results",
      "An audit log of key events, from agent start to cleanup completed",
      "A 5-minute session limit and recorded cleanup for every run",
    ],
  },
  built: {
    heading: "A control layer around the coding agent.",
    intro:
      "The app manages the agent's lifecycle, so users get the agent's output without giving it unchecked access.",
    items: [
      {
        icon: "dashboard",
        title: "Session dashboard",
        body: "Shows every session with its status, along with queue health, so users can see what is running and what is waiting.",
      },
      {
        icon: "code",
        title: "Task submission",
        body: "A new-task form takes a title and a prompt for the agent to work on a repository, such as fixing a bug and running the tests before and after.",
      },
      {
        icon: "workflow",
        title: "Job queue and worker",
        body: "Tasks go through a queue and a worker rather than running from the browser, which keeps execution under the app's control.",
      },
      {
        icon: "server",
        title: "Temporary Docker sandboxes",
        body: "OpenHands runs inside a short-lived Docker sandbox for each task, with a 5-minute session limit enforced by the app.",
      },
      {
        icon: "activity",
        title: "Live activity and results",
        body: "Overview, activity log, and result tabs follow the run step by step. Results include a before and after diff, raw output, and test output.",
      },
      {
        icon: "book",
        title: "Audit log and session history",
        body: "The audit log records important events such as the agent starting and cleanup completing. Session history lets users reopen any run to review its timeline, test output, and diff.",
      },
    ],
  },
  howItWorks: {
    heading: "From a prompt to a reviewed code change.",
    intro:
      "Each task follows the same controlled path, from submission to cleanup.",
  },
  safeguards: {
    heading: "Guardrails around an agent that can change code.",
    intro:
      "The design treats the agent as powerful and limits where it runs, how long it runs, and how visible its work is.",
    items: [
      "The agent runs inside a temporary Docker sandbox created for the task.",
      "Tasks are queued and executed by a worker instead of from the browser.",
      "A 5-minute session limit stops runs that go on too long.",
      "The audit log records when the agent starts and when cleanup completes.",
      "Results show a before and after diff and test output, so a person reviews the change before it is used.",
    ],
  },
  results: {
    heading: "A working pattern for running coding agents safely.",
    intro:
      "On the test repository, the agent fixed the calculator's negative number handling and returned a reviewable diff.",
    items: [
      "An end-to-end flow from task submission to queued execution, sandboxed run, results, and cleanup",
      "Live visibility into each session through overview, activity log, and result tabs",
      "Before and after diffs, raw output, and test output for completed runs",
      "An audit trail of key events, including agent start and cleanup completion",
      "Session history so any run can be reopened and reviewed",
    ],
    metrics: [
      "5-minute session limit",
      "Temporary Docker sandboxes",
      "Audit-logged cleanup",
      "Reviewable diffs",
    ],
  },
  stack: [
    { label: "Application", items: ["Next.js", "PostgreSQL", "Prisma", "Redis"] },
    { label: "Execution", items: ["Job queue and worker", "Docker sandboxes"] },
    { label: "Agent", items: ["OpenHands"] },
  ],
  related: [
    {
      label: "AI agent development",
      href: "/ai-agent-development",
      description: "Agents with scoped permissions, approvals, and audit trails.",
    },
    {
      label: "LLMOps",
      href: "/llmops",
      description: "Evaluation, tracing, guardrails, and cost controls for AI in production.",
    },
    {
      label: "DevOps and CI/CD",
      href: "/devops",
      description: "Delivery automation and release workflows.",
    },
    {
      label: "Securing AI coding agents in CI/CD",
      href: "/blogs/securing-ai-coding-agents-ci-cd",
      description: "Identity, permissions, runner isolation, and production gates.",
    },
    {
      label: "Security and compliance",
      href: "/security-and-compliance",
      description: "Technical controls and evidence for regulated teams.",
    },
  ],
  cta: {
    heading: "Want AI agents working on your code, safely?",
    body: "Tell us how your team wants to use coding agents. We will design the sandboxing, access, and review steps around your repositories and pipelines.",
  },
};

export default function Page() {
  return <ProCaseStudy data={data} />;
}
