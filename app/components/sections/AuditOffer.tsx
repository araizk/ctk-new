import BookCall from "@/app/components/sections/BookCall";

/**
 * Focused review offer. Gives contact-page visitors a concrete reason to fill
 * out the form instead of a generic "contact us". Sits
 * above the contact form.
 */
const includes = [
  {
    title: "AI automation opportunities",
    body: "Identify the workflows where AI agents or automation can save the most time, and what it takes to run them safely.",
  },
  {
    title: "Software and product builds",
    body: "Scope a custom platform, SaaS product, web or mobile app, or AI feature, with a realistic first release.",
  },
  {
    title: "DevOps, cloud, and Kubernetes",
    body: "Find friction in delivery, reliability, AWS architecture, Amazon EKS operations, and cloud cost.",
  },
  {
    title: "Security and compliance",
    body: "Discuss access, encryption, logging, and evidence for SOC 2, HIPAA, or PCI DSS, including for AI systems.",
  },
];

export default function AuditOffer() {
  return (
    <section className="px-4 md:px-36 py-14 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <span className="inline-block text-xs font-semibold tracking-wider text-[#16212e] bg-[#16212e]/10 rounded-full px-4 py-1.5 mb-4">
          FOCUSED REVIEW · NO OBLIGATION
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          What the strategy call covers
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mb-10">
          Bring the workflow, product, or platform that matters most. We will
          confirm fit within one business day, schedule a focused 30-minute
          conversation, and use it to identify three practical next steps.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {includes.map((item) => (
            <div key={item.title} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16212e] text-white text-sm font-bold"
              >
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="text-gray-800 font-medium">
            Tell us what you want to build, automate, or fix in the form below.
          </p>
          <BookCall label="Prefer to talk now? Book a call" />
        </div>
      </div>
    </section>
  );
}
