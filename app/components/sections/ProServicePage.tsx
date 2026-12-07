import type { CSSProperties } from "react";
import Link from "next/link";
import {
  Activity,
  BookOpen,
  Bot,
  BrainCircuit,
  ClipboardCheck,
  Cloud,
  CodeXml,
  Cpu,
  Database,
  Eye,
  FileText,
  FlaskConical,
  GitBranch,
  Gauge,
  Globe,
  Handshake,
  Headset,
  Layers,
  LayoutDashboard,
  LineChart,
  Lock,
  Mail,
  MessagesSquare,
  Mic,
  Network,
  Plug,
  Puzzle,
  Receipt,
  Repeat,
  Rocket,
  Route,
  Scale,
  ScanText,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Timer,
  Users,
  Waypoints,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";
import JsonLd from "@/app/components/JsonLd";
import {
  coreServiceSchemas,
  faqPageSchema,
  type FaqItem,
} from "@/lib/structured-data";

/**
 * Premium, data-driven service page in the homepage design language.
 *
 * Server-rendered (no client JS) so every word is in the initial HTML for
 * search engines and AI answer engines. Styles are scoped under `.svc-rd`.
 * Motion is CSS-only and disabled under prefers-reduced-motion.
 */

const ICONS = {
  activity: Activity,
  book: BookOpen,
  bot: Bot,
  brain: BrainCircuit,
  check: ClipboardCheck,
  cloud: Cloud,
  code: CodeXml,
  cpu: Cpu,
  database: Database,
  eye: Eye,
  file: FileText,
  flask: FlaskConical,
  git: GitBranch,
  gauge: Gauge,
  globe: Globe,
  handshake: Handshake,
  headset: Headset,
  layers: Layers,
  dashboard: LayoutDashboard,
  chart: LineChart,
  lock: Lock,
  mail: Mail,
  chat: MessagesSquare,
  mic: Mic,
  network: Network,
  plug: Plug,
  puzzle: Puzzle,
  receipt: Receipt,
  repeat: Repeat,
  rocket: Rocket,
  route: Route,
  scale: Scale,
  scan: ScanText,
  search: Search,
  server: Server,
  shield: ShieldCheck,
  mobile: Smartphone,
  sparkles: Sparkles,
  timer: Timer,
  users: Users,
  waypoints: Waypoints,
  workflow: Workflow,
  wrench: Wrench,
  zap: Zap,
} as const;

export type ProIcon = keyof typeof ICONS;

export type ConsoleLineKind = "cmd" | "step" | "ok" | "warn" | "info";

export interface ProServiceData {
  /** Canonical route, e.g. "/ai-agent-development". Used for JSON-LD lookup. */
  path: string;
  hero: {
    eyebrow: string;
    /** The H1. Include the primary keyword naturally. */
    title: string;
    /** Optional exact substring of `title` rendered with the brand gradient. */
    highlight?: string;
    intro: string;
    primaryCta?: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
  };
  /**
   * Hero visual: an animated "run console" that shows the system at work.
   * Keep it illustrative (label it "example") and never present it as a
   * client result.
   */
  console: {
    title: string;
    lines: { kind: ConsoleLineKind; text: string; meta?: string }[];
    footerLeft: string;
    footerRight: string;
  };
  /** Direct, citable answer block for search and AI answer engines. */
  answer: {
    question: string;
    answer: string;
    detail?: string;
    facts: { label: string; value: string }[];
  };
  capabilities: {
    eyebrow?: string;
    heading: string;
    intro: string;
    items: {
      icon: ProIcon;
      title: string;
      body: string;
      points?: string[];
      /** Optional internal link to a deeper service page. */
      href?: string;
    }[];
  };
  useCases?: {
    eyebrow?: string;
    heading: string;
    intro: string;
    items: { icon: ProIcon; tag: string; title: string; body: string }[];
  };
  process: {
    eyebrow?: string;
    heading: string;
    intro: string;
    steps: { title: string; body: string; output?: string }[];
  };
  comparison?: {
    eyebrow?: string;
    heading: string;
    intro: string;
    /** [left column label (the common approach), right column label (CodetoKloud)] */
    columns: [string, string];
    rows: { label: string; them: string; us: string }[];
  };
  stack: {
    eyebrow?: string;
    heading: string;
    intro: string;
    groups: { label: string; items: string[] }[];
  };
  bestFit?: {
    heading: string;
    intro?: string;
    items: string[];
  };
  proof?: {
    eyebrow?: string;
    heading: string;
    intro: string;
    items: {
      href: string;
      tag: string;
      title: string;
      body: string;
      metrics?: string[];
      /** Link label. Defaults to "Read the case study". */
      cta?: string;
    }[];
  };
  testimonial?: { quote: string; name: string; title: string };
  faq: { heading: string; intro?: string; items: FaqItem[] };
  related?: {
    heading: string;
    links: { label: string; href: string; description?: string }[];
  };
  cta: { heading: string; body: string; label: string; href?: string };
}

export const SVC_CSS = `
.svc-rd{
  --bg:#f4f7fb; --bg-2:#e8eff7; --surface:#ffffff;
  --ink:#16212e; --ink-2:#2b3a4d; --mist:#5a6b81; --dim:#93a3b8;
  --line:rgba(22,45,80,.09); --line-2:rgba(22,45,80,.16);
  --blue:#0972d3; --blue-2:#2b8fe8; --deep:#0b5cad; --orange:#ff9900; --violet:#6d5dfc;
  --grad:linear-gradient(105deg,#0972d3 0%,#2b8fe8 48%,#7b6cff 100%);
  --r:18px; --r-lg:26px; --maxw:1200px;
  --fd:var(--font-sora),"Sora",system-ui,sans-serif;
  --fb:var(--font-inter),"Inter",system-ui,sans-serif;
  --fm:var(--font-jbmono),"JetBrains Mono",ui-monospace,Menlo,monospace;
  position:relative;background:var(--bg);color:var(--ink);font-family:var(--fb);font-size:17px;line-height:1.6;overflow-x:hidden;-webkit-font-smoothing:antialiased;
}
.svc-rd *{box-sizing:border-box;}
.svc-rd a{color:inherit;text-decoration:none;}
.svc-rd :focus-visible{outline:2px solid var(--blue);outline-offset:3px;border-radius:8px;}
.svc-rd h1,.svc-rd h2,.svc-rd h3{font-family:var(--fd);font-weight:700;text-wrap:balance;margin:0;color:var(--ink);}
.svc-rd p{margin:0;}
.svc-rd ul{margin:0;padding:0;list-style:none;}
.svc-rd .wrap{width:100%;max-width:var(--maxw);margin-inline:auto;padding-inline:24px;}
.svc-rd .eyebrow{font-family:var(--fm);font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--blue);display:inline-flex;align-items:center;gap:9px;font-weight:500;}
.svc-rd .eyebrow::before{content:"//";color:var(--dim);}
.svc-rd .grad{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;}
.svc-rd .btn{font-family:var(--fd);font-weight:600;font-size:15.5px;display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border-radius:999px;border:1px solid transparent;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .3s,border-color .2s,color .2s;}
.svc-rd .btn-primary{background:var(--orange);color:#16212e;box-shadow:0 14px 34px -12px rgba(255,153,0,.6);}
.svc-rd .btn-primary:hover{transform:translateY(-2px);box-shadow:0 22px 48px -14px rgba(255,153,0,.85);}
.svc-rd .btn-ghost{background:var(--surface);color:var(--ink);border-color:var(--line-2);}
.svc-rd .btn-ghost:hover{border-color:var(--blue);color:var(--blue);transform:translateY(-2px);}
.svc-rd .btn .arw{transition:transform .25s;} .svc-rd .btn:hover .arw{transform:translateX(4px);}

/* hero */
.svc-rd .hero{position:relative;padding:64px 0 76px;overflow:hidden;}
.svc-rd .hero::before{content:"";position:absolute;inset:0;background:
  radial-gradient(48% 60% at 12% 10%,rgba(43,143,232,.20),transparent 70%),
  radial-gradient(40% 55% at 88% 30%,rgba(123,108,255,.16),transparent 70%),
  radial-gradient(36% 40% at 60% 100%,rgba(255,153,0,.10),transparent 70%);pointer-events:none;}
.svc-rd .hero::after{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(18,28,55,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(18,28,55,.035) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(90% 80% at 50% 0%,#000 40%,transparent 85%);mask-image:radial-gradient(90% 80% at 50% 0%,#000 40%,transparent 85%);pointer-events:none;}
.svc-rd .hero-in{position:relative;z-index:1;display:grid;grid-template-columns:1.06fr .94fr;gap:52px;align-items:center;}
@media(max-width:1000px){.svc-rd .hero-in{grid-template-columns:1fr;gap:40px;}}
.svc-rd .hero h1{font-size:clamp(36px,5vw,58px);font-weight:800;letter-spacing:-.035em;line-height:1.05;margin:20px 0 20px;}
.svc-rd .hero .sub{color:var(--mist);font-size:clamp(16px,1.9vw,19px);max-width:52ch;}
.svc-rd .cta-row{display:flex;flex-wrap:wrap;gap:14px;margin-top:32px;}
.svc-rd .trust{margin-top:24px;display:flex;align-items:center;gap:10px 14px;font-size:13px;color:var(--mist);font-family:var(--fm);flex-wrap:wrap;}
.svc-rd .trust .stars{color:var(--orange);letter-spacing:2px;}
.svc-rd .trust .sep{color:var(--dim);}
.svc-rd .fade-up{animation:svcUp .8s cubic-bezier(.2,.7,.2,1) both;}
.svc-rd .fade-up.d1{animation-delay:.08s;}.svc-rd .fade-up.d2{animation-delay:.16s;}.svc-rd .fade-up.d3{animation-delay:.24s;}
@keyframes svcUp{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:none;}}

/* console */
.svc-rd .con{position:relative;border-radius:18px;background:linear-gradient(180deg,#0d1526,#0a1120);border:1px solid rgba(18,28,55,.2);box-shadow:0 50px 100px -46px rgba(30,40,90,.6),0 0 0 1px rgba(9,114,211,.08);overflow:hidden;font-family:var(--fm);}
.svc-rd .con::before{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;background:linear-gradient(140deg,rgba(43,143,232,.7),transparent 45%,rgba(123,108,255,.6));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;}
.svc-rd .con-bar{display:flex;align-items:center;gap:8px;padding:13px 16px;border-bottom:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.02);}
.svc-rd .tl{width:11px;height:11px;border-radius:50%;} .svc-rd .tl.r{background:#ff5f57;}.svc-rd .tl.y{background:#febc2e;}.svc-rd .tl.g{background:#28c840;}
.svc-rd .con-title{margin-left:8px;font-size:12px;color:#6b7690;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.svc-rd .con-body{padding:18px 18px 20px;font-size:13px;line-height:1.75;min-height:300px;color:#c9d3e6;}
.svc-rd .con-body .ln{display:flex;gap:10px;justify-content:space-between;align-items:baseline;opacity:0;animation:svcLn .45s ease-out both;animation-delay:calc(var(--i) * .42s + .5s);}
.svc-rd .con-body .ln .tx{min-width:0;overflow-wrap:anywhere;}
.svc-rd .con-body .ln .mt{color:#6b7690;font-size:11.5px;white-space:nowrap;flex:none;}
.svc-rd .k-cmd{color:#eaf0fb;} .svc-rd .k-cmd .pr{color:#4ea3f0;margin-right:6px;}
.svc-rd .k-step{color:#8fb4e0;} .svc-rd .k-ok{color:#34d399;} .svc-rd .k-warn{color:#ffb547;} .svc-rd .k-info{color:#6b7690;}
@keyframes svcLn{from{opacity:0;transform:translateX(-6px);}to{opacity:1;transform:none;}}
@media(max-width:520px){.svc-rd .con-body{font-size:11.5px;padding:14px;min-height:0;}.svc-rd .con-body .ln .mt{display:none;}}
.svc-rd .con-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 16px;border-top:1px solid rgba(255,255,255,.06);font-size:11.5px;color:#6b7690;letter-spacing:.04em;}
.svc-rd .con-foot .live{display:inline-flex;align-items:center;gap:7px;color:#ff9900;white-space:nowrap;}
.svc-rd .con-foot .pip{width:7px;height:7px;border-radius:50%;background:#ff9900;animation:svcPulse 2s infinite;}
@keyframes svcPulse{0%{box-shadow:0 0 0 0 rgba(255,153,0,.5);}70%{box-shadow:0 0 0 8px rgba(255,153,0,0);}100%{box-shadow:0 0 0 0 rgba(255,153,0,0);}}

/* sections */
.svc-rd .sec{padding:96px 0;position:relative;}
.svc-rd .sec.white{background:var(--surface);}
.svc-rd .sec.tight{padding:64px 0;}
.svc-rd .sec-head{max-width:720px;margin-bottom:48px;}
.svc-rd .sec-head.center{margin-inline:auto;text-align:center;}
.svc-rd .sec-head h2{font-size:clamp(28px,4vw,44px);letter-spacing:-.025em;line-height:1.1;margin:16px 0 14px;}
.svc-rd .sec-head p{color:var(--mist);font-size:17px;}

/* answer */
.svc-rd .answer{display:grid;grid-template-columns:1.25fr .75fr;gap:44px;align-items:start;}
@media(max-width:860px){.svc-rd .answer{grid-template-columns:1fr;}}
.svc-rd .answer h2{font-size:clamp(27px,3.6vw,40px);letter-spacing:-.025em;line-height:1.12;margin:14px 0 18px;}
.svc-rd .answer .lead{font-size:18.5px;color:var(--ink-2);max-width:68ch;}
.svc-rd .answer .more{margin-top:14px;color:var(--mist);font-size:16px;max-width:68ch;}
.svc-rd .facts{display:grid;gap:10px;}
.svc-rd .fact{padding:16px 18px;border:1px solid var(--line);border-radius:14px;background:var(--bg);}
.svc-rd .fact dt{display:block;font-family:var(--fm);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--blue);font-weight:500;margin-bottom:4px;}
.svc-rd .fact dd{display:block;margin:0;color:var(--ink-2);font-size:15px;}

/* capability cards */
.svc-rd .caps{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
@media(max-width:980px){.svc-rd .caps{grid-template-columns:repeat(2,1fr);}}
@media(max-width:620px){.svc-rd .caps{grid-template-columns:1fr;}}
.svc-rd .cap{position:relative;border-radius:var(--r);padding:28px 26px;background:var(--surface);border:1px solid var(--line);box-shadow:0 20px 50px -38px rgba(20,30,70,.4);transition:transform .3s,box-shadow .3s,border-color .3s;overflow:hidden;}
.svc-rd .cap::after{content:"";position:absolute;left:0;top:0;height:3px;width:100%;background:var(--grad);transform:scaleX(0);transform-origin:left;transition:transform .45s cubic-bezier(.2,.8,.2,1);}
.svc-rd .cap:hover{transform:translateY(-5px);box-shadow:0 36px 64px -36px rgba(9,114,211,.42);border-color:rgba(9,114,211,.25);}
.svc-rd .cap:hover::after{transform:scaleX(1);}
.svc-rd .ic{width:48px;height:48px;border-radius:13px;display:grid;place-items:center;margin-bottom:20px;background:linear-gradient(140deg,rgba(43,143,232,.14),rgba(123,108,255,.14));border:1px solid rgba(9,114,211,.18);color:var(--blue);}
.svc-rd .ic svg{width:23px;height:23px;}
.svc-rd .cap h3{font-size:19.5px;margin-bottom:9px;line-height:1.25;}
.svc-rd .cap p{color:var(--mist);font-size:15px;}
.svc-rd .cap ul{margin-top:16px;display:grid;gap:8px;}
.svc-rd .cap .lnk{display:inline-flex;gap:6px;margin-top:18px;font-family:var(--fm);font-size:13px;color:var(--blue);}
.svc-rd .cap .lnk:hover{text-decoration:underline;text-underline-offset:3px;}
.svc-rd .cap li{display:flex;gap:9px;font-size:14px;color:var(--ink-2);line-height:1.45;}
.svc-rd .cap li::before{content:"";flex:none;width:16px;height:16px;margin-top:2px;border-radius:50%;background:rgba(9,114,211,.1) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8.2l2.2 2.2 4.8-4.8' fill='none' stroke='%230972d3' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/16px no-repeat;}

/* use cases */
.svc-rd .uses{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
@media(max-width:980px){.svc-rd .uses{grid-template-columns:repeat(2,1fr);}}
@media(max-width:600px){.svc-rd .uses{grid-template-columns:1fr;}}
.svc-rd .use{padding:24px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(155deg,#fff,var(--bg));transition:border-color .3s,transform .3s;}
.svc-rd .use:hover{border-color:rgba(9,114,211,.3);transform:translateY(-3px);}
.svc-rd .use .top{display:flex;align-items:center;justify-content:space-between;gap:12px;}
.svc-rd .use .mini{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;background:#0d1526;color:#7fbdf0;}
.svc-rd .use .mini svg{width:19px;height:19px;}
.svc-rd .use .tag{font-family:var(--fm);font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--deep);background:rgba(9,114,211,.08);border-radius:999px;padding:4px 10px;}
.svc-rd .use h3{font-size:17.5px;margin:18px 0 8px;line-height:1.25;}
.svc-rd .use p{color:var(--mist);font-size:14.5px;line-height:1.55;}

/* process */
.svc-rd .steps{position:relative;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:18px;}
@media(max-width:920px){.svc-rd .steps{grid-template-columns:1fr 1fr;}}
@media(max-width:560px){.svc-rd .steps{grid-template-columns:1fr;}}
.svc-rd .steps::before{content:"";position:absolute;top:27px;left:28px;right:28px;height:2px;background:linear-gradient(90deg,rgba(9,114,211,.5),rgba(123,108,255,.4));z-index:0;}
@media(max-width:920px){.svc-rd .steps::before{display:none;}}
.svc-rd .step{position:relative;z-index:1;}
.svc-rd .step .num{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:var(--grad);color:#fff;font-family:var(--fm);font-weight:700;font-size:15px;box-shadow:0 16px 30px -14px rgba(9,114,211,.7);margin-bottom:18px;}
.svc-rd .step h3{font-size:18px;margin-bottom:8px;line-height:1.25;}
.svc-rd .step p{font-size:14.5px;color:var(--mist);}
.svc-rd .step .out{margin-top:12px;display:inline-block;font-family:var(--fm);font-size:11.5px;color:var(--deep);background:rgba(9,114,211,.08);border:1px solid rgba(9,114,211,.16);border-radius:8px;padding:5px 9px;line-height:1.4;}

/* comparison */
.svc-rd .cmp{border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;background:var(--surface);box-shadow:0 26px 60px -42px rgba(20,30,70,.35);}
.svc-rd .cmp-row{display:grid;grid-template-columns:.8fr 1fr 1fr;border-top:1px solid var(--line);}
.svc-rd .cmp-row:first-child{border-top:0;}
.svc-rd .cmp-row>div{padding:17px 22px;font-size:15px;}
.svc-rd .cmp-row .lb{font-family:var(--fd);font-weight:600;color:var(--ink);}
.svc-rd .cmp-row .th{color:var(--mist);}
.svc-rd .cmp-row .us{color:var(--ink-2);background:rgba(9,114,211,.045);border-left:1px solid rgba(9,114,211,.14);}
.svc-rd .cmp-row.head>div{font-family:var(--fm);font-size:12px;letter-spacing:.1em;text-transform:uppercase;padding-block:15px;background:var(--bg);}
.svc-rd .cmp-row.head .us{color:#fff;background:linear-gradient(105deg,#0972d3,#2b8fe8);border-left:0;}
@media(max-width:720px){
  .svc-rd .cmp-row{grid-template-columns:1fr;}
  .svc-rd .cmp-row.head{display:none;}
  .svc-rd .cmp-row>div{padding:10px 18px;}
  .svc-rd .cmp-row .lb{padding-top:18px;}
  .svc-rd .cmp-row .th::before{content:attr(data-h) ": ";font-family:var(--fm);font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--dim);}
  .svc-rd .cmp-row .us{border-left:0;padding-bottom:18px;}
  .svc-rd .cmp-row .us::before{content:attr(data-h) ": ";font-family:var(--fm);font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--blue);}
}

/* stack */
.svc-rd .stack{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;}
.svc-rd .sgroup{padding:22px;border:1px solid var(--line);border-radius:16px;background:var(--surface);}
.svc-rd .sgroup h3{font-family:var(--fm);font-size:12px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--blue);margin-bottom:14px;}
.svc-rd .chips{display:flex;flex-wrap:wrap;gap:8px;}
.svc-rd .chip{display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border-radius:10px;background:var(--bg);border:1px solid var(--line);font-family:var(--fm);font-size:13px;color:var(--ink-2);}
.svc-rd .chip::before{content:"";width:7px;height:7px;border-radius:2px;background:var(--grad);}

/* best fit */
.svc-rd .fit{border-radius:var(--r-lg);padding:44px;background:linear-gradient(130deg,#0d1526 0%,#13233d 60%,#1a2f55 100%);color:#dce7f8;display:grid;grid-template-columns:.85fr 1.15fr;gap:40px;box-shadow:0 40px 90px -50px rgba(10,30,70,.7);position:relative;overflow:hidden;}
.svc-rd .fit::after{content:"";position:absolute;right:-120px;top:-120px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(123,108,255,.28),transparent 70%);}
@media(max-width:860px){.svc-rd .fit{grid-template-columns:1fr;padding:32px 26px;}}
.svc-rd .fit h2{color:#fff;font-size:clamp(26px,3.4vw,36px);letter-spacing:-.02em;line-height:1.15;}
.svc-rd .fit p{color:#9fb1c9;margin-top:14px;}
.svc-rd .fit ul{display:grid;gap:12px;position:relative;z-index:1;}
.svc-rd .fit li{display:flex;gap:12px;font-size:15.5px;line-height:1.5;padding:14px 16px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(127,189,240,.14);}
.svc-rd .fit li::before{content:"→";color:#ff9900;font-family:var(--fm);flex:none;}

/* proof */
.svc-rd .proof{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px;}
.svc-rd .pcard{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:var(--r);padding:26px;background:var(--surface);box-shadow:0 20px 50px -38px rgba(20,30,70,.4);transition:transform .3s,box-shadow .3s;}
.svc-rd .pcard:hover{transform:translateY(-5px);box-shadow:0 34px 60px -34px rgba(9,114,211,.4);}
.svc-rd .pcard .tag{font-family:var(--fm);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--deep);}
.svc-rd .pcard h3{font-size:19px;margin:12px 0 10px;line-height:1.25;}
.svc-rd .pcard p{color:var(--mist);font-size:14.5px;margin-bottom:18px;flex:1;}
.svc-rd .metrics{display:flex;flex-wrap:wrap;gap:8px;}
.svc-rd .metric{font-family:var(--fm);font-size:12.5px;color:var(--blue);background:rgba(43,143,232,.09);border:1px solid rgba(43,143,232,.24);border-radius:999px;padding:5px 11px;}
.svc-rd .pcard .go{margin-top:16px;font-family:var(--fm);font-size:13px;color:var(--blue);}
.svc-rd .quote{margin-top:22px;border-radius:var(--r-lg);padding:34px 36px;background:var(--surface);border:1px solid var(--line);position:relative;overflow:hidden;}
.svc-rd .quote::before{content:"\\201C";position:absolute;top:-28px;left:22px;font-family:var(--fd);font-size:140px;line-height:1;color:rgba(9,114,211,.1);}
.svc-rd .quote blockquote{margin:0;position:relative;font-family:var(--fd);font-size:clamp(18px,2.2vw,22px);line-height:1.5;color:var(--ink);font-weight:600;letter-spacing:-.01em;}
.svc-rd .quote figcaption{margin-top:16px;font-size:14px;color:var(--mist);}
.svc-rd .quote figcaption b{color:var(--ink);}
.svc-rd .quote .stars{color:var(--orange);letter-spacing:2px;margin-right:8px;}

/* faq */
.svc-rd .faq{display:grid;gap:12px;max-width:900px;}
.svc-rd .faq details{border:1px solid var(--line);border-radius:15px;background:var(--surface);padding:0 22px;transition:border-color .2s;}
.svc-rd .faq details[open]{border-color:rgba(9,114,211,.28);}
.svc-rd .faq summary{cursor:pointer;list-style:none;font-family:var(--fd);font-weight:600;font-size:17px;padding:20px 36px 20px 0;position:relative;}
.svc-rd .faq summary::-webkit-details-marker{display:none;}
.svc-rd .faq summary::after{content:"+";position:absolute;right:2px;top:16px;font-family:var(--fm);font-size:22px;color:var(--blue);}
.svc-rd .faq details[open] summary::after{content:"\\2212";}
.svc-rd .faq details p{color:var(--mist);font-size:15.5px;padding:0 36px 22px 0;max-width:80ch;}

/* related */
.svc-rd .rel{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;}
.svc-rd .rel a{display:block;padding:18px 20px;border:1px solid var(--line);border-radius:14px;background:var(--surface);transition:border-color .2s,transform .2s;}
.svc-rd .rel a:hover{border-color:var(--blue);transform:translateY(-2px);}
.svc-rd .rel b{display:flex;justify-content:space-between;gap:12px;font-family:var(--fd);font-size:15.5px;color:var(--ink);}
.svc-rd .rel b span{color:var(--blue);}
.svc-rd .rel small{display:block;margin-top:4px;color:var(--mist);font-size:13.5px;line-height:1.45;}

/* cta */
.svc-rd .cta{padding:40px 0 110px;}
.svc-rd .cta .panel{position:relative;border-radius:32px;overflow:hidden;text-align:center;padding:84px 32px;background:linear-gradient(125deg,#16212e 0%,#0d5cad 55%,#5a5cf0 100%);box-shadow:0 50px 120px -50px rgba(13,92,173,.6);}
.svc-rd .cta .panel::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(70% 80% at 50% 50%,#000,transparent);mask-image:radial-gradient(70% 80% at 50% 50%,#000,transparent);}
.svc-rd .cta .in{position:relative;max-width:720px;margin-inline:auto;}
.svc-rd .cta .eyebrow{color:rgba(255,255,255,.85);} .svc-rd .cta .eyebrow::before{color:rgba(255,255,255,.5);}
.svc-rd .cta h2{color:#fff;font-size:clamp(30px,4.8vw,52px);font-weight:800;letter-spacing:-.03em;line-height:1.08;margin-top:16px;}
.svc-rd .cta p{color:rgba(255,255,255,.88);font-size:18px;margin:20px 0 34px;}

@media(prefers-reduced-motion:reduce){
  .svc-rd .fade-up,.svc-rd .con-body .ln{animation:none!important;opacity:1!important;transform:none!important;}
  .svc-rd .con-foot .pip{animation:none!important;}
}
`;

export function Icon({ name }: { name: ProIcon }) {
  const Cmp = ICONS[name] ?? Sparkles;
  return <Cmp aria-hidden="true" strokeWidth={1.7} />;
}

function Title({ title, highlight }: { title: string; highlight?: string }) {
  if (!highlight || !title.includes(highlight)) return <>{title}</>;
  const [before, ...rest] = title.split(highlight);
  return (
    <>
      {before}
      <span className="grad">{highlight}</span>
      {rest.join(highlight)}
    </>
  );
}

const PREFIX: Record<ConsoleLineKind, string> = {
  cmd: "›",
  step: "→",
  ok: "✓",
  warn: "!",
  info: "·",
};

export default function ProServicePage({ data }: { data: ProServiceData }) {
  const {
    hero,
    console: con,
    answer,
    capabilities,
    useCases,
    process,
    comparison,
    stack,
    bestFit,
    proof,
    testimonial,
    faq,
    related,
    cta,
  } = data;

  const serviceSchema = coreServiceSchemas[data.path];
  const schemas = [
    ...(serviceSchema ? [serviceSchema] : []),
    faqPageSchema(faq.items),
  ];

  const primary = hero.primaryCta ?? {
    label: "Book a strategy call",
    href: "/contact",
  };

  return (
    <div className="svc-rd">
      <style dangerouslySetInnerHTML={{ __html: SVC_CSS }} />
      <JsonLd data={schemas} />

      {/* Hero */}
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <span className="eyebrow fade-up">{hero.eyebrow}</span>
            <h1 className="fade-up d1">
              <Title title={hero.title} highlight={hero.highlight} />
            </h1>
            <p className="sub fade-up d2">{hero.intro}</p>
            <div className="cta-row fade-up d3">
              <Link className="btn btn-primary" href={primary.href}>
                {primary.label} <span className="arw">→</span>
              </Link>
              {hero.secondaryCta && (
                <Link className="btn btn-ghost" href={hero.secondaryCta.href}>
                  {hero.secondaryCta.label}
                </Link>
              )}
            </div>
            <div className="trust fade-up d3">
              <span className="stars" aria-hidden="true">★★★★★</span>
              <span>4.9/5 on Clutch</span>
              <span className="sep">·</span>
              <span>AWS Advanced Tier Partner</span>
              <span className="sep">·</span>
              <span>Senior engineering team</span>
            </div>
          </div>

          <figure className="con fade-up d2" aria-label={`Example: ${con.title}`}>
            <div className="con-bar">
              <span className="tl r" />
              <span className="tl y" />
              <span className="tl g" />
              <span className="con-title">{con.title}</span>
            </div>
            <div className="con-body">
              {con.lines.map((line, i) => (
                <div
                  className={`ln k-${line.kind}`}
                  key={`${line.text}-${i}`}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="tx">
                    <span className="pr" aria-hidden="true">
                      {PREFIX[line.kind]}{" "}
                    </span>
                    {line.text}
                  </span>
                  {line.meta && <span className="mt">{line.meta}</span>}
                </div>
              ))}
            </div>
            <figcaption className="con-foot">
              <span>{con.footerLeft}</span>
              <span className="live">
                <span className="pip" />
                {con.footerRight}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Direct answer */}
      <section className="sec white tight" aria-labelledby="svc-answer">
        <div className="wrap answer">
          <div>
            <span className="eyebrow">Direct answer</span>
            <h2 id="svc-answer">{answer.question}</h2>
            <p className="lead">{answer.answer}</p>
            {answer.detail && <p className="more">{answer.detail}</p>}
          </div>
          <dl className="facts">
            {answer.facts.map((f) => (
              <div className="fact" key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Capabilities */}
      <section className="sec" aria-labelledby="svc-caps">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{capabilities.eyebrow ?? "What we build"}</span>
            <h2 id="svc-caps">{capabilities.heading}</h2>
            <p>{capabilities.intro}</p>
          </div>
          <div className="caps">
            {capabilities.items.map((item) => (
              <article className="cap" key={item.title}>
                <span className="ic">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.points && item.points.length > 0 && (
                  <ul>
                    {item.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                {item.href && (
                  <Link className="lnk" href={item.href}>
                    Learn more <span aria-hidden="true">→</span>
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      {useCases && (
        <section className="sec white" aria-labelledby="svc-uses">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">{useCases.eyebrow ?? "Use cases"}</span>
              <h2 id="svc-uses">{useCases.heading}</h2>
              <p>{useCases.intro}</p>
            </div>
            <div className="uses">
              {useCases.items.map((u) => (
                <article className="use" key={u.title}>
                  <div className="top">
                    <span className="mini">
                      <Icon name={u.icon} />
                    </span>
                    <span className="tag">{u.tag}</span>
                  </div>
                  <h3>{u.title}</h3>
                  <p>{u.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="sec" aria-labelledby="svc-process">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{process.eyebrow ?? "How we deliver"}</span>
            <h2 id="svc-process">{process.heading}</h2>
            <p>{process.intro}</p>
          </div>
          <ol
            className="steps"
            style={{ "--n": Math.min(process.steps.length, 5) } as CSSProperties}
          >
            {process.steps.map((s, i) => (
              <li className="step" key={s.title}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                {s.output && <span className="out">Output: {s.output}</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Comparison */}
      {comparison && (
        <section className="sec white" aria-labelledby="svc-compare">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">{comparison.eyebrow ?? "Why CodetoKloud"}</span>
              <h2 id="svc-compare">{comparison.heading}</h2>
              <p>{comparison.intro}</p>
            </div>
            <div className="cmp" role="table" aria-label={comparison.heading}>
              <div className="cmp-row head" role="row">
                <div role="columnheader">Area</div>
                <div className="th" role="columnheader">
                  {comparison.columns[0]}
                </div>
                <div className="us" role="columnheader">
                  {comparison.columns[1]}
                </div>
              </div>
              {comparison.rows.map((r) => (
                <div className="cmp-row" role="row" key={r.label}>
                  <div className="lb" role="rowheader">
                    {r.label}
                  </div>
                  <div className="th" role="cell" data-h={comparison.columns[0]}>
                    {r.them}
                  </div>
                  <div className="us" role="cell" data-h={comparison.columns[1]}>
                    {r.us}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Stack */}
      <section className="sec" aria-labelledby="svc-stack">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{stack.eyebrow ?? "Technology"}</span>
            <h2 id="svc-stack">{stack.heading}</h2>
            <p>{stack.intro}</p>
          </div>
          <div className="stack">
            {stack.groups.map((g) => (
              <div className="sgroup" key={g.label}>
                <h3>{g.label}</h3>
                <div className="chips">
                  {g.items.map((it) => (
                    <span className="chip" key={it}>
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best fit */}
      {bestFit && (
        <section className="sec tight" aria-labelledby="svc-fit" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="fit">
              <div style={{ position: "relative", zIndex: 1 }}>
                <span className="eyebrow" style={{ color: "#7fbdf0" }}>
                  Good fit
                </span>
                <h2 id="svc-fit" style={{ marginTop: 14 }}>
                  {bestFit.heading}
                </h2>
                {bestFit.intro && <p>{bestFit.intro}</p>}
              </div>
              <ul>
                {bestFit.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Proof */}
      {(proof || testimonial) && (
        <section className="sec white" aria-labelledby="svc-proof">
          <div className="wrap">
            {proof && (
              <>
                <div className="sec-head">
                  <span className="eyebrow">{proof.eyebrow ?? "Proof"}</span>
                  <h2 id="svc-proof">{proof.heading}</h2>
                  <p>{proof.intro}</p>
                </div>
                <div className="proof">
                  {proof.items.map((p) => (
                    // Two cards may point at one case study, so key by title too.
                    <Link className="pcard" href={p.href} key={`${p.href}|${p.title}`}>
                      <span className="tag">{p.tag}</span>
                      <h3>{p.title}</h3>
                      <p>{p.body}</p>
                      {p.metrics && (
                        <div className="metrics">
                          {p.metrics.map((m) => (
                            <span className="metric" key={m}>
                              {m}
                            </span>
                          ))}
                        </div>
                      )}
                      <span className="go">{p.cta ?? "Read the case study"} →</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
            {testimonial && (
              <figure className="quote">
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <span className="stars" aria-hidden="true">★★★★★</span>
                  <b>{testimonial.name}</b>, {testimonial.title} · Verified review on Clutch
                </figcaption>
              </figure>
            )}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="sec" aria-labelledby="svc-faq">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">FAQ</span>
            <h2 id="svc-faq">{faq.heading}</h2>
            {faq.intro && <p>{faq.intro}</p>}
          </div>
          <div className="faq">
            {faq.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {related && related.links.length > 0 && (
        <section className="sec tight white" aria-labelledby="svc-related">
          <div className="wrap">
            <div className="sec-head" style={{ marginBottom: 28 }}>
              <span className="eyebrow">Keep exploring</span>
              <h2 id="svc-related" style={{ fontSize: "clamp(24px,3vw,32px)" }}>
                {related.heading}
              </h2>
            </div>
            <div className="rel">
              {related.links.map((l) => (
                <Link href={l.href} key={l.href}>
                  <b>
                    {l.label} <span aria-hidden="true">→</span>
                  </b>
                  {l.description && <small>{l.description}</small>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta" aria-labelledby="svc-cta">
        <div className="wrap">
          <div className="panel">
            <div className="in">
              <span className="eyebrow">Next step</span>
              <h2 id="svc-cta">{cta.heading}</h2>
              <p>{cta.body}</p>
              <Link className="btn btn-primary" href={cta.href ?? "/contact"} style={{ padding: "16px 30px", fontSize: 16.5 }}>
                {cta.label} <span className="arw">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
