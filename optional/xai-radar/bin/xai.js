#!/usr/bin/env node
// Optional xAI tools for the GTM team, on your own xAI API key. The team itself does not need them.
//   node optional/xai-radar/bin/xai.js setup --url https://yourcompany.com [--x yourhandle]   a first Playbook, buyers on X, a sequence, post ideas, a filled bot pack
//   node optional/xai-radar/bin/xai.js radar [--config ...]                                  the X radar on its own (see radar --help)
import { parseArgs } from "node:util";
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TOOL = join(HERE, "..");
const ROOT = join(TOOL, "..", "..");
const BOTS_DIR = join(ROOT, "bots");

// Load optional/xai-radar/.env if present (git ignores it), so XAI_API_KEY can live in a file instead of the shell.
if (existsSync(join(TOOL, ".env"))) process.loadEnvFile(join(TOOL, ".env"));

const HELP = `Optional xAI tools for the GTM team (your own xAI API key; the team itself does not need them).

  node optional/xai-radar/bin/xai.js setup --url <website> [--x <handle>] [--apply] [--out out] [--days 14] [--dry-run]
      Reads your site, drafts your GTM Playbook, looks for buyers asking on X, writes a first
      sequence and 5 post ideas, and fills in the six-bot pack with your details.
      --apply also writes PLAYBOOK.md at the repo root and radar.config.json in optional/xai-radar/.

  node optional/xai-radar/bin/xai.js radar [--config optional/xai-radar/radar.config.json] [...]
      The X radar on its own. Run "radar --help" for its flags.

Env: XAI_API_KEY (shell, or optional/xai-radar/.env)`;

const [cmd, ...rest] = process.argv.slice(2);

if (cmd === "radar") {
  process.argv = [process.argv[0], process.argv[1], ...rest];
  await import("./radar.js");
} else if (cmd === "setup") {
  await setup(rest).catch((err) => {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  });
} else {
  console.log(HELP);
  if (cmd && cmd !== "--help" && cmd !== "help") process.exit(1);
}

async function setup(argv) {
  const { values: a } = parseArgs({
    args: argv,
    options: {
      url: { type: "string" },
      x: { type: "string" },
      out: { type: "string", default: "out" },
      days: { type: "string", default: "14" },
      "dry-run": { type: "boolean", default: false },
      apply: { type: "boolean", default: false },
      help: { type: "boolean", default: false },
    },
  });
  if (a.help || !a.url) return console.log(HELP);

  const { normalizeWebsite, normalizeHandle, playbookPrompt } = await import("../src/handler/playbook.js");
  const website = normalizeWebsite(a.url);
  const xHandle = a.x ? normalizeHandle(a.x) : null;
  if (a.x && !xHandle) throw new Error(`"${a.x}" is not a valid X handle.`);

  if (a["dry-run"]) {
    console.log(`=== Playbook prompt (web_search${xHandle ? " + x_search" : ""})\n${playbookPrompt({ website, xHandle })}`);
    console.log(`\nThen, in parallel: the X radar (ask / switch / pain, last ${a.days} days), a 3-email sequence, and 5 post ideas from X.`);
    return;
  }
  if (!process.env.XAI_API_KEY) throw new Error("XAI_API_KEY is not set. Create one at https://console.x.ai, then: export XAI_API_KEY=xai-...\n  (Try --dry-run to see what it will do without a key.)");

  const { runSetup } = await import("../src/handler/setup.js");
  const { loadPack, personalizePack, zipPack, slug } = await import("../src/handler/pack.js");
  const { buyersMd, postsMd, sequenceMd, usd } = await import("../src/handler/render.js");
  const { toCsv } = await import("../src/core/output.js");

  const started = Date.now();
  const r = await runSetup({ website, xHandle, apiKey: process.env.XAI_API_KEY, lookbackHours: Number(a.days) * 24, onProgress: (m) => console.error(`· ${m}`) });
  const p = r.playbook;
  const dir = join(a.out, slug(p.company));
  const files = personalizePack(await loadPack(BOTS_DIR), p);

  for (const [path, text] of Object.entries(files)) {
    const full = join(dir, "bots", path);
    await mkdir(dirname(full), { recursive: true });
    await writeFile(full, text);
  }
  await writeFile(join(dir, "PLAYBOOK.md"), files["PLAYBOOK.md"]);
  if (a.apply) {
    const { toRadarConfig } = await import("../src/handler/toRadarConfig.js");
    const { DEFAULTS } = await import("../src/core/config.js");
    const rc = toRadarConfig(p);
    const keep = ["company", "offer", "proof", "voice", "category", "problems", "competitors", "icp", "exclude_handles", ...Object.keys(DEFAULTS)];
    await writeFile(join(ROOT, "PLAYBOOK.md"), files["PLAYBOOK.md"]);
    await writeFile(join(TOOL, "radar.config.json"), JSON.stringify(Object.fromEntries(keep.map((k) => [k, rc[k]])), null, 2) + "\n");
  }
  await writeFile(join(dir, "playbook.json"), JSON.stringify(p, null, 2));
  await writeFile(join(dir, "buyers.md"), buyersMd(r.buyers, p.company));
  if (r.buyers?.leads.length) await writeFile(join(dir, "buyers.csv"), toCsv(r.buyers.leads));
  await writeFile(join(dir, "sequence.md"), sequenceMd(r.sequence, p.company));
  await writeFile(join(dir, "posts.md"), postsMd(r.posts, p.company));
  await writeFile(join(dir, "setup.json"), JSON.stringify(r, null, 2));
  await writeFile(join(dir, `${slug(p.company)}-gtm-team.zip`), zipPack(files));

  console.log(`\n${p.company}: Playbook ready.`);
  console.log(`  Buyers on X:   ${r.buyers ? r.buyers.leads.length : "failed"}`);
  console.log(`  Sequence:      ${r.sequence ? `${r.sequence.length} emails` : "failed"}`);
  console.log(`  Post ideas:    ${r.posts ? r.posts.ideas.length : "failed"}`);
  console.log(`  Proof kept:    ${p.proof.length} (dropped ${r.playbook_dropped.filter((d) => d.kind === "proof").length} unverifiable)`);
  console.log(`  Cost, at least: ${usd(r.cost.total_usd_est)} (xAI bills X posts the search returned and did not cite; the bill can be higher)`);
  if (r.errors.length) console.log(`  Errors:        ${r.errors.map((e) => `${e.part}: ${e.error}`).join("; ")}`);
  console.error(`· Done in ${Math.round((Date.now() - started) / 1000)}s. Files in ${dir}`);
}
