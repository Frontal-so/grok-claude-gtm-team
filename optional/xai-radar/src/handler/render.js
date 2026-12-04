// Markdown for the Day-1 outputs: the Playbook, the buyers, the sequence, the post ideas.
import { signalById } from "../../../../src/catalog/signals.js";
import { INTENT_LABELS } from "../core/queries.js";

export const usd = (n) => `$${Number(n || 0).toFixed(n < 1 ? 3 : 2)}`;
const bullets = (arr, empty = "_Not found on the site yet. Add it._") => (arr?.length ? arr.map((x) => `- ${x}`).join("\n") : empty);

export function playbookMd(p) {
  return [
    `# GTM Playbook: ${p.company}`,
    ``,
    `Every bot and Claude Code read this before every run. Only people change it, here in the repo, and the bots pull it on Mondays. When you correct a bot, the rule goes on the GTM Board's Corrections tab instead, and it beats this file from the next run.`,
    ``,
    `**Website:** ${p.website}${p.x_handle ? `  \n**X:** @${p.x_handle}` : ""}`,
    ``,
    `## Principles`,
    `- Every touch needs a reason we can link to. No source, no send.`,
    `- Work fewer accounts properly: a few right people, each with their own reason.`,
    `- Be useful before asking for time.`,
    `- Say only what we can prove. Unknown stays unknown.`,
    `- A no is about timing. Log it and come back when a new signal shows up.`,
    ``,
    `## What we sell`,
    p.offer,
    ``,
    `## Who we sell to`,
    `- **Titles:** ${p.icp.titles.join(", ") || "add them"}`,
    `- **Industries:** ${p.icp.industries.join(", ") || "add them"}`,
    `- **Company size:** ${p.icp.company_size || "add it"}`,
    ``,
    `## Words buyers use for us`,
    bullets(p.category_words),
    ``,
    `## Their pains, in their words`,
    bullets(p.pains),
    ``,
    `## Competitors`,
    bullets(p.competitors),
    ``,
    `## Proof we may cite (and nothing else)`,
    p.proof.length ? p.proof.map((x) => `- ${x.claim} ([source](${x.source_url}))${x.verified === null ? " (not checked: open the source before you keep this line)" : ""}`).join("\n") : `_No proof found on the site. Bots will not claim any results until you add some._`,
    ``,
    `## Voice`,
    p.voice || "_Add 2 or 3 sentences on how we write._",
    ``,
    `## Top signals (Market Scout watches these)`,
    p.top_signals.length
      ? p.top_signals.map((s, i) => `${i + 1}. \`${s.id}\` ${signalById(s.id)?.name ?? ""}${s.reason ? `: ${s.reason}` : ""}`).join("\n")
      : "_Pick up to 10 from the signal list._",
    ``,
    `## Champions and past customers (for job-change signals)`,
    `- (names and companies)`,
    ``,
    `## Never prospect`,
    bullets(p.exclude_handles.map((h) => `@${h}`), "_Add your own team's handles and domains._"),
    ``,
    `## LinkedIn watchlist (Claude Code pulls engagers from these)`,
    `Needs a LinkedIn data tool connected to Claude Code (Apify or PhantomBuster, \`.claude/README.md\` step 4). Up to 10 public profile or company page URLs. Needed for \`li-engager\` and \`li-competitor-engager\`; \`li-ask\` works without it.`,
    `- (Ours: founder profile URL, company page URL)`,
    ...(p.competitors?.length ? p.competitors.slice(0, 6).map((c) => `- (${c}: add their LinkedIn company page URL)`) : [`- (Competitors: their company pages and founders)`]),
    `- (Category voices: people our buyers follow)`,
    ``,
    `## Outreach categories`,
    `| Category | They know us? | What it is | Draft style |`,
    `|---|---|---|---|`,
    `| Asked | yes | they asked us for a demo, a call or pricing | answer fast, keep it short, offer times |`,
    `| Engaged | yes | they interacted with our content or with us, but made no ask | be useful first, one soft question |`,
    `| Signalled | no | they showed a buying signal and do not know us yet | open with the signal, tie it to one pain |`,
    `| Cold | no | they fit the ICP and show no signal | one clear pain for their role, short and easy to answer |`,
    ``,
    `## Budgets`,
    `Defaults are in \`bots/01-operator/routines/monday-0730-plan.md\`. Change them here.`,
    ``,
    `## Safe CRM fields`,
    `None yet. Claude Code only proposes CRM changes (the pipeline-review route) until you list fields here.`,
    ``,
    `## Deliverability limits`,
    `Defaults are in \`.claude/routes.md\`, under pipeline-review. Change them here.`,
    ``,
    `## Objections`,
    `| Objection | Our honest answer |`,
    `|---|---|`,
    `| | |`,
    ``,
    `## Ads thresholds`,
    `Only if you added the optional ads-review route (see \`optional/ads-review/\`).`,
    `- **ads-review installed:** no`,
    `- **Target cost per result:** (fill in)`,
    ``,
    `## Claude jobs`,
    `Who answers the 8:00 list, and who then says \`run approved jobs\` in Claude Code. It can be the same person.`,
    `- **Approver:** (your name, as you write it in the room)`,
    `- **Claude runner:** (name)`,
    `- **Run by:** 10:00 on weekdays`,
    ``,
    `## Owners`,
    `One person owns each bot's KPI, and the Friday scoreboard reports it to them. One person may own several.`,
    ``,
    `| Bot | KPI | Owner |`,
    `|---|---|---|`,
    `| Operator | Approved Claude jobs run the same weekday | (name) |`,
    `| Market Scout | Signals that become approved research | (name) |`,
    `| Pipeline Builder | Interested replies from its sequences | (name) |`,
    `| Content Desk | Posts shipped | (name) |`,
    `| Revenue Desk | Interested replies left unanswered past one weekday (target 0) | (name) |`,
    `| RevOps Scorekeeper | Stuck items at Friday 16:00 (target 0) | (name) |`,
    ``,
    `## GTM Board`,
    `(link to your Google Sheet, see bots/SETUP.md)`,
    ``,
    `## Corrections`,
    `Your corrections are not kept in this file. They live on the GTM Board's Corrections tab, where the Operator writes them from what you say in the room, so every bot and Claude Code follow a new one from their next run. They beat this file. To make one part of the Playbook, change the section here, commit and push: the bots pull this file on Mondays (bots/SETUP.md, section 1).`,
    ``,
  ].join("\n");
}

export function buyersMd(buyers, company) {
  if (!buyers) return `# Buyers on X\n\n_The buyer search failed. See errors._\n`;
  if (!buyers.leads.length) return `# Buyers on X\n\nNo buyers found asking for ${company}'s category in the last ${buyers.window.lookback_hours / 24} days. That is a real result, not an error.\n`;
  const out = [`# ${buyers.leads.length} buyers on X asking for what ${company} sells`, `Last ${buyers.window.lookback_hours / 24} days. Drafts only, a human sends.`, ``];
  for (const l of buyers.leads) {
    out.push(`## ${l.rank}. ${l.author_name ?? l.author_handle} (@${l.author_handle}), ${l.score}/100`);
    out.push(`${[l.title, l.company].filter(Boolean).join(", ") || "Title unknown"} · ${INTENT_LABELS[l.intent] ?? l.intent}${l.verified === null ? " · link not verified" : ""}`);
    out.push(``, `> ${String(l.text ?? "").replace(/\n+/g, " ").trim()}`, ``, `**Post:** ${l.post_url}`, `**Why:** ${l.reasons.join(", ")}`);
    if (l.reply) out.push(``, `**Reply draft:** ${l.reply}`);
    if (l.dm) out.push(`**DM draft:** ${l.dm}`);
    out.push(``);
  }
  return out.join("\n");
}

export function sequenceMd(steps, company) {
  if (!steps) return `# First sequence\n\n_Sequence writing failed. See errors._\n`;
  return [`# First email sequence for ${company}`, `Variables: {{first_name}}, {{company}}, {{first_line}}, {{signal}}. Load as a draft; a human launches.`, ``, ...steps.flatMap((s) => [`## Email ${s.step} (day ${s.day})`, `**Subject:** ${s.subject}`, ``, s.body, ``])].join("\n");
}

export function postsMd(posts, company) {
  if (!posts) return `# Post ideas\n\n_Post ideas failed. See errors._\n`;
  if (!posts.ideas.length) return `# Post ideas\n\nNo strong topics with a verifiable source this week.\n`;
  return [`# ${posts.ideas.length} post ideas for ${company}, from what buyers said on X this week`, ``, ...posts.ideas.flatMap((p, i) => [`## ${i + 1}. ${p.topic}`, `**Hook:** ${p.hook}`, ``, p.angle, ``, `Sources: ${p.source_posts.join(" , ")}`, ``])].join("\n");
}
