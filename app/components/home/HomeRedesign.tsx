"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { homepageFaqItems } from "@/lib/structured-data";
import { TESTIMONIALS } from "@/utils/data/testimonials";

/* ------------------------------------------------------------------------ */
/* Content                                                                   */
/* ------------------------------------------------------------------------ */

const PILLARS = [
  {
    key: "ai",
    icon: "ai",
    num: "01",
    title: "AI and Automation",
    body: "Agents, LLM applications, and automations that take real work off your team, with the guardrails to trust them.",
    featured: true,
    links: [
      { label: "AI agent development", href: "/ai-agent-development" },
      { label: "Generative AI and LLM apps", href: "/generative-ai-development" },
      { label: "AI workflow automation", href: "/ai-workflow-automation" },
      { label: "LLMOps and AI infrastructure", href: "/llmops" },
    ],
    hub: { label: "Explore AI services", href: "/ai" },
  },
  {
    key: "dev",
    icon: "dev",
    num: "02",
    title: "Software Development",
    body: "Custom software, SaaS products, and web and mobile apps, built by senior engineers with a clean handoff.",
    featured: false,
    links: [
      { label: "Custom software development", href: "/custom-software-development" },
      { label: "SaaS development", href: "/saas-development" },
      { label: "Web applications", href: "/web-solutions" },
      { label: "Mobile apps", href: "/mobile-app" },
    ],
    hub: { label: "Explore development", href: "/custom-software-development" },
  },
  {
    key: "ops",
    icon: "cloud",
    num: "03",
    title: "DevOps and Cloud",
    body: "The platform under everything: CI/CD, Kubernetes, AWS, security, and cost control, run by an AWS Advanced Tier Partner.",
    featured: false,
    links: [
      { label: "DevOps and CI/CD", href: "/devops" },
      { label: "Kubernetes and Amazon EKS", href: "/kubernetes" },
      { label: "AWS cloud infrastructure", href: "/cloud-service" },
      { label: "Security and compliance", href: "/security-and-compliance" },
    ],
    hub: { label: "Explore DevOps", href: "/devops" },
  },
] as const;

const USE_CASES = [
  {
    icon: "doc",
    tag: "Finance ops",
    title: "Document and invoice processing",
    body: "Extract, validate, and post data from invoices, forms, and contracts. People only see the exceptions.",
    href: "/ai-workflow-automation",
  },
  {
    icon: "chat",
    tag: "Support",
    title: "Support triage and resolution",
    body: "Classify tickets, draft replies grounded in your help center, resolve routine requests, and escalate with context.",
    href: "/ai-agent-development",
  },
  {
    icon: "search",
    tag: "Knowledge",
    title: "Internal knowledge assistant",
    body: "Cited answers from your policies, SOPs, and wikis, with the same permissions your people already have.",
    href: "/generative-ai-development",
  },
  {
    icon: "users",
    tag: "Sales",
    title: "Sales and CRM automation",
    body: "Research accounts, enrich leads, summarize calls, and keep the CRM current without manual data entry.",
    href: "/ai-agent-development",
  },
  {
    icon: "mic",
    tag: "Voice",
    title: "Voice and call intelligence",
    body: "Screen, transcribe, and summarize calls in real time, including scam-call detection we run in production.",
    href: "/aws-scalable-secure",
  },
  {
    icon: "spark",
    tag: "Product",
    title: "AI features inside your product",
    body: "Summaries, smart search, copilots, and recommendations shipped as features your customers actually use.",
    href: "/saas-development",
  },
] as const;

const PIPELINE = [
  { icon: "target", title: "Discover", detail: "use case and ROI" },
  { icon: "flask", title: "Prototype", detail: "on your real data" },
  { icon: "test", title: "Evaluate", detail: "evals and guardrails" },
  { icon: "deploy", title: "Ship", detail: "CI/CD and IaC" },
  { icon: "observe", title: "Operate", detail: "quality, cost, drift" },
] as const;

const VERSUS = [
  ["Quality", "Judged by a few demo prompts", "An evaluation suite built from your real cases, rerun on every change"],
  ["Data", "Sent to third-party tools", "Kept in your cloud account where required, with access controls"],
  ["Reliability", "Breaks silently when inputs change", "Guardrails, fallbacks, and human escalation paths"],
  ["Delivery", "A notebook on someone's laptop", "CI/CD, infrastructure as code, and staged releases"],
  ["Cost", "Unknown until the invoice arrives", "Per-task cost tracked, with budgets and model routing"],
  ["Ownership", "Locked into a vendor platform", "You own the code, prompts, evals, and infrastructure"],
] as const;

const SERVICES = [
  { icon: "ai", title: "AI agent development", description: "Agents that call tools, follow your rules, and complete multi-step work across CRM, ERP, and help desk systems.", href: "/ai-agent-development" },
  { icon: "chat", title: "Generative AI and LLM apps", description: "RAG knowledge assistants, copilots, and chat grounded in your data, with citations and access control.", href: "/generative-ai-development" },
  { icon: "flow", title: "AI workflow automation", description: "Remove manual reading, routing, and re-keying from document, email, and back-office workflows.", href: "/ai-workflow-automation" },
  { icon: "dev", title: "Custom software development", description: "Web platforms, internal tools, APIs, and integrations built with CI/CD and secure cloud from day one.", href: "/custom-software-development" },
  { icon: "layers", title: "SaaS development", description: "Multi-tenant SaaS products with auth, billing, AI features, and infrastructure that scales with customers.", href: "/saas-development" },
  { icon: "mobile", title: "Web and mobile apps", description: "Responsive web applications and native or cross-platform mobile apps with secure backends.", href: "/web-solutions" },
  { icon: "build", title: "DevOps and CI/CD", description: "Automated build, test, release, and rollback with Terraform, GitOps, and production observability.", href: "/devops" },
  { icon: "k8s", title: "Kubernetes and AWS cloud", description: "Amazon EKS, AWS architecture, migration, and FinOps, run by an AWS Advanced Tier Partner.", href: "/kubernetes" },
  { icon: "shield", title: "Security and compliance", description: "Encryption, least privilege, logging, and evidence for SOC 2, HIPAA, and PCI DSS programs.", href: "/security-and-compliance" },
] as const;

const FEATURED_REVIEWERS = ["Jason Bales", "Ryan Meredith", "Shadab Husain"];
const REVIEWS = FEATURED_REVIEWERS.map((n) => TESTIMONIALS.find((t) => t.name === n)).filter(
  (t): t is (typeof TESTIMONIALS)[number] => Boolean(t),
);

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

function DiagramIcon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {name === "cloud" && <path {...common} d="M7 18h9a4 4 0 0 0 .5-7.97A6 6 0 0 0 5 9.5 3.5 3.5 0 0 0 6 18Z" />}
      {name === "dev" && <path {...common} d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14" />}
      {name === "k8s" && <><path {...common} d="M12 3l7 4v8l-7 4-7-4V7z" /><circle {...common} cx="12" cy="12" r="2.4" /></>}
      {name === "shield" && <><path {...common} d="M12 3l7 3v6c0 4.2-3 7-7 9-4-2-7-4.8-7-9V6z" /><path {...common} d="M9 12l2 2 4-4" /></>}
      {name === "ai" && <><rect {...common} x="5" y="7" width="14" height="11" rx="3" /><path {...common} d="M12 3v4M9 12h.01M15 12h.01M9.5 15h5M3 12v2M21 12v2" /></>}
      {name === "chat" && <><path {...common} d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4z" /><path {...common} d="M8 9h8M8 12h5" /></>}
      {name === "flow" && <><rect {...common} x="3" y="4" width="6" height="5" rx="1.5" /><rect {...common} x="15" y="15" width="6" height="5" rx="1.5" /><path {...common} d="M6 9v3a3 3 0 0 0 3 3h6M15 6h-3M18 9v3" /><circle {...common} cx="18" cy="6" r="2.5" /></>}
      {name === "layers" && <><path {...common} d="M12 3l9 5-9 5-9-5z" /><path {...common} d="M3 13l9 5 9-5" /></>}
      {name === "mobile" && <><rect {...common} x="7" y="2.5" width="10" height="19" rx="2.5" /><path {...common} d="M11 18.5h2" /></>}
      {name === "doc" && <><path {...common} d="M7 3h7l4 4v14H7z" /><path {...common} d="M14 3v4h4M10 12h5M10 16h5" /></>}
      {name === "search" && <><circle {...common} cx="11" cy="11" r="6" /><path {...common} d="M20 20l-4.5-4.5" /></>}
      {name === "users" && <><circle {...common} cx="9" cy="8" r="3.2" /><path {...common} d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.2a3.2 3.2 0 0 1 0 6M17.5 14a5.5 5.5 0 0 1 3 5" /></>}
      {name === "mic" && <><rect {...common} x="9" y="3" width="6" height="11" rx="3" /><path {...common} d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></>}
      {name === "spark" && <path {...common} d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />}
      {name === "target" && <><circle {...common} cx="12" cy="12" r="8" /><circle {...common} cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1.4" fill="currentColor" /></>}
      {name === "flask" && <path {...common} d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9" />}
      {name === "build" && <path {...common} d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2zM4 6.5L12 11l8-4.5M12 11v9" />}
      {name === "test" && <path {...common} d="M5 12l4 4L19 6" />}
      {name === "deploy" && <path {...common} d="M12 3v12m0-12l-4 4m4-4l4 4M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" />}
      {name === "observe" && <><path {...common} d="M4 13a8 8 0 0 1 16 0M12 13l3-3M9 20h6" /><circle cx="12" cy="13" r="1.6" fill="currentColor" /></>}
    </svg>
  );
}

/**
 * Homepage: AI automation, software development, and DevOps.
 * Self-contained, styles scoped under `.home-rd` so they never leak.
 * All canvas and interaction engines run in one effect with full cleanup,
 * and every animation respects prefers-reduced-motion.
 */
const CSS = `
.home-rd{
  --bg:#f4f7fb; --bg-2:#e8eff7; --surface:#ffffff;
  --ink:#16212e; --ink-2:#2b3a4d; --mist:#5a6b81; --dim:#93a3b8;
  --line:rgba(22,45,80,.09); --line-2:rgba(22,45,80,.16);
  --teal:#0972d3; --teal-2:#2b8fe8; --indigo:#146eb4; --violet:#0b5cad; --signal:#ff9900; --orange:#ff9900; --navy:#16212e; --purple:#7b6cff;
  --grad:linear-gradient(105deg,#0972d3 0%,#2b8fe8 48%,#7b6cff 100%);
  --r:18px; --r-lg:26px; --maxw:1200px;
  --fd:var(--font-sora),"Sora",system-ui,sans-serif;
  --fb:var(--font-inter),"Inter",system-ui,sans-serif;
  --fm:var(--font-jbmono),"JetBrains Mono",ui-monospace,Menlo,monospace;
  position:relative; background:var(--bg); color:var(--ink); font-family:var(--fb); font-size:17px; line-height:1.6; overflow-x:hidden; min-height:100vh; -webkit-font-smoothing:antialiased;
}
.home-rd *{box-sizing:border-box;}
.home-rd a{color:inherit;text-decoration:none;}
.home-rd img{max-width:100%;display:block;}
.home-rd ::selection{background:rgba(9,114,211,.2);}
.home-rd :focus-visible{outline:2px solid var(--indigo);outline-offset:3px;border-radius:6px;}
.home-rd h1,.home-rd h2,.home-rd h3{font-family:var(--fd);font-weight:700;text-wrap:balance;margin:0;line-height:1.04;color:var(--ink);}
.home-rd p{margin:0;}
.home-rd ul{margin:0;padding:0;list-style:none;}
.home-rd .wrap{width:100%;max-width:var(--maxw);margin-inline:auto;padding-inline:24px;}
.home-rd section{position:relative;z-index:1;}
.home-rd .bg-grid{position:absolute;inset:0;z-index:0;pointer-events:none;background-image:linear-gradient(rgba(18,28,55,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(18,28,55,.03) 1px,transparent 1px);background-size:60px 60px;mask-image:radial-gradient(120% 90% at 50% 0%,#000 42%,transparent 80%);height:100vh;}
.home-rd .cur-dot,.home-rd .cur-ring{position:fixed;top:0;left:0;border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);}
.home-rd .cur-dot{width:7px;height:7px;background:var(--indigo);box-shadow:0 0 10px rgba(9,114,211,.6);}
.home-rd .cur-ring{width:34px;height:34px;border:1.5px solid rgba(9,114,211,.45);transition:width .25s,height .25s,border-color .25s,background .25s;}
.home-rd .cur-ring.big{width:60px;height:60px;border-color:rgba(9,114,211,.8);background:rgba(9,114,211,.06);}
@media(hover:none){.home-rd .cur-dot,.home-rd .cur-ring{display:none;}}
.home-rd .eyebrow{font-family:var(--fm);font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--teal);display:inline-flex;align-items:center;gap:9px;font-weight:500;}
.home-rd .eyebrow::before{content:"//";color:var(--dim);}
.home-rd .grad{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;}
.home-rd .btn{font-family:var(--fd);font-weight:600;font-size:15.5px;display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border-radius:999px;border:1px solid transparent;cursor:pointer;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .3s;will-change:transform;}
.home-rd .btn-primary{background:var(--orange);color:#16212e;box-shadow:0 14px 34px -12px rgba(255,153,0,.6);}
.home-rd .btn-primary:hover{transform:translateY(-2px);box-shadow:0 22px 48px -14px rgba(255,153,0,.85);}
.home-rd .btn-ghost{background:var(--surface);color:var(--ink);border:1px solid var(--line-2);}
.home-rd .btn-ghost:hover{border-color:var(--indigo);color:var(--indigo);transform:translateY(-2px);}
.home-rd .btn .arw{transition:transform .25s;} .home-rd .btn:hover .arw{transform:translateX(4px);}

/* hero */
.home-rd .hero{position:relative;min-height:92vh;display:flex;align-items:center;padding:70px 0 60px;overflow:hidden;}
.home-rd #aurora{position:absolute;inset:0;width:100%;height:100%;z-index:0;}
.home-rd .hero-fade{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,rgba(244,247,251,.6) 0%,rgba(244,247,251,.12) 32%,transparent 52%),linear-gradient(180deg,rgba(244,247,251,.45) 0%,transparent 16%,transparent 60%,var(--bg) 100%);}
.home-rd .hero-in{position:relative;z-index:2;display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:center;width:100%;}
@media(max-width:1000px){.home-rd .hero-in{grid-template-columns:1fr;gap:44px;}}
.home-rd .hero h1{font-size:clamp(40px,5.6vw,68px);font-weight:800;letter-spacing:-.035em;margin:22px 0 22px;}
.home-rd .hero .sub{color:var(--mist);font-size:clamp(16px,2vw,19px);max-width:50ch;}
.home-rd .cta-row{display:flex;flex-wrap:wrap;gap:14px;margin-top:34px;}
.home-rd .trust{margin-top:26px;display:flex;align-items:center;gap:10px 12px;font-size:13.5px;color:var(--mist);font-family:var(--fm);flex-wrap:wrap;}
.home-rd .stars{color:var(--signal);letter-spacing:2px;} .home-rd .sep{color:var(--dim);}
.home-rd .kin span{display:inline-block;opacity:0;transform:translateY(.5em) rotateX(-40deg);filter:blur(6px);transition:opacity .5s,transform .5s,filter .5s;}
.home-rd .kin.go span{opacity:1;transform:none;filter:none;}
.home-rd .pills{display:flex;flex-wrap:wrap;gap:8px;}
.home-rd .pill{font-family:var(--fm);font-size:12px;letter-spacing:.08em;text-transform:uppercase;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.75);border:1px solid var(--line-2);color:var(--ink-2);backdrop-filter:blur(6px);}
.home-rd .pill.on{background:#16212e;color:#fff;border-color:#16212e;}
.home-rd .pill.on::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#34d399;margin-right:8px;box-shadow:0 0 8px #34d399;vertical-align:1px;}
.home-rd .term{position:relative;border-radius:16px;background:linear-gradient(180deg,#0d1526,#0a1120);border:1px solid rgba(18,28,55,.2);box-shadow:0 50px 100px -46px rgba(30,40,90,.55),0 0 0 1px rgba(9,114,211,.08);overflow:hidden;font-family:var(--fm);}
.home-rd .term::before{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;background:linear-gradient(140deg,rgba(43,143,232,.7),transparent 45%,rgba(123,108,255,.6));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;}
.home-rd .term-bar{display:flex;align-items:center;gap:8px;padding:13px 16px;border-bottom:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.02);}
.home-rd .tl{width:11px;height:11px;border-radius:50%;} .home-rd .tl.r{background:#ff5f57;}.home-rd .tl.y{background:#febc2e;}.home-rd .tl.g{background:#28c840;}
.home-rd .term-title{margin-left:8px;font-size:12px;color:#6b7690;letter-spacing:.03em;}
.home-rd .term-body{padding:18px;font-size:13.2px;line-height:1.72;min-height:356px;color:#c9d3e6;}
.home-rd .term-body .ln{white-space:pre-wrap;word-break:break-word;}
.home-rd .t-prompt{color:#4ea3f0;} .home-rd .t-cmd{color:#eaf0fb;} .home-rd .t-dim{color:#6b7690;}
.home-rd .t-ok{color:#34d399;} .home-rd .t-info{color:#8fb4e0;} .home-rd .t-warn{color:#ffb547;} .home-rd .t-live{color:#ff9900;}
.home-rd .t-cursor{display:inline-block;width:8px;height:15px;background:#4ea3f0;vertical-align:-2px;margin-left:2px;animation:hrblink 1s steps(1) infinite;box-shadow:0 0 8px #4ea3f0;}
@keyframes hrblink{50%{opacity:0;}}
.home-rd .term-foot{display:flex;align-items:center;justify-content:space-between;padding:11px 16px;border-top:1px solid rgba(255,255,255,.06);font-size:11.5px;color:#6b7690;letter-spacing:.04em;}
.home-rd .term-foot .live{display:inline-flex;align-items:center;gap:7px;color:#ff9900;}
.home-rd .term-foot .pip{width:7px;height:7px;border-radius:50%;background:#ff9900;box-shadow:0 0 0 0 rgba(255,153,0,.5);animation:hrpulse 2s infinite;}
@keyframes hrpulse{0%{box-shadow:0 0 0 0 rgba(255,153,0,.5);}70%{box-shadow:0 0 0 8px rgba(255,153,0,0);}100%{box-shadow:0 0 0 0 rgba(255,153,0,0);}}
.home-rd .term-wrap{position:relative;}
@media(max-width:520px){.home-rd .term-body{font-size:11.2px;padding:14px;min-height:0;}.home-rd .term-title{font-size:11px;}}
.home-rd .term-wrap .pills{margin-bottom:14px;}

/* trust strip */
.home-rd .trust-strip{background:var(--surface);border-block:1px solid var(--line);padding:26px 0;}
.home-rd .trust-in{display:flex;align-items:center;justify-content:center;gap:26px 34px;flex-wrap:wrap;}
.home-rd .ts-item{display:flex;align-items:center;gap:13px;}
.home-rd .ts-item img.awsb{height:52px;width:auto;}
.home-rd .ts-txt b{display:block;font-family:var(--fd);font-weight:700;font-size:15px;color:var(--ink);line-height:1.15;}
.home-rd .ts-txt span{font-family:var(--fm);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--mist);}
.home-rd .ts-sep{width:1px;height:40px;background:var(--line-2);}
@media(max-width:640px){.home-rd .ts-sep{display:none;}}
.home-rd a.clutch{transition:transform .22s;}
.home-rd a.clutch:hover{transform:translateY(-2px);}
.home-rd .cl-logo{font-family:var(--fd);font-weight:800;font-size:19px;letter-spacing:-.02em;color:#ff3d2e;}
.home-rd .ts-txt .stars{color:var(--signal);letter-spacing:1px;font-size:13px;}
.home-rd .ts-badges{display:flex;gap:8px;flex-wrap:wrap;}
.home-rd .ts-badges .b{font-family:var(--fm);font-weight:700;font-size:12.5px;letter-spacing:.04em;border:1px solid var(--line-2);border-radius:9px;padding:8px 12px;background:var(--bg);color:var(--ink-2);}

/* answer */
.home-rd .answer-sec{padding:76px 0 54px;background:var(--surface);}
.home-rd .answer-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:42px;align-items:start;}
@media(max-width:840px){.home-rd .answer-grid{grid-template-columns:1fr;}}
.home-rd .answer-copy h2{font-size:clamp(29px,4vw,44px);margin:15px 0 18px;letter-spacing:-.025em;}
.home-rd .answer-copy p{font-size:18px;color:var(--ink-2);max-width:68ch;}
.home-rd .answer-copy p+p{margin-top:14px;color:var(--mist);font-size:16px;}
.home-rd .answer-facts{display:grid;gap:12px;margin:0;}
.home-rd .answer-fact{padding:17px 18px;border:1px solid var(--line);border-radius:14px;background:var(--bg);}
.home-rd .answer-fact dt{display:block;font-family:var(--fd);font-weight:700;font-size:14px;color:var(--ink);margin-bottom:3px;}
.home-rd .answer-fact dd{display:block;margin:0;color:var(--mist);font-size:14px;}

/* sections */
.home-rd .sec{padding:104px 0;}
.home-rd .sec.white{background:var(--surface);}
.home-rd .sec-head{max-width:700px;margin-bottom:56px;}
.home-rd .sec-head.split{max-width:none;display:flex;justify-content:space-between;align-items:end;gap:28px;}
.home-rd .sec-head.split>div{max-width:640px;}
.home-rd .sec-head.split>p{max-width:42ch;}
@media(max-width:820px){.home-rd .sec-head.split{flex-direction:column;align-items:start;}}
.home-rd .sec-head h2{font-size:clamp(28px,4.2vw,46px);font-weight:700;letter-spacing:-.02em;margin:16px 0 14px;line-height:1.08;}
.home-rd .sec-head p{color:var(--mist);font-size:17px;}

/* pillars */
.home-rd .pillars{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
@media(max-width:980px){.home-rd .pillars{grid-template-columns:1fr;}}
.home-rd .pillar{position:relative;border-radius:var(--r-lg);padding:32px 30px 28px;background:var(--surface);border:1px solid var(--line);box-shadow:0 26px 60px -42px rgba(20,30,70,.4);display:flex;flex-direction:column;overflow:hidden;transition:transform .3s,box-shadow .3s;}
.home-rd .pillar:hover{transform:translateY(-4px);box-shadow:0 40px 80px -44px rgba(9,114,211,.45);}
.home-rd .pillar.feat{background:linear-gradient(150deg,#0d1526 0%,#132a4d 58%,#262f78 100%);border-color:transparent;color:#dce7f8;box-shadow:0 44px 90px -40px rgba(30,50,140,.6);}
.home-rd .pillar.feat::after{content:"";position:absolute;right:-110px;top:-110px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(123,108,255,.38),transparent 70%);pointer-events:none;}
.home-rd .pillar>*{position:relative;z-index:1;}
.home-rd .pl-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:26px;}
.home-rd .pl-ic{width:54px;height:54px;border-radius:15px;display:grid;place-items:center;background:var(--grad);color:#fff;box-shadow:0 16px 30px -14px rgba(9,114,211,.7);}
.home-rd .pl-ic svg{width:26px;height:26px;}
.home-rd .pl-n{font-family:var(--fm);font-size:12px;letter-spacing:.12em;color:var(--dim);}
.home-rd .pl-badge{font-family:var(--fm);font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#16212e;background:var(--orange);padding:5px 11px;border-radius:999px;}
.home-rd .pillar h3{font-size:25px;margin-bottom:10px;letter-spacing:-.015em;line-height:1.15;}
.home-rd .pillar.feat h3{color:#fff;}
.home-rd .pillar>p{color:var(--mist);font-size:15.5px;}
.home-rd .pillar.feat>p{color:#a9b8cf;}
.home-rd .pillar ul{margin:22px 0 0;border-top:1px solid var(--line);padding-top:10px;flex:1;}
.home-rd .pillar.feat ul{border-color:rgba(255,255,255,.1);}
.home-rd .pillar li a{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;font-size:15px;font-weight:500;color:var(--ink-2);transition:color .2s,padding .2s;}
.home-rd .pillar li a:hover{color:var(--teal);padding-left:4px;}
.home-rd .pillar.feat li a{color:#dce7f8;} .home-rd .pillar.feat li a:hover{color:#fff;}
.home-rd .pillar li a span{font-family:var(--fm);color:var(--teal);}
.home-rd .pillar.feat li a span{color:#7fbdf0;}
.home-rd .pl-hub{margin-top:18px;display:inline-flex;align-items:center;gap:8px;font-family:var(--fd);font-weight:600;font-size:14.5px;color:var(--teal);}
.home-rd .pillar.feat .pl-hub{color:var(--orange);}

/* use cases */
.home-rd .uc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
@media(max-width:980px){.home-rd .uc-grid{grid-template-columns:repeat(2,1fr);}}
@media(max-width:600px){.home-rd .uc-grid{grid-template-columns:1fr;}}
.home-rd .uc{display:flex;flex-direction:column;min-height:220px;padding:24px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(155deg,#fff,var(--bg));transition:border-color .3s,transform .3s,box-shadow .3s;}
.home-rd .uc:hover{border-color:rgba(9,114,211,.3);transform:translateY(-4px);box-shadow:0 26px 50px -36px rgba(9,114,211,.5);}
.home-rd .uc-top{display:flex;justify-content:space-between;align-items:center;gap:10px;}
.home-rd .uc-ic{width:40px;height:40px;border-radius:11px;background:#0d1526;color:#7fbdf0;display:grid;place-items:center;}
.home-rd .uc-ic svg{width:20px;height:20px;}
.home-rd .uc-tag{font-family:var(--fm);font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--violet);background:rgba(9,114,211,.08);border-radius:999px;padding:4px 10px;}
.home-rd .uc h3{font-size:18px;margin:20px 0 8px;line-height:1.25;}
.home-rd .uc p{color:var(--mist);font-size:14.5px;line-height:1.55;flex:1;}
.home-rd .uc-go{margin-top:14px;font-family:var(--fm);font-size:12.5px;color:var(--teal);opacity:.8;transition:opacity .2s;}
.home-rd .uc:hover .uc-go{opacity:1;}

/* marquee */
.home-rd .mq-band{padding:44px 0;background:linear-gradient(180deg,var(--surface),var(--bg-2));border-block:1px solid var(--line);}
.home-rd .mq-label{text-align:center;font-family:var(--fm);font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--mist);margin-bottom:26px;}
.home-rd .mq-wrap{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);}
.home-rd .mq-wrap+.mq-wrap{margin-top:14px;}
.home-rd .mq{display:flex;gap:14px;width:max-content;animation:hrslideL 44s linear infinite;}
.home-rd .mq.rev{animation:hrslideR 38s linear infinite;}
@keyframes hrslideL{to{transform:translateX(-50%);}}
@keyframes hrslideR{from{transform:translateX(-50%);}to{transform:translateX(0);}}
.home-rd .mq-wrap:hover .mq{animation-play-state:paused;}
.home-rd .chip{display:inline-flex;align-items:center;gap:10px;padding:11px 18px;border-radius:13px;background:var(--surface);border:1px solid var(--line);box-shadow:0 8px 20px -14px rgba(20,30,70,.5);font-family:var(--fm);font-size:14px;color:var(--ink-2);font-weight:500;white-space:nowrap;transition:transform .25s,box-shadow .25s,border-color .25s;}
.home-rd .chip:hover{transform:translateY(-3px);box-shadow:0 16px 30px -14px rgba(9,114,211,.45);border-color:var(--line-2);}
.home-rd .chip .d{width:9px;height:9px;border-radius:3px;background:var(--grad);flex:none;}

/* pipeline */
.home-rd .pipe{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-top:20px;}
@media(max-width:820px){.home-rd .pipe{grid-template-columns:1fr;}}
.home-rd .pipe-line{position:absolute;top:34px;left:6%;right:6%;height:2px;background:var(--line-2);z-index:0;border-radius:2px;}
@media(max-width:820px){.home-rd .pipe-line{display:none;}}
.home-rd .pipe-line .fill{position:absolute;inset:0;width:0;background:var(--grad);box-shadow:0 0 14px rgba(9,114,211,.5);transition:width 2.4s cubic-bezier(.4,.1,.2,1);border-radius:2px;}
.home-rd .stage{position:relative;z-index:1;text-align:center;}
.home-rd .stage .node{width:70px;height:70px;margin:0 auto 18px;border-radius:18px;display:grid;place-items:center;background:var(--surface);border:1px solid var(--line-2);color:var(--dim);transition:.5s;box-shadow:0 10px 24px -18px rgba(20,30,70,.5);}
.home-rd .stage .node svg{width:28px;height:28px;}
.home-rd .stage.on .node{border-color:transparent;color:#fff;background:var(--grad);box-shadow:0 16px 34px -12px rgba(9,114,211,.6);transform:translateY(-4px);}
.home-rd .stage h3{font-family:var(--fd);font-size:16px;margin:0 0 6px;transition:.4s;color:var(--mist);}
.home-rd .stage.on h3{color:var(--ink);}
.home-rd .stage p{font-family:var(--fm);font-size:12px;color:var(--dim);}

/* versus */
.home-rd .vs{display:grid;grid-template-columns:1fr 1.08fr;border-radius:var(--r-lg);overflow:hidden;border:1px solid var(--line);box-shadow:0 34px 80px -50px rgba(20,30,70,.5);background:var(--surface);}
@media(max-width:820px){.home-rd .vs{grid-template-columns:1fr;}}
.home-rd .vs-col{padding:36px 34px;}
.home-rd .vs-col.them{background:var(--bg);}
.home-rd .vs-col.us{background:linear-gradient(150deg,#0d1526 0%,#12284a 62%,#232f74 100%);color:#dce7f8;position:relative;overflow:hidden;}
.home-rd .vs-col.us::after{content:"";position:absolute;right:-120px;bottom:-120px;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(43,143,232,.3),transparent 70%);pointer-events:none;}
.home-rd .vs-col>*{position:relative;z-index:1;}
.home-rd .vs-col h3{font-size:19px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:24px;}
.home-rd .vs-col h3 small{font-family:var(--fm);font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--dim);}
.home-rd .vs-col.us h3{color:#fff;} .home-rd .vs-col.us h3 small{color:#7fbdf0;}
.home-rd .vs-col li{display:flex;gap:14px;font-size:15px;line-height:1.5;padding:13px 0;border-top:1px solid var(--line);}
.home-rd .vs-col.us li{border-color:rgba(255,255,255,.09);}
.home-rd .vs-col li i{flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;margin-top:1px;}
.home-rd .vs-col.them li{color:var(--mist);} .home-rd .vs-col.them li i{background:rgba(22,45,80,.08);color:#8a97aa;}
.home-rd .vs-col.us li i{background:rgba(52,211,153,.16);color:#34d399;}
.home-rd .vs-col li b{display:block;font-family:var(--fm);font-weight:500;font-size:11px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:2px;color:var(--dim);}
.home-rd .vs-col.us li b{color:#7fbdf0;}

/* stats */
.home-rd .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;border-block:1px solid var(--line);padding:46px 0;}
@media(max-width:760px){.home-rd .stats{grid-template-columns:repeat(2,1fr);gap:34px 24px;}}
.home-rd .stat .n{font-family:var(--fd);font-weight:800;font-size:clamp(34px,5vw,52px);letter-spacing:-.03em;font-variant-numeric:tabular-nums;line-height:1;color:var(--ink);}
.home-rd .stat .n span{font-size:.55em;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;}
.home-rd .stat .l{margin-top:10px;font-family:var(--fm);font-size:12.5px;color:var(--mist);letter-spacing:.04em;text-transform:uppercase;}
.home-rd .stat .source{display:block;margin-top:7px;color:var(--dim);font-size:12px;line-height:1.4;}

/* service cards */
.home-rd .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;perspective:1300px;}
@media(max-width:940px){.home-rd .cards{grid-template-columns:repeat(2,1fr);}}
@media(max-width:600px){.home-rd .cards{grid-template-columns:1fr;}}
.home-rd .card{--mx:50%;--my:0%;position:relative;border-radius:var(--r);padding:28px 26px 30px;background:var(--surface);border:1px solid var(--line);box-shadow:0 20px 50px -36px rgba(20,30,70,.4);overflow:hidden;transform-style:preserve-3d;transition:transform .16s ease-out,border-color .3s,box-shadow .3s;}
.home-rd .card::before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(340px circle at var(--mx) var(--my),rgba(9,114,211,.1),transparent 60%);opacity:0;transition:opacity .3s;}
.home-rd .card:hover::before{opacity:1;}
.home-rd .card:hover{border-color:transparent;box-shadow:0 40px 70px -40px rgba(9,114,211,.45);}
.home-rd .card>*{position:relative;transform:translateZ(30px);}
.home-rd .card .ic{width:48px;height:48px;border-radius:13px;display:grid;place-items:center;margin-bottom:20px;background:linear-gradient(140deg,rgba(43,143,232,.14),rgba(123,108,255,.14));border:1px solid rgba(9,114,211,.2);color:var(--indigo);}
.home-rd .card .ic svg{width:23px;height:23px;}
.home-rd .card h3{font-size:20px;font-weight:700;margin-bottom:9px;line-height:1.2;}
.home-rd .card p{color:var(--mist);font-size:15px;}
.home-rd .card .more{margin-top:18px;font-family:var(--fm);font-size:13px;color:var(--indigo);display:inline-flex;gap:7px;opacity:0;transform:translateZ(30px) translateY(4px);transition:.3s;}
.home-rd .card:hover .more{opacity:1;transform:translateZ(30px) translateY(0);}
@media(hover:none){.home-rd .card .more{opacity:1;transform:none;}}

/* architecture */
.home-rd .arch-sec{overflow:hidden;background:linear-gradient(180deg,var(--bg),var(--bg-2));}
.home-rd .arch-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:44px;align-items:center;}
@media(max-width:980px){.home-rd .arch-grid{grid-template-columns:1fr;}}
.home-rd .region-list{display:flex;flex-direction:column;gap:14px;margin-top:26px;}
.home-rd .region{display:flex;align-items:center;gap:12px;font-family:var(--fm);font-size:13.5px;color:var(--mist);}
.home-rd .region .d{width:8px;height:8px;border-radius:50%;background:var(--teal);box-shadow:0 0 10px rgba(9,114,211,.6);flex:none;}
.home-rd .region b{color:var(--ink);font-weight:600;}
.home-rd .arch-card{margin:0;border-radius:var(--r-lg);padding:26px;background:#0b1424;border:1px solid rgba(255,255,255,.1);box-shadow:0 38px 80px -46px rgba(10,30,70,.7);color:#dce7f8;}
.home-rd .arch-label{font-family:var(--fm);font-size:11px;text-transform:uppercase;letter-spacing:.11em;color:#7fbdf0;margin-bottom:12px;}
.home-rd .arch-flow{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1.1fr;align-items:center;gap:9px;}
@media(max-width:700px){.home-rd .arch-flow{grid-template-columns:1fr;}.home-rd .arch-arrow{transform:rotate(90deg);justify-self:center;}}
.home-rd .arch-node{min-height:80px;padding:13px 12px;border-radius:13px;border:1px solid rgba(127,189,240,.2);background:rgba(255,255,255,.055);display:flex;flex-direction:column;justify-content:center;}
.home-rd .arch-node strong{font-family:var(--fd);font-size:13px;color:#fff;line-height:1.25;}
.home-rd .arch-node span{font-family:var(--fm);font-size:10.5px;color:#91a4bd;margin-top:3px;}
.home-rd .arch-node.accent{border-color:rgba(123,108,255,.6);background:rgba(123,108,255,.14);}
.home-rd .arch-node.model{border-color:rgba(255,153,0,.55);background:rgba(255,153,0,.1);}
.home-rd .arch-arrow{font-family:var(--fm);color:#4ea3f0;font-size:19px;}
.home-rd .arch-rails{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px;}
@media(max-width:560px){.home-rd .arch-rails{grid-template-columns:1fr;}}
.home-rd .arch-rail{border-radius:12px;padding:13px 14px;background:rgba(78,163,240,.07);border:1px solid rgba(78,163,240,.13);font-size:12px;color:#9fb1c9;}
.home-rd .arch-rail b{color:#dce7f8;font-weight:600;}
.home-rd .arch-note{margin-top:15px;font-size:11.5px;color:#7588a2;font-family:var(--fm);}

/* proof */
.home-rd .proof{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
@media(max-width:860px){.home-rd .proof{grid-template-columns:1fr;}}
.home-rd .pcard{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:var(--r);padding:26px;background:var(--surface);box-shadow:0 20px 50px -38px rgba(20,30,70,.4);transition:transform .3s,box-shadow .3s;}
.home-rd .pcard:hover{transform:translateY(-5px);box-shadow:0 34px 60px -34px rgba(9,114,211,.4);}
.home-rd .pcard .tag{font-family:var(--fm);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--violet);}
.home-rd .pcard h3{font-size:19px;margin:12px 0 10px;font-weight:700;line-height:1.2;}
.home-rd .pcard p{color:var(--mist);font-size:14.5px;margin-bottom:18px;flex:1;}
.home-rd .metrics{display:flex;flex-wrap:wrap;gap:8px;}
.home-rd .metric{font-family:var(--fm);font-size:12.5px;color:var(--teal);background:rgba(43,143,232,.09);border:1px solid rgba(43,143,232,.24);border-radius:999px;padding:5px 11px;font-variant-numeric:tabular-nums;}
.home-rd .see-all{display:inline-flex;margin-top:26px;font-family:var(--fd);font-weight:600;font-size:15px;color:var(--teal);gap:8px;}

/* testimonials */
.home-rd .tst{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
@media(max-width:940px){.home-rd .tst{grid-template-columns:1fr;}}
.home-rd .tq{margin:0;display:flex;flex-direction:column;padding:28px;border-radius:var(--r);background:var(--surface);border:1px solid var(--line);box-shadow:0 20px 50px -40px rgba(20,30,70,.4);position:relative;overflow:hidden;}
.home-rd .tq::before{content:"\\201C";position:absolute;right:18px;top:-18px;font-family:var(--fd);font-size:120px;line-height:1;color:rgba(9,114,211,.08);}
.home-rd .tq .st{color:var(--signal);letter-spacing:2px;font-size:14px;}
.home-rd .tq blockquote{margin:14px 0 24px;font-size:16px;line-height:1.62;color:var(--ink-2);flex:1;}
.home-rd .tq figcaption{display:flex;align-items:center;gap:12px;}
.home-rd .tq .av{width:42px;height:42px;border-radius:50%;background:var(--grad);color:#fff;display:grid;place-items:center;font-family:var(--fd);font-weight:700;font-size:14px;flex:none;}
.home-rd .tq figcaption b{display:block;font-family:var(--fd);font-size:15px;color:var(--ink);}
.home-rd .tq figcaption span{font-size:13px;color:var(--mist);}

/* compliance */
.home-rd .comply{border:1px solid var(--line);border-radius:var(--r-lg);padding:42px;display:flex;align-items:center;justify-content:space-between;gap:30px;flex-wrap:wrap;background:var(--surface);box-shadow:0 26px 60px -40px rgba(20,30,70,.35);position:relative;overflow:hidden;}
.home-rd .comply::after{content:"";position:absolute;top:-40%;right:-8%;width:340px;height:340px;background:radial-gradient(circle,rgba(11,92,173,.14),transparent 70%);}
.home-rd .badges{display:flex;gap:12px;flex-wrap:wrap;position:relative;}
.home-rd .badge{font-family:var(--fm);font-weight:700;font-size:15px;letter-spacing:.06em;border:1px solid var(--line-2);border-radius:12px;padding:12px 18px;background:var(--bg);color:var(--ink);}
.home-rd .comply .t{max-width:52ch;position:relative;}
.home-rd .comply .t h3{font-size:24px;margin:12px 0 8px;line-height:1.2;} .home-rd .comply .t p{color:var(--mist);font-size:15px;}

/* process */
.home-rd .process{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;counter-reset:step;}
@media(max-width:820px){.home-rd .process{grid-template-columns:repeat(2,1fr);}}
@media(max-width:520px){.home-rd .process{grid-template-columns:1fr;}}
.home-rd .process-step{counter-increment:step;padding:24px;border:1px solid var(--line);border-radius:16px;background:var(--surface);}
.home-rd .process-step::before{content:"0" counter(step);font-family:var(--fm);font-size:12px;color:var(--teal);letter-spacing:.08em;}
.home-rd .process-step h3{font-size:18px;margin:19px 0 8px;line-height:1.2;}
.home-rd .process-step p{font-size:14px;color:var(--mist);}

/* faq */
.home-rd .faq-list{display:grid;gap:12px;max-width:900px;}
.home-rd .faq-list details{border:1px solid var(--line);border-radius:15px;background:var(--surface);padding:0 20px;}
.home-rd .faq-list summary{cursor:pointer;list-style:none;font-family:var(--fd);font-weight:600;font-size:17px;padding:20px 34px 20px 0;position:relative;}
.home-rd .faq-list summary::-webkit-details-marker{display:none;}
.home-rd .faq-list summary::after{content:"+";position:absolute;right:2px;top:17px;font-family:var(--fm);font-size:22px;color:var(--teal);}
.home-rd .faq-list details[open] summary::after{content:"\\2212";}
.home-rd .faq-list details p{color:var(--mist);font-size:15px;padding:0 34px 20px 0;max-width:78ch;}

/* cta */
.home-rd .cta{padding:120px 0;}
.home-rd .cta .panel{position:relative;border-radius:32px;overflow:hidden;text-align:center;padding:96px 32px;background:linear-gradient(125deg,#16212e 0%,#0d5cad 55%,#5a5cf0 100%);box-shadow:0 50px 120px -50px rgba(13,92,173,.6);}
.home-rd #ctagrid{position:absolute;inset:0;z-index:0;opacity:.6;width:100%;height:100%;}
.home-rd .cta .in{position:relative;z-index:1;max-width:720px;margin-inline:auto;}
.home-rd .cta .in .eyebrow{color:rgba(255,255,255,.85);} .home-rd .cta .in .eyebrow::before{color:rgba(255,255,255,.5);}
.home-rd .cta h2{color:#fff;font-size:clamp(34px,5.6vw,60px);font-weight:800;letter-spacing:-.03em;}
.home-rd .cta p{color:rgba(255,255,255,.9);font-size:18px;margin:20px 0 34px;}
.home-rd .cta .btn-primary{background:var(--orange);color:#16212e;box-shadow:0 20px 44px -16px rgba(255,153,0,.55);}

/* reveal */
.home-rd .rv{opacity:0;transform:translateY(28px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1);}
.home-rd .rv.in{opacity:1;transform:none;}
.home-rd .rv.d1{transition-delay:.08s;}.home-rd .rv.d2{transition-delay:.16s;}.home-rd .rv.d3{transition-delay:.24s;}
@media(prefers-reduced-motion:reduce){
  .home-rd .rv{opacity:1!important;transform:none!important;transition:none!important;}
  .home-rd .kin span{opacity:1!important;transform:none!important;filter:none!important;}
  .home-rd .mq,.home-rd .t-cursor,.home-rd .term-foot .pip{animation:none!important;}
}
`;

export default function HomeRedesign() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let killed = false;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const hoverable = matchMedia("(hover:hover)").matches;
    const winL: Array<{ t: string; f: EventListenerOrEventListenerObject }> = [];
    const onWin = (t: string, f: EventListenerOrEventListenerObject, o?: AddEventListenerOptions) => { window.addEventListener(t, f, o); winL.push({ t, f }); };
    const observers: IntersectionObserver[] = [];
    const $ = (s: string) => root.querySelector(s) as HTMLElement | null;
    const $$ = (s: string) => Array.from(root.querySelectorAll(s)) as HTMLElement[];

    /* cursor */
    if (hoverable && !reduce) {
      const dot = $(".cur-dot")!, ring = $(".cur-ring")!;
      let rx = 0, ry = 0, mxp = 0, myp = 0;
      onWin("mousemove", (e: Event) => { const m = e as MouseEvent; mxp = m.clientX; myp = m.clientY; dot.style.left = mxp + "px"; dot.style.top = myp + "px"; }, { passive: true } as AddEventListenerOptions);
      const tick = () => { if (killed) return; rx += (mxp - rx) * .18; ry += (myp - ry) * .18; ring.style.left = rx + "px"; ring.style.top = ry + "px"; requestAnimationFrame(tick); };
      tick();
      onWin("mouseover", (e: Event) => { if ((e.target as HTMLElement).closest("a,button,.card,.pcard,.term,.uc,.pillar")) ring.classList.add("big"); });
      onWin("mouseout", (e: Event) => { if ((e.target as HTMLElement).closest("a,button,.card,.pcard,.term,.uc,.pillar")) ring.classList.remove("big"); });
    } else { $(".cur-dot")?.remove(); $(".cur-ring")?.remove(); }

    /* kinetic headline: words listed in data-grad get the brand gradient */
    $$(".kin").forEach((el) => {
      const txt = el.getAttribute("data-text") || el.textContent || "";
      const gradWords = new Set((el.getAttribute("data-grad") || "").split(/\s+/).filter(Boolean));
      let out = "", wi = 0;
      txt.split(/(\s+)/).forEach((w) => {
        if (/^\s+$/.test(w)) { out += w; return; }
        const isG = gradWords.has(w);
        out += "<span" + (isG ? ' class="grad"' : "") + " style=\"display:inline-block;transition-delay:" + (0.25 + wi * 0.075).toFixed(3) + "s\">" + w.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span>";
        wi++;
      });
      el.innerHTML = out;
      // Timer, not requestAnimationFrame: the headline must never stay hidden
      // in environments where rAF is throttled (background tabs, renderers).
      void el.offsetWidth;
      setTimeout(() => { if (!killed) el.classList.add("go"); }, 60);
    });

    /* marquee */
    const setA = ["OpenAI", "Anthropic Claude", "Amazon Bedrock", "LangGraph", "LlamaIndex", "pgvector", "Python", "FastAPI", "Model Context Protocol", "Langfuse"];
    const setB = ["Next.js", "React", "TypeScript", "Node.js", "React Native", "PostgreSQL", "AWS", "Kubernetes", "Terraform", "GitHub Actions", "Docker"];
    const fillMq = (id: string, arr: string[]) => { const el = $(id); if (!el) return; const r = arr.map((t) => '<span class="chip"><span class="d"></span>' + t + "</span>").join(""); el.innerHTML = r + r; };
    fillMq("#mq1", setA.concat(setB)); fillMq("#mq2", setB.concat(setA));

    if (hoverable && !reduce) {
      onWin("mousemove", (e: Event) => { const m = e as MouseEvent; const c = (m.target as HTMLElement).closest(".card") as HTMLElement | null; if (!c || !root.contains(c)) return; const r = c.getBoundingClientRect(), px = (m.clientX - r.left) / r.width, py = (m.clientY - r.top) / r.height; c.style.setProperty("--mx", px * 100 + "%"); c.style.setProperty("--my", py * 100 + "%"); c.style.transform = "rotateY(" + (px - .5) * 12 + "deg) rotateX(" + (.5 - py) * 12 + "deg) translateZ(8px)"; });
      onWin("mouseout", (e: Event) => { const m = e as MouseEvent; const c = (m.target as HTMLElement).closest(".card") as HTMLElement | null; if (c && (!m.relatedTarget || !c.contains(m.relatedTarget as Node))) c.style.transform = ""; });
    }

    /* reveal */
    const rvs = $$(".rv:not(.in)");
    if (!reduce) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .14, rootMargin: "0px 0px -8% 0px" }); rvs.forEach((el) => io.observe(el)); observers.push(io); }
    else rvs.forEach((el) => el.classList.add("in"));

    /* count-up */
    const up = (el: HTMLElement) => { const t = parseFloat(el.getAttribute("data-count") || "0"), sf = el.getAttribute("data-suffix") || "", dec = t % 1 !== 0 ? 2 : 0; let s: number | null = null; const st = (ts: number) => { if (killed) return; if (s === null) s = ts; const p = Math.min((ts - s) / 1400, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = (t * e).toFixed(dec) + sf; if (p < 1) requestAnimationFrame(st); else el.textContent = t.toFixed(dec) + sf; }; requestAnimationFrame(st); };
    if (!reduce) { const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { up(e.target as HTMLElement); io2.unobserve(e.target); } }), { threshold: .6 }); $$("[data-count]").forEach((el) => io2.observe(el)); observers.push(io2); }

    /* pipeline */
    const pipe = $("#pipe");
    if (pipe) {
      const stages = $$("#pipe .stage"), fill = $("#pipefill");
      const runPipe = () => { if (fill) fill.style.width = "100%"; stages.forEach((st, i) => setTimeout(() => { if (!killed) st.classList.add("on"); }, 300 + i * 430)); };
      if (!reduce) { const io3 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { runPipe(); io3.disconnect(); } }), { threshold: .4 }); io3.observe(pipe); observers.push(io3); }
      else { stages.forEach((s) => s.classList.add("on")); if (fill) { fill.style.transition = "none"; fill.style.width = "100%"; } }
    }

    /* aurora */
    (() => {
      const cv = $("#aurora") as HTMLCanvasElement | null; if (!cv) return; const ctx = cv.getContext("2d"); if (!ctx) return;
      let W = 0, H = 0, dpr = 1; const t0 = performance.now();
      const blobs = [{ x: .24, y: .3, r: .6, col: "43,143,232", a: .3, sp: .00012, ph: 0 }, { x: .7, y: .36, r: .62, col: "123,108,255", a: .24, sp: .00016, ph: 2 }, { x: .5, y: .7, r: .55, col: "255,153,0", a: .13, sp: .0001, ph: 4 }, { x: .86, y: .72, r: .46, col: "87,177,245", a: .24, sp: .00014, ph: 1 }];
      const resize = () => { dpr = Math.min(devicePixelRatio || 1, 1.6); W = cv.clientWidth || cv.offsetWidth || innerWidth; H = cv.clientHeight || cv.offsetHeight || innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
      const fr = (now: number) => { if (killed) return; if (!W || !H || cv.width < 4) resize(); ctx.clearRect(0, 0, W, H); const t = now - t0; for (const b of blobs) { const cx = (b.x + Math.sin(t * b.sp + b.ph) * .09) * W, cy = (b.y + Math.cos(t * b.sp * 1.2 + b.ph) * .09) * H, rad = b.r * Math.min(W, H) * (.9 + .12 * Math.sin(t * b.sp * 2 + b.ph)); const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad); g.addColorStop(0, "rgba(" + b.col + "," + b.a + ")"); g.addColorStop(.55, "rgba(" + b.col + "," + b.a * .32 + ")"); g.addColorStop(1, "rgba(" + b.col + ",0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 7); ctx.fill(); } if (!reduce) requestAnimationFrame(fr); };
      onWin("resize", resize); resize(); if (reduce) fr(4000); else requestAnimationFrame(fr);
    })();

    /* cta grid */
    (() => {
      const cv = $("#ctagrid") as HTMLCanvasElement | null; if (!cv) return; const ctx = cv.getContext("2d"); if (!ctx) return;
      let W = 0, H = 0, dpr = 1, off = 0, inview = false;
      const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth || cv.offsetWidth || innerWidth; H = cv.clientHeight || cv.offsetHeight || 400; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
      const io = new IntersectionObserver((es) => es.forEach((e) => { inview = e.isIntersecting; if (inview && !reduce) requestAnimationFrame(fr); }), { threshold: .05 }); io.observe(cv); observers.push(io);
      const fr = () => { if (killed) return; if (!W || !H || cv.width < 4) resize(); off = (off + .6) % 40; ctx.clearRect(0, 0, W, H); const hz = H * .42, vp = W / 2; ctx.strokeStyle = "rgba(255,255,255,.3)"; ctx.lineWidth = 1; for (let i = 0; i < 26; i++) { const z = i * 40 - off, y = hz + z * .9; if (y > H) continue; const al = Math.max(0, 1 - (y - hz) / (H - hz)); ctx.globalAlpha = al * .5; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } for (let j = -14; j <= 14; j++) { ctx.globalAlpha = .16; ctx.beginPath(); ctx.moveTo(vp + j * 30, hz); ctx.lineTo(vp + j * 260, H); ctx.stroke(); } ctx.globalAlpha = 1; if (inview && !document.hidden && !reduce) requestAnimationFrame(fr); };
      onWin("resize", resize); resize(); if (reduce) fr();
    })();

    /* agent terminal (illustrative example run) */
    (() => {
      const el = $("#term"); if (!el) return;
      const script = [
        { c: "t-prompt", cmd: true, txt: "$ ", cont: "agent run invoice-intake --source ap-inbox" },
        { c: "t-dim", txt: "loaded 24 documents · model: bedrock/claude · tools: 4" },
        { c: "t-info", txt: "→ extract   vendor, total, PO number, due date" },
        { c: "t-info", txt: "→ match     purchase orders in ERP" },
        { c: "t-info", txt: "→ validate  totals, duplicates, vendor status" },
        { c: "t-warn", txt: "! policy    over approval limit → finance lead" },
        { c: "t-ok", txt: "✓ 23 posted to ERP · 1 routed for human approval" },
        { c: "t-prompt", cmd: true, txt: "$ ", cont: "evals run --suite invoices" },
        { c: "t-ok", txt: "✓ regression suite passed · cost per document logged" },
        { c: "t-live", txt: "→ shipped via CI/CD · every step traced and auditable" },
      ] as Array<{ c: string; txt: string; cmd?: boolean; cont?: string }>;
      const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
      const render = (lines: typeof script, typingLine?: typeof script[0], typed?: string) => { let html = lines.map((l) => '<div class="ln"><span class="' + l.c + '">' + esc(l.txt) + "</span>" + (l.cont ? '<span class="t-cmd">' + esc(l.cont) + "</span>" : "") + "</div>").join(""); if (typingLine) html += '<div class="ln"><span class="' + typingLine.c + '">' + esc(typingLine.txt) + '</span><span class="t-cmd">' + esc(typed || "") + '</span><span class="t-cursor"></span></div>'; el.innerHTML = html; };
      let done: typeof script = [], idx = 0;
      const next = () => { if (killed) return; if (idx >= script.length) { setTimeout(() => { if (!killed) { done = []; idx = 0; next(); } }, 3200); return; } const line = script[idx]; if (line.cmd) { const full = line.cont || ""; let ci = 0; render(done, line, ""); const type = () => { if (killed) return; if (ci <= full.length) { render(done, line, full.slice(0, ci)); ci++; setTimeout(type, 34 + Math.random() * 36); } else { done.push({ c: line.c, txt: line.txt, cont: full }); idx++; render(done); setTimeout(next, 520); } }; type(); } else { done.push(line); render(done); idx++; setTimeout(next, line.c === "t-ok" ? 760 : 460); } };
      if (reduce) render(script.slice());
      else { let started = false; const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !started) { started = true; next(); } }), { threshold: .3 }); io.observe(el); observers.push(io); }
    })();

    return () => { killed = true; winL.forEach((l) => window.removeEventListener(l.t, l.f)); observers.forEach((o) => o.disconnect()); };
  }, []);

  return (
    <div className="home-rd" ref={rootRef}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="bg-grid" aria-hidden="true" />
      <div className="cur-ring" aria-hidden="true" />
      <div className="cur-dot" aria-hidden="true" />

      {/* Hero */}
      <section className="hero">
        <canvas id="aurora" aria-hidden="true" />
        <div className="hero-fade" aria-hidden="true" />
        <div className="wrap hero-in">
          <div>
            <span className="eyebrow rv in">AI Automation · Software Development · DevOps</span>
            <h1 className="kin" data-text="AI automation and software, engineered for production." data-grad="engineered for production.">
              AI automation and software, engineered for production.
            </h1>
            <p className="sub rv in d2">
              CodetoKloud builds AI agents, LLM applications, and custom software, then runs them on secure AWS and DevOps platforms with evaluations, guardrails, CI/CD, and monitoring. You get AI and software that hold up in daily use, on infrastructure you own.
            </p>
            <div className="cta-row rv in d3">
              <Link className="btn btn-primary" href="/contact">Book an AI strategy call <span className="arw">→</span></Link>
              <a className="btn btn-ghost" href="#services">See what we build</a>
            </div>
            <div className="trust rv in d3">
              <span className="stars" aria-hidden="true">★★★★★</span><span>4.9/5 on Clutch</span>
              <span className="sep">·</span><span>AWS Advanced Tier Partner</span>
              <span className="sep">·</span><span>Fit confirmed in one business day</span>
            </div>
          </div>
          <div className="term-wrap rv in d2">
            <div className="pills" aria-hidden="true">
              <span className="pill on">AI agent</span>
              <span className="pill">Evals</span>
              <span className="pill">Guardrails</span>
              <span className="pill">CI/CD</span>
            </div>
            <div className="term" role="img" aria-label="Example AI agent run: an invoice-intake agent extracts, matches, and validates documents, routes one exception for human approval, and passes its evaluation suite">
              <div className="term-bar"><span className="tl r" /><span className="tl y" /><span className="tl g" /><span className="term-title">example run · invoice-intake agent</span></div>
              <div className="term-body" id="term">
                <div className="ln"><span className="t-prompt">$ </span><span className="t-cmd">agent run invoice-intake --source ap-inbox</span></div>
                <div className="ln"><span className="t-info">→ extract   vendor, total, PO number, due date</span></div>
                <div className="ln"><span className="t-warn">! policy    over approval limit → finance lead</span></div>
                <div className="ln"><span className="t-ok">✓ 23 posted to ERP · 1 routed for human approval</span></div>
              </div>
              <div className="term-foot"><span>agent · bedrock · us-east-1</span><span className="live"><span className="pip" />TRACED</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="trust-strip" aria-label="Credentials">
        <div className="wrap trust-in">
          <div className="ts-item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="awsb" src="/Images/homepage/aws_badge_.png" alt="AWS Advanced Tier Services Partner" />
            <div className="ts-txt"><b>AWS Advanced Tier</b><span>Services Partner</span></div>
          </div>
          <div className="ts-sep" aria-hidden="true" />
          <a className="clutch ts-item" href="https://clutch.co/profile/codetokloud" target="_blank" rel="noopener noreferrer">
            <div className="cl-logo">Clutch</div>
            <div className="ts-txt"><b><span className="stars">★★★★★</span> 4.9/5</b><span>9 verified reviews</span></div>
          </a>
          <div className="ts-sep" aria-hidden="true" />
          <div className="ts-badges" aria-label="Compliance frameworks we build for">
            <span className="b">SOC 2</span><span className="b">HIPAA</span><span className="b">PCI DSS</span>
          </div>
        </div>
      </section>

      {/* Direct answer */}
      <section className="answer-sec" aria-labelledby="what-codetokloud-does">
        <div className="wrap answer-grid">
          <div className="answer-copy rv">
            <span className="eyebrow">Direct answer</span>
            <h2 id="what-codetokloud-does">What does CodetoKloud do?</h2>
            <p>CodetoKloud is an AI automation, software development, and DevOps company based in Hyderabad, India, and an AWS Advanced Tier Services Partner. We build AI agents, LLM applications, AI workflow automation, custom software, and SaaS products, then deploy and operate them on secure cloud platforms.</p>
            <p>One accountable team owns the whole path from idea to production: product engineering, AI evaluation and guardrails, CI/CD, infrastructure, security, and monitoring. That is why our AI and software keep working after launch.</p>
          </div>
          <dl className="answer-facts rv d1" aria-label="CodetoKloud company facts">
            <div className="answer-fact"><dt>Core services</dt><dd>AI agents and automation, custom software and SaaS, DevOps and cloud</dd></div>
            <div className="answer-fact"><dt>AI models</dt><dd>OpenAI, Anthropic Claude, Amazon Bedrock, and open-weight models</dd></div>
            <div className="answer-fact"><dt>Primary cloud</dt><dd>Amazon Web Services, as an AWS Advanced Tier Partner</dd></div>
            <div className="answer-fact"><dt>Service area</dt><dd>US and international clients, delivered remotely from Hyderabad, India</dd></div>
          </dl>
        </div>
      </section>

      {/* Three practices */}
      <section className="sec" aria-labelledby="practices">
        <div className="wrap">
          <div className="sec-head split rv">
            <div>
              <span className="eyebrow">Three practices, one team</span>
              <h2 id="practices">AI, software, and the platform they run on.</h2>
            </div>
            <p>Most companies hire an AI shop, a dev agency, and a DevOps contractor, then lose months to handoffs. We do all three, so ideas reach production faster and stay there.</p>
          </div>
          <div className="pillars">
            {PILLARS.map((p, i) => (
              <article className={`pillar rv d${i}${p.featured ? " feat" : ""}`} key={p.key}>
                <div className="pl-top">
                  <span className="pl-ic"><DiagramIcon name={p.icon} /></span>
                  {p.featured ? <span className="pl-badge">Most requested</span> : <span className="pl-n">{p.num}</span>}
                </div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <ul>
                  {p.links.map((l) => (
                    <li key={l.href}><Link href={l.href}>{l.label} <span aria-hidden="true">→</span></Link></li>
                  ))}
                </ul>
                <Link className="pl-hub" href={p.hub.href}>{p.hub.label} <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AI use cases */}
      <section className="sec white" aria-labelledby="ai-use-cases" style={{ paddingTop: 92 }}>
        <div className="wrap">
          <div className="sec-head split rv">
            <div>
              <span className="eyebrow">What we automate</span>
              <h2 id="ai-use-cases">Start where the hours are.</h2>
            </div>
            <p>The best first AI projects are frequent, rules-heavy tasks with a measurable result. These are the workflows we build most often.</p>
          </div>
          <div className="uc-grid">
            {USE_CASES.map((u, i) => (
              <Link className={`uc rv d${i % 3}`} href={u.href} key={u.title}>
                <div className="uc-top">
                  <span className="uc-ic"><DiagramIcon name={u.icon} /></span>
                  <span className="uc-tag">{u.tag}</span>
                </div>
                <h3>{u.title}</h3>
                <p>{u.body}</p>
                <span className="uc-go">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tooling marquee */}
      <section className="mq-band" aria-label="Technologies we build with">
        <div className="wrap">
          <p className="mq-label">AI, software, and cloud tooling we build with every day</p>
          <div className="mq-wrap" aria-hidden="true"><div className="mq" id="mq1" /></div>
          <div className="mq-wrap" aria-hidden="true"><div className="mq rev" id="mq2" /></div>
        </div>
      </section>

      {/* AI delivery pipeline */}
      <section className="sec" id="pipeline" aria-labelledby="ai-delivery">
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">How AI reaches production</span><h2 id="ai-delivery">From idea to production AI, without the stall.</h2><p>We prove value on your real data first, then harden what works with evaluations, guardrails, and the same CI/CD discipline we apply to any critical system.</p></div>
          <div className="pipe" id="pipe">
            <div className="pipe-line"><span className="fill" id="pipefill" /></div>
            {PIPELINE.map((stage) => (
              <div className="stage" key={stage.title}>
                <div className="node"><DiagramIcon name={stage.icon} /></div>
                <h3>{stage.title}</h3>
                <p>{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us: versus */}
      <section className="sec white" aria-labelledby="why-us">
        <div className="wrap">
          <div className="sec-head split rv">
            <div>
              <span className="eyebrow">Why CodetoKloud</span>
              <h2 id="why-us">Most AI projects stall after the demo. Ours are built to run.</h2>
            </div>
            <p>A prototype proves an idea. Production needs engineering discipline, and that is where our DevOps and cloud background makes the difference.</p>
          </div>
          <div className="vs rv">
            <div className="vs-col them">
              <h3>Typical AI prototype <small>stalls</small></h3>
              <ul>
                {VERSUS.map(([label, them]) => (
                  <li key={label}><i aria-hidden="true">✕</i><span><b>{label}</b>{them}</span></li>
                ))}
              </ul>
            </div>
            <div className="vs-col us">
              <h3>CodetoKloud production AI <small>ships</small></h3>
              <ul>
                {VERSUS.map(([label, , us]) => (
                  <li key={label}><i aria-hidden="true">✓</i><span><b>{label}</b>{us}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="sec" style={{ padding: "64px 0 40px" }} aria-label="Selected client outcomes">
        <div className="wrap"><div className="stats">
          <div className="stat rv"><div className="n">~35<span>%</span></div><div className="l">Lower cloud cost</div><span className="source">Healthcare platform on Amazon EKS</span></div>
          <div className="stat rv d1"><div className="n">80<span>%</span></div><div className="l">Less manual effort</div><span className="source">GitOps delivery pipeline</span></div>
          <div className="stat rv d2"><div className="n">40<span>%</span></div><div className="l">Faster issue resolution</div><span className="source">Voice AI platform on Kubernetes</span></div>
          <div className="stat rv d3"><div className="n">4.9<span>/5</span></div><div className="l">Clutch rating</div><span className="source">9 verified reviews</span></div>
        </div></div>
      </section>

      {/* Services */}
      <section className="sec" id="services" style={{ paddingTop: 56 }} aria-labelledby="services-heading">
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">Services</span><h2 id="services-heading">AI, software, and DevOps services under one roof.</h2><p>Bring us a single workflow, a product to build, or a platform to fix. Every engagement is senior-led and built for production from the first commit.</p></div>
          <div className="cards" id="cards">
            {SERVICES.map((service, index) => (
              <Link className={`card rv d${index % 3}`} href={service.href} key={service.href}>
                <span className="ic"><DiagramIcon name={service.icon} /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="more">Explore service →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reference architecture */}
      <section className="sec arch-sec" aria-labelledby="ai-architecture">
        <div className="wrap arch-grid">
          <div className="rv">
            <span className="eyebrow">Reference architecture</span>
            <h2 id="ai-architecture" style={{ fontSize: "clamp(28px,4vw,44px)", margin: "16px 0 14px", letterSpacing: "-.02em", lineHeight: 1.08 }}>A production AI system, end to end.</h2>
            <p style={{ color: "var(--mist)" }}>AI is only as reliable as the system around it. We design retrieval, guardrails, evaluation, and the cloud platform together, so you can trust the output and audit every action.</p>
            <div className="region-list">
              <div className="region"><span className="d" /><b>Grounded</b> answers cite approved sources</div>
              <div className="region"><span className="d" /><b>Governed</b> permissions, PII controls, approvals</div>
              <div className="region"><span className="d" /><b>Measured</b> evals, traces, and cost per task</div>
              <div className="region"><span className="d" /><b>Owned</b> your cloud account and your code</div>
            </div>
          </div>
          <figure className="arch-card rv d1" aria-labelledby="reference-architecture-title">
            <figcaption className="arch-label" id="reference-architecture-title">Example production AI architecture</figcaption>
            <div className="arch-flow">
              <div className="arch-node"><strong>Users and systems</strong><span>web, Slack, email, API</span></div>
              <span className="arch-arrow" aria-hidden="true">›</span>
              <div className="arch-node"><strong>API and auth</strong><span>SSO, roles, rate limits</span></div>
              <span className="arch-arrow" aria-hidden="true">›</span>
              <div className="arch-node accent"><strong>Agent orchestrator</strong><span>plan, tools, memory</span></div>
              <span className="arch-arrow" aria-hidden="true">›</span>
              <div className="arch-node model"><strong>Models</strong><span>Bedrock, OpenAI, Claude</span></div>
            </div>
            <div className="arch-rails">
              <div className="arch-rail"><b>Knowledge:</b> vector search, document store, and permission-aware retrieval</div>
              <div className="arch-rail"><b>Guardrails:</b> PII redaction, policy checks, and human approval</div>
              <div className="arch-rail"><b>Quality:</b> evaluation suites in CI, tracing, and feedback loops</div>
              <div className="arch-rail"><b>Platform:</b> Terraform, Kubernetes or ECS, CI/CD, and cost budgets</div>
            </div>
            <p className="arch-note">Reference pattern only. The final design depends on your data, risk, and scale.</p>
          </figure>
        </div>
      </section>

      {/* Proof */}
      <section className="sec" id="proof" aria-labelledby="proof-heading">
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">Client work</span><h2 id="proof-heading">AI agents, software, and platforms we have shipped.</h2><p>Selected projects from client work. Clients stay anonymous unless they agreed to be named.</p></div>
          <div className="proof">
            <Link className="pcard rv" href="/ai-leasing-renewal-agent-case-study"><span className="tag">AI agent · Property management</span><h3>AI leasing renewal agent</h3><p>Flags leases entering the renewal window, drafts owner and tenant emails, and pushes approved pricing to AppFolio after staff sign off.</p><div className="metrics"><span className="metric">100-day renewal window</span><span className="metric">AppFolio sync</span></div></Link>
            <Link className="pcard rv d1" href="/ai-truss-drawing-extraction-case-study"><span className="tag">Document AI · Manufacturing</span><h3>AI drawing extraction</h3><p>Reads truss data from engineering and shop drawings, cross-checks the two, and sends anything uncertain to a person instead of guessing.</p><div className="metrics"><span className="metric">5 design programs</span><span className="metric">AWS Textract OCR</span></div></Link>
            <Link className="pcard rv d2" href="/case-studies#ai-invoice-intake-quickbooks"><span className="tag">Workflow automation · Finance</span><h3>AI invoice intake to QuickBooks</h3><p>Invoices arriving in Outlook are classified and extracted by AI, filed to Dropbox, and created as bills in QuickBooks.</p><div className="metrics"><span className="metric">10 to 15 hours saved per week</span></div></Link>
            <Link className="pcard rv" href="/ai-lead-conversion-agent-case-study"><span className="tag">AI agent · Sales</span><h3>AI lead conversion with human takeover</h3><p>Works new leads by SMS through GoHighLevel, follows up automatically, and hands any conversation to staff with one click.</p><div className="metrics"><span className="metric">Yelp and Google leads</span><span className="metric">One-click takeover</span></div></Link>
            <Link className="pcard rv d1" href="/multi-tenant-saas-pos-platform-case-study"><span className="tag">SaaS · Payments</span><h3>Multi-tenant SaaS with point of sale</h3><p>Booking, waitlists, kiosk check-in, point of sale with split tips, inventory, and Stripe payouts across tenants and locations.</p><div className="metrics"><span className="metric">Multi-location tenants</span><span className="metric">Stripe payouts</span></div></Link>
            <Link className="pcard rv d2" href="/goagalia-healthcare-workforce-management"><span className="tag">Cloud platform · Healthcare</span><h3>Healthcare platform on Amazon EKS</h3><p>Moved to a private, autoscaling Amazon EKS platform with GitOps, encrypted data services, monitoring, and disaster recovery.</p><div className="metrics"><span className="metric">−35% cost</span><span className="metric">850→320 ms</span><span className="metric">99.7% uptime</span></div></Link>
          </div>
          <Link className="see-all" href="/case-studies">View all case studies <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      {/* Testimonials */}
      {REVIEWS.length > 0 && (
        <section className="sec white" aria-labelledby="reviews-heading">
          <div className="wrap">
            <div className="sec-head split rv">
              <div>
                <span className="eyebrow">Client reviews</span>
                <h2 id="reviews-heading">Clients trust us with the work that matters.</h2>
              </div>
              <p>Rated 4.9 out of 5 from 9 verified reviews on Clutch. <a href="https://clutch.co/profile/codetokloud" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal)", fontWeight: 600 }}>Read them on Clutch →</a></p>
            </div>
            <div className="tst">
              {REVIEWS.map((r, i) => (
                <figure className={`tq rv d${i}`} key={r.name}>
                  <span className="st" aria-label="5 out of 5 stars">★★★★★</span>
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>
                    <span className="av" aria-hidden="true">{initials(r.name)}</span>
                    <span><b>{r.name}</b><span>{r.title}</span></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Compliance */}
      <section className="sec" id="compliance" style={{ paddingBottom: 40 }} aria-labelledby="compliance-heading">
        <div className="wrap rv"><div className="comply">
          <div className="t"><span className="eyebrow">Regulated industries</span><h3 id="compliance-heading">AI and software for teams that handle sensitive data.</h3><p>Healthcare, fintech, and SaaS teams trust us with regulated workloads. We build encryption, least privilege, audit logging, and evidence collection into AI systems and software from day one.</p></div>
          <div className="badges"><span className="badge">SOC 2</span><span className="badge">HIPAA</span><span className="badge">PCI DSS</span></div>
        </div></div>
      </section>

      {/* Engagement process */}
      <section className="sec" aria-labelledby="engagement-process">
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">How engagements start</span><h2 id="engagement-process">A clear path from first call to production.</h2><p>Every engagement starts small and earns the next step with evidence, not slideware.</p></div>
          <div className="process">
            <article className="process-step rv"><h3>Strategy call</h3><p>A focused 30-minute conversation about the workflow, product, or platform. Fit confirmed within one business day.</p></article>
            <article className="process-step rv d1"><h3>Assessment</h3><p>Prioritize use cases or scope by value, effort, data readiness, and risk, with a clear recommendation.</p></article>
            <article className="process-step rv d2"><h3>Proof of value</h3><p>Working software on your real data, measured against agreed criteria before a larger commitment.</p></article>
            <article className="process-step rv d3"><h3>Ship and operate</h3><p>Production rollout with CI/CD, monitoring, and documentation, then continuous improvement or a clean handoff.</p></article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec" aria-labelledby="homepage-faq" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">Frequently asked questions</span><h2 id="homepage-faq">What buyers ask before the first call.</h2><p>Direct answers about CodetoKloud, our services, and how an engagement starts.</p></div>
          <div className="faq-list">
            {homepageFaqItems.map((item) => (
              <details className="rv" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="cta" aria-labelledby="cta-heading">
        <div className="wrap"><div className="panel">
          <canvas id="ctagrid" aria-hidden="true" />
          <div className="in rv">
            <span className="eyebrow" style={{ display: "inline-flex" }}>Start with one workflow</span>
            <h2 id="cta-heading" style={{ marginTop: "16px" }}>Let&apos;s find your first AI win.</h2>
            <p>Tell us about the workflow, product, or platform on your mind. We will confirm fit within one business day, then use a focused 30-minute call to map the fastest safe path to production.</p>
            <Link className="btn btn-primary" href="/contact" style={{ padding: "16px 30px", fontSize: "16.5px" }}>Book an AI strategy call <span className="arw">→</span></Link>
          </div>
        </div></div>
      </section>
    </div>
  );
}
