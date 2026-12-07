# Analytics Setup (GA4 + Google Ads)

Everything in the codebase is done. This file covers the parts that only exist
in the Google UI, and the reporting setup that makes the numbers meaningful.

- GA4 property: `G-RRB63EKL29`
- Google Ads: `AW-17577411888`, lead conversion label `L_BtCI_VgaYbELCKyL1B`
- Code: `lib/analytics.ts`, wired up in `app/layout.tsx`

---

## What was broken

Three separate faults meant the reported lead count was **always zero**,
regardless of how many leads actually arrived:

1. **No GA4 event was ever sent.** The only conversion call was
   `gtag('event','conversion', { send_to: 'AW-…' })`, which goes to Google Ads
   and never reaches GA4. GA4 therefore had no key event to count, which is why
   it kept showing the "Collect a Lead Gen Key Event" recommendation.
2. **The Google Ads tag was never loaded.** `AW-17577411888` appeared only
   inside `send_to`. Without a matching `gtag('config','AW-17577411888')` the
   destination does not exist, so the conversion hit was dropped too.
3. **The funnel measured `Purchase`,** a GA4 ecommerce event this site has no
   reason to fire. Step 4 was guaranteed to read 0% forever.

All three are fixed in code. The steps below finish the job in the Google UI.

---

## 1. Mark `generate_lead` as a Key Event (GA4)

Nothing counts as a conversion in GA4 until it is marked as a key event.

1. Submit the contact form once on production with a real-looking test entry.
2. GA4 → **Admin → Data display → Events**. Wait for `generate_lead` to appear
   (up to 24h; use **Realtime** to confirm it fires immediately).
3. Toggle **Mark as key event** on `generate_lead`.

Do **not** mark `form_submit_unqualified` or `job_application` as key events.
They exist precisely so they stay out of the conversion number.

### Events this site now sends

| Event | When | Key event? |
| --- | --- | --- |
| `generate_lead` | Contact form submitted **and** classified as a genuine lead | **Yes** |
| `form_submit_unqualified` | Submitted but classified as a vendor pitch or job application | No |
| `job_application` | "Apply now" or the careers email link is clicked | No |

The lead/not-a-lead decision is made server-side in `/api/lead`; see
`docs/setup/leads-funnel-setup.md`.

---

## 2. Import the conversion into Google Ads

1. Google Ads → **Goals → Conversions → Summary**.
2. Confirm the existing conversion action for label `L_BtCI_VgaYbELCKyL1B` is
   recording. It should start receiving data now that the Ads tag is loaded.
3. Google Ads → **Tools → Google tag → Diagnostics** to verify the tag fires on
   codetokloud.com.

---

## 3. Rebuild the funnel exploration

The current funnel cannot produce a non-zero result. Replace it:

1. GA4 → **Explore → Funnel exploration**.
2. Set the steps to:
   1. `session_start`
   2. `page_view`
   3. `page_view` where **Page path** contains `/contact`
   4. `generate_lead`
3. Remove the `Purchase` step entirely.

Step 3 is the one worth watching. It separates "did not find the contact page"
from "found it and did not submit", which are different problems with different
fixes.

---

## 4. Report on the market you actually sell to

Over the last 90 days the site drew 803 users, of whom 233 were from Pakistan
and 60 from the United States, while the second most viewed page was
`/careers`. Reporting on that blended number tells you almost nothing about
demand for AWS consulting, because most of it is job seekers and agencies.

The careers page stays — it is how we hire. It just needs to be measured
separately from the sales funnel.

### Create a "Buying market" segment

GA4 → Explore → **Segments → +** → **User segment**:

- Include users when **Country** matches one of: `United States`, `Canada`,
  `United Kingdom` (adjust to wherever you actually sell)
- Exclude users when **Page path** contains `/careers`

Apply this segment to the funnel above. This is the number that reflects your
real pipeline. Expect it to be small — that is the point. A small honest number
you can grow beats a large number that averages buyers with applicants.

### Create a "Careers" segment

The mirror image: **Page path** contains `/careers`. Useful for hiring, and it
keeps recruiting traffic visible without letting it distort the sales funnel.

---

## 5. Filter internal and bot traffic

1. GA4 → **Admin → Data streams → [your stream] → Configure tag settings →
   Show all → Define internal traffic**. Add your office/home IPs.
2. **Admin → Data settings → Data filters** → set the *Internal Traffic* filter
   to **Active** (it ships as "Testing", which does nothing).

GA4 already excludes known bots automatically, but this removes your own visits,
which matter a lot at this traffic volume.

---

## Verifying the fix

1. Deploy.
2. Open the site with GA4 **Realtime** open in another tab.
3. Submit the contact form with a normal-looking enquiry.
4. Confirm within ~30 seconds:
   - `generate_lead` appears in Realtime
   - a row appears in the Supabase `leads` table with `classification = 'lead'`
   - the contact appears in HubSpot
5. Submit again with a message like *"We are a software development company with
   dedicated developers, check our portfolio at https://example.com"*.
   Confirm you get `form_submit_unqualified` instead, and that the row is stored
   with `classification = 'vendor_pitch'`.
