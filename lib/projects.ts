/**
 * AI and software project portfolio shown on /case-studies (#portfolio) and
 * referenced from service pages and the homepage.
 *
 * Source: the team's recorded project demos. Rules:
 * - Clients stay anonymous unless they approved being named.
 * - Only features and numbers stated by the project team.
 * - Proofs of concept, demos, MVPs, and white-label products carry a status.
 *
 * Projects with a full write-up link to their case study via `href`; those
 * are listed in the case study groups instead of the portfolio grid.
 */

export type ProjectCategory =
  | "AI agents and automation"
  | "AI document and data processing"
  | "SaaS and web platforms"
  | "Mobile apps";

export interface Project {
  /** Anchor id on /case-studies, e.g. /case-studies#ai-invoice-intake-quickbooks */
  id: string;
  category: ProjectCategory;
  /** Industry or domain label. */
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Honest status when it is not a delivered client build. */
  status?: string;
  /** A number stated by the project team. */
  metric?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "AI agents and automation",
  "AI document and data processing",
  "SaaS and web platforms",
  "Mobile apps",
];

export const PROJECTS: Project[] = [
  // AI agents and automation
  {
    id: "ai-invoice-intake-quickbooks",
    category: "AI agents and automation",
    tag: "Finance operations",
    title: "AI invoice intake from email to QuickBooks",
    summary:
      "An automation watches an Outlook inbox, uses Claude to classify invoices and extract details such as the vendor, saves the document to Dropbox, and creates the bill in QuickBooks.",
    highlights: [
      "Triggered by new emails in Outlook",
      "Invoice data classified and extracted by AI",
      "Bill created in QuickBooks with the source file stored in Dropbox",
    ],
    stack: ["n8n", "Claude", "Microsoft Outlook", "Dropbox", "QuickBooks"],
    metric: "About 10 to 15 hours of manual data entry removed per week",
  },
  {
    id: "ai-sales-proposals",
    category: "AI agents and automation",
    tag: "Hospitality and wellness",
    title: "Personalized sales proposals from call transcripts",
    summary:
      "For a high-end retreat business, one button after a sales call pulls the call transcript, searches it through a Pinecone vector store, matches the client's goals to packages in Airtable, and has Claude write a tailored proposal.",
    highlights: [
      "Proposal assembled from 14 to 15 Google Docs templates",
      "Delivered without manual writing",
      "Added to the client's existing Make setup instead of replacing it",
    ],
    stack: ["n8n", "Make", "Read AI", "Pinecone", "Airtable", "Claude", "Google Docs"],
  },
  {
    id: "ai-social-dm-sales-agent",
    category: "AI agents and automation",
    tag: "Social selling",
    title: "AI sales agent for Instagram and Facebook DMs",
    summary:
      "A SaaS product that answers direct messages like a trained sales rep, knows the product catalog, tracks which ad each lead came from, and sends follow-ups automatically a few days later.",
    highlights: [
      "Tracked links for each Facebook and Instagram ad",
      "Leads, conversions, products, and analytics in one dashboard",
      "Playground for testing the AI's replies",
    ],
    stack: ["Claude API", "ManyChat", "Facebook", "Instagram"],
    status: "MVP in development",
  },
  {
    id: "ai-voice-booking-agent",
    category: "AI agents and automation",
    tag: "Appointments",
    title: "AI voice agent that books into GoHighLevel",
    summary:
      "A phone agent that collects the caller's name and number, checks real-time calendar availability, offers the closest open time when the requested one is taken, and books the appointment in GoHighLevel.",
    highlights: [
      "Creates and searches contacts through GoHighLevel functions",
      "Books through a private integration with calendar scopes",
      "Confirms the time and time zone with the caller",
    ],
    stack: ["Voice AI", "GoHighLevel"],
    status: "In-house demo",
  },
  {
    id: "ai-operations-assistant",
    category: "AI agents and automation",
    tag: "Productivity",
    title: "AI assistant for tasks, expenses, and calendar",
    summary:
      "A personal operations app built for a client. Users manage tasks, expenses, notes, and reminders by describing what they want, and the agent finds the right action and updates that part of the system.",
    highlights: [
      "Create, update, delete, and look up records in plain language",
      "Google Calendar integration for meetings",
      "AI-generated daily briefing on the dashboard",
    ],
    stack: ["AI agent", "Google Calendar"],
  },
  {
    id: "ai-video-interviews",
    category: "AI agents and automation",
    tag: "Hiring",
    title: "AI video interview and screening platform",
    summary:
      "Candidates apply for roles and complete a camera and microphone interview run by AI. Staff schedule interviews, choose question areas, count, and length, and receive an AI scorecard with a recommendation.",
    highlights: [
      "Job listings, applications, and CV upload",
      "Staff portal that tracks each candidate from applied to completed",
      "Scorecard ready within 5 to 10 minutes of the interview",
    ],
    stack: ["Claude"],
  },
  {
    id: "ai-real-estate-brokerage",
    category: "AI agents and automation",
    tag: "Real estate",
    title: "AI-powered real estate brokerage website",
    summary:
      "Buyers search in plain English and get homes ranked by match, with reasons. A 24/7 assistant answers questions from listing data, books viewings, and captures qualified leads in the chat.",
    highlights: [
      "Valuations based on comparable sales, plus instant seller estimates",
      "Agent console where every lead is scored and summarized",
      "AI-drafted follow-up emails and listing copy",
    ],
    stack: ["AI search", "AI assistant", "Lead scoring"],
    status: "White-label product",
  },
  {
    id: "agency-crm-onboarding",
    category: "AI agents and automation",
    tag: "Marketing agencies",
    title: "Agency sales CRM with automated client onboarding",
    summary:
      "Leads from Meta lead ads are scored, assigned, and followed up automatically. Marking a deal won sends the contract, invoice, and welcome email, creates a Slack channel, and assigns the team.",
    highlights: [
      "Branded portal where clients sign, pay, complete intake, grant ad-account access, and book kickoff",
      "Live onboarding progress with missing items flagged",
      "Automatic reminders for outstanding steps",
    ],
    stack: ["Meta lead ads", "Slack"],
  },

  // AI document and data processing
  {
    id: "ai-construction-takeoff",
    category: "AI document and data processing",
    tag: "Construction",
    title: "AI quantity takeoff from architectural drawings",
    summary:
      "An estimating application that reads very large architectural, mechanical, electrical, and plumbing drawings, maps symbols from the schedule sheet back onto the plans, and produces a quantity takeoff report.",
    highlights: [
      "Counts doors by type and measures wall and footing lengths to scale",
      "Estimators can correct any detection and the totals update",
      "Handles drawing sheets of about 16,000 by 16,000 pixels",
    ],
    stack: ["AI vision", "Full-stack web application"],
    metric: "About 95% model accuracy, with estimators reviewing the rest",
  },
  {
    id: "retail-data-validation",
    category: "AI document and data processing",
    tag: "Retail analytics",
    title: "Retail product data pipeline with coverage checks",
    summary:
      "For an analytics team, each retailer scraping job is checked against the expected product count. Jobs with low coverage are held for review and can be retried with an alternate extraction strategy.",
    highlights: [
      "Same normalized product structure whichever method collected the data",
      "Human approval recorded in an audit trail before data moves downstream",
      "Missing prices or images flagged per field, then exported to Excel",
    ],
    stack: ["AI extraction", "Data validation", "Excel export"],
    status: "Proof of concept",
  },
  {
    id: "marketing-performance-dashboard",
    category: "AI document and data processing",
    tag: "Marketing analytics",
    title: "Real-time marketing dashboard with an AI chatbot",
    summary:
      "Real-time data ingestion from CRM and marketing platform APIs into one dashboard of performance metrics, campaigns, and lifecycle messaging, with an AI chatbot built into the dashboard.",
    highlights: [
      "Multiple APIs ingested in real time",
      "Campaign and lifecycle views with charts",
      "AI chatbot alongside the metrics",
    ],
    stack: ["CRM APIs", "Marketing platform APIs", "AI chatbot"],
  },

  // SaaS and web platforms
  {
    id: "enterprise-operations-workspace",
    category: "SaaS and web platforms",
    tag: "Internal tools",
    title: "Enterprise operations workspace with AI invoice checks",
    summary:
      "One workspace for subscriptions, HR, and internal resources. An invoice verification tool uses AI and OCR to compare invoices with purchase orders, including scanned images, so discrepancies are easy to spot.",
    highlights: [
      "Employees, payroll, leave requests, allowances, and balances",
      "Permissions per area with no access, view, or edit",
      "Audit logs, announcements, and a shared tools and links directory",
    ],
    stack: ["AI", "OCR", "Role-based access control"],
  },
  {
    id: "property-listing-marketplace",
    category: "SaaS and web platforms",
    tag: "Real estate",
    title: "Global property listing marketplace",
    summary:
      "Owners list homes for rent or sale with photos and details, choose where to publish, and pay to boost listings. Buyers search by country, view maps and property details, save favorites, and chat with sellers.",
    highlights: [
      "Paid listing boosts with start date, duration, and daily spend",
      "Buyer and seller chat with PDF sharing",
      "Clerk authentication, saved cards, and privacy settings",
    ],
    stack: ["Clerk", "Maps", "Payments"],
    status: "Live",
  },

  // Mobile apps
  {
    id: "fitness-training-app",
    category: "Mobile apps",
    tag: "Health and fitness",
    title: "Subscription fitness and training app",
    summary:
      "A men's health app with onboarding, monthly, yearly, and course purchases through App Store and Google Play billing, video training, courses with quizzes, daily scores, streaks, and leaderboards.",
    highlights: [
      "Content unlocks by subscription",
      "Training videos served from the backend",
      "Released through TestFlight to the App Store and Google Play",
    ],
    stack: ["iOS", "Android", "App Store billing", "Google Play Billing"],
  },
  {
    id: "enthusiast-community-app",
    category: "Mobile apps",
    tag: "Automotive community",
    title: "Car enthusiast community and marketplace app",
    summary:
      "A React Native and Expo app with upcoming events, RSVPs, directions, attendee lists and profiles, a marketplace for listings, forum posts, and chat.",
    highlights: [
      "Live on the App Store and Google Play",
      "TestFlight for testing and distribution",
      "Event RSVPs with directions and attendees",
    ],
    stack: ["React Native", "Expo"],
    status: "Live on App Store and Google Play",
  },
  {
    id: "bluetooth-dive-log-app",
    category: "Mobile apps",
    tag: "Sports devices",
    title: "Bluetooth dive log app for iOS",
    summary:
      "A SwiftUI app that downloads dives from a dive computer over Bluetooth LE through a C library, pairs with a 6-digit code, configures the device, and reconnects automatically if the link drops mid-download.",
    highlights: [
      "Interactive depth profiles with deco and safety-stop markers",
      "UDDF and CSV export",
      "Swift 6 strict concurrency, SwiftData, unit tests, no third-party dependencies",
    ],
    stack: ["Swift 6", "SwiftUI", "SwiftData", "Bluetooth LE"],
  },
  {
    id: "on-device-pedestrian-safety",
    category: "Mobile apps",
    tag: "On-device AI",
    title: "Offline pedestrian safety app with on-device AI",
    summary:
      "Watches the path ahead while you walk and warns with vibration, sound, and voice. Detection runs on the phone with no internet connection, and pictures never leave the device.",
    highlights: [
      "Camera starts after 3 seconds of walking and stops after 5 seconds still",
      "At least one alert type always stays on",
      "Adjustable sensitivity, light and dark themes, and large text",
    ],
    stack: ["On-device ML", "Motion sensors"],
  },
];
