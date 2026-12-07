import Link from "next/link";

const SERVICES = {
  "/ai-agent-development": "AI Agent Development",
  "/generative-ai-development": "Generative AI & LLM Apps",
  "/ai-workflow-automation": "AI Workflow Automation",
  "/llmops": "LLMOps & AI Infrastructure",
  "/custom-software-development": "Custom Software Development",
  "/saas-development": "SaaS Development",
  "/cloud-service": "AWS Cloud Infrastructure",
  "/consulting-and-advisory": "Cloud Architecture Advisory",
  "/devops": "DevOps and CI/CD",
  "/kubernetes": "Kubernetes and Amazon EKS",
  "/security-and-compliance": "Security and Compliance",
  "/cloud-migration": "AWS Cloud Migration",
  "/finops": "AWS FinOps",
  "/ai": "AI Automation & Development",
  "/web-solutions": "Web Application Development",
  "/mobile-app": "Mobile App Development",
  "/ui-ux": "UI and UX Design",
} as const;

const RELATED_PATHS: Record<string, Array<keyof typeof SERVICES>> = {
  "/cloud-service": ["/cloud-migration", "/devops", "/kubernetes", "/security-and-compliance", "/finops", "/consulting-and-advisory"],
  "/consulting-and-advisory": ["/cloud-service", "/cloud-migration", "/devops", "/kubernetes", "/security-and-compliance", "/finops"],
  "/devops": ["/cloud-service", "/kubernetes", "/cloud-migration", "/security-and-compliance", "/finops", "/consulting-and-advisory"],
  "/kubernetes": ["/devops", "/cloud-service", "/security-and-compliance", "/finops", "/cloud-migration", "/consulting-and-advisory"],
  "/security-and-compliance": ["/cloud-service", "/devops", "/kubernetes", "/cloud-migration", "/finops", "/consulting-and-advisory"],
  "/cloud-migration": ["/cloud-service", "/devops", "/security-and-compliance", "/kubernetes", "/finops", "/consulting-and-advisory"],
  "/finops": ["/cloud-service", "/devops", "/kubernetes", "/cloud-migration", "/consulting-and-advisory", "/security-and-compliance"],
  "/ai": ["/ai-agent-development", "/generative-ai-development", "/ai-workflow-automation", "/llmops", "/custom-software-development", "/saas-development"],
  "/ai-agent-development": ["/ai", "/ai-workflow-automation", "/generative-ai-development", "/llmops", "/custom-software-development", "/security-and-compliance"],
  "/generative-ai-development": ["/ai", "/ai-agent-development", "/llmops", "/saas-development", "/custom-software-development", "/security-and-compliance"],
  "/ai-workflow-automation": ["/ai", "/ai-agent-development", "/generative-ai-development", "/custom-software-development", "/llmops", "/devops"],
  "/llmops": ["/ai", "/devops", "/kubernetes", "/generative-ai-development", "/cloud-service", "/security-and-compliance"],
  "/custom-software-development": ["/saas-development", "/web-solutions", "/mobile-app", "/ui-ux", "/ai", "/devops"],
  "/saas-development": ["/custom-software-development", "/generative-ai-development", "/web-solutions", "/ui-ux", "/devops", "/kubernetes"],
  "/web-solutions": ["/custom-software-development", "/saas-development", "/ui-ux", "/mobile-app", "/ai", "/devops"],
  "/mobile-app": ["/custom-software-development", "/ui-ux", "/web-solutions", "/ai", "/cloud-service", "/devops"],
  "/ui-ux": ["/web-solutions", "/mobile-app", "/saas-development", "/custom-software-development", "/ai", "/consulting-and-advisory"],
};

/**
 * Contextual internal links to sibling services + a contact CTA.
 * Improves crawlability and spreads link equity across service pages.
 */
export default function RelatedServices({
  currentPath,
}: {
  currentPath: string;
}) {
  const fallback = (Object.keys(SERVICES) as Array<keyof typeof SERVICES>)
    .filter((path) => path !== currentPath)
    .slice(0, 6);
  const paths = RELATED_PATHS[currentPath] || fallback;

  return (
    <section className="bg-white px-4 py-10 sm:px-6 md:py-12 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl">
          Explore More Services
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {paths.map((path) => (
            <Link
              key={path}
              href={path}
              className="rounded-full border border-gray-300 px-4 py-2.5 text-gray-800 transition-colors hover:border-[#0d1526] hover:text-[#0d1526]"
            >
              {SERVICES[path]}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-[#0d1526] px-4 py-2.5 text-white transition-colors hover:bg-[#0d1526]/90"
          >
            Book a strategy call
          </Link>
        </div>
      </div>
    </section>
  );
}
