import ProServicePage, {
  type ProServiceData,
} from "@/app/components/sections/ProServicePage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/mobile-app");

const data: ProServiceData = {
  path: "/mobile-app",
  hero: {
    eyebrow: "Mobile app development company",
    title: "Mobile app development for iOS and Android, built to ship.",
    highlight: "built to ship",
    intro:
      "CodetoKloud designs and builds native and cross-platform mobile apps with React Native, Expo, and SwiftUI, together with the secure backend, offline sync, store releases, and monitoring they depend on. Add AI where it helps users, from document capture to detection that runs on the phone, and keep ownership of the code, store accounts, and cloud accounts.",
    primaryCta: { label: "Discuss a mobile product", href: "/contact" },
    secondaryCta: { label: "See what we build", href: "#svc-caps" },
  },
  console: {
    title: "example run · mobile release pipeline",
    lines: [
      { kind: "cmd", text: "npm run release -- --platform ios,android" },
      { kind: "step", text: "ci: type-check, unit and UI tests", meta: "actions" },
      { kind: "step", text: "api: contract tests against staging backend", meta: "aws" },
      { kind: "step", text: "offline: queued edits sync after reconnect", meta: "e2e" },
      { kind: "warn", text: "new camera permission → privacy copy review", meta: "gate" },
      { kind: "ok", text: "ios build uploaded to TestFlight", meta: "testflight" },
      { kind: "ok", text: "android build on internal testing track", meta: "play console" },
      { kind: "info", text: "crash reporting and analytics tagged to release", meta: "monitor" },
    ],
    footerLeft: "react native · swiftui · aws",
    footerRight: "EXAMPLE RUN",
  },
  answer: {
    question: "What does a mobile app development company do?",
    answer:
      "A mobile app development company turns a product goal into software that works on supported phones and tablets. The work covers product scope, mobile UX, native or cross-platform engineering, backend APIs, device testing, App Store and Google Play releases, analytics, and support after launch.",
    detail:
      "CodetoKloud treats the app, the cloud backend, the release pipeline, and the support model as one product. We choose between native and cross-platform after reviewing the device features the app needs, performance, delivery speed, your team's skills, and the expected life of the application. The same engineers build the APIs, CI/CD, and AWS infrastructure behind the app.",
    facts: [
      { label: "Platforms", value: "iOS and Android, native or cross-platform" },
      { label: "Frameworks", value: "React Native with Expo, Swift and SwiftUI, and Flutter or Kotlin where they fit" },
      { label: "Shipped with", value: "Secure backend APIs, offline behavior, CI/CD, crash reporting, and store releases" },
      { label: "Ownership", value: "Your repositories, store accounts, and cloud accounts from the start" },
    ],
  },
  capabilities: {
    eyebrow: "Mobile services",
    heading: "The app, the backend, and the release path from one team.",
    intro:
      "A successful launch needs more than screens. Every mobile engagement covers the product decisions, the engineering on and off the device, and the process for getting releases into users' hands.",
    items: [
      {
        icon: "route",
        title: "Product scope and platform choice",
        body: "Define the users, core journeys, device needs, and integrations, then choose native iOS and Android or a cross-platform approach for clear reasons.",
        points: ["Launch scope and success measures", "Native vs cross-platform decision", "Integration and data review"],
      },
      {
        icon: "users",
        title: "Mobile UX and prototypes",
        body: "Touch-first flows, navigation, and states designed and tested as clickable prototypes before the largest engineering investment.",
        points: ["User journeys and wireframes", "Interactive prototypes", "Accessible text sizes and themes"],
        href: "/ui-ux",
      },
      {
        icon: "mobile",
        title: "iOS and Android engineering",
        body: "Maintainable app code in React Native and Expo or native Swift and SwiftUI, including permissions, notifications, and platform-specific behavior.",
        points: ["React Native and Expo", "Swift, SwiftUI, and SwiftData", "Push notifications and deep links"],
      },
      {
        icon: "server",
        title: "Backend, APIs, and offline sync",
        body: "Authentication, APIs, data, file handling, and notifications on AWS, with offline storage and sync that never creates duplicate records.",
        points: ["Secure APIs and authentication", "Offline queue with safe retries", "Existing backend integration"],
        href: "/custom-software-development",
      },
      {
        icon: "sparkles",
        title: "AI features in the app",
        body: "Add AI where it saves users time: reading documents from the camera, detection that runs on the phone, or assistants served from your backend.",
        points: ["On-device models for offline, private use", "AI document capture with validation", "Model keys kept server-side"],
        href: "/ai",
      },
      {
        icon: "receipt",
        title: "Subscriptions and payments",
        body: "Monthly, yearly, and one-time purchases through App Store and Google Play billing, with access to content based on subscription status.",
        points: ["App Store billing", "Google Play Billing", "Subscription-based content access"],
      },
      {
        icon: "cpu",
        title: "Devices, sensors, and hardware",
        body: "Apps that work with the phone's camera and motion sensors or with external devices over Bluetooth LE, including pairing and automatic reconnects.",
        points: ["Bluetooth LE devices", "Camera and motion sensors", "Location and maps"],
      },
      {
        icon: "shield",
        title: "Quality, security, and monitoring",
        body: "Testing across the supported device matrix, network loss, permissions, and API failures, with crash reporting and analytics before release.",
        points: ["Device and OS test matrix", "Secure storage of tokens and data", "Crash and analytics visibility"],
        href: "/security-and-compliance",
      },
      {
        icon: "rocket",
        title: "Store releases and automation",
        body: "Signed builds, TestFlight and test tracks, store configuration, and submission support, with CI/CD so every release follows the same path.",
        points: ["TestFlight and internal testing", "App Store and Google Play submission", "Automated build and release"],
        href: "/devops",
      },
    ],
  },
  useCases: {
    eyebrow: "Common projects",
    heading: "Where a dedicated mobile app earns its place.",
    intro:
      "A mobile app should make a repeated task faster, more useful, or possible away from a desk. These are the projects we see most often.",
    items: [
      {
        icon: "scan",
        tag: "Field teams",
        title: "Capture work in the field, even offline",
        body: "Staff photograph documents, fill in records, and keep working without signal. Data syncs when the connection returns, with checks that stop duplicates.",
      },
      {
        icon: "receipt",
        tag: "Subscriptions",
        title: "Content and training apps",
        body: "Video lessons, courses, quizzes, streaks, and leaderboards, paid through in-app subscriptions on both stores.",
      },
      {
        icon: "chat",
        tag: "Community",
        title: "Community and marketplace apps",
        body: "Events with RSVPs and directions, member profiles, listings, forums, and chat in one app.",
      },
      {
        icon: "network",
        tag: "Hardware",
        title: "Companion apps for connected devices",
        body: "Pair with a device over Bluetooth LE, download its data, configure settings, and recover when the link drops.",
      },
      {
        icon: "eye",
        tag: "On-device AI",
        title: "Private, offline AI on the phone",
        body: "Run detection or classification on the device so it works without internet access and images never leave the phone.",
      },
      {
        icon: "layers",
        tag: "Web and SaaS",
        title: "A mobile companion for your platform",
        body: "Give customers or staff a mobile app that shares the APIs, sign-in, and data of the web product or SaaS you already run.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver",
    heading: "How we move from concept to store release.",
    intro:
      "The process tests the platform decision and the critical user journeys before the largest engineering investment, then ships in working builds you can install.",
    steps: [
      {
        title: "Define the mobile use case",
        body: "Identify the primary users, repeated mobile moments, device capabilities, data sensitivity, and the smallest release that can prove value.",
        output: "a launch scope and success measures",
      },
      {
        title: "Choose native or cross-platform",
        body: "Compare performance, platform-specific features, delivery speed, team skills, expected lifespan, and maintenance cost.",
        output: "a documented platform decision",
      },
      {
        title: "Prototype the critical journeys",
        body: "Validate the core flows with users and stakeholders as an interactive prototype before full implementation.",
        output: "a tested, clickable prototype",
      },
      {
        title: "Build app and backend together",
        body: "Implement in working slices so authentication, data, notifications, offline behavior, and failure states are tested end to end.",
        output: "installable test builds for review",
      },
      {
        title: "Release and set up ownership",
        body: "Complete device testing, support store submission, monitor the first release, and hand over documentation and a post-launch plan.",
        output: "a live release, monitoring, and runbooks",
      },
    ],
  },
  comparison: {
    eyebrow: "Why CodetoKloud",
    heading: "An app is only as good as what happens off the screen.",
    intro:
      "Many mobile builds focus on the interface and leave the backend, release process, and ownership for later. We plan them from the start, because they decide how reliable the app is and how easily you can change it.",
    columns: ["Typical app build", "CodetoKloud mobile engineering"],
    rows: [
      {
        label: "Platform decision",
        them: "Framework chosen by what the vendor already uses",
        us: "Chosen after reviewing device features, performance, team skills, and long-term maintenance",
      },
      {
        label: "Backend",
        them: "Left to the client or a separate vendor",
        us: "App, APIs, and cloud backend built and tested by the same team",
      },
      {
        label: "Offline and failures",
        them: "Tested on fast office Wi-Fi",
        us: "Network loss, retries, and sync designed and tested so records are never duplicated",
      },
      {
        label: "Store accounts",
        them: "Apps published under the vendor's developer account",
        us: "Your App Store and Google Play accounts, so you control publishing and billing",
      },
      {
        label: "Releases",
        them: "Manual builds from one developer's machine",
        us: "Automated, signed builds with TestFlight and test tracks before every release",
      },
      {
        label: "After launch",
        them: "Problems found through app store reviews",
        us: "Crash reporting, analytics events, and a prioritized post-launch plan",
      },
    ],
  },
  stack: {
    eyebrow: "Technology",
    heading: "Mobile technology chosen for long-term fit.",
    intro:
      "We select native, cross-platform, backend, and release tooling around device requirements, product risk, team ownership, and expected maintenance.",
    groups: [
      { label: "Cross-platform", items: ["React Native", "Expo", "Flutter"] },
      { label: "Native", items: ["Swift", "SwiftUI", "SwiftData", "Kotlin"] },
      { label: "Device", items: ["Bluetooth LE", "Camera", "Motion sensors", "Push notifications"] },
      { label: "Backend and data", items: ["Node.js", "Python", "PostgreSQL", "Firebase", "AWS"] },
      { label: "Payments and release", items: ["App Store billing", "Google Play Billing", "TestFlight", "Google Play Console"] },
    ],
  },
  bestFit: {
    heading: "A dedicated mobile app makes sense when…",
    intro:
      "If two or more of these apply, a short scoping call will usually show whether you need a native app, a cross-platform app, or a responsive web app.",
    items: [
      "Customers or employees perform an important workflow often while away from a desktop.",
      "The product needs notifications, camera access, location, offline behavior, or other device capabilities.",
      "You need one product experience across iOS, Android, APIs, sign-in, and cloud services.",
      "An existing app has reliability, usability, performance, or release problems that are limiting adoption.",
      "Your team needs a documented build and handoff instead of an opaque outsourced codebase.",
    ],
  },
  proof: {
    eyebrow: "Client work",
    heading: "Mobile apps we have built.",
    intro:
      "Selected iOS and Android projects, from store-live community apps to Bluetooth hardware and on-device AI. Clients stay anonymous unless they agreed to be named.",
    items: [
      {
        href: "/case-studies#enthusiast-community-app",
        tag: "React Native · Community",
        title: "Car enthusiast community and marketplace app",
        body: "Upcoming events with RSVPs, directions, and attendee lists, plus a marketplace for listings, forum posts, and chat, built with React Native and Expo.",
        metrics: ["Live on App Store and Google Play", "React Native and Expo"],
        cta: "See the project",
      },
      {
        href: "/ai-invoice-capture-odoo-case-study",
        tag: "React Native · Document AI",
        title: "Offline-first AI invoice capture for Odoo",
        body: "Field staff photograph supplier invoices, AI extracts the line items, validation catches misread totals, and documents sync to Odoo without duplicate bills.",
        metrics: ["Works offline", "No duplicate vendor bills"],
      },
      {
        href: "/case-studies#fitness-training-app",
        tag: "iOS and Android · Subscriptions",
        title: "Subscription fitness and training app",
        body: "Monthly, yearly, and course purchases through App Store and Google Play billing, with video training, quizzes, daily scores, streaks, and leaderboards.",
        metrics: ["In-app subscriptions", "Released to both stores"],
        cta: "See the project",
      },
      {
        href: "/case-studies#bluetooth-dive-log-app",
        tag: "SwiftUI · Bluetooth LE",
        title: "Bluetooth dive log app for iOS",
        body: "Downloads dives from a dive computer over Bluetooth LE, pairs with a 6-digit code, configures the device, and reconnects automatically if the link drops.",
        metrics: ["Swift 6 and SwiftData", "UDDF and CSV export"],
        cta: "See the project",
      },
      {
        href: "/case-studies#on-device-pedestrian-safety",
        tag: "On-device AI",
        title: "Offline pedestrian safety app",
        body: "Watches the path ahead while you walk and warns with vibration, sound, and voice. Detection runs on the phone with no internet connection.",
        metrics: ["Runs offline", "Images stay on the device"],
        cta: "See the project",
      },
    ],
  },
  testimonial: {
    quote:
      "CodetoKloud paid close attention to every detail and consistently delivered high-quality work. Their thorough approach and commitment to excellence were evident throughout the project.",
    name: "Daniel Pegues",
    title: "Owner, Vertical Square, LLC",
  },
  faq: {
    heading: "Mobile app development FAQs",
    intro: "Answers about platform choice, backends, AI features, testing, store releases, and modernization.",
    items: [
      {
        question: "Should we build native apps or use a cross-platform framework?",
        answer:
          "Native Swift and Kotlin are a strong fit when the product depends heavily on platform-specific capabilities, maximum performance, or separate platform roadmaps. React Native or Flutter can reduce duplicate implementation when iOS and Android share most features. We compare user experience, device features, team skills, schedule, and long-term maintenance before recommending either path.",
      },
      {
        question: "Can CodetoKloud build the backend as well as the mobile app?",
        answer:
          "Yes. We can design and build the APIs, authentication, data services, file handling, notifications, deployment pipeline, and AWS infrastructure the application needs. We can also integrate an existing backend when its interfaces and security model are suitable.",
      },
      {
        question: "Can you add AI features to a mobile app?",
        answer:
          "Yes. Common examples are reading documents or receipts from the camera, detection or classification that runs on the phone so it works offline and keeps images on the device, and assistants that call a model through your backend. Model keys stay on the server, extracted data is validated before it is saved or synced, and features are tested against real examples before release.",
      },
      {
        question: "Can a mobile app work offline?",
        answer:
          "Yes, when the use case needs it. The app stores data and pending changes on the device, then syncs when a connection returns. We design how conflicts are handled and use idempotent requests so a retry never creates a duplicate record on the server.",
      },
      {
        question: "Do you support App Store and Google Play releases?",
        answer:
          "Yes. We can prepare signed release builds, required technical assets, store configuration, TestFlight and Google Play test tracks, and submission support. Your organization should own the store accounts so it keeps control of publishing, billing, and future updates.",
      },
      {
        question: "How do you test a mobile application?",
        answer:
          "Testing is based on the supported device and operating system matrix, critical user journeys, permissions, network loss, authentication, API failures, notifications, and release builds. The exact mix of automated and manual testing depends on product risk and scope.",
      },
      {
        question: "How much does mobile app development cost?",
        answer:
          "Cost depends on the number of platforms, screens and user journeys, device features such as Bluetooth or camera processing, offline requirements, backend and integration work, payments, and the support you need after launch. A short discovery phase turns these factors into a scoped estimate, which is more reliable than a number given before the work is understood.",
      },
      {
        question: "Can you modernize an existing mobile app?",
        answer:
          "Yes. We can assess crash patterns, performance, usability, outdated dependencies, release processes, backend constraints, and platform requirements. The result may be a staged modernization plan, targeted fixes, or a rebuild when the current foundation prevents safe progress.",
      },
    ],
  },
  related: {
    heading: "Related services and projects",
    links: [
      { label: "Custom Software Development", href: "/custom-software-development", description: "Web platforms, internal tools, APIs, and integrations." },
      { label: "Web Application Development", href: "/web-solutions", description: "Customer portals, dashboards, and web platforms." },
      { label: "UI and UX Design", href: "/ui-ux", description: "User journeys, prototypes, and design systems." },
      { label: "AI Automation and Development", href: "/ai", description: "AI agents, LLM apps, and workflow automation." },
      { label: "SaaS Development", href: "/saas-development", description: "Multi-tenant SaaS products from first release onward." },
      { label: "DevOps Services", href: "/devops", description: "CI/CD, infrastructure as code, and release automation." },
      { label: "AI Invoice Capture App for Odoo", href: "/ai-invoice-capture-odoo-case-study", description: "An offline-first React Native app with AI document capture." },
      { label: "More AI and Software Projects", href: "/case-studies#portfolio", description: "Mobile apps, SaaS platforms, and AI automation." },
    ],
  },
  cta: {
    heading: "Make the first mobile release focused and testable.",
    body: "Share the users, core journey, device capabilities, existing systems, and launch target. We will help you define the smallest release that can validate the product direction.",
    label: "Book a mobile product review",
  },
};

export default function MobileAppPage() {
  return <ProServicePage data={data} />;
}
