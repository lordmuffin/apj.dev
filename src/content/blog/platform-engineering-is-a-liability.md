---
title: "Platform Engineering Is a Liability (The Title, Not the Work)"
description: "The defensible work under the platform engineering title isn't tooling. It's org design."
pubDate: 2026-07-15
tags: ["platform-engineering", "reverse-conway-field-notes"]
draft: false
---

*First published July 15, 2026.*

If your org chart has a box labeled "Platform Engineering," you've probably already lost the argument you think you're winning.

Not because the work is wrong. The work is the most important thing happening in most engineering orgs right now. But the *title*, the way we've packaged it, sold it, and stood it up as a team, advertises exactly the wrong thing. It says "we bought tools and we run them." It says paved roads and golden paths and an internal developer portal. And the moment platform engineering is understood as a tooling function, it gets funded, staffed, and measured like one. Which means it gets cut like one the first time the budget tightens.

The defensible work underneath that title isn't tooling. It's org design. And almost nobody names it, because "we're redesigning who talks to whom" doesn't fit on a Jira epic.

## Conway was never optional

Here's the line I keep coming back to, and it's decades old: organizations produce designs that copy their own communication structures. That's Conway's Law, and people treat it like a fun bit of trivia to drop in a retro. It isn't trivia. It's gravity.

Your architecture is going to mirror your org chart whether you plan for it or not. Three teams that don't talk to each other will ship three services that don't talk to each other cleanly, with a brittle integration layer bolted on later by whoever's on call. Give one team ownership of both sides of a boundary and the boundary quietly disappears, because nobody's defending a queue against their own colleagues. You can spend eighteen months and a seven-figure platform budget fighting this, or you can decide to use it.

I've watched the expensive version happen. A "platform" initiative stood up to fix delivery, staffed with strong engineers, real budget, executive air cover, and eighteen months later the deployment frequency hadn't moved. The tooling was excellent. The portal was slick. But the three teams feeding the platform still had three different definitions of "done," three on-call rotations that pointed fingers at each other, and two directors who hadn't been in the same meeting since the reorg. The platform couldn't fix that, because the problem was never on the platform. It was in the wiring between the humans.

## Reverse Conway is the actual move

If Conway's Law says your communication structure decides your architecture, the reverse-Conway maneuver is the obvious corollary that almost nobody executes: *design the org to produce the architecture you want.*

Want loosely coupled services? Build loosely coupled teams with clean ownership and real boundaries, and the architecture follows. Want a paved road that people actually drive on? Don't start with the road. Start with who owns it, who's allowed to leave it, and what happens politically when they do. The tooling is downstream. It's the last five percent, not the first.

This is why platform engineering *as a title* is a liability. It points every stakeholder, the VP funding it, the engineers joining it, the recruiter hiring for it, at the tooling layer, which is the part with the least leverage and the shortest half-life. Meanwhile the work with the real leverage, the org surgery, goes unnamed and unowned. You end up with a team that's accountable for developer experience but has zero authority over the one thing that determines developer experience: how the organization is wired.

The good platform leaders I know already operate this way. They just don't say it out loud, because "org designer" isn't a role you can requisition and "I moved two teams under one director" isn't a metric you can put on a dashboard. So they let the world think they're running Backstage while they quietly redraw reporting lines. It works. It's also fragile, invisible, and impossible to defend at review time, which is a bad place to keep your most important work.

## So how do you actually loosen the coupling?

Concretely, because "design the org" is useless as advice until it's a set of moves:

**Collapse the seam instead of tooling it.** When two teams own opposite sides of a boundary and fight across it, don't build a better integration layer. Give one team both sides. The seam you stop defending is the seam that stops breaking. Every integration you *don't* have to coordinate is worth more than any contract test you add.

**Draw the boundaries first, then staff to them.** Decide the architecture you want, the slices, the ownership, who can ship without asking permission, and reorganize the humans to match *before* you write the platform. A stream-aligned team that owns its slice end to end will produce a loosely coupled service by default. A team that has to file three tickets to deploy will produce a distributed monolith no matter how good your golden path is.

**Make the paved road the lazy path, never the mandated one.** You don't enforce a paved road; you rig the incentives so staying on it is free and leaving it is genuinely annoying: you're on your own for on-call, security sign-off, and upgrades. Mandates create shadow platforms. Gradients create adoption. If your best engineers are routing around the road, the road is the problem, not them.

**Count the handoffs, not the tools.** The real metric for a platform isn't features on the portal. It's how many teams have to talk to each other to ship one change. Every handoff you remove is latency and finger-pointing you remove. Reduce the number of humans in the critical path and the architecture loosens on its own.

Notice that three of those four are org moves. The tooling is the last one, and it only lands once the wiring underneath it is right.

## Why I'm writing this in public

I've been making a version of this argument for a while, and two things keep proving it to me.

The first is a homelab that runs more Kubernetes than any reasonable person should. I self-host a full AI stack at home, a sovereign stack with no vendor holding the keys, specifically so I can pressure-test these ideas somewhere the stakes are real but the blast radius is mine. When I claim a boundary is clean, I have to actually live behind it at 2am when something reroutes. That keeps me honest in a way that slide decks never do.

The second is that every time I've said this out loud to other operators, the response isn't "that's wrong." It's "yeah, but I could never say that at work." That gap, between what senior engineers privately believe and what the industry publicly rewards, is the whole reason this site exists.

So that's what I'm doing here. I'm working through the thesis behind the book I'm writing, **Beyond DevOps**: that platform engineering is org design wearing an infrastructure costume, and the sooner we treat it that way, the better our systems and our teams get. No hype, no tool reviews, no "10 platform trends for next year." Just the org architecture underneath the tooling, and the scars from actually building it.

Two running series carry it:

**Reverse Conway Field Notes:** platform engineering as org design. The maneuvers, the reorgs, the boundaries that worked and the ones that didn't.

**Sovereign Stack:** building a fully self-hosted, sovereign AI stack from scratch in my homelab, in public, wins and 2am reroutes included.

If platform engineering is a title you hold, a team you fund, or a job you're hiring for, start with the [Reverse-Conway Readiness Checklist](/writing/reverse-conway-readiness-checklist/) and run it against your own org chart this week. New pieces land here first, and the RSS feed or my LinkedIn will tell you when.

— Andrew
