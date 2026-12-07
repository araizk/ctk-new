export interface HeaderNavLink {
  name: string;
  link: string;
}

/** A titled group of links inside a mega-menu dropdown. */
export interface HeaderNavGroup {
  heading: string;
  items: HeaderNavLink[];
}

export type HeaderNavItem =
  | { name: string; link: string }
  | { name: string; link: HeaderNavLink[] }
  | { name: string; groups: HeaderNavGroup[] };

export interface HeaderData {
  navItems: HeaderNavItem[];
  search: string;
}

export const HEADER: HeaderData = {
  navItems: [
    { name: "Home", link: "/" },
    {
      name: "Services",
      groups: [
        {
          heading: "AI and Automation",
          items: [
            { name: "AI Development Services", link: "/ai" },
            { name: "AI Agent Development", link: "/ai-agent-development" },
            { name: "Generative AI and LLM Apps", link: "/generative-ai-development" },
            { name: "AI Workflow Automation", link: "/ai-workflow-automation" },
            { name: "LLMOps and AI Infrastructure", link: "/llmops" },
          ],
        },
        {
          heading: "Integrations",
          items: [
            { name: "AppFolio AI Automation", link: "/appfolio-ai-automation" },
            { name: "GoHighLevel AI Automation", link: "/gohighlevel-ai-automation" },
            { name: "QuickBooks AI Automation", link: "/quickbooks-ai-automation" },
            { name: "Odoo AI Automation", link: "/odoo-ai-automation" },
            { name: "n8n Automation", link: "/n8n-ai-automation" },
          ],
        },
        {
          heading: "Software Development",
          items: [
            { name: "Custom Software Development", link: "/custom-software-development" },
            { name: "SaaS Development", link: "/saas-development" },
            { name: "Web Application Development", link: "/web-solutions" },
            { name: "Mobile App Development", link: "/mobile-app" },
            { name: "UI and UX Design", link: "/ui-ux" },
          ],
        },
        {
          heading: "DevOps and Cloud",
          items: [
            { name: "DevOps and CI/CD", link: "/devops" },
            { name: "Kubernetes and Amazon EKS", link: "/kubernetes" },
            { name: "AWS Cloud Infrastructure", link: "/cloud-service" },
            { name: "Cloud Migration", link: "/cloud-migration" },
            { name: "FinOps", link: "/finops" },
            { name: "Cloud Architecture Advisory", link: "/consulting-and-advisory" },
          ],
        },
        {
          heading: "Security and Compliance",
          items: [
            { name: "Security and Compliance", link: "/security-and-compliance" },
            { name: "SOC 2 Compliance", link: "/soc-2-compliance" },
            { name: "HIPAA Compliance", link: "/hipaa-compliance" },
            { name: "PCI DSS Compliance", link: "/pci-dss-compliance" },
          ],
        },
      ],
    },
    {
      name: "Industries",
      link: [
        { name: "Nonprofits", link: "/non-profits" },
        {
          name: "Small and Mid-Sized Business",
          link: "/small-and-mid-size-business",
        },
        { name: "SaaS and ISV", link: "/saas-isv" },
        { name: "Healthcare", link: "/healthcare" },
        { name: "E-commerce", link: "/e-commerce" },
        { name: "Manufacturing", link: "/manufacturing" },
        { name: "EdTech", link: "/ed-tech" },
        { name: "FinTech", link: "/fin-tech" },
        { name: "Professional Services", link: "/powering-business" },
        { name: "Financial Services", link: "/financial-services" },
        { name: "Real Estate", link: "/real-estate" },
        { name: "Private Equity and VC Firms", link: "/pe-vc" },
      ],
    },
    {
      name: "Case Studies",
      groups: [
        {
          heading: "AI and Automation",
          items: [
            { name: "AI Leasing Renewal Agent", link: "/ai-leasing-renewal-agent-case-study" },
            { name: "AI Lead Conversion Agent", link: "/ai-lead-conversion-agent-case-study" },
            { name: "AI Truss Drawing Extraction", link: "/ai-truss-drawing-extraction-case-study" },
            { name: "Secure AI Coding Agent Sandbox", link: "/secure-ai-coding-agent-sandbox-case-study" },
            { name: "Real-Time AI Call Protection", link: "/aws-scalable-secure" },
          ],
        },
        {
          heading: "Software and SaaS",
          items: [
            { name: "Multi-Tenant SaaS with POS", link: "/multi-tenant-saas-pos-platform-case-study" },
            { name: "AI Invoice Capture App for Odoo", link: "/ai-invoice-capture-odoo-case-study" },
            { name: "More AI and Software Projects", link: "/case-studies#portfolio" },
            { name: "View All Case Studies", link: "/case-studies" },
          ],
        },
        {
          heading: "Compliance",
          items: [
            {
              name: "SOC 2 Multi-AZ Healthcare",
              link: "/soc-2-healthcare-aws-case-study",
            },
            {
              name: "On-Prem Kubernetes Compliance",
              link: "/kubernetes-compliance-platform-case-study",
            },
            {
              name: "HIPAA Hardening on AWS",
              link: "/hipaa-aws-hardening-case-study",
            },
            {
              name: "PCI DSS Enterprise Foundation",
              link: "/pci-dss-enterprise-case-study",
            },
            {
              name: "Healthcare EKS Migration (GoAgalia)",
              link: "/goagalia-healthcare-workforce-management",
            },
            {
              name: "CIS Kubernetes Benchmark Assessment",
              link: "/cis-kubernetes-benchmark-assessment-case-study",
            },
          ],
        },
        {
          heading: "AWS, DevOps, and Hybrid Cloud",
          items: [
            {
              name: "Multi-Brand AWS Fargate Modernization",
              link: "/multi-brand-aws-fargate-modernization-case-study",
            },
            {
              name: "EKS Microservices with GitOps",
              link: "/eks-gitops-microservices-case-study",
            },
            { name: "CI/CD with ArgoCD & Helm on EKS", link: "/helm-pipeline" },
            {
              name: "Automated ECS with PR Previews",
              link: "/ecs-pr-preview-environments",
            },
            { name: "Scalable & Secure AWS Setup", link: "/scalable-secure-aws" },
            {
              name: "Zero-Downtime Automated Deployment",
              link: "/automated_deployment",
            },
            {
              name: "AWS Monolithic App Architecture",
              link: "/monolithic-structure",
            },
            {
              name: "Secure Deployment on AWS ECS",
              link: "/security-and-deployment",
            },
            { name: "Strengthening AWS Security", link: "/strengthening-aws" },
            {
              name: "Hybrid On-Prem + Cloud Kubernetes",
              link: "/hybrid-cloud-kubernetes-case-study",
            },
          ],
        },
      ],
    },
    {
      name: "Resources",
      groups: [
        {
          heading: "AI Guides",
          items: [
            { name: "What Is an AI Agent?", link: "/what-is-an-ai-agent" },
            { name: "RAG vs Fine-Tuning", link: "/rag-vs-fine-tuning" },
            { name: "AI Agents vs RPA", link: "/ai-agents-vs-rpa" },
            { name: "AI Development Cost", link: "/ai-development-cost" },
            { name: "How AI Is Changing DevOps", link: "/blogs/how-ai-is-changing-devops" },
            { name: "Securing AI Coding Agents", link: "/blogs/securing-ai-coding-agents-ci-cd" },
          ],
        },
        {
          heading: "Cloud Guides",
          items: [
            { name: "What Is Amazon EKS?", link: "/what-is-amazon-eks" },
            { name: "What Is GitOps?", link: "/what-is-gitops" },
            { name: "What Is FinOps?", link: "/what-is-finops" },
            { name: "What Is Infrastructure as Code?", link: "/what-is-infrastructure-as-code" },
            { name: "AWS Well-Architected Review", link: "/what-is-a-well-architected-review" },
            { name: "Platform Engineering vs DevOps", link: "/platform-engineering-vs-devops" },
            { name: "What Is a Kubernetes Consultant?", link: "/what-is-a-kubernetes-consultant" },
            { name: "What Does a DevOps Consultant Do?", link: "/what-does-a-devops-consultant-do" },
          ],
        },
        {
          heading: "Compare",
          items: [
            { name: "EKS vs ECS vs Fargate", link: "/eks-vs-ecs-vs-fargate" },
            { name: "EKS vs GKE vs AKS", link: "/eks-vs-gke-vs-aks" },
            { name: "ECS vs Kubernetes", link: "/ecs-vs-kubernetes" },
            { name: "Fargate vs EC2", link: "/fargate-vs-ec2" },
            { name: "Terraform vs CloudFormation", link: "/terraform-vs-cloudformation" },
            { name: "Terraform vs Pulumi", link: "/terraform-vs-pulumi" },
            { name: "ArgoCD vs Flux", link: "/argocd-vs-flux" },
            { name: "GitHub Actions vs Jenkins vs GitLab CI", link: "/github-actions-vs-jenkins-vs-gitlab-ci" },
            { name: "Prometheus vs Datadog", link: "/prometheus-vs-datadog" },
          ],
        },
        {
          heading: "Pricing",
          items: [
            { name: "DevOps Consulting Cost", link: "/devops-consulting-cost" },
            { name: "Kubernetes Consulting Cost", link: "/kubernetes-consulting-cost" },
            { name: "AI Development Cost", link: "/ai-development-cost" },
            { name: "Cloud Migration Cost", link: "/cloud-migration-cost" },
            { name: "SOC 2 Compliance Cost", link: "/soc-2-cost" },
            { name: "Engagement Models", link: "/engagement-models" },
          ],
        },
      ],
    },
    { name: "Blog", link: "/blogs" },
    { name: "About Us", link: "/aboutus" },
    // Careers, FAQ, and Contact live in the footer; the header CTA covers contact.
  ],
  search: "/Images/Search.svg",
};
