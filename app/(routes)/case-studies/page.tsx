import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_URL } from "@/lib/structured-data";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/projects";

export const metadata = pageMetadata("/case-studies");

const CASE_STUDIES = [
  {
    category: "AI Agents and Automation",
    title: "AI Leasing Renewal Agent on a Property Operations Platform",
    summary:
      "A property management company replaced scattered spreadsheets with one role-based platform synced to AppFolio, then added an AI agent that drafts each renewal email and pushes approved pricing back.",
    outcomes: ["100-day renewal window flagged", "Approved pricing pushed to AppFolio"],
    href: "/ai-leasing-renewal-agent-case-study",
  },
  {
    category: "AI Agents and Automation",
    title: "AI Lead Conversion with Human Takeover",
    summary:
      "An SMS agent works new leads from Yelp, Google, and other sources through GoHighLevel, follows up automatically, and stops for a person when a conversation needs one.",
    outcomes: ["One lead model across sources", "One-click human takeover"],
    href: "/ai-lead-conversion-agent-case-study",
  },
  {
    category: "AI Agents and Automation",
    title: "AI Drawing Extraction for a Truss Manufacturer",
    summary:
      "An AI reader extracts truss data from engineering and shop drawings, cross-checks the two, falls back to AWS Textract OCR for images, and sends anything uncertain to a person.",
    outcomes: ["5 design programs supported", "Auto-approval only when drawings agree"],
    href: "/ai-truss-drawing-extraction-case-study",
  },
  {
    category: "AI Agents and Automation",
    title: "Secure Sandbox for AI Coding Agents",
    summary:
      "A proof of concept that runs AI coding agents in short-lived Docker sandboxes behind a job queue, with session time limits, audit logs, and reviewable code diffs.",
    outcomes: ["Proof of concept", "5-minute session limit"],
    href: "/secure-ai-coding-agent-sandbox-case-study",
  },
  {
    category: "Software and SaaS",
    title: "Multi-Tenant SaaS with Booking, POS, and Stripe",
    summary:
      "A multi-tenant platform for barbershops covering appointments, waitlists, kiosk check-in, point of sale with split tips, inventory, reporting, and Stripe payouts across locations.",
    outcomes: ["Multi-tenant and multi-location", "Stripe payments and payouts"],
    href: "/multi-tenant-saas-pos-platform-case-study",
  },
  {
    category: "Software and SaaS",
    title: "Offline-First AI Invoice Capture App for Odoo",
    summary:
      "Field staff photograph supplier invoices, AI extracts the line items, validation catches misreads, and documents sync to Odoo without creating duplicate vendor bills.",
    outcomes: ["Works offline", "No duplicate vendor bills"],
    href: "/ai-invoice-capture-odoo-case-study",
  },
  {
    category: "Compliance",
    title: "SOC 2 Multi-AZ Healthcare Platform on AWS",
    summary:
      "A healthcare platform was rebuilt for automated failover, encrypted data, audit logging, and clearer compliance evidence.",
    outcomes: ["Passed SOC 2 audit", "99.99% uptime"],
    href: "/soc-2-healthcare-aws-case-study",
  },
  {
    category: "Compliance",
    title: "Four-Node RKE2 Platform for Compliance Targets",
    summary:
      "A four-node RKE2 platform combined two control-plane nodes, two GPU workers, GitOps, self-hosted observability, runtime security, and documented operations.",
    outcomes: ["Four-node RKE2 platform", "Two dedicated GPU workers"],
    href: "/kubernetes-compliance-platform-case-study",
  },
  {
    category: "Compliance",
    title: "HIPAA Hardening for a Healthcare Data Platform",
    summary:
      "A patient-facing analytics portal moved from staging to a hardened AWS production posture with private networking and managed data services.",
    outcomes: ["Private ECS Fargate", "Aurora PostgreSQL"],
    href: "/hipaa-aws-hardening-case-study",
  },
  {
    category: "Compliance",
    title: "PCI DSS-Aligned Cloud Workstations Foundation",
    summary:
      "Hardened Ubuntu Cloud Workstations, private networking, Shielded VMs, customer-managed encryption keys, Shared VPC design, Terraform modules, and control documentation were prepared to support QSA review.",
    outcomes: [
      "Private Cloud Workstations",
      "Terraform modules and QSA support documentation",
    ],
    href: "/pci-dss-enterprise-case-study",
  },
  {
    category: "Compliance",
    title: "Healthcare Workforce Platform on Amazon EKS",
    summary:
      "GoAgalia moved to a private, autoscaling EKS platform with GitOps, encrypted data services, monitoring, backup, and disaster recovery controls.",
    outcomes: ["About 35% lower infrastructure cost", "API latency reduced from 850 ms to 320 ms"],
    href: "/goagalia-healthcare-workforce-management",
  },
  {
    category: "Compliance",
    title: "CIS Kubernetes Benchmark Assessment",
    summary:
      "A control-by-control assessment covered Amazon EKS and Linode LKE, separating managed service responsibilities from workload, access, network, and node controls.",
    outcomes: ["Amazon EKS and Linode LKE", "Control responsibility mapped"],
    href: "/cis-kubernetes-benchmark-assessment-case-study",
  },
  {
    category: "AWS and DevOps",
    title: "Multi-Brand AWS Fargate Modernization",
    summary:
      "Four brands moved to a consistent Amazon ECS Fargate, Aurora MySQL, and AWS Amplify platform with repeatable delivery and production issue remediation.",
    outcomes: ["Four brands on a consistent platform", "Database issue resolved without downtime"],
    href: "/multi-brand-aws-fargate-modernization-case-study",
  },
  {
    category: "AWS and DevOps",
    title: "EKS Microservices Delivery with GitOps",
    summary:
      "Containerized microservices moved to Amazon EKS with GitHub Actions, Helm, ArgoCD, and external secret delivery across environments.",
    outcomes: ["Secrets kept out of Git", "Controlled production promotion"],
    href: "/eks-gitops-microservices-case-study",
  },
  {
    category: "AWS and DevOps",
    title: "GitOps Delivery with ArgoCD and Helm on EKS",
    summary:
      "GitLab CI builds and tests versioned images while ArgoCD and Helm promote reviewed configuration across EKS environments.",
    outcomes: ["80% less manual effort", "50% faster release cycles"],
    href: "/helm-pipeline",
  },
  {
    category: "AWS and DevOps",
    title: "Amazon ECS Delivery with Pull Request Previews",
    summary:
      "Terraform and GitHub Actions created isolated preview environments for pull requests and automated the path to shared environments.",
    outcomes: ["Deployment time under 40 minutes", "Ephemeral preview environments"],
    href: "/ecs-pr-preview-environments",
  },
  {
    category: "AI Agents and Automation",
    title: "Real-Time AI Call Protection on a VoIP Platform",
    summary:
      "FusionPBX, a voice verification service, monitoring, logs, and a containerized CRM were operated together on Kubernetes.",
    outcomes: ["50% faster release cycles", "40% faster issue resolution"],
    href: "/aws-scalable-secure",
  },
  {
    category: "AWS and DevOps",
    title: "Secure and Scalable AWS Application Platform",
    summary:
      "A production AWS environment combined private workloads, managed data services, delivery automation, monitoring, and layered security controls.",
    outcomes: ["Private workload architecture", "Centralized observability"],
    href: "/scalable-secure-aws",
  },
  {
    category: "AWS and DevOps",
    title: "Automated Financial Application Delivery on Amazon ECS",
    summary:
      "GitLab CI, Docker, Amazon ECR, and ECS deployment controls replaced manual releases with a repeatable delivery workflow.",
    outcomes: ["Automated deployment", "Controlled rollback path"],
    href: "/automated_deployment",
  },
  {
    category: "AWS and DevOps",
    title: "High Availability for an AWS Monolithic Application",
    summary:
      "CloudFront, an Application Load Balancer, Elastic Beanstalk, and Multi-AZ data services improved the resilience of an existing monolith.",
    outcomes: ["Multi-AZ architecture", "Horizontal application scaling"],
    href: "/monolithic-structure",
  },
  {
    category: "AWS and DevOps",
    title: "Secure Application Deployment on Amazon ECS",
    summary:
      "Container delivery, infrastructure automation, content processing, application security, and operational monitoring were brought into one AWS workflow.",
    outcomes: ["Repeatable ECS delivery", "Integrated security controls"],
    href: "/security-and-deployment",
  },
  {
    category: "AWS and DevOps",
    title: "AWS Security Hardening with DevSecOps",
    summary:
      "Private access, least-privilege IAM, pipeline scanning, managed secrets, GuardDuty, and security logging created defense in depth.",
    outcomes: ["Scanned delivery pipeline", "Layered access controls"],
    href: "/strengthening-aws",
  },
  {
    category: "Hybrid Cloud",
    title: "Hybrid Kubernetes over a WireGuard Mesh",
    summary:
      "On-premises hardware and cloud burst capacity were connected through an encrypted mesh and operated as one Kubernetes platform.",
    outcomes: ["Encrypted inter-site connectivity", "On-prem capacity with cloud burst"],
    href: "/hybrid-cloud-kubernetes-case-study",
  },
] as const;

const caseStudySchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/case-studies/#webpage`,
  url: `${SITE_URL}/case-studies`,
  name: "AI, Software, DevOps, and Compliance Case Studies",
  description:
    "Production case studies covering AI services, application platforms, AWS architecture, DevOps, Kubernetes, cloud security, compliance controls, and hybrid infrastructure.",
  inLanguage: "en-US",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      ...CASE_STUDIES.map((study) => ({
        url: `${SITE_URL}${study.href}`,
        name: study.title,
      })),
      ...PROJECTS.map((project) => ({
        url: `${SITE_URL}/case-studies#${project.id}`,
        name: project.title,
      })),
    ].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      ...item,
    })),
  },
};

function CaseIcon({ category }: { category: string }) {
  if (category === "AI Agents and Automation") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="5" y="7" width="14" height="11" rx="3" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 3v4M9 12h.01M15 12h.01M9.5 15h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === "Software and SaaS") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="m9 9-2.5 2.5L9 14M15 9l2.5 2.5L15 14M8 21h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (category === "Compliance") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3 19 6v6c0 4.2-3 7-7 9-4-2-7-4.8-7-9V6l7-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (category === "Hybrid Cloud") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 18h9a4 4 0 0 0 .5-7.97A6 6 0 0 0 5 9.5 3.5 3.5 0 0 0 6 18Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M9 14h6M12 11v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export default function CaseStudiesPage() {
  const categories = ["AI Agents and Automation", "Software and SaaS", "Compliance", "AWS and DevOps", "Hybrid Cloud"] as const;

  return (
    <main className="bg-[#f4f7fb] text-[#16212e]">
      <JsonLd data={caseStudySchema} />

      <section className="border-b border-slate-200 bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0972d3]">
            Client work and results
          </p>
          <h1 className="mt-5 max-w-5xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            AI, software, DevOps, and compliance case studies
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
            The problems clients brought to CodetoKloud, what we built, and the outcomes tied to each project. Start with AI agents and automation, then software, cloud, and compliance work, followed by a portfolio of more AI and software projects.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            {categories.map((category) => (
              <a key={category} href={`#${category.toLowerCase().replaceAll(" ", "-")}`} className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold hover:border-[#0972d3] hover:text-[#0972d3]">
                {category}
              </a>
            ))}
            <a href="#portfolio" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold hover:border-[#0972d3] hover:text-[#0972d3]">
              More projects
            </a>
            <Link href="/contact" className="rounded-full bg-[#ff9900] px-5 py-3 text-sm font-semibold text-[#16212e] hover:bg-[#e88b00]">
              Book a strategy call
            </Link>
          </div>
          <p className="mt-8 font-mono text-sm text-slate-500">
            {CASE_STUDIES.length} detailed case studies · {PROJECTS.length} more AI and software projects
          </p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#16212e] p-8 text-white md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#78bdf4]">How to read the results</p>
          <h2 className="mt-3 text-2xl font-bold md:text-3xl">Every result belongs to the project it describes.</h2>
          <p className="mt-4 max-w-4xl leading-7 text-slate-300">
            Results depend on the starting point, scope, and constraints of each engagement. These examples show how a specific problem was addressed, not a guarantee for every project. Clients stay anonymous unless they agreed to be named, and proofs of concept, demos, and MVPs are labeled.
          </p>
        </div>
      </section>

      {categories.map((category) => {
        const studies = CASE_STUDIES.filter((study) => study.category === category);
        const sectionId = category.toLowerCase().replaceAll(" ", "-");

        return (
          <section id={sectionId} key={category} className="scroll-mt-24 px-5 py-12 md:px-10 md:py-16">
            <div className="mx-auto max-w-6xl">
              <div className="mb-8 flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#0972d3] shadow-sm [&_svg]:h-6 [&_svg]:w-6">
                  <CaseIcon category={category} />
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#0972d3]">Case study group</p>
                  <h2 className="text-3xl font-bold">{category}</h2>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {studies.map((study) => (
                  <article key={study.href} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0972d3]">{study.category}</p>
                    <h3 className="mt-3 text-2xl font-bold leading-tight">{study.title}</h3>
                    <p className="mt-4 flex-1 leading-7 text-slate-600">{study.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Attributed outcomes">
                      {study.outcomes.map((outcome) => (
                        <li key={outcome} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                          {outcome}
                        </li>
                      ))}
                    </ul>
                    <Link href={study.href} className="mt-7 inline-flex items-center gap-2 font-semibold text-[#0972d3] hover:text-[#0b5cad]">
                      Read the case study <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section id="portfolio" className="scroll-mt-24 border-t border-slate-200 bg-white px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#0972d3]">Project portfolio</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">More AI and software projects</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            AI agents, workflow automation, document processing, SaaS platforms, and mobile apps our team has designed and built. Each card lists what the system does and the technology behind it.
          </p>

          {PROJECT_CATEGORIES.map((group) => {
            const projects = PROJECTS.filter((project) => project.category === group);
            if (projects.length === 0) return null;
            return (
              <div key={group} className="mt-14">
                <h3 className="flex items-center gap-3 text-xl font-bold md:text-2xl">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm bg-gradient-to-br from-[#0972d3] to-[#7b6cff]" />
                  {group}
                </h3>
                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {projects.map((project) => (
                    <article
                      key={project.id}
                      id={project.id}
                      className="flex h-full scroll-mt-28 flex-col rounded-3xl border border-slate-200 bg-[#f8fafd] p-6 transition hover:-translate-y-1 hover:border-[#0972d3]/30 hover:bg-white hover:shadow-lg target:border-[#0972d3] target:bg-white target:shadow-lg data-[linked]:border-[#0972d3] data-[linked]:bg-white data-[linked]:shadow-lg"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0b5cad]">{project.tag}</span>
                        {project.status && (
                          <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                            {project.status}
                          </span>
                        )}
                      </div>
                      <h4 className="mt-3 text-lg font-bold leading-snug">{project.title}</h4>
                      <p className="mt-3 text-[15px] leading-7 text-slate-600">{project.summary}</p>
                      <ul className="mt-4 flex-1 space-y-2">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex gap-2.5 text-sm leading-6 text-slate-700">
                            <span aria-hidden="true" className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#0972d3]/10 text-[10px] font-bold text-[#0972d3]">
                              ✓
                            </span>
                            {h}
                          </li>
                        ))}
                      </ul>
                      {project.metric && (
                        <p className="mt-5 rounded-2xl bg-[#0972d3]/[0.07] px-4 py-3 text-sm font-semibold text-[#0b5cad]">
                          {project.metric}
                        </p>
                      )}
                      {project.stack.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology">
                          {project.stack.map((t) => (
                            <li key={t} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11.5px] text-slate-600">
                              {t}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-gradient-to-br from-[#16212e] to-[#0b5cad] px-7 py-14 text-center text-white md:px-14 md:py-20">
          <h2 className="text-3xl font-bold md:text-5xl">Bring us the constraint behind your next project.</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-200">
            Share the AI workflow, software product, delivery, cloud, or compliance problem slowing your team down. We will confirm fit and identify three practical priorities.
          </p>
          <Link href="/contact" className="mt-8 inline-flex rounded-full bg-[#ff9900] px-7 py-4 font-semibold text-[#16212e] hover:bg-[#e88b00]">
            Book a 30-minute strategy call
          </Link>
        </div>
      </section>
    </main>
  );
}
