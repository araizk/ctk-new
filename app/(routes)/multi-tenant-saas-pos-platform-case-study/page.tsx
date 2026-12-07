import ProCaseStudy, { type ProCaseStudyData } from "@/app/components/sections/ProCaseStudy";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/multi-tenant-saas-pos-platform-case-study");

const data: ProCaseStudyData = {
  path: "/multi-tenant-saas-pos-platform-case-study",
  title: "Multi-Tenant SaaS for Barbershops with Booking, POS, and Stripe",
  metaDescription:
    "A multi-tenant SaaS for barbershops with booking, waitlists, kiosk check-in, point of sale, split tips, inventory, reports, and Stripe payouts.",
  published: "2026-11-30",
  hero: {
    eyebrow: "Case study · SaaS for barbershops",
    title: "A multi-tenant SaaS that runs the barbershop, from booking to payout.",
    highlight: "multi-tenant SaaS",
    intro:
      "A multi-tenant SaaS for barbershops where each shop gets its own admin, locations, staff roles, booking, walk-in queue, point of sale, inventory, and reports, with Stripe handling payments and payouts.",
    status: "Client project · in active development",
  },
  flow: {
    title: "tenant lifecycle · multi-tenant SaaS",
    steps: [
      {
        icon: "users",
        title: "Onboard the tenant",
        meta: "Super user creates the shop and assigns its admin",
        body: "A super user onboards each barbershop as a tenant and assigns a tenant admin. That admin then logs in and manages the shop's services, staff, and settings.",
      },
      {
        icon: "wrench",
        title: "Configure the shop",
        meta: "Hours, locations, services, tips, staff titles",
        body: "The tenant admin sets the company profile, business hours, locations, services, staff titles, FAQs, and point of sale and payment settings such as tip percentages. Every tenant can run its own hours and rules.",
      },
      {
        icon: "timer",
        title: "Book or join the queue",
        meta: "Online booking, kiosk, or front desk",
        body: "Customers book online by location from their own dashboard, walk-ins check in on a tablet in kiosk mode, and staff can check customers in manually. A TV display shows the queue, the average wait, and how many customers were served today.",
      },
      {
        icon: "receipt",
        title: "Check out at the POS",
        meta: "Cash, card, or card reader, with split tips",
        body: "Staff sell services and products at the point of sale and take payment by cash, card, or a card reader. On card payments they can add tips, split them across several service providers, or skip them.",
        human: true,
        humanLabel: "Staff action",
      },
      {
        icon: "dashboard",
        title: "Reconcile the register",
        meta: "Daily cash summary, refunds, tip refunds",
        body: "Cash payments flow into an open register with a daily summary. Refunds and tip refunds are recorded too, so each day's register can be reviewed in full.",
      },
      {
        icon: "chart",
        title: "Report and pay out",
        meta: "Sales, tax CSV, commissions, Stripe payouts",
        body: "Reports cover total sales, top providers, top products, appointments, revenue, a tax report exported as CSV, and commission reports that show each provider's tips by cash or online payment. Stripe handles payments, payouts, and tax settings by area and tax code.",
      },
    ],
  },
  glance: [
    { label: "Product", value: "Multi-tenant SaaS for barbershops" },
    {
      label: "Who uses it",
      value: "Super users, shop admins, service providers, receptionists, and customers",
    },
    {
      label: "What we built",
      value: "Booking, walk-in queue, point of sale, inventory, reporting, and Stripe payments",
    },
    { label: "Status", value: "Client project, in active development" },
  ],
  challenge: {
    heading: "Every shop runs differently. They all need the same core system.",
    paragraphs: [
      "The client wanted one platform that many barbershops could use, each with its own staff, locations, business hours, services, and payment settings. A shop with several locations needed to manage all of them from one account.",
      "The daily work covers a lot of ground: appointments and walk-ins, checkout with tips shared between providers, a cash register, stock, suppliers, commissions, and tax reporting. Each role, from receptionist to service provider, needed access to the parts of the system that match their job.",
    ],
    before: [
      "Walk-in customers have no clear view of the queue or the wait",
      "Tips are hard to split when several providers serve one customer",
      "Cash, refunds, and tip refunds need a daily reconciliation",
      "Commissions and tax figures have to be pulled together for reporting",
    ],
    after: [
      "Kiosk check-in and a TV display show the queue, average wait, and customers served today",
      "Card tips can be split across several service providers or skipped",
      "An open register tracks cash payments with a daily summary, refunds, and tip refunds",
      "Commission, revenue, and tax reports, with the tax report exported as CSV",
    ],
  },
  built: {
    heading: "One platform, configured per shop and per location.",
    intro:
      "Every tenant gets the same feature set, shaped by its own settings, roles, and locations.",
    items: [
      {
        icon: "layers",
        title: "Tenant onboarding and settings",
        body: "A super user onboards each barbershop and assigns its admin. Every tenant has its own profile, business hours, services, staff titles, FAQs, and payment settings, and can run multiple locations under one account.",
      },
      {
        icon: "timer",
        title: "Appointments, waitlist, and walk-ins",
        body: "Appointments are organized per service provider, with a waitlist, manual check-in from the staff dashboard, a tablet kiosk mode for walk-ins, and a TV display for queue position and average waiting time.",
      },
      {
        icon: "receipt",
        title: "Point of sale with split tips",
        body: "Staff sell services and products and take payment by cash, card, or a card reader. Card payments can include tips, which can be split across multiple service providers or skipped.",
      },
      {
        icon: "database",
        title: "Inventory and purchasing",
        body: "Product stock, corporate products alongside the shop's own local products, suppliers and manufacturers linked to products, and purchase orders that keep a purchasing history.",
      },
      {
        icon: "chart",
        title: "Reports and commissions",
        body: "Total sales, top providers, top products, appointments, revenue, a CSV tax report, and commission reports that break down each provider's tips by cash or online payment for a given day.",
      },
      {
        icon: "lock",
        title: "Roles and customer booking",
        body: "Role-based access for admins, service providers, and receptionists, plus a customer dashboard where clients book appointments at the location they choose.",
      },
    ],
  },
  howItWorks: {
    heading: "From a new tenant to a reconciled day.",
    intro:
      "The path a shop follows on the platform, from onboarding through daily checkout and reporting.",
  },
  safeguards: {
    heading: "Built so many shops can share one platform.",
    intro:
      "The design keeps each tenant's settings, staff access, and money flows organized and traceable.",
    items: [
      "Every tenant is onboarded by a super user and gets its own admin account, so each shop starts with a clear owner.",
      "Role-based access gives receptionists and service providers the parts of the system their job needs.",
      "Business hours, tips, payment settings, and services are configured per tenant instead of hard-coded.",
      "Cash payments, refunds, and tip refunds are recorded in the register with a daily summary.",
      "Stripe handles card payments, payouts, and tax settings by area and tax code.",
    ],
  },
  results: {
    heading: "A complete system for running each shop.",
    intro:
      "The platform is in active development with the client. Delivered so far:",
    items: [
      "Tenant onboarding with a dedicated admin per shop and multiple locations per tenant",
      "Customer booking by location, plus a waitlist, manual check-in, kiosk mode, and a TV queue display for walk-ins",
      "Point of sale for services and products with cash, card, and card reader payments and split tips",
      "A cash register with daily summaries, refunds, and tip refunds",
      "Inventory, suppliers, manufacturers, and purchase orders",
      "Sales, revenue, commission, and CSV tax reports, with Stripe payments, payouts, and tax settings",
    ],
    metrics: [
      "Multi-location tenants",
      "Role-based access",
      "Split tips across providers",
      "CSV tax export",
    ],
  },
  stack: [
    {
      label: "Payments",
      items: ["Stripe", "Stripe payouts", "Stripe tax settings", "Card reader checkout"],
    },
    {
      label: "Platform",
      items: ["Multi-tenant architecture", "Role-based access control", "Multi-location support"],
    },
    {
      label: "Interfaces",
      items: [
        "Admin dashboard",
        "Staff dashboard",
        "Kiosk mode",
        "TV queue display",
        "Customer booking portal",
      ],
    },
    {
      label: "Reporting",
      items: ["CSV tax export", "Commission reports", "Revenue reports"],
    },
  ],
  related: [
    {
      label: "SaaS development",
      href: "/saas-development",
      description: "Multi-tenant SaaS products from first release to enterprise readiness.",
    },
    {
      label: "Custom software development",
      href: "/custom-software-development",
      description: "Web platforms, portals, internal tools, and integrations.",
    },
    {
      label: "Web application development",
      href: "/web-solutions",
      description: "Responsive web applications and dashboards.",
    },
    {
      label: "AI leasing renewal agent",
      href: "/ai-leasing-renewal-agent-case-study",
      description: "A property operations platform with an AI renewal agent.",
    },
  ],
  cta: {
    heading: "Building a multi-tenant SaaS?",
    body: "Tell us about your tenants, roles, and payment flows. We will map the platform and the first release with you.",
  },
};

export default function Page() {
  return <ProCaseStudy data={data} />;
}
