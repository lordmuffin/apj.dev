---
title: "The Reverse-Conway Readiness Checklist"
description: "Five tells, ten points, and the one line on your org chart worth moving. Free, no email required."
pubDate: 2026-07-20
tags: ["platform-engineering", "reverse-conway-field-notes"]
draft: false
---

*First published July 20, 2026.*

This is the instrument behind [Platform Engineering Is a Liability](/writing/platform-engineering-is-a-liability/). It's free, with no email required. Print it, take it into your next planning meeting, and score honestly.

**Find the one line worth moving.**

## Step 1: Get the diagram

Print your reporting structure. Stop reading it as "who manages whom." Read it as a systems diagram: every **box** is a service boundary, every **reporting line** is a communication path, every **gap between boxes that don't talk** is a seam in your architecture.

The test: *If your systems came out looking exactly like this chart, would you be happy with them?*

## Step 2: Run the five tells

Score each 0, 1, or 2. Every tell has an observable threshold, so you should be able to defend your score with an artifact, not a feeling.

**1. Handoff count.** Trace one routine deploy, like a config flip or a schema tweak. How many teams must touch or approve it before it ships?

- **0:** one team ships it end to end
- **1:** two teams
- **2:** three or more

*More than two is a wiring problem, not a tooling problem.*

**2. Contested boundaries.** Look at your integrations. Who owns each one, on paper and in practice?

- **0:** every integration has one named owner
- **1:** one seam where two teams both claim it and neither decides
- **2:** two or more contested seams, or one that produced an incident this quarter

*Contested seams are where brittle code and 2am pages live.*

**3. Ticket-to-work.** Count the requests a team must file with another team just to do its own job: deploy, infra, access.

- **0:** self-serve; no ticket required
- **1:** a ticket exists but clears the same day
- **2:** the ticket blocks work more than a day, or needs a human to decide

*Dependency on the chart predicts a tangle in the architecture.*

**4. Workaround signal.** Ask where the paved road gets bypassed.

- **0:** none you know of
- **1:** one team keeps a private script or side pipeline
- **2:** the workaround is the default path, and people teach it to new hires

*Your best engineers are a sensor. The workaround points at a boundary drawn wrong.*

**5. Reorg scar tissue.** Walk each boundary and try to name the single person who decides.

- **0:** you can name the decision-maker for every boundary
- **1:** one boundary where two different names get offered
- **2:** a boundary whose two owners report to leaders who haven't been in a room together this quarter

*Unowned boundaries fail. The gap is political, not technical.*

**Total: ___ / 10**

## What your score costs you, and what to do about it

**0 to 2: aligned, and fragile.** The architecture you want is held in place by an org chart nobody has written down as load-bearing. The next reorg takes it, quietly. **Do this:** name the two boundaries doing the most work, and their owners, in writing, before the next planning cycle. Defensible in a reorg means named on a page.

**3 to 6: you're paying a coordination tax on every release.** The cost is wait time, not effort: merges sitting on approvals, deploys queued behind someone else's calendar. Nobody is underperforming. The wiring is. **Do this:** take the highest-scoring tell into your next planning meeting with one named boundary and one proposed owner. Not a proposal to reorganize, a proposal to move one line.

**7 to 10: the chart is the constraint, and no tool will clear it.** A map, not a verdict, but your tooling spend is landing one layer above the actual problem. That's why the last one didn't move the metric. **Do this:** collapse exactly one seam this quarter and bring the receipt to the budget conversation. Do not open a reorg. One line, one sprint, one number.

## Step 3: Make one move, not the redesign

Don't reorg the company. Don't buy a tool. Do this:

1. **Pick the single highest-scoring tell.** That's your most expensive line. Ties at 2? Take the one with a boundary you can name and an owner you can move.
2. **Find the one contested boundary underneath it,** usually from tell 2 or 3.
3. **Give one team both sides of that boundary.** Collapse the seam. Check capacity first: if that team is already your constraint, collapsing the seam moves it rather than closes it, and you've bought a bottleneck with more surface area. If they're at capacity, either fund the capacity as part of the move or pick the next-highest tell.
4. **Keep the receipt.** Measure coordination cost before and after: approvals per deploy, wait time from merge to prod, cross-team pages per week. One sprint is enough to see it move.
5. **Use the receipt to propose the next line.** Reverse Conway compounds. It doesn't need a big bang, it needs the first receipt.

> The tooling sits on top of the wiring and inherits whatever the wiring gives it. Move the line underneath, and the tool finally works, because the architecture it was fighting just stopped fighting back.

## A worked example

One I ran, scored on the same instrument after the fact.

**The situation.** Eighteen months and a seven-figure budget into a platform initiative. Deployment frequency: unmoved. Three teams fed the platform, each with its own definition of "done." Three on-call rotations pointed at each other when the platform broke. The two directors who owned the ends of the worst seam hadn't shared a meeting since the reorg.

| Tell | Score | Evidence |
| --- | --- | --- |
| 1. Handoff count | 2 | Three teams touched a routine deploy before it shipped. |
| 2. Contested boundaries | 2 | Three definitions of "done" on one integration path. Nobody decided; everybody escalated. |
| 3. Ticket-to-work | 1 | Deploys were self-serve on paper. Environment and access changes still went through a queue. |
| 4. Workaround signal | 2 | Two of the three teams kept their own pipeline around the platform we had paid for. We watched that happen for a year and called it "team preference." |
| 5. Reorg scar tissue | 2 | Two directors, one seam, no shared meeting since the reorg. Nobody could name who decided. |
| Total | 9 / 10 |  |

**Highest tell:** four tells scored 2. Using the tie-break from Step 3, take the one with a nameable boundary and a movable owner. That was tell 2.

**The one move:** one team took both sides of the release boundary, the deploy path *and* the on-call for it. Three rotations collapsed into one owner for that path. No reorg. No new tooling. One line.

**The receipt:** measure approvals per routine deploy, wait time from merge to prod, and cross-team pages per week, before and again one sprint after. The number that moves first is usually wait time. That's the one to take to the budget conversation, because it's the only one a CFO reads as money.

## Send me your receipt

Run it, then tell me what happened. Send me your before and after numbers on [LinkedIn](https://www.linkedin.com/in/ajack/), even just those three lines, and I'll write back with which line I'd move next and why.

I read them all. The instrument gets sharper every time somebody runs it against a shape I haven't seen, and the good ones become field notes.

— Andrew
