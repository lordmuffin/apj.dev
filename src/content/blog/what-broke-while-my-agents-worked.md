---
title: "What Broke While My Agents Worked"
description: "Three failures from two months of running coding agents, and what I'm writing up next."
pubDate: 2026-12-27
tags: ["ai-agents"]
draft: false
---

My resolution for next year is to be asked for permission less. Getting there means fixing the reasons I get asked, and the reasons I couldn't trust the answer when I wasn't.

Here are three from the last two months.

## The alerts that buried the alerts

My agents sent 600 notifications in under an hour and hit my hourly limit. Only two of the 600 were for an approval. The next approval request was dropped on both of my devices, with the rest. I had capped the volume and never ranked what a missed message costs.

## The reboot

A server restarted overnight and took every agent with it. Nothing picked itself back up, so I restarted the work by hand. While fixing that, I found my own check could mistake a brand new process for a dead agent and call it healthy.

## The two green lights

Two pull requests each passed their checks. Each had added a database change with the same number. Merged together, they broke the main branch. Every check had been right about its own branch, and nobody had checked the pair.

None of these needed a smarter agent. They needed me to decide, ahead of time, what deserves a person's attention and what should prove itself.

Starting January 4, I'm writing up one story a week: what broke, why, and what I'd tell someone about to try it.
