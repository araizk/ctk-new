import type { Metadata } from "next";
import JsonLd from "./components/JsonLd";
import HomeRedesign from "./components/home/HomeRedesign";
import { homepageSchemas } from "@/lib/structured-data";

const title = "AI Automation, Software Development & DevOps | CodetoKloud";
const description =
  "CodetoKloud builds AI agents, LLM apps, workflow automation, and custom software, and runs them on secure AWS and DevOps platforms. AWS Advanced Tier Partner.";
const socialImage =
  "https://opengraph.b-cdn.net/production/images/dd5c0828-1890-4d85-8051-5fac6878e7ce.png?token=8F3WOtV6fyrJjvXYeTMLY4rjWwtjMDd_JLbEhytH9CE&height=630&width=1200&expires=33293625957";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://codetokloud.com/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://codetokloud.com/",
    siteName: "CodetoKloud",
    locale: "en_US",
    title,
    description,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "CodetoKloud AI automation, software development, and DevOps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      {
        url: socialImage,
        alt: "CodetoKloud AI automation, software development, and DevOps",
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <HomeRedesign />
      <JsonLd data={homepageSchemas} />
    </>
  );
}
