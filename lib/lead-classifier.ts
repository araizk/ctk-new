/**
 * Classifies an inbound contact-form submission.
 *
 * The contact form receives three things that are not sales leads: outright
 * spam, agencies pitching us their services, and job applicants who used the
 * contact form instead of careers@. Treating all three as "leads" is what makes
 * the reported lead count meaningless.
 *
 * Policy this file encodes:
 *   - `spam`            dropped, never stored or forwarded
 *   - `vendor_pitch`    stored + forwarded, labelled, NOT counted as a lead
 *   - `job_application` stored + forwarded, labelled, NOT counted as a lead
 *   - `lead`            stored + forwarded + counted as a conversion
 *
 * Only `spam` is ever discarded, and only on high confidence, so a real buyer
 * is never silently thrown away because of a keyword.
 */

export type LeadClassification =
  | "lead"
  | "vendor_pitch"
  | "job_application"
  | "spam";

export interface ClassificationResult {
  classification: LeadClassification;
  /** Higher means more spam-like. >= SPAM_THRESHOLD is discarded. */
  score: number;
  /** Human-readable explanations, stored with the lead for auditing. */
  reasons: string[];
  /** True only for `lead`. Drives whether `generate_lead` fires. */
  qualified: boolean;
}

const SPAM_THRESHOLD = 6;

/** Throwaway inbox providers. Near-zero legitimate B2B use. */
const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com", "guerrillamail.com", "10minutemail.com", "tempmail.com",
  "temp-mail.org", "throwawaymail.com", "yopmail.com", "trashmail.com",
  "sharklasers.com", "getnada.com", "dispostable.com", "maildrop.cc",
  "fakeinbox.com", "mailnesia.com", "spam4.me", "grr.la", "guerrillamail.info",
  "mohmal.com", "emailondeck.com", "tempr.email", "moakt.com", "luxusmail.org",
]);

/**
 * Consumer mailbox providers. Noted, never disqualifying: founders at small
 * companies legitimately use these, and the form only *asks* for a work email.
 */
const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "aol.com",
  "icloud.com", "protonmail.com", "proton.me", "mail.com", "gmx.com",
  "yandex.com", "mail.ru", "qq.com", "163.com", "126.com", "rediffmail.com",
  "live.com", "msn.com", "zoho.com", "hushmail.com",
]);

/** Phrases that mark an agency selling *to* us rather than buying *from* us. */
const VENDOR_PITCH_PATTERNS: RegExp[] = [
  /\b(we|our company|our team|our agency)\s+(are|is|provide|offer|specialic?ze|deliver|can help)/i,
  /\b(software|web|app|mobile|IT|development|design|marketing)\s+(development\s+)?(company|agency|firm|house|studio)\b/i,
  /\b(dedicated|offshore|remote|skilled|experienced)\s+(developers?|engineers?|resources?|teams?)\b/i,
  /\b(staff|resource|team)\s+augmentation\b/i,
  /\bbench\s+(resources?|strength|candidates?)\b/i,
  /\bhire\s+(dedicated\s+)?(developers?|engineers?|designers?)\b/i,
  /\b(seo|smo|ppc|sem)\s+(services?|expert|agency|company|package)\b/i,
  /\b(link\s?building|backlinks?|guest\s?post(ing)?|domain\s+authority)\b/i,
  /\bfirst\s+page\s+of\s+google\b/i,
  /\b(increase|boost|improve|grow)\s+(your\s+)?(website\s+)?(traffic|ranking|sales|revenue|visibility)\b/i,
  /\b(digital\s+marketing|lead\s+generation)\s+(services?|agency|company|expert)\b/i,
  /\b(b2b\s+)?(leads?|prospects?|databases?)\s+(list|for sale|at affordable)/i,
  /\bcold\s+(email|calling)\s+(services?|campaign)/i,
  /\bwhite\s?label(ing|led)?\s+(services?|partner|solutions?)\b/i,
  /\baffordable\s+(rates?|price|cost|services?)\b/i,
  /\bportfolio\s+(is\s+)?attached\b/i,
  /\bwe\s+would\s+(love|like)\s+to\s+(work\s+with|partner\s+with|collaborate)/i,
  /\b(partnership|collaboration)\s+(opportunity|proposal)\b/i,
];

/**
 * Phrases that mark someone buying *from* us. Software and AI buyers often
 * describe the kind of vendor they want ("we need a software development
 * company", "we want to hire developers"), which the pitch patterns above
 * would otherwise read as an agency selling to us. Each buyer signal cancels
 * one pitch signal, so genuine buyers are not marked unqualified.
 */
const BUYER_INTENT_PATTERNS: RegExp[] = [
  /\b(we|i)\s+(need|want|require)\b/i,
  /\b(we('re|\s+are)|i('m|\s+am))\s+(looking|searching|seeking|evaluating|planning)\b/i,
  /\b(looking|searching)\s+for\s+(an?\s+|the\s+)?([\w-]+\s+){0,3}(company|agency|firm|partner|developers?|engineers?|consultants?|help)\b/i,
  /\b(build|develop|create|automate|modernize|migrate)\s+(our|my)\b/i,
  /\b(pricing|quote|estimate|proposal|budget)\b[^.?!]{0,30}\?|\bhow\s+much\b/i,
  /\bfor\s+(us|our\s+(company|team|business|product|app|platform))\b/i,
];

/** Phrases that mark a candidate rather than a customer. */
const JOB_APPLICATION_PATTERNS: RegExp[] = [
  /\b(my\s+)?(resume|cv|curriculum\s+vitae)\b/i,
  /\b(apply|applying|application)\s+(for|to)\s+(the\s+)?(job|role|position|opening|vacancy)/i,
  /\b(looking|searching)\s+for\s+(a\s+)?(job|role|position|opportunity|internship)/i,
  /\b(job|internship|employment|career)\s+(opportunit(y|ies)|opening|vacancy|application)\b/i,
  /\bi\s+(am|'m)\s+(a|an)\s+[\w\s]{0,24}(developer|engineer|architect|administrator|intern|graduate|fresher)\b/i,
  /\b(years?\s+of\s+experience|yrs\s+exp)\b/i,
  /\b(fresher|recent\s+graduate)\b/i,
  /\bhiring\??\s*$/i,
  /\bany\s+(open(ings?)?|vacanc(y|ies))\b/i,
  /\b(interested\s+in\s+)?(joining|work(ing)?\s+(with|at|for))\s+your\s+(team|company|organi[sz]ation)\b/i,
];

const URL_PATTERN = /\bhttps?:\/\/|www\.[a-z0-9-]+\.[a-z]{2,}/gi;

function domainOf(email: string): string {
  return email.split("@")[1]?.toLowerCase().trim() ?? "";
}

function countMatches(text: string, patterns: RegExp[]): number {
  return patterns.reduce((n, re) => (re.test(text) ? n + 1 : n), 0);
}

export interface ClassifierInput {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
  topic?: string;
}

export function classifyLead(input: ClassifierInput): ClassificationResult {
  const name = (input.name || "").trim();
  const email = (input.email || "").trim().toLowerCase();
  const company = (input.company || "").trim();
  const message = (input.message || "").trim();
  const haystack = `${name} ${company} ${message}`;

  const reasons: string[] = [];
  let score = 0;

  // --- Email signals ------------------------------------------------------
  const domain = domainOf(email);
  if (DISPOSABLE_DOMAINS.has(domain)) {
    score += 5;
    reasons.push(`disposable email domain (${domain})`);
  } else if (FREE_EMAIL_DOMAINS.has(domain)) {
    // Noted for triage only. Never enough to disqualify on its own.
    reasons.push(`consumer email domain (${domain})`);
  }

  // A long run of random characters before the @ is a generated address.
  const localPart = email.split("@")[0] || "";
  if (localPart.length >= 12 && !/[._-]/.test(localPart) && /^[a-z]*\d{4,}/.test(localPart)) {
    score += 2;
    reasons.push("machine-generated email local part");
  }

  // --- Name signals -------------------------------------------------------
  if (URL_PATTERN.test(name)) {
    score += 4;
    reasons.push("URL in the name field");
  }
  URL_PATTERN.lastIndex = 0;
  if (name && name.toLowerCase() === email) {
    score += 2;
    reasons.push("name field duplicates the email");
  }

  // --- Message signals ----------------------------------------------------
  const urlCount = (message.match(URL_PATTERN) || []).length;
  URL_PATTERN.lastIndex = 0;
  if (urlCount >= 3) {
    score += 4;
    reasons.push(`${urlCount} links in the message`);
  } else if (urlCount === 2) {
    score += 2;
    reasons.push("multiple links in the message");
  }

  if (/\b(viagra|casino|crypto\s+giveaway|forex\s+signals|loan\s+offer|bitcoin\s+doubl)/i.test(haystack)) {
    score += 6;
    reasons.push("known spam keywords");
  }

  // Cyrillic or CJK in an English-only form is a strong bot signal.
  if (/[Ѐ-ӿ一-鿿]/.test(message)) {
    score += 3;
    reasons.push("non-Latin script in the message");
  }

  // --- Intent classification ---------------------------------------------
  const rawVendorHits = countMatches(haystack, VENDOR_PITCH_PATTERNS);
  const buyerHits = countMatches(haystack, BUYER_INTENT_PATTERNS);
  const vendorHits = Math.max(0, rawVendorHits - buyerHits);
  const jobHits = countMatches(haystack, JOB_APPLICATION_PATTERNS);

  let classification: LeadClassification = "lead";

  if (score >= SPAM_THRESHOLD) {
    classification = "spam";
  } else if (jobHits >= 1 && jobHits >= vendorHits) {
    classification = "job_application";
    reasons.push(`job-application language (${jobHits} signal${jobHits > 1 ? "s" : ""})`);
  } else if (vendorHits >= 2) {
    classification = "vendor_pitch";
    reasons.push(`vendor-pitch language (${vendorHits} signals)`);
  } else if (vendorHits === 1 && urlCount >= 1) {
    // One pitch phrase plus a link to their portfolio is the classic pattern.
    classification = "vendor_pitch";
    reasons.push("vendor-pitch language with a link");
  }

  return {
    classification,
    score,
    reasons,
    qualified: classification === "lead",
  };
}

export { SPAM_THRESHOLD };
