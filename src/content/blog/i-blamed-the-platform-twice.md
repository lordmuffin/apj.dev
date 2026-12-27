---
title: "I Blamed the Platform Twice"
description: "I tore Kubernetes out of my homelab, then put it back. Both times the platform wasn't the problem."
pubDate: 2026-07-27
tags: ["homelab", "kubernetes", "sovereign-stack"]
draft: false
---

*First published July 27, 2026. The numbers are from that week.*

I tore Kubernetes out of my homelab because it was too hard to manage. I'm now putting it back.

That sounds like a story about Kubernetes. It isn't. It's a story about being wrong twice in a row about the same thing, in a system where there was nobody to blame but me, which is exactly what makes it worth writing down.

## Act one: six clusters and no reason for any of them

At the peak I was running six Kubernetes clusters at home. Every one of them hand-built, every one slightly different, each with its own upgrade story and its own set of things I'd fixed once at 11pm and never documented.

The failure mode wasn't dramatic. Nothing exploded. It just got quietly, steadily more expensive to touch anything, until "I should upgrade that" became a thing I thought instead of a thing I did. Six clusters meant six upgrade paths, six certificate expiries, six chances for a Proxmox kernel update to break something at a layer I'd forgotten existed.

So I collapsed them down. Fewer clusters, then single-node, then, and this is the part I'd defend hardest at the time, no cluster at all.

## Act two: everything is an LXC

The all-LXC era felt like relief. And for a while the relief was real.

A container per workload. No control plane, no etcd, no CNI, no scheduler doing something clever I'd have to reverse-engineer at 2am. If a thing was broken you knew which box it was on, you SSH'd to that box, you fixed it. Proxmox handled backups. The whole thing was legible in a way the clusters never were.

I want to be fair to that decision, because it was not stupid. Kubernetes has a real complexity budget and most homelabs cannot afford it. If you're running twelve services that don't need to move, LXCs on Proxmox are a genuinely good answer and I'd still tell you so.

The problem is that I didn't have twelve services. I counted this week: **seventy containers across three hosts.** Thirty-two, nineteen, nineteen. Built by hand, one at a time, over years.

Which means I'd rebuilt the exact thing I'd just escaped. Six bespoke clusters became seventy bespoke containers. Same snowflake problem, smaller snowflakes, an order of magnitude more of them. I changed the vessel and congratulated myself on solving the problem.

And there's a detail in how I got that number that says more than the number does. **The three hosts aren't clustered.** `pct list` only shows you what's local, so counting my own infrastructure meant running the command three times and adding it up myself. There was no single place to ask "what am I running?" The answer only existed as three partial answers plus arithmetic I had to do.

I want to sit on that for a second, because it took me an embarrassingly long time to find it strange. I had built a system whose complete state could not be observed from anywhere, including by me, and I had experienced that as normal for years.

## What actually broke it: GPUs

The thing that made it undeniable was AI workloads.

I have GPUs in multiple Proxmox nodes. And here's the part that surprised me, because it's backwards from what people assume: **LXC is the easy way to share a GPU.** The host driver stays intact, you bind-mount the device, several containers use one card. It's a VM with PCIe passthrough that monopolizes a GPU. On a single host, the LXC setup was better than the cluster setup ever was.

That was never the problem.

The problem is that nothing in that world *schedules*. I could share a card. I could not pool cards.

And my cards aren't interchangeable, which is where it goes from annoying to unworkable. Small models, Gemma-class, run happily on the small cards. Qwen wants the real Nvidia silicon. Anything past that bursts to frontier models in the cloud through LiteLLM. That's a tiered inference stack, and tiering is precisely the thing you cannot do by hand for long, because every new workload becomes a matching problem: what class of card does this need, which node has one of those free right now, and what did I put there three weeks ago that I've since forgotten about.

I was the scheduler. Not metaphorically. I was the component doing placement, holding the state in my head, and I was the slowest and least reliable part of the system. Every new model meant a decision I had to make personally before anything could run.

That's not a tooling gap. That's a human permanently wedged into the delivery path, for every workload, forever. And it's the exact thing I spend my working life telling other people to remove from theirs.

## The diagnosis I got wrong twice

Here's what took me two rebuilds to see.

Both times, I looked at an unmanageable system and concluded the *platform* was wrong. Both times I swapped the platform. And both times the actual constant, the thing that was true in the cluster era and true in the LXC era and would have been true in whatever I tried third, was that **I hand-built everything.**

Bespoke was the problem. Not Kubernetes, not LXC. The absence of a declarative, reproducible way to say what a workload *is* and what it *needs*, such that the answer lives in Git instead of in my memory of what I did last March.

If that shape sounds familiar to anyone who's read the rest of this site, it should. It's the argument I make about platform initiatives at work, run in miniature. Most platform efforts fail for delivery-model reasons and get post-mortemed as tooling failures. Someone picks a new portal, a new IDP, a new abstraction, and the same problem regrows underneath the new thing in eighteen months.

I've made that argument in front of rooms. I then made the mistake twice in my own house, where there is no org chart, no politics, no stakeholder to appease and nobody to blame for the sprawl. Which is, if I'm honest, the most useful data point I've generated all year, because it means the failure isn't political. It's structural. Take away every human factor and the sprawl still happens, because sprawl is what you get by default when nothing forces you to declare things.

## What's actually changing

So: back to Kubernetes. Specifically a k3s cluster across the Proxmox nodes, managed as infrastructure-as-code, built from what the last two attempts taught me.

But the honest version of the change isn't "LXC to Kubernetes," and I want to be precise about this because the precise version is the whole point.

**I didn't abandon LXC.** The topology I landed on runs VM control-plane nodes with privileged LXC GPU workers. The GPU nodes are still LXCs. They have to be, for the driver reasons above.

What changed is that **LXC stopped being the unit of delivery and became the substrate underneath one.** Same technology, demoted from product to plumbing. That's it. That's the entire architectural difference between the era that failed and the era I'm betting on.

You can see the demotion in the inventory. The new cluster is eight containers spread across the three hosts: three servers, two agents, three load balancers. They are LXCs. They are also not *things I manage*; they're nodes, and I interact with the cluster, not with them. Eight containers I no longer think about individually, sitting in the same list as sixty-two that I do.

The archaeology is in there too. The previous k3s attempt is still on disk: a stopped server container on one host, a stopped agent on another, sitting untouched since I gave up on it. I never deleted them. That's the tell for the whole era: when something is hand-built, deleting it feels riskier than leaving it, because you're no longer certain what depended on it. So it stays. Seventy is not seventy decisions. It's maybe forty decisions and thirty things I was afraid to remove.

There's a category in my own notes I labeled "unrelated to the homelab core." That label is doing a lot of work. Nothing is unrelated to the core. It's all running on my hardware, consuming my address space, and waiting to surprise me during a kernel upgrade. "Unrelated to the core" is what you call a thing when you've stopped having a model of the system and started having a pile.

## The requirement I froze, and the line that kills it

Every previous rebuild started from preferences. This one started from one requirement I wrote down before provisioning anything:

> **A GPU is a pooled resource, not a location. Workloads declare what they need; something else decides where that runs.**

Note what that isn't. It isn't "use Kubernetes." Kubernetes is the current answer to that requirement, and if something better shows up, the requirement survives the swap. That's the difference between a requirement and a preference, and it's the thing I did not have the previous two times.

And because I'd rather be caught than be right, here's the condition under which this was a failure:

> **If I ever have to know which node a model is running on in order to use it, this rebuild failed.**

That's checkable. It doesn't move when my taste moves. And I'd rather publish it now, mid-migration, than write the triumphant retrospective in six months where I get to pick the framing after I already know the outcome.

Which is the thing I keep asking other people to do: make the change, then keep the receipt. Hard to keep asking if I only ever show you the finished version.

I'll report back when it lands, including if it doesn't.

— Andrew
