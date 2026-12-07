"use client";

import Link from "next/link";
import { trackJobApplication } from "@/lib/analytics";

/**
 * A careers call-to-action that reports itself as a job application rather than
 * a sales lead.
 *
 * The careers page is the second most visited page on the site, so a large
 * share of form and email activity comes from candidates. Firing a distinct
 * `job_application` event keeps that traffic measurable on its own terms while
 * keeping it out of `generate_lead`, which is the number the sales funnel is
 * judged on.
 */
interface TrackedApplyLinkProps {
  href: string;
  /** Job title, or omitted for a general "we're hiring" call-to-action. */
  role?: string;
  /** How they applied, e.g. "apply_button" or "careers_email". */
  method: string;
  className?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

export default function TrackedApplyLink({
  href,
  role,
  method,
  className,
  target,
  rel,
  children,
}: TrackedApplyLinkProps) {
  const onClick = () => trackJobApplication({ role, method });

  // mailto: and external ATS links are plain anchors; Link would add no value
  // and next/link warns on non-navigational protocols.
  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      target={target}
      rel={rel}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
