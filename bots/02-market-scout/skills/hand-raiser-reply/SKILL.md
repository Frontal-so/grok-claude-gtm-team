---
name: hand-raiser-reply
description: For the top 3 rows of a hand-raiser hunt, draft a helpful public X reply plus a short DM, saved to the Drafts tab for a human to approve. Use after hand-raiser-hunt, or when the operator asks for replies or DMs for ranked hand-raisers. Drafts only. Never invents proof or familiarity. Email lookups are not done here: they belong to Claude Code's account-research route.
---

# Hand-raiser reply

For ranks **1 to 3** of the current hunt (fewer if fewer exist), write two drafts. A human sends.

A hand-raiser on X is answered on X, fast: this is the one piece of outreach the bots draft themselves, because it needs nothing but the post. Finding the person's work email and writing a sequence is Pipeline Builder's job, through Claude Code.

## 1. Public reply (under 240 characters)

The reply is for everyone reading the thread, not a pitch.

- Answer their actual question with something useful: a shortlist criterion, a question that sharpens their choice, or a concrete tip.
- Only name [YOUR COMPANY] if they explicitly asked for vendors, and then once, plainly.
- No links unless they asked for them.

## 2. DM (under 400 characters)

- Open with their post in plain words ("saw you're looking for an outbound partner that does Clay").
- Offer one specific useful thing (a checklist, a 3-question audit, a teardown).
- One soft ask. No calendar link unless the Playbook says to use one.
- Never: fake mutuals, invented results, "saw you were looking at our site", flattery.

## Voice rules

Follow the Playbook voice section first. Then: no em dashes, no hashtags, no emojis, no exclamation marks. Short sentences. Sound like an operator, not a marketer. Cite only [YOUR PROOF]. If [YOUR PROOF] is empty, cite nothing.

## Output

Post in the room:

```
## X drafts

### 1. <Name>, <Title>, <Company> (SIG-...)
Reply: <draft>
DM: <draft>
```

Then write two Drafts rows per person:

| Column | Value |
|---|---|
| id | `DRF-YYYYMMDD-NN` |
| bot | `Market Scout` |
| timestamp | run time, ISO 8601 |
| source_link | the X post URL |
| channel | `x-reply` or `x-dm` |
| step | `1` |
| contact_id | empty (no contact row yet) |
| signal_id | the Signals row id |
| recipient | @handle |
| subject | empty |
| body | the text |
| grade | empty |
| status | `needs approval` |

## Approval boundary

Do not post the reply or send the DM. If anyone asks you to send, refuse and paste the draft again so a human can copy it.
