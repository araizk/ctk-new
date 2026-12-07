import type { CSSProperties } from "react";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import { caseStudySchema } from "@/lib/structured-data";
import { ogCardImageUrl } from "@/lib/og-cards";
import { Icon, SVC_CSS, type ProIcon } from "./ProServicePage";

/**
 * Premium case study page in the same design language as ProServicePage.
 *
 * Server-rendered and data-driven. The hero figure is an HTML system-flow
 * diagram (no image needed), so every label is crawlable text.
 *
 * Content rules: describe only what was built and what the project owner
 * stated. Keep clients anonymous unless they approved being named. Label
 * proofs of concept and demos as such via `status`.
 */

export interface ProCaseStudyData {
  /** Canonical route, e.g. "/ai-leasing-renewal-agent-case-study". */
  path: string;
  /** Article schema headline. */
  title: string;
  /** Article schema description (mirror the page-metadata description). */
  metaDescription: string;
  /** ISO publish date for the Article schema, e.g. "2026-11-30". */
  published?: string;
  /** ISO last-updated date; defaults to `published`. */
  updated?: string;
  hero: {
    /** e.g. "Case study · Property management" */
    eyebrow: string;
    /** The H1. */
    title: string;
    /** Substring of the title rendered with the gradient. */
    highlight?: string;
    intro: string;
    /** Honest status label, e.g. "Client project", "Proof of concept". */
    status: string;
  };
  /** Hero system-flow figure. 4 to 7 steps read best. */
  flow: {
    title: string;
    steps: {
      icon: ProIcon;
      title: string;
      /** Short line under the title in the hero figure. */
      meta: string;
      /** Longer explanation for the "How it works" section. */
      body: string;
      /** Marks a step where a person reviews, approves, or acts. */
      human?: boolean;
      /** Label for a human step. Defaults to "Human check". */
      humanLabel?: string;
    }[];
  };
  /** At-a-glance facts. Four reads best. */
  glance: { label: string; value: string }[];
  challenge: {
    heading: string;
    paragraphs: string[];
    before: string[];
    after: string[];
  };
  built: {
    heading: string;
    intro: string;
    items: { icon: ProIcon; title: string; body: string }[];
  };
  howItWorks: { heading: string; intro: string };
  /** Design decisions that keep the system accurate, safe, or reliable. */
  safeguards: { heading: string; intro: string; items: string[] };
  results: {
    heading: string;
    intro?: string;
    items: string[];
    /** Facts or numbers stated by the project team only. */
    metrics?: string[];
  };
  stack: { label: string; items: string[] }[];
  related: { label: string; href: string; description?: string }[];
  cta: { heading: string; body: string };
}

const CS_CSS = `
.svc-rd .status{display:inline-flex;align-items:center;gap:8px;margin-top:22px;font-family:var(--fm);font-size:12.5px;color:var(--ink-2);background:var(--surface);border:1px solid var(--line-2);border-radius:999px;padding:7px 13px;}
.svc-rd .status::before{content:"";width:8px;height:8px;border-radius:50%;background:#34c38f;box-shadow:0 0 0 3px rgba(52,195,143,.18);}

/* hero flow figure */
.svc-rd .flowc .fl{list-style:none;margin:0;padding:18px 18px 8px;display:grid;}
.svc-rd .flowc .fl li{position:relative;display:grid;grid-template-columns:36px 1fr;gap:13px;padding:0 0 16px;opacity:0;animation:svcLn .45s ease-out both;animation-delay:calc(var(--i) * .32s + .45s);}
.svc-rd .flowc .fl li:not(:last-child)::after{content:"";position:absolute;left:17px;top:38px;bottom:2px;width:2px;background:linear-gradient(rgba(43,143,232,.55),rgba(123,108,255,.25));}
.svc-rd .flowc .dot{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:rgba(43,143,232,.13);border:1px solid rgba(127,189,240,.25);color:#7fbdf0;}
.svc-rd .flowc .dot svg{width:18px;height:18px;}
.svc-rd .flowc .fl b{display:flex;align-items:center;flex-wrap:wrap;gap:8px;color:#eaf0fb;font-family:var(--fd);font-weight:600;font-size:14.5px;line-height:1.3;padding-top:2px;}
.svc-rd .flowc .fl small{display:block;margin-top:3px;color:#8fa0bb;font-size:12.5px;line-height:1.45;}
.svc-rd .flowc .fl li.human .dot{background:rgba(255,153,0,.13);border-color:rgba(255,153,0,.4);color:#ffb547;}
.svc-rd .flowc .hb{font-family:var(--fm);font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#ffb547;border:1px solid rgba(255,153,0,.4);border-radius:999px;padding:2px 7px;font-weight:500;}
@media(max-width:520px){.svc-rd .flowc .fl{padding:14px 14px 4px;}.svc-rd .flowc .fl small{font-size:12px;}}

/* glance */
.svc-rd .glance{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;}
@media(max-width:980px){.svc-rd .glance{grid-template-columns:repeat(2,1fr);}}
@media(max-width:560px){.svc-rd .glance{grid-template-columns:1fr;}}

/* challenge */
.svc-rd .chal{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:start;}
@media(max-width:900px){.svc-rd .chal{grid-template-columns:1fr;gap:32px;}}
.svc-rd .chal h2{font-size:clamp(28px,3.8vw,42px);letter-spacing:-.025em;line-height:1.1;margin:16px 0 18px;}
.svc-rd .chal .txt p{color:var(--ink-2);font-size:17px;margin-bottom:14px;max-width:62ch;}
.svc-rd .ba{border-radius:var(--r-lg);border:1px solid var(--line);background:var(--surface);box-shadow:0 26px 60px -42px rgba(20,30,70,.35);overflow:hidden;}
.svc-rd .ba .side{padding:24px 26px;}
.svc-rd .ba .side+.side{border-top:1px solid var(--line);background:linear-gradient(160deg,rgba(9,114,211,.05),rgba(123,108,255,.05));}
.svc-rd .ba h3{font-family:var(--fm);font-size:12px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--mist);margin-bottom:14px;}
.svc-rd .ba .side+.side h3{color:var(--blue);}
.svc-rd .ba ul{display:grid;gap:10px;}
.svc-rd .ba li{display:flex;gap:10px;font-size:15px;line-height:1.5;color:var(--ink-2);}
.svc-rd .ba li::before{content:"\\00d7";flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:14px;line-height:1;background:rgba(90,107,129,.1);color:var(--mist);margin-top:1px;}
.svc-rd .ba .side+.side li::before{content:"\\2713";background:rgba(9,114,211,.12);color:var(--blue);font-size:12px;}

/* results */
.svc-rd .res{display:grid;grid-template-columns:.9fr 1.1fr;gap:44px;align-items:start;}
@media(max-width:900px){.svc-rd .res{grid-template-columns:1fr;gap:28px;}}
.svc-rd .res h2{font-size:clamp(28px,3.8vw,42px);letter-spacing:-.025em;line-height:1.1;margin:16px 0 14px;}
.svc-rd .res .intro{color:var(--mist);}
.svc-rd .res .metrics{margin-top:22px;}
.svc-rd .res ul{display:grid;gap:12px;}
.svc-rd .res li{display:flex;gap:12px;padding:16px 18px;border:1px solid var(--line);border-radius:14px;background:var(--surface);font-size:15.5px;line-height:1.5;color:var(--ink-2);}
.svc-rd .res li::before{content:"\\2713";flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--grad);color:#fff;font-size:12px;margin-top:1px;}

@media(prefers-reduced-motion:reduce){.svc-rd .flowc .fl li{animation:none!important;opacity:1!important;transform:none!important;}}
`;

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

export default function ProCaseStudy({ data }: { data: ProCaseStudyData }) {
  const {
    hero,
    flow,
    glance,
    challenge,
    built,
    howItWorks,
    safeguards,
    results,
    stack,
    related,
    cta,
  } = data;

  return (
    <div className="svc-rd">
      <style dangerouslySetInnerHTML={{ __html: SVC_CSS + CS_CSS }} />
      <JsonLd
        data={caseStudySchema({
          title: data.title,
          description: data.metaDescription,
          path: data.path,
          image: ogCardImageUrl(data.path),
          datePublished: data.published,
          dateModified: data.updated,
        })}
      />

      {/* Hero */}
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <span className="eyebrow fade-up">{hero.eyebrow}</span>
            <h1 className="fade-up d1">
              <Title title={hero.title} highlight={hero.highlight} />
            </h1>
            <p className="sub fade-up d2">{hero.intro}</p>
            <span className="status fade-up d2">{hero.status}</span>
            <div className="cta-row fade-up d3">
              <Link className="btn btn-primary" href="/contact">
                Discuss a similar project <span className="arw">→</span>
              </Link>
              <Link className="btn btn-ghost" href="/case-studies">
                All case studies
              </Link>
            </div>
          </div>

          <figure className="con flowc fade-up d2" aria-label={flow.title}>
            <div className="con-bar">
              <span className="tl r" />
              <span className="tl y" />
              <span className="tl g" />
              <span className="con-title">{flow.title}</span>
            </div>
            <ol className="fl">
              {flow.steps.map((s, i) => (
                <li
                  key={s.title}
                  className={s.human ? "human" : undefined}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="dot">
                    <Icon name={s.icon} />
                  </span>
                  <span>
                    <b>
                      {s.title}
                      {s.human && <span className="hb">{s.humanLabel ?? "Human check"}</span>}
                    </b>
                    <small>{s.meta}</small>
                  </span>
                </li>
              ))}
            </ol>
            <figcaption className="con-foot">
              <span>Simplified system flow</span>
              <span className="live">
                <span className="pip" />
                {hero.status}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* At a glance */}
      <section className="sec white tight" aria-label="Project at a glance">
        <div className="wrap">
          <dl className="glance">
            {glance.map((g) => (
              <div className="fact" key={g.label}>
                <dt>{g.label}</dt>
                <dd>{g.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Challenge */}
      <section className="sec" aria-labelledby="cs-challenge">
        <div className="wrap chal">
          <div className="txt">
            <span className="eyebrow">The challenge</span>
            <h2 id="cs-challenge">{challenge.heading}</h2>
            {challenge.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <div className="ba">
            <div className="side">
              <h3>Before</h3>
              <ul>
                {challenge.before.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="side">
              <h3>After</h3>
              <ul>
                {challenge.after.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What we built */}
      <section className="sec white" aria-labelledby="cs-built">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">What we built</span>
            <h2 id="cs-built">{built.heading}</h2>
            <p>{built.intro}</p>
          </div>
          <div className="caps">
            {built.items.map((item) => (
              <article className="cap" key={item.title}>
                <span className="ic">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="sec" aria-labelledby="cs-how">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">How it works</span>
            <h2 id="cs-how">{howItWorks.heading}</h2>
            <p>{howItWorks.intro}</p>
          </div>
          <ol
            className="steps"
            style={{ "--n": Math.min(flow.steps.length, 4) } as CSSProperties}
          >
            {flow.steps.map((s, i) => (
              <li className="step" key={s.title}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                {s.human && (
                  <span className="out">{s.humanLabel ?? "A person reviews this step"}</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Safeguards */}
      <section className="sec tight" aria-labelledby="cs-safe" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="fit">
            <div style={{ position: "relative", zIndex: 1 }}>
              <span className="eyebrow" style={{ color: "#7fbdf0" }}>
                Design decisions
              </span>
              <h2 id="cs-safe" style={{ marginTop: 14 }}>
                {safeguards.heading}
              </h2>
              <p>{safeguards.intro}</p>
            </div>
            <ul>
              {safeguards.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="sec white" aria-labelledby="cs-results">
        <div className="wrap res">
          <div>
            <span className="eyebrow">The result</span>
            <h2 id="cs-results">{results.heading}</h2>
            {results.intro && <p className="intro">{results.intro}</p>}
            {results.metrics && results.metrics.length > 0 && (
              <div className="metrics">
                {results.metrics.map((m) => (
                  <span className="metric" key={m}>
                    {m}
                  </span>
                ))}
              </div>
            )}
          </div>
          <ul>
            {results.items.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stack */}
      <section className="sec" aria-labelledby="cs-stack">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Technology</span>
            <h2 id="cs-stack">The stack behind it.</h2>
          </div>
          <div className="stack">
            {stack.map((g) => (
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

      {/* Related */}
      <section className="sec white tight" aria-labelledby="cs-related">
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: 28 }}>
            <span className="eyebrow">Related</span>
            <h2 id="cs-related">Services and work behind this project.</h2>
          </div>
          <div className="rel">
            {related.map((l) => (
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

      {/* CTA */}
      <section className="cta" style={{ paddingTop: 72 }}>
        <div className="wrap">
          <div className="panel">
            <div className="in">
              <span className="eyebrow">Next step</span>
              <h2>{cta.heading}</h2>
              <p>{cta.body}</p>
              <Link className="btn btn-primary" href="/contact">
                Book a strategy call <span className="arw">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
