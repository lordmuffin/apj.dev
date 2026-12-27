---
title: "The Model Gets a Veto, Not a Vote"
description: "Every place I let an AI into my stack, it can say no. Nowhere can it say yes."
pubDate: 2026-12-27
tags: ["ai-agents", "reverse-conway-field-notes"]
draft: false
---

I wrote an architecture decision record for my homelab's capacity planner, and the most important sentence in it is an admission.

> "At this scale the model adds modest value (better messages and fewer pointless scale-ups). It is not what makes the system safe."

I wrote that about my own design. The planner watches pending pods and decides whether the cluster needs another node, and there's a language model in the loop. It isn't what keeps the cluster safe. A rule is. The decision record is still marked Proposed, which is the point: I'm publishing the rule before the system has had a chance to earn it.

The rule fits in one line of a table:

**A "no" blocks; a "yes" never authorises.**

That rule is the whole post.

## The table

The decision record splits every decision by who is allowed to make it. Thresholds make every decision that has a numeric answer. The model gets three jobs: explain what's happening in plain words, sort pending pods into "this will clear on its own" and "this is structural," and give a second opinion on scale-down.

That second opinion is veto-only. If the model says no, the scale-down waits. If the model says yes, nothing happens that the thresholds hadn't already decided. And one row of the table has no qualifiers at all:

> Choosing a target, host, size, or overriding any threshold: **never the model.**

When the model is down, scale-up proceeds on thresholds. The model can delay a scale-up. It can never block one. Scale-down degrades to recommend-only, because the veto input is missing and I'd rather leave a node running than remove one nobody checked.

I didn't design it this way because I distrust the model. I designed it this way because I know what I'd do with a model that's right 95% of the time. I'd stop reading its answers.

## Then I noticed I'd built it four times

I didn't set out to have a philosophy. I went back through my repos looking for something to write about and found the same shape everywhere I'd let an AI near something that matters.

**The approval app on my phone.** I'm building a small daemon that sits between coding agents and anything risky they want to do. When an agent wants to run a command, the request lands on my phone and I approve or deny it. Before it reaches me, a tiny local model I call Jev looks at the command. Jev is a 3B model. It is not smart. It doesn't need to be, because the code says exactly what it may do: the check can only remove a question from me, never add a way past me. Jev can decide that `ls` doesn't need my thumb. It can never decide that `rm -rf` doesn't.

The classifier underneath it fails dangerous. When it isn't sure what a command does, it treats it as the riskiest tier. A timeout or a bad signature always means deny. And there is deliberately no one-tap "always allow" button. If I approve the same thing by hand three times in 30 days, the app suggests a rule, and I still have to write it.

**Destructive approvals.** In December I merged a change that only accepts approvals for destructive actions through the signed-in path in the app, not from a notification. A notification tap is the closest thing my system has to a model saying yes: fast, low-context, easy to do without reading. So it lost the vote on anything that can't be undone. In the spirit of publishing receipts mid-migration, the commit message says plainly that the mobile side of that change hasn't been run yet. It's a rule in the server today and a promise on the phone.

**The repo bridge.** The service that lets my agents read and write my git repos only allows writes as pull requests, on branches with a fixed prefix, enforced in code rather than in a prompt. My agent instructions say it flatly: do not merge your own PRs. I merge. An agent can propose anything. It can approve nothing.

**The infrastructure guard.** My agents' shell commands go through a guard that hard-denies the dangerous verbs, `tofu apply` and `kubectl delete` among them, asks Jev about the gray area, and fails closed when Jev doesn't answer.

Four systems, written months apart, for different reasons. Same rule.

## Why "yes" is the dangerous word

A veto and an approval look symmetrical. They aren't.

When a model wrongly says no, I lose time. Something waits, I look at it, I override it. The failure is loud and it lands on me.

When a model wrongly says yes, I lose the thing. The node is gone, the branch is merged, the disk is wiped. The failure is quiet, and by the time it's loud it's an incident.

So the question I ask about every AI decision point is not "how accurate is the model?" It's "what happens when it's wrong in the yes direction?" If the answer is "something irreversible," the model doesn't get that direction. Accuracy doesn't change the answer. A model that's wrong one time in a thousand, making a thousand decisions a week, is an incident every week.

**Ask what happens when the model is wrong about yes. If the answer can't be undone, it doesn't get to say yes.**

## The org chart in the approval path

If you work in a regulated shop, none of this is new to you. You already have it, with people. It's called separation of duties. The person who writes the change doesn't approve the change. The four-eyes principle doesn't care how senior the first pair of eyes is.

Here's the Reverse Conway part. Whatever shape you give your approval path is the org chart you actually have, regardless of what HR published. If an agent can open the PR and merge it, you've hired someone with no manager. If a model's confidence score can skip review, you've created a role whose authority comes from how sure it sounds. Nobody would put that in a job description. Plenty of teams are putting it in a config file.

The pitch for agents is usually about removing humans from the loop. I think the better design question is which direction of the loop the human owns. Models are good at noticing. Let them notice everything, slow things down, raise their hand, block. Keep the word that makes things happen with someone who can be held to it.

## What it costs

This isn't free. My scale-down is recommend-only whenever the model is unavailable, so I leave capacity running that a braver design would reclaim. My phone gets more approval requests than it would with an "always allow" button. Some of those time out while I'm in a meeting, and a timeout means deny, so an agent sits idle until I get back.

I'll take that trade. Idle agents are a cost. An agent that approved its own destructive action is a story I'd have to tell in a post like this one.

So here's the requirement I'm freezing: **no model output ever counts as approval, anywhere in my stack.** And the kill criterion, so you can hold me to it: if I ever add a flag that auto-approves when the model is "confident," I've stopped running this system and started hoping.

Try it on your own stack this week: list every place a model's output can make something happen, and ask which direction it controls.

The model gets a veto. It doesn't get a vote.

— Andrew
