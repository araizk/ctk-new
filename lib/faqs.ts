import type { FaqItem } from "@/lib/structured-data";

/**
 * FAQ content per route. Rendered as a visible on-page FAQ section AND emitted
 * as FAQPage JSON-LD, so the same question/answer text is both human-readable
 * and machine-extractable by AI engines and search crawlers.
 *
 * Copy is provided verbatim by CodetoKloud.
 */
export const pageFaqs: Record<string, FaqItem[]> = {
  "/devops": [
    {
      question: "Do you offer managed DevOps services or one-time projects?",
      answer:
        "We provide both. Whether you need a one-time infrastructure setup, CI/CD implementation, cloud migration, or ongoing DevOps management, we can tailor our engagement to your team's needs.",
    },
    {
      question: "Which cloud platforms do you support?",
      answer:
        "We primarily work with AWS, Google Cloud Platform (GCP), and Microsoft Azure. We help clients design, deploy, migrate, and manage cloud infrastructure across these platforms.",
    },
    {
      question: "Can you migrate our applications to the cloud?",
      answer:
        "Yes. We plan and execute cloud migrations with minimal downtime, including application migration, database migration, infrastructure modernization, and post-migration optimization.",
    },
    {
      question: "Do you build CI/CD pipelines?",
      answer:
        "Yes. We implement automated CI/CD pipelines using tools such as GitHub Actions, GitLab CI, Jenkins, Azure DevOps, Argo CD, and other modern deployment platforms.",
    },
    {
      question: "Can you help reduce our cloud costs?",
      answer:
        "Yes. We perform cloud cost optimization by identifying unused resources, right-sizing infrastructure, improving autoscaling, and recommending architectural improvements to lower monthly cloud spend.",
    },
    {
      question: "Do you work with Kubernetes?",
      answer:
        "Yes. We design, deploy, and manage Kubernetes environments, including Amazon EKS, Google Kubernetes Engine (GKE), Azure Kubernetes Service (AKS), and self-managed Kubernetes clusters.",
    },
    {
      question: "Can you improve our deployment process?",
      answer:
        "Absolutely. We automate deployments, introduce infrastructure as code, implement rollback strategies, and build reliable release pipelines that reduce manual work and deployment risks.",
    },
    {
      question: "Do you support Infrastructure as Code (IaC)?",
      answer:
        "Yes. We use Infrastructure as Code to provision and manage cloud resources with tools like Terraform, CloudFormation, and Kubernetes manifests, making environments consistent and repeatable.",
    },
    {
      question: "Can you monitor our infrastructure 24/7?",
      answer:
        "Yes. We implement monitoring, alerting, and observability solutions using tools such as Prometheus, Grafana, CloudWatch, Datadog, and other platforms based on your environment.",
    },
    {
      question: "Do you work with startups as well as enterprise companies?",
      answer:
        "Yes. We work with startups building their first production infrastructure as well as established organizations looking to modernize, scale, or optimize existing cloud environments.",
    },
  ],

  "/kubernetes": [
    {
      question: "What is Kubernetes and why do businesses use it?",
      answer:
        "Kubernetes is an open-source platform that automates the deployment, scaling, and management of containerized applications. Businesses use it to run applications reliably across many servers, scale automatically with demand, recover from failures without downtime, and ship updates safely. CodetoKloud designs and operates production Kubernetes clusters for companies that need this level of scalability and resilience.",
    },
    {
      question: "What is Amazon EKS and when should you use it?",
      answer:
        "Amazon EKS (Elastic Kubernetes Service) is AWS's managed Kubernetes service, which runs the Kubernetes control plane for you so your team focuses on applications instead of cluster infrastructure. It is the right choice when you want Kubernetes on AWS with deep integration into services like IAM, VPC networking, and CloudWatch. As an AWS Advanced Tier Partner, CodetoKloud specializes in EKS cluster design, managed node groups, and day-2 operations.",
    },
    {
      question: "What does CodetoKloud's Kubernetes consulting include?",
      answer:
        "CodetoKloud's Kubernetes consulting covers cluster architecture and setup on Amazon EKS, GitOps delivery with ArgoCD, Helm-based application packaging, horizontal and cluster autoscaling, observability with Prometheus, Grafana, Datadog, and CloudWatch, cost optimization, security hardening, and ongoing managed operations including version upgrades and disaster recovery.",
    },
    {
      question: "EKS vs ECS vs Fargate, which should we use?",
      answer:
        "Amazon EKS is best when you need full Kubernetes portability, a rich ecosystem (Helm, ArgoCD, operators), or already run Kubernetes elsewhere. Amazon ECS is a simpler AWS-native container orchestrator that is faster to adopt for straightforward workloads. AWS Fargate is a serverless compute engine that runs containers for either EKS or ECS without managing servers. CodetoKloud helps teams choose based on portability needs, team skills, and operational overhead, and has delivered both ECS and EKS platforms in production.",
    },
    {
      question: "How do you reduce Kubernetes and EKS costs?",
      answer:
        "CodetoKloud reduces Kubernetes costs by right-sizing pod requests and limits, tuning cluster autoscaling and node groups, using Spot instances and modern autoscalers like Karpenter, consolidating underused workloads, and adding cost visibility. On a healthcare workload migrated to Amazon EKS, this approach cut cloud costs by roughly 35% while improving reliability.",
    },
    {
      question: "How do you secure a Kubernetes cluster?",
      answer:
        "CodetoKloud secures Kubernetes clusters using private networking, least-privilege RBAC and IAM roles for service accounts, network policies, encrypted secrets management, image vulnerability scanning, and continuous monitoring. This DevSecOps approach lets clusters support regulated workloads, including SOC 2, HIPAA, and PCI DSS requirements on AWS.",
    },
    {
      question: "What is GitOps and do you use ArgoCD?",
      answer:
        "GitOps is a delivery model where the desired state of your Kubernetes environment is stored in Git and automatically synced to the cluster, so every change is versioned, reviewable, and auditable. CodetoKloud implements GitOps with ArgoCD and Helm. On one client pipeline, this reduced manual deployment effort by 80% and made releases 50% faster.",
    },
    {
      question: "Can you migrate our applications to Kubernetes or Amazon EKS?",
      answer:
        "Yes. CodetoKloud plans and executes migrations from virtual machines, on-premises servers, or other container platforms to Kubernetes on Amazon EKS, including containerization, Helm packaging, CI/CD and GitOps setup, and cutover with minimal downtime. A recent EKS migration cut API latency from 850ms to 320ms and reached 99.7% uptime.",
    },
    {
      question: "Can Kubernetes run HIPAA or SOC 2 compliant workloads?",
      answer:
        "Kubernetes can support regulated workloads when the cluster is configured with private networking, encryption, access controls, audit logging, and monitoring. CodetoKloud implements these technical safeguards on Amazon EKS for healthcare and other regulated teams. HIPAA and SOC 2 readiness also depends on organizational policies, operating procedures, risk management, and independent legal or audit review.",
    },
    {
      question: "Do you provide ongoing Kubernetes management and upgrades?",
      answer:
        "Yes. CodetoKloud offers managed day-2 Kubernetes operations, including cluster and node version upgrades, patching, monitoring and alerting, autoscaling tuning, incident response, and disaster recovery, so your platform stays secure, current, and reliable after the initial build.",
    },
  ],

  "/cloud-service": [
    {
      question: "What cloud services does CodetoKloud provide?",
      answer:
        "We offer cloud architecture, infrastructure deployment, cloud migration, Kubernetes, DevOps automation, security hardening, monitoring, disaster recovery, and ongoing cloud management.",
    },
    {
      question: "Can you design a cloud architecture from scratch?",
      answer:
        "Yes. We design scalable, secure, and cost-efficient cloud architectures based on your application requirements and future growth plans.",
    },
    {
      question: "Which cloud provider should I choose?",
      answer:
        "The right provider depends on your application, budget, compliance needs, and existing technology stack. We help clients evaluate AWS, Azure, and Google Cloud to find the best fit.",
    },
    {
      question: "Can you migrate from on-premises servers to the cloud?",
      answer:
        "Yes. We help businesses migrate applications, databases, storage, and workloads from on-premises environments to modern cloud infrastructure with minimal disruption.",
    },
    {
      question: "Can you help optimize cloud performance?",
      answer:
        "Yes. We review infrastructure, networking, storage, compute resources, and application architecture to improve performance, reliability, and scalability.",
    },
    {
      question: "How long does a cloud migration take?",
      answer:
        "Every project is different. Smaller migrations may take days, while larger enterprise migrations can take several weeks depending on infrastructure complexity.",
    },
  ],

  "/security-and-compliance": [
    {
      question: "Can you secure our cloud infrastructure?",
      answer:
        "Yes. We help improve cloud security by implementing identity and access controls, network security, encryption, secrets management, logging, and security best practices.",
    },
    {
      question: "Do you help prepare for compliance requirements?",
      answer:
        "Yes. We help organizations implement cloud infrastructure aligned with common compliance frameworks by improving security controls, audit logging, and operational practices.",
    },
    {
      question: "Can you perform security reviews of our cloud environment?",
      answer:
        "Yes. We review cloud infrastructure to identify security risks, misconfigurations, excessive permissions, exposed services, and opportunities for improvement.",
    },
    {
      question: "How do you protect sensitive data?",
      answer:
        "We recommend encryption at rest and in transit, secure secrets management, least-privilege access controls, and centralized monitoring to help protect sensitive business data.",
    },
    {
      question: "Do you implement backup and disaster recovery solutions?",
      answer:
        "Yes. We design backup strategies and disaster recovery plans to improve business continuity and reduce downtime during unexpected failures.",
    },
  ],

  "/hipaa-compliance": [
    {
      question: "Can AWS and Kubernetes support HIPAA-regulated workloads?",
      answer:
        "Yes. AWS offers a Business Associate Addendum (BAA) and HIPAA-eligible services, and Amazon EKS can host protected health information when the workload is configured and operated with the appropriate safeguards. CodetoKloud implements and documents encryption, access controls, audit logging, network isolation, backup, and recovery within the technical scope of your HIPAA program.",
    },
    {
      question: "What technical safeguards do HIPAA-regulated workloads require?",
      answer:
        "The technical scope commonly includes encryption of PHI at rest and in transit, strict access controls, audit logging, network isolation, secure backups and recovery, and a BAA covering eligible services. HIPAA compliance also depends on organizational policies, training, vendor management, and legal review outside the infrastructure scope.",
    },
    {
      question: "How does CodetoKloud secure protected health information (PHI) on AWS?",
      answer:
        "CodetoKloud secures PHI using AWS KMS encryption, private networking and isolated VPCs, least-privilege IAM and Kubernetes RBAC, encrypted secrets management, and continuous monitoring with tools like CloudWatch and Datadog. Only HIPAA-eligible AWS services are used for workloads that handle PHI.",
    },
    {
      question: "Has CodetoKloud built infrastructure for HIPAA programs before?",
      answer:
        "Yes. CodetoKloud migrated GoAgalia's healthcare workforce management platform to an Amazon EKS architecture designed for its HIPAA program, with autoscaling, GitOps, and centralized observability. The engagement cut cloud costs by roughly 35%, reduced API latency from 850 ms to 320 ms, and reached 99.7% uptime.",
    },
    {
      question: "How does the BAA work with AWS?",
      answer:
        "AWS provides a Business Associate Addendum that covers its HIPAA-eligible services. Your organization enters the applicable agreement with AWS. CodetoKloud helps define and implement an approved service boundary so PHI is processed and stored only through the services selected for that workload.",
    },
    {
      question: "Can you help us prepare for a HIPAA assessment?",
      answer:
        "Yes. CodetoKloud implements and documents the technical safeguards a HIPAA assessment looks for, encryption, access control, logging, and disaster recovery. Formal assessments are performed by independent third parties; we prepare your infrastructure and evidence so that process goes smoothly.",
    },
  ],

  "/soc-2-compliance": [
    {
      question: "What is SOC 2?",
      answer:
        "SOC 2 is a security framework based on the Trust Services Criteria, security, availability, processing integrity, confidentiality, and privacy. A SOC 2 report is issued by an independent auditor after evaluating your controls. CodetoKloud builds and operates the AWS infrastructure and controls that a SOC 2 audit evaluates.",
    },
    {
      question: "Can CodetoKloud make us SOC 2 compliant?",
      answer:
        "No vendor can issue your SOC 2 report. An independent CPA firm evaluates the controls and issues the report. CodetoKloud assesses and remediates agreed AWS infrastructure gaps, implements technical controls, and organizes evidence for your auditor. Your organization remains responsible for policies and operating the controls.",
    },
    {
      question: "What controls does CodetoKloud implement for SOC 2 on AWS?",
      answer:
        "CodetoKloud implements least-privilege IAM and access controls, centralized audit logging, change management through infrastructure-as-code, encryption at rest and in transit, monitoring and alerting, and incident response processes, mapped to the SOC 2 Trust Services Criteria.",
    },
    {
      question: "How long does SOC 2 readiness take?",
      answer:
        "It depends on the current state of your infrastructure. CodetoKloud starts with a gap assessment, then closes the technical gaps, often the fastest path is standardizing infrastructure-as-code, logging, and access controls before your audit window begins.",
    },
    {
      question: "Do you work with our auditor?",
      answer:
        "Yes. CodetoKloud provides the technical documentation, architecture diagrams, and control evidence your auditor needs, and remediates findings on the infrastructure side so your audit stays on track.",
    },
  ],

  "/pci-dss-compliance": [
    {
      question: "What is PCI DSS?",
      answer:
        "PCI DSS (Payment Card Industry Data Security Standard) is a security standard for organizations that store, process, or transmit cardholder data. CodetoKloud builds PCI DSS-aligned infrastructure on AWS with the segmentation, encryption, access control, and logging the standard requires.",
    },
    {
      question: "Can you build a PCI DSS-compliant environment on AWS?",
      answer:
        "CodetoKloud can design an AWS cardholder data environment with network segmentation, encryption in transit and at rest, least-privilege access, logging, monitoring, and vulnerability management. Formal validation is performed by a Qualified Security Assessor or through the applicable self-assessment process. We implement and document technical controls, but we do not certify PCI compliance.",
    },
    {
      question: "How do you reduce PCI DSS scope?",
      answer:
        "CodetoKloud reduces PCI scope by segmenting the cardholder data environment from the rest of your infrastructure and, where appropriate, recommending tokenization or third-party payment processors so fewer systems fall under PCI DSS requirements, which lowers both risk and cost.",
    },
    {
      question: "What PCI DSS controls does CodetoKloud implement?",
      answer:
        "CodetoKloud implements network segmentation and firewalls, encryption of cardholder data, strict access controls and MFA, centralized logging and monitoring, vulnerability scanning, and secure configuration baselines across the AWS environment.",
    },
    {
      question: "Do you work with e-commerce and fintech businesses?",
      answer:
        "Yes. CodetoKloud works with e-commerce platforms, fintech companies, and SaaS providers that handle payments, building secure, PCI DSS-aligned infrastructure on AWS that scales with the business.",
    },
  ],

  "/ai": [
    {
      question: "Does CodetoKloud build AI agents and AI automation?",
      answer:
        "Yes. CodetoKloud builds AI agents that call tools and take approved actions in business systems, retrieval-augmented generation (RAG) assistants, AI workflow automation for documents and requests, and AI features inside SaaS and web products. Each system ships with evaluations, guardrails, monitoring, and cost tracking.",
    },
    {
      question: "Can you add AI to our existing applications and tools?",
      answer:
        "Yes. Most AI projects connect to systems you already use, such as CRMs, ERPs, help desks, document stores, databases, and internal APIs. We can also build AI features directly into your web, mobile, or SaaS codebase.",
    },
    {
      question: "Which AI models and platforms do you work with?",
      answer:
        "We are model-agnostic and work with OpenAI, Anthropic Claude, Amazon Bedrock, and open-weight models such as Llama and Mistral. We choose by measured quality, latency, privacy, and cost on your use case, and design systems so the model can change later.",
    },
    {
      question: "How do you keep AI accurate and safe in production?",
      answer:
        "We ground answers in approved sources with citations, validate outputs against schemas, require human approval for sensitive actions, and test every release against an evaluation set built from real cases. Production systems are traced and monitored for quality, drift, and cost.",
    },
    {
      question: "Can AI run inside our own AWS account?",
      answer:
        "Yes, when the use case allows it. Models can run through Amazon Bedrock or self-hosted inference in your AWS account, with retrieval indexes, logs, and application data kept in your environment and protected by least-privilege access.",
    },
    {
      question: "How do we start an AI project with CodetoKloud?",
      answer:
        "Book a 30-minute strategy call. We confirm fit within one business day, then usually recommend an AI opportunity assessment or a focused proof of value on your real data before any larger build.",
    },
  ],

  "/custom-software-development": [
    {
      question: "What kind of software does CodetoKloud build?",
      answer:
        "CodetoKloud builds custom web platforms, customer portals, internal tools and dashboards, APIs and integrations, SaaS products, and mobile apps. Common stacks include React, Next.js, TypeScript, Node.js, Python, PostgreSQL, and React Native, deployed on AWS.",
    },
    {
      question: "Do you build SaaS products from scratch?",
      answer:
        "Yes. We take SaaS products from first release to enterprise readiness, including multi-tenant architecture, authentication with SSO and roles, subscriptions and billing, AI features, observability, and the controls needed for SOC 2.",
    },
    {
      question: "Who owns the code and infrastructure?",
      answer:
        "You do. Repositories, cloud accounts, deployment configuration, and documentation belong to your organization from the first commit, and we plan the handoff so your team can operate and extend the software.",
    },
    {
      question: "Can you take over or improve an existing codebase?",
      answer:
        "Yes. We start with a technical review of the code, architecture, delivery pipeline, and infrastructure, then fix the highest-risk issues first and modernize in stages rather than defaulting to a rewrite.",
    },
    {
      question: "Do you support software after launch?",
      answer:
        "Yes. We offer ongoing development, monitoring, maintenance, security updates, and cloud operations after launch, or a documented handoff to your in-house team.",
    },
  ],

  "/web-solutions": [
    {
      question: "What kind of web solutions do you build?",
      answer:
        "We design and build fast, secure web applications and sites on modern stacks, backed by cloud infrastructure on AWS. That includes customer-facing sites, web apps, dashboards, and APIs.",
    },
    {
      question: "Do you host and maintain the sites you build?",
      answer:
        "Yes. We can deploy your web application on AWS with CI/CD, monitoring, and security, and provide ongoing maintenance, updates, and support after launch.",
    },
    {
      question: "Can you improve the performance and SEO of an existing site?",
      answer:
        "Yes. We audit and improve Core Web Vitals, page speed, accessibility, and technical SEO, and can re-platform slow or fragile sites onto a modern, maintainable stack.",
    },
    {
      question: "Do your web builds scale for traffic spikes?",
      answer:
        "Yes. We architect on AWS so your site handles growth and traffic spikes with autoscaling, caching, and a CDN, without downtime during peak demand.",
    },
    {
      question: "Will we own the code and infrastructure?",
      answer:
        "Yes. You own the code, the AWS account, and the infrastructure. We document and hand over what we build so your team stays in control.",
    },
  ],

  "/aboutus": [
    {
      question: "What does CodetoKloud do?",
      answer:
        "CodetoKloud is an AI automation, software development, and DevOps company. We build AI agents, LLM applications, workflow automation, custom software, and SaaS products, and run the AWS, Kubernetes, and DevOps platforms they depend on.",
    },
    {
      question: "Which industries do you work with?",
      answer:
        "We work with startups, SaaS companies, healthcare organizations, fintech and financial services businesses, professional services firms, and operations-heavy teams that want AI and software they can rely on.",
    },
    {
      question: "Do you work with businesses worldwide?",
      answer:
        "Yes. We collaborate remotely with businesses across different regions and time zones, providing cloud engineering and DevOps support for global teams.",
    },
    {
      question: "Do you provide ongoing support after deployment?",
      answer:
        "Yes. We offer ongoing infrastructure management, monitoring, maintenance, optimization, and technical support after projects go live.",
    },
    {
      question: "How do I get started with CodetoKloud?",
      answer:
        "Contact us through our website to discuss your project. We'll review your requirements, recommend an approach, and provide a roadmap for implementation.",
    },
  ],
};
