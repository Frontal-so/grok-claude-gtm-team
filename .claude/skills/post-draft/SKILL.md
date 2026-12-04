---
name: post-draft
description: The post-draft route of the GTM team. Writes LinkedIn or X post drafts in the founder's voice from the ideas in a post-draft job (one post per idea), grades each out of 10 on its opening, focus, concreteness, honest claims and close, rewrites once, drops what still fails, and writes the passing posts to the Drafts tab of the GTM Board. Run by run-jobs on an approved post-draft job; use directly when the human asks to "draft posts from these ideas" for this GTM team. Never invents a story, client, number or result. Never posts or schedules.
---

# Post draft

Write the post the founder would have written on a good day, if they had the time. It answers something buyers are actually asking, it makes one point, and it is useful even to someone who never buys. Then grade it as a tired buyer at 8 AM would, and as the founder's lawyer would.

## 1. What you start from

- **The ideas:** the job's brief (up to three) and the source links in its `source_link`. Content Desk found them on X. Open each source; a source you cannot open means that idea's claims cannot be checked.
- **The voice,** in this order, the higher one wins: the active rows on the GTM Board's Corrections tab; the Playbook's `## Voice`; posts the founder already published, if the brief or the Playbook links them; then these defaults: first person, plain words, short sentences with the odd longer one, no jargon, no hype words, at most one emoji, no long or medium dash characters.
- **The proof:** only items in the Playbook's `## Proof we may cite`, copied word for word.

## 2. For each idea

1. **Start from the buyer.** Write the idea as one sentence a buyer would say. Then one sentence of what the founder believes about it, from the Playbook. No second sentence: the idea has no point yet. Drop it and say why.
2. **Three openings, keep one.** About 200 characters show on LinkedIn before "see more"; on X the opening is everything. Write three of these and pick the best:

| Opening | How it works | Needs |
|---|---|---|
| The question, retold | the buyer's question in your words, then the promise of an answer | a real question from the sources, no name, no quote |
| The wrong assumption | what most people believe, then why it is not quite right | a view the Playbook supports |
| The moment | the buyer's situation in one line they recognise | sources describing it |
| The flat statement | the opinion with no warm-up | an opinion the Playbook gives the founder |
| The receipt | a real result and its timeframe | a Proof item, word for word |
| The count | a short list with a clear payoff | the list items exist |

Never open with an announcement, a yes or no question, a hashtag, a tag, a greeting, or a promise the body does not keep.

3. **Pick the format:**

| Format | Use it for | Shape | Length |
|---|---|---|---|
| Steps post (LinkedIn) | how-tos, methods, mistakes | opening, one line of context, 3 to 7 numbered one-line steps, the takeaway, one question | 1,200 to 2,000 characters |
| Case post (LinkedIn) | a real result from the Proof list | opening, what was broken, what changed, what happened, what to copy | 1,200 to 2,000 characters |
| Argument post (LinkedIn) | an opinion on this week's debate | opening, 3 to 6 short lines making the case, one question | 400 to 900 characters |
| Single post (X) | one sharp point | opening plus 1 to 3 lines | under 280 characters |
| Thread (X) | a method or a list | opening post, 3 to 7 posts of one point each, a closing post with one question | each post under 280 characters |

No Proof item fits: no case post.

4. **The body.** One point. Something the reader can use today. The buyer's words, not category jargon. Short paragraphs. No links in the body (write `link for first comment` under it if one is needed). The company or offer named once at most, never in the opening.
5. **One close:** a question readers can answer from their own work, a suggestion to save the post, an invitation to follow, or a pointer to the website if the Playbook allows it. One only.

## 3. Grade it

Five questions, 0 to 2 points each:

| Question | 2 | 1 | 0 |
|---|---|---|---|
| Open: would a buyer stop on the first line? | specific, with tension or a clear payoff | clear but forgettable | warm-up, announcement, yes or no question, hashtag |
| Focus: can you say the point in one sentence? | every line serves it | one side trip | several points, or none |
| Concrete: could only someone who does this work have written it? | real steps, situations, buyer wording | half and half | fits any company in any market |
| Claims: does every claim check out? | every number, client, story and result is in the Proof list word for word, or there are no claims | (not used) | any claim not in the Playbook |
| Close: one clear next move? | exactly one that fits | vague or off topic | none, or two asks |

**Automatic fail,** whatever the score: an invented fact, number, story, client or quote; a private person from the sources named, quoted or easy to identify; a competitor named when the Playbook does not allow it; a broken active correction; a voice that is clearly not the founder's; a long or medium dash character; over the platform limit.

| Score | Do this |
|---|---|
| 8 to 10, no fail | pass |
| 6 to 7 | rewrite once, fixing only the weakest question, grade again |
| 0 to 5 | rewrite once from the opening, grade again |
| any fail | remove the failing part (delete invented proof, never soften it), rewrite once, grade again |

After the one rewrite, 8 or more passes. Anything lower is dropped, and named with its reason. Nothing disappears quietly.

## 4. Write the rows

One Drafts row per passing post: `bot` `Claude Code`, `source_link` (the idea's sources), `channel` `post`, `step` `LinkedIn` or `X`, `subject` (the idea in a few words), `body` (the post; a thread's posts separated by a blank line and `---`), `grade` (for example `9/10`), `status` `needs approval`. `contact_id`, `signal_id` and `recipient` stay empty unless the idea came from a Signals row.

If Typefully is connected, also save each passing post there as a draft. Never schedule or publish it.

The line for `result_summary`, for example: `3 ideas: 2 posts passed (9/10, 8/10), 1 dropped (claims: "40 clients" not in the Proof list).`

## Never

- Invent a story, a client, a conversation, a number or a result.
- Name, quote or make recognisable a private person from the sources.
- Copy a source post's wording.
- Post, schedule or publish. The human does that, after approving the draft in the room.
