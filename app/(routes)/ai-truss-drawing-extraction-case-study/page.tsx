import ProCaseStudy, { type ProCaseStudyData } from "@/app/components/sections/ProCaseStudy";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/ai-truss-drawing-extraction-case-study");

const data: ProCaseStudyData = {
  path: "/ai-truss-drawing-extraction-case-study",
  title: "AI Truss Drawing Extraction and Labor Estimating for a Truss Manufacturer",
  metaDescription:
    "How we built an AI reader that pulls truss data from engineering and shop drawings, cross-checks every value, and flags uncertain ones for review.",
  published: "2026-11-30",
  hero: {
    eyebrow: "Case study · Construction manufacturing",
    title: "AI drawing extraction for truss estimating that never guesses.",
    highlight: "never guesses",
    intro:
      "A truss manufacturer's estimators copied quantities, pitches, and spans by hand from hundreds of drawing pages before every quote. We built an application that reads each truss from the drawings, cross-checks the values, and sends anything uncertain to a person instead of guessing.",
    status: "Client project · in active development",
  },
  flow: {
    title: "truss drawing extraction · simplified",
    steps: [
      {
        icon: "file",
        title: "Upload the job drawings",
        meta: "Engineering and shop drawings",
        body: "An estimator uploads the drawings for a job. Drawing sets often run to hundreds of pages and come from five different truss design programs.",
      },
      {
        icon: "search",
        title: "Classify the drawings",
        meta: "Source program, pages to read or skip",
        body: "A background job identifies which design program each drawing came from, which pages hold truss data, and which pages to set aside.",
      },
      {
        icon: "scan",
        title: "Read every truss",
        meta: "Quantity, pitch, span, plates, members",
        body: "The reader pulls each truss's quantity, pitch, span, overhangs, ply count, joints, and plates, plus every member's size, grade, species, length, and cut angles.",
      },
      {
        icon: "eye",
        title: "OCR fallback for images",
        meta: "AWS Textract, flagged with a warning",
        body: "When a value sits inside an image and can't be read as text, it goes to OCR through AWS Textract. OCR-read values keep a warning so the user knows to check them.",
      },
      {
        icon: "scale",
        title: "Cross-check the values",
        meta: "Shop drawing vs engineering drawing",
        body: "The app recalculates derived values and compares the shop drawing with the engineering drawing. A truss is approved automatically only when every check agrees.",
      },
      {
        icon: "check",
        title: "Review and approve",
        meta: "Anything uncertain needs review",
        body: "Trusses that fail a check, or that include OCR-read values, are marked as needing review. The user verifies them against the drawing and approves them. The application does not approve those on its own.",
        human: true,
      },
      {
        icon: "gauge",
        title: "Estimate labor",
        meta: "The client's own labor rules",
        body: "Approved trusses feed a labor estimate driven by labor group rules. The client enters and edits its own formulas, which remain its private property.",
      },
    ],
  },
  glance: [
    { label: "Client", value: "A truss manufacturer" },
    {
      label: "Challenge",
      value: "Hand-copying truss data from hundreds of drawing pages before every quote",
    },
    {
      label: "What we built",
      value: "An AI drawing reader with cross-checks, OCR fallback, a review queue, and labor estimating",
    },
    { label: "Platform", value: "Web application with AWS Textract for OCR" },
  ],
  challenge: {
    heading: "Every quote started with hours of copying numbers by hand.",
    paragraphs: [
      "Trusses are the wooden frames that hold up roofs and floors. They are built in truss plants and are common across North America and Europe. Before a plant can quote a job, someone has to go through the drawing for every truss in it.",
      "Those drawing sets are often hundreds of pages long and come from five different design programs, each with its own layout. Someone had to copy the quantity, slope, span, and the rest of the details by hand, and it took hours for every job.",
      "The client needed software that could read the drawings accurately and would admit when it was unsure, rather than produce a confident wrong number.",
    ],
    before: [
      "Truss data copied by hand from hundreds of drawing pages",
      "Five design programs, each with a different drawing layout",
      "Shop and engineering drawings compared by eye",
      "Hours of work before a quote could start",
    ],
    after: [
      "Drawings uploaded and every truss read automatically",
      "Values recalculated and checked against both drawings",
      "Uncertain and OCR-read values routed to a person for approval",
      "Approved trusses feed a labor estimate built on the client's own rules",
    ],
  },
  built: {
    heading: "An AI drawing reader built around verification.",
    intro:
      "The application does the reading, the arithmetic, and the comparison work. People make the calls the software can't be sure about.",
    items: [
      {
        icon: "search",
        title: "Drawing classification",
        body: "A background job identifies the design program behind each drawing and decides which pages to read and which to set aside, so the reader only works on truss data.",
      },
      {
        icon: "scan",
        title: "Truss data extraction",
        body: "For every truss the reader captures quantity, pitch, span, overhangs, ply count, joints, and plates, plus each member's size, grade, species, overall length, and cut angles, labeled as top chord, web, or bottom chord.",
      },
      {
        icon: "eye",
        title: "OCR fallback with AWS Textract",
        body: "Values embedded as images are sent to AWS Textract. Every OCR-read value keeps a warning on screen so the user knows it needs a second look.",
      },
      {
        icon: "scale",
        title: "Cross-calculation checks",
        body: "Derived values are rebuilt from their parts. Joints times two plates per joint gives the plates per truss, and plates times quantity gives total production plates, which must match the sum on the drawing.",
      },
      {
        icon: "check",
        title: "Review queue and approvals",
        body: "A truss is approved automatically only when the shop drawing and the engineering drawing agree and every check passes. Everything else is marked as needing review for a person to approve.",
      },
      {
        icon: "gauge",
        title: "Configurable labor estimating",
        body: "Labor estimates run on labor group rules that the client maintains. The client enters and edits its own formulas, which stay its private property.",
      },
    ],
  },
  howItWorks: {
    heading: "From uploaded drawings to an approved job.",
    intro:
      "Every job moves through the same steps. The reader handles the volume, and a person signs off on anything it can't confirm.",
  },
  safeguards: {
    heading: "Built to never guess.",
    intro:
      "In estimating, a confident wrong number costs more than a blank one. These decisions keep the reader honest.",
    items: [
      "Automatic approval only when the shop drawing and engineering drawing agree and every cross-check passes.",
      "Anything that fails a check is marked as needing review instead of being filled in with a best guess.",
      "Values read through AWS Textract OCR always carry a warning and need a person to approve them.",
      "The printed source value appears under each field, so users can see what was read verbatim and what was calculated.",
      "The reader separates span from overall truss length and accounts for overhangs, one of the hardest parts of the drawings to read correctly.",
      "Labor formulas stay with the client, entered and edited through the labor rules screen.",
    ],
  },
  results: {
    heading: "Estimators review the drawings instead of retyping them.",
    intro:
      "The application is in active development with the client. This is what it does today.",
    items: [
      "Reads truss drawings from five design programs and pulls out every truss in a job.",
      "Imports a job's trusses into the project with one click once they have been read.",
      "Approves trusses automatically when the shop and engineering drawings agree, and flags the rest for review.",
      "Handles image-only content through AWS Textract OCR with a visible warning.",
      "Gives estimators, production managers, and owners one place to check truss data before quoting.",
      "Feeds approved trusses into labor estimates built on the client's own rules.",
    ],
    metrics: [
      "5 design programs supported",
      "Shop vs engineering cross-check",
      "AWS Textract OCR fallback",
    ],
  },
  stack: [
    { label: "AI and document processing", items: ["AI drawing reader", "AWS Textract OCR"] },
    {
      label: "Application",
      items: [
        "Web application",
        "Background processing jobs",
        "Review and approval workflow",
        "Configurable labor rules",
      ],
    },
    {
      label: "Inputs",
      items: ["Engineering drawings", "Shop drawings", "Five truss design programs"],
    },
  ],
  related: [
    {
      label: "AI workflow automation",
      href: "/ai-workflow-automation",
      description: "Document processing and back-office work connected to your systems.",
    },
    {
      label: "Generative AI development",
      href: "/generative-ai-development",
      description: "LLM applications grounded in your own data.",
    },
    {
      label: "Custom software development",
      href: "/custom-software-development",
      description: "Web platforms and internal tools built to run in production.",
    },
    {
      label: "AI invoice capture for Odoo",
      href: "/ai-invoice-capture-odoo-case-study",
      description: "Another AI document extraction project with validation built in.",
    },
    {
      label: "AI automation and development",
      href: "/ai",
      description: "Our full AI practice, from agents to LLMOps.",
    },
  ],
  cta: {
    heading: "Have documents your team still reads by hand?",
    body: "Tell us what the documents are and where the data needs to go. We'll tell you what an AI reader can handle and where a person should stay in the loop.",
  },
};

export default function Page() {
  return <ProCaseStudy data={data} />;
}
