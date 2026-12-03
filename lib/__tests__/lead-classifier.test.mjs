import { classifyLead } from "../lead-classifier.ts";

const cases = [
  // --- real buyers: must all be "lead" ---
  ["lead", { name: "Sarah Chen", email: "sarah.chen@acmehealth.com", company: "Acme Health",
    topic: "Kubernetes / EKS",
    message: "We're running EKS across three clusters and our AWS bill jumped 40% last quarter. Looking for help with a cost review." }],
  ["lead", { name: "Mike Torres", email: "mtorres@gmail.com", company: "Torres Logistics",
    message: "Need help migrating our on-prem workloads to AWS. Who can I talk to about pricing?" }],
  ["lead", { name: "Priya Nair", email: "priya@fintechco.io", company: "FintechCo",
    topic: "Security & compliance", message: "We need SOC 2 readiness on AWS before our Series B." }],
  ["lead", { name: "Dan Wu", email: "dan@example.com", message: "" }],
  ["lead", { name: "Ops Lead", email: "ops@hospitalgroup.org", company: "Hospital Group",
    message: "We provide healthcare services and need HIPAA hardening on our AWS account." }],

  // Software and AI buyers who describe the vendor they want. These read like
  // pitches to the vendor patterns and must still land as "lead".
  ["lead", { name: "Jane Doe", email: "jane@acme.com", company: "Acme",
    topic: "Custom software or SaaS",
    message: "We are a SaaS startup and need a software development company to build our MVP with AI features." }],
  ["lead", { name: "Jane Doe", email: "jane@acme.com", company: "Acme",
    message: "We're looking for an app development agency to build our mobile app. Can you share pricing? https://ourstartup.com" }],
  ["lead", { name: "Jane Doe", email: "jane@acme.com", company: "Acme",
    topic: "Generative AI / LLM app",
    message: "We want to hire developers to add a RAG chatbot to our web app. Our company is a mid-size insurance broker." }],

  // --- agencies pitching us: must be "vendor_pitch" ---
  ["vendor_pitch", { name: "Rahul", email: "rahul@webdevpros.in", company: "WebDevPros",
    message: "We are a software development company with dedicated developers available. We would love to work with you. Check our portfolio at https://webdevpros.in" }],
  ["vendor_pitch", { name: "Alex", email: "alex@seoboost.co", company: "SEOBoost",
    message: "Our team provides SEO services to get you on the first page of Google with quality backlinks at affordable rates." }],
  ["vendor_pitch", { name: "Vik", email: "vik@aidevshop.io", company: "AIDevShop",
    message: "We are an AI development company and our team can help you build AI agents. We would like to partner with you. Portfolio: https://aidevshop.io" }],
  ["vendor_pitch", { name: "Sana", email: "sana@techstaff.pk", company: "TechStaff",
    message: "We offer staff augmentation and bench resources. Hire dedicated developers from our team." }],

  // --- job seekers: must be "job_application" ---
  ["job_application", { name: "Ahmed Khan", email: "ahmed.khan@gmail.com",
    message: "I am a DevOps engineer with 4 years of experience. I am looking for a job opportunity, my resume is attached." }],
  ["job_application", { name: "Fatima", email: "fatima123@gmail.com",
    message: "Do you have any openings? Interested in joining your team as a cloud engineer." }],
  ["job_application", { name: "Raj", email: "raj@gmail.com", message: "Applying for the position of AWS Architect. CV attached." }],

  // --- outright spam: must be "spam" ---
  ["spam", { name: "http://cheapmeds.ru", email: "xk39fj2k9dks@mailinator.com",
    message: "bitcoin doubling casino offer http://a.ru http://b.ru http://c.ru" }],
  ["spam", { name: "Bot", email: "user9384726@guerrillamail.com", message: "forex signals loan offer" }],
];

let pass = 0, fail = 0;
for (const [expected, input] of cases) {
  const r = classifyLead(input);
  const ok = r.classification === expected;
  if (ok) pass++;
  else fail++;
  const mark = ok ? "PASS" : "FAIL";
  console.log(`${mark}  expected=${expected.padEnd(16)} got=${r.classification.padEnd(16)} score=${r.score} qualified=${r.qualified}`);
  if (!ok) console.log(`      input: ${JSON.stringify(input.message || "").slice(0, 90)}`);
  if (!ok) console.log(`      reasons: ${r.reasons.join(" | ")}`);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
