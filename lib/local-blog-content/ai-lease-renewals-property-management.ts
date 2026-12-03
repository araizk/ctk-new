export const aiLeaseRenewalsPropertyManagementContent = `## The short answer

Property managers can use AI to make lease renewals more predictable without handing the decisions to software. The useful split is simple. AI finds every lease that is entering the renewal window, gathers the lease, rent, tenant, and owner details, drafts the owner and tenant emails, and prepares the update for your property management system. People decide the rate, send the messages, record the owner's and tenant's answers, and approve what gets written back.

That split matters because renewals involve an owner's income and a tenant's home. A renewal agent that drafts and prepares saves the leasing team hours of copying and writing. A renewal agent that decides on its own creates pricing, legal, and relationship risk that most firms should not accept.

This guide covers why renewals slip, how to structure a renewal workflow around a fixed window, which steps AI should handle, how to connect it to a system such as AppFolio, and what to measure. It draws on a real build: an [AI leasing renewal agent on a property operations platform](/ai-leasing-renewal-agent-case-study) that CodetoKloud delivered for a property management company.

## Why renewals slip

Most portfolios do not lose renewals because the team is careless. They lose them because the process depends on memory and manual work at exactly the point where the portfolio is growing.

### Spreadsheets that drift

Many firms track renewals, move-outs, make-ready, and onboarding in shared spreadsheets. Each new need becomes a new tab. Over time, duplicate tabs appear, columns mean different things to different people, and nobody is sure which copy is current. Spreadsheets also cannot enforce who sees or edits what, which becomes a problem when owners' financial details sit next to tenant contact information.

### Timing that depends on someone remembering

A renewal has a natural sequence: ask the owner, agree on a rate, make the tenant an offer, wait for an answer, then execute. Each step needs lead time. When the start of that sequence depends on someone scanning a sheet for upcoming expirations, a busy week means leases are noticed late. A late start compresses every later step, and in many places it also runs into notice requirements for rent changes and non-renewals.

### Every message written by hand

The leasing team writes the owner email, follows up, writes the tenant offer, confirms back to the owner, and then types the result into the property management system. None of it is hard. All of it takes time, and the same details are copied from one place to another at every step, which is where errors creep in.

## Build the workflow around a renewal window

The most important design decision is not the AI model. It is the renewal window: how many days before lease expiration the process starts. In the system we built, leases are flagged when they enter a 100-day window before expiration. Your number may differ. Choose it by working backward from four constraints:

* The notice period required for rent changes and non-renewals in the places you operate
* How long owners typically take to respond to a rate proposal
* How long tenants need to decide, and how long you need to market a unit if they leave
* A buffer for follow-ups when owners or tenants are slow to reply

Once the window is fixed, the workflow becomes a sequence every lease follows:

1. **Flag.** The lease enters the window and appears in the renewal queue.
2. **Gather.** The system pulls the property address, current rent, lease dates, tenant details, and owner contact.
3. **Owner proposal.** A renewal email to the owner is drafted from that data.
4. **Owner decision.** Staff send the email and record the owner's decision and approved rates.
5. **Tenant offer.** An offer is drafted from the approved rates, for example a 12-month or 15-month term.
6. **Tenant decision.** Staff send the offer and record the tenant's answer.
7. **Owner confirmation.** A confirmation email back to the owner is drafted.
8. **Execute.** Approved pricing and the new renewal date are written to the property management system, the signed renewal is uploaded, and the lease is marked executed.
9. **Close out.** Leases marked as not renewing move to an archive rather than being deleted.

Every lease moving through the same visible steps is a large part of the value, with or without AI. It gives the team one queue, a clear owner for each step, and an obvious place to see what is stuck.

## What AI should do, and what staff should decide

AI is good at the repetitive parts of this workflow: finding records, assembling context, and writing a first draft. It should not be the one deciding.

Good tasks for an AI renewal agent:

* Scanning active leases on a schedule, and on demand, and flagging those entering the window
* Collecting lease, rent, tenant, and owner details so nobody copies them by hand
* Drafting the owner proposal, the tenant offer, and the owner confirmation in your firm's tone
* Preparing the update for the property management system so staff can review it before it is sent
* Reminding staff when an owner or tenant has not answered

Decisions that should stay with people:

* The renewal rate and terms offered to each tenant
* Whether a lease is renewed at all
* Sending each message, at least until you have a long record of accurate drafts
* Recording the owner's and tenant's decisions
* Approving anything written back to the system of record

In our build, the agent drafts every message and prepares the pricing push, while staff send the emails, record each decision, and approve the rates before anything reaches the tenant. The agent never decides a renewal on its own.

## Keep pricing decisions with people

Rent pricing deserves particular care. In 2025 the US Department of Justice reached a proposed settlement with a major rent-pricing software provider over the use of competitors' nonpublic data in rent recommendations, and states including California and New York passed laws restricting rent-setting algorithms. Rules continue to develop at the state and city level.

A renewal agent does not need to recommend rents to be useful. If you do want pricing suggestions, base them on your own portfolio data and public market information, show the inputs to the person approving the rate, and have counsel review the approach for the places you operate. Rent caps, notice periods, and fair housing rules also vary by jurisdiction, so the workflow should make it easy for staff to apply local rules rather than hiding them behind an automated number.

## Connect it to your property management system

The renewal workflow is only as good as the data behind it. Most firms already run a property management system such as AppFolio, and that system should stay the record of truth for leases, rents, and dates.

A practical integration has three parts:

* **Read on the server.** Lease and property data syncs from the property management system into the renewal platform's own database. In our build, a sync button pulls current AppFolio data on the server, so the browser never connects to AppFolio directly and the team's work in the app is kept.
* **Work in your own layer.** Renewal state, drafts, decisions, notes, and approvals live in the renewal platform, where you can control access by role and log every action.
* **Write back only what was approved.** Approved pricing and renewal dates are pushed back through the API after staff sign off.

Check API access early. AppFolio offers more than one integration path, and what you can read and write depends on your plan and your agreement with AppFolio. Confirm whether you have read-only or read and write access before you design the final step of the workflow. Our [AppFolio AI automation](/appfolio-ai-automation) page covers the integration options in more detail.

## Build in an audit trail and a practice mode

Two features make a renewal agent much easier to trust.

The first is an audit log. Record who flagged, edited, sent, approved, and executed each renewal, along with what was written to the property management system. When an owner asks why a rate changed, or a tenant disputes an offer, the answer should take seconds to find.

The second is a practice mode. Our build includes a practice renewal mode that runs the same agent against test scenarios, so the team can walk through every path, including owner rejections and tenants who do not renew, before running it on live leases. It is also the right place to test changes to email templates or rules.

Role-based access belongs here too. Leasing agents, property managers, accounting, and read-only users need different permissions, and removing a user should remove their access immediately.

## Metrics to track

Measure the process, not the AI. Useful renewal metrics include:

* **Days of notice at first contact:** how many days before expiration the owner proposal goes out
* **Leases flagged late:** renewals that entered the queue after the window opened
* **Time per step:** how long owner and tenant decisions take, and where leases wait
* **Draft acceptance rate:** how often staff send AI drafts with light edits versus rewriting them
* **Renewal outcome:** renewed, not renewed, or still open at expiration
* **Manual entry avoided:** renewals written back through the API instead of typed by hand

Start the baseline before you switch anything on. Even a few weeks of before data makes the result much easier to judge.

## A real example

A property management company ran its portfolio from Google Sheets with separate tabs for move-outs, make-ready, listings, renewals, and onboarding. As the portfolio grew, duplicate tabs appeared and there was no real access control.

CodetoKloud replaced the sheets with one role-based web app synced from AppFolio, then added an AI lease renewal agent on the same data. The agent flags leases entering the 100-day window, pulls lease, rent, tenant, and owner details, and drafts the owner, tenant, and confirmation emails. Staff make each decision, and approved pricing and renewal dates go back to AppFolio through its API instead of manual entry. The platform is in active development with the client. Read the full [AI leasing renewal agent case study](/ai-leasing-renewal-agent-case-study).

## How to start

1. **Map your current renewal process.** Write down every step, who does it, which system holds the data, and where it tends to stall.
2. **Fix the window and the steps.** Agree on the renewal window and the sequence every lease should follow, including local notice rules.
3. **Pilot the drafting first.** Have the agent flag leases and draft messages while staff keep sending and deciding. Add the write-back to your property management system once drafts are reliably accurate.

CodetoKloud designs and builds [AI agents](/ai-agent-development) that work inside existing systems with human approval at each sensitive step. See how we approach [software and AI for real estate](/real-estate).

## Frequently asked questions

### Can AI set renewal rents automatically?

It can technically produce a number, but most firms should not let it. Rent decisions carry legal, financial, and relationship risk, and algorithmic rent setting is under active legal scrutiny. Keep the rate decision with a person and use AI to gather the data and draft the messages.

### Do we need to replace our property management system?

No. The renewal workflow can sit alongside a system such as AppFolio, reading lease data and writing back approved updates through the API. The property management system stays the record of truth.

### How long should the renewal window be?

Work backward from your local notice requirements, owner and tenant response times, and the time you need to market a unit. Our client example uses 100 days. Shorter windows leave little room for slow responses.

### Will tenants know the email was drafted by AI?

The tenant receives a message your staff reviewed and sent, in your firm's tone. Whether to disclose AI assistance is a policy decision for your firm, and some jurisdictions are adding disclosure rules for automated communication, so include it in your legal review.

### What does the leasing team still do?

They make every decision, send every message, handle exceptions, and talk to owners and tenants when a conversation needs a person. The agent removes the searching, copying, and first-draft writing around those decisions.

## Sources and further reading

* [NPR: New limits for a rent algorithm that prosecutors say let landlords drive up prices](https://www.npr.org/2025/11/25/g-s1-99331/realpage-rent-algorithm-limits-settlement)
* [Fenwick: DOJ's RealPage settlement and algorithmic pricing](https://www.fenwick.com/insights/publications/dojs-realpage-settlement-a-blueprint-for-safer-algorithmic-pricing)
* [AppFolio Stack partner API overview](https://www.appfolio.com/stack/partners/api)
`;
