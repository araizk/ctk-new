import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/SiteHeader";
import Footer from "./components/layout/SiteFooter";
import ScrollToTop from "./components/ScrollToTop";
import ChatFloat from "./components/ChatFloat";
import Breadcrumbs from "./components/Breadcrumbs";
import JsonLd from "./components/JsonLd";
import { organizationSchema } from "@/lib/structured-data";
import Script from "next/script";

// Add LocatorJS runtime setup
const setupLocator = async () => {
  if (process.env.NODE_ENV === "development") {
    const setupLocatorUI = (await import("@locator/runtime")).default;
    setupLocatorUI();
  }
};

// Execute setup in client-side only
if (typeof window !== "undefined") {
  setupLocator();
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  fallback: [
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "sans-serif",
  ],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  fallback: ["Consolas", "Monaco", "Courier New", "monospace"],
});

// Redesign fonts (self-hosted via next/font).
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codetokloud.com"),
  title: {
    default:
      "CodetoKloud | AI Automation, Software Development & DevOps",
    template: "%s",
  },
  description:
    "CodetoKloud is an AI automation, software development, and DevOps company and AWS Advanced Tier Partner. We build AI agents, LLM applications, custom software, and secure cloud platforms that run in production.",
  icons: {
    icon: [
      {
        url: "/Images/logo.svg",
        type: "image/svg+xml",
      },
    ],
    apple: [
      {
        url: "/Images/logo.svg",
        type: "image/svg+xml",
      },
    ],
  },
  openGraph: {
    url: "https://codetokloud.com/",
    type: "website",
    title: "CodetoKloud",
    description:
      "CodetoKloud is an AI automation, software development, and DevOps company and AWS Advanced Tier Partner. We build AI agents, LLM applications, custom software, and secure cloud platforms that run in production.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/dd5c0828-1890-4d85-8051-5fac6878e7ce.png?token=8F3WOtV6fyrJjvXYeTMLY4rjWwtjMDd_JLbEhytH9CE&height=630&width=1200&expires=33293625957",
        width: 1200,
        height: 630,
        alt: "CodetoKloud",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodetoKloud",
    description:
      "CodetoKloud is an AI automation, software development, and DevOps company and AWS Advanced Tier Partner. We build AI agents, LLM applications, custom software, and secure cloud platforms that run in production.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/dd5c0828-1890-4d85-8051-5fac6878e7ce.png?token=8F3WOtV6fyrJjvXYeTMLY4rjWwtjMDd_JLbEhytH9CE&height=630&width=1200&expires=33293625957",
        alt: "CodetoKloud",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/*
          gtag.js, loaded once for BOTH destinations.

          The Ads ID must be listed here as well as in the config calls below,
          otherwise `send_to: 'AW-…'` has no destination to send to and the
          conversion is dropped silently. See lib/analytics.ts for the events.
        */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RRB63EKL29"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            // GA4 property, for reporting and key events.
            gtag('config', 'G-RRB63EKL29');

            // Google Ads, for conversion import and bidding.
            gtag('config', 'AW-17577411888');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} ${inter.variable} ${jbMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <JsonLd data={organizationSchema} />
        <Header />
        <Breadcrumbs />
        <ScrollToTop />
        {children}
        <Footer />
        <ChatFloat />
      </body>
    </html>
  );
}
