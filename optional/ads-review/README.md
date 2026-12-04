# Optional: the ads-review route

Ads is not one of the six bots. Most teams that start with this repo run little or no paid ads, and an ads review needs report exports, not a bot awake all day. If you do run ads, add the `ads-review` route to Claude Code and the Operator proposes one ads review a week.

## What it does

Once a week, on Monday, the Operator proposes an `ads-review` job. When you approve it and say `run approved jobs`, Claude Code reads your ad exports, finds wasted spend and tired creative, and writes each finding as a Drafts row (channel `ads`, status `needs approval`). You decide on them on the next 8:00 list. Claude Code never changes a budget, a bid or a campaign.

## How to add it

1. **Install the ads skills yourself** from [github.com/ivangfalco/ads-skills](https://github.com/ivangfalco/ads-skills) (LinkedIn, Meta and Google Ads), following its own README. This repo links to it and does not copy it. Read its `LICENSE` before you use it for client work: it adds the Commons Clause to the MIT licence.
2. **Put your ad exports in `data/ads/`** in your copy of the repo (`.claude/routes.md`, ads-review, says which files the route reads). The route itself is already there and turns on by the next step.
3. **Tell the team** in the Playbook, under `## Ads thresholds`: write `ads-review installed: yes` and your target cost per result.

Until all three are done, no bot proposes an `ads-review` job.
