#!/usr/bin/env bun
// Live smoke test for OmniRoute models.
//
// Probes every model of your ACTIVE providers (from the SQLite DB) through the
// running server and prints / writes the models that actually respond.
//
// Run:  bun scripts/live-test/live-test.ts [options]
//   --providers a,b,c      only test these provider ids (default: all active in DB)
//   --concurrency N        parallel requests (default 6)
//   --timeout S            per-request timeout in seconds (default 65)
//   --base URL             server base url (default http://localhost:20128)
//   --max-tokens N         max_tokens sent per probe (default 16)
//   --extra-models m1,m2   extra model ids to probe (full "provider/model" ids)
//   --include-combos       also probe model ids referenced by combos in the DB
//   --data-dir PATH        omniroute data dir (default $DATA_DIR or ~/.omniroute)
//   --out PATH             write JSON results here (default live-test-results.json in cwd)
//   --md PATH              write a markdown report (working + failed tables)
//
// Exit code: 0 always (informational). Model ids are catalogued in
// open-sse/config/providers/registry; a model is "working" when the server
// returns HTTP 200 with no error object in the body.

import { Database } from "bun:sqlite";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";

// ── CLI parsing ────────────────────────────────────────────────────────────
function arg(name: string, fallback?: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : fallback;
}
function hasFlag(name: string): boolean {
  return process.argv.includes(name);
}

const cwd = process.cwd();
const BASE = arg("--base", "http://localhost:20128")!;
const CONCURRENCY = Number(arg("--concurrency", "6"));
const TIMEOUT_S = Number(arg("--timeout", "65"));
const MAX_TOKENS = Number(arg("--max-tokens", "16"));
const DATA_DIR = arg("--data-dir") || process.env.DATA_DIR || path.join(os.homedir(), ".omniroute");
const DB_PATH = path.join(DATA_DIR, "storage.sqlite");
const OUT_PATH = path.resolve(cwd, arg("--out", "live-test-results.json")!);
const MD_PATH = arg("--md") ? path.resolve(cwd, arg("--md")!) : null;
const INCLUDE_COMBOS = hasFlag("--include-combos");
const PROVIDERS_FILTER = arg("--providers")?.split(",").map((s) => s.trim()).filter(Boolean);
const EXTRA_MODELS = arg("--extra-models")?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];

// ── DB access (read-only) ──────────────────────────────────────────────────
let db: Database | null = null;
if (fs.existsSync(DB_PATH)) {
  try {
    db = new Database(DB_PATH, { readonly: true });
  } catch (err) {
    console.warn(`[warn] cannot open ${DB_PATH}: ${String(err)}`);
  }
} else {
  console.warn(`[warn] ${DB_PATH} not found; falling back to --extra-models only`);
}

function activeProviders(): string[] {
  if (!db) return [];
  const rows = db.query("SELECT DISTINCT provider FROM provider_connections WHERE is_active = 1").all() as Array<{ provider: string }>;
  return rows.map((r) => r.provider);
}

function defaultModels(): string[] {
  if (!db) return [];
  const rows = db.query(
    "SELECT provider, default_model FROM provider_connections WHERE is_active = 1 AND default_model IS NOT NULL AND default_model != ''",
  ).all() as Array<{ provider: string; default_model: string }>;
  return rows.map((r) => `${r.provider}/${r.default_model}`.trim());
}

function comboModels(): string[] {
  if (!db) return [];
  const rows = db.query("SELECT data FROM combos").all() as Array<{ data: string }>;
  const ids: string[] = [];
  for (const r of rows) {
    try {
      const data = JSON.parse(r.data);
      const models = Array.isArray(data?.models) ? data.models : [];
      for (const m of models) {
        const raw = typeof m === "string" ? m : m?.model;
        if (typeof raw !== "string") continue;
        const pid = typeof m === "object" && m?.providerId ? String(m.providerId) : "";
        if (raw.includes("/")) {
          if (!ids.includes(raw)) ids.push(raw);
        } else if (pid && !ids.includes(`${pid}/${raw}`)) {
          ids.push(`${pid}/${raw}`);
        }
      }
    } catch {
      // ignore malformed combo rows
    }
  }
  return ids;
}

// ── Candidate model ids ────────────────────────────────────────────────────
const candidates = new Set<string>();
const activePids = activeProviders();
let scope: string[] = [];
for (const pid of activePids) {
  if (PROVIDERS_FILTER && !PROVIDERS_FILTER.includes(pid)) continue;
  const entry = REGISTRY[pid];
  const models = entry?.models ?? [];
  for (const m of models) {
    candidates.add(`${pid}/${m.id}`);
  }
  scope.push(pid);
}
for (const dm of defaultModels()) {
  if (!PROVIDERS_FILTER || PROVIDERS_FILTER.some((p) => dm.startsWith(`${p}/`))) {
    candidates.add(dm);
  }
}
if (INCLUDE_COMBOS) {
  for (const c of comboModels()) {
    if (!PROVIDERS_FILTER || PROVIDERS_FILTER.some((p) => c.startsWith(`${p}/`))) {
      candidates.add(c);
    }
  }
}
for (const m of EXTRA_MODELS) candidates.add(m);

const modelList = [...candidates];
if (modelList.length === 0) {
  console.error("no models to test. Use --providers, --include-combos or --extra-models.");
  process.exit(0);
}

console.log(
  `Testing ${modelList.length} model(s) via ${BASE} · providers=[${scope.join(",") || "extra"}] · concurrency=${CONCURRENCY} · timeout=${TIMEOUT_S}s`,
);

// ── Probe ──────────────────────────────────────────────────────────────────
type Result = {
  model: string;
  provider: string;
  working: boolean;
  latencyMs: number;
  httpStatus?: number;
  empty?: boolean;
  content?: string;
  error?: string;
};

async function probe(model: string): Promise<Result> {
  const provider = model.split("/")[0];
  const body = JSON.stringify({
    model,
    messages: [{ role: "user", content: "Reply with exactly: OK" }],
    max_tokens: MAX_TOKENS,
    stream: false,
  });
  const t0 = performance.now();
  const base: Result = { model, provider, working: false, latencyMs: 0 };
  try {
    const res = await fetch(`${BASE}/v1/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      signal: AbortSignal.timeout(TIMEOUT_S * 1000),
    });
    base.latencyMs = Math.round(performance.now() - t0);
    base.httpStatus = res.status;
    const text = await res.text();
    if (!res.ok) {
      base.error = summarizeError(text);
      return base;
    }
    const content = parseContent(text);
    if (content.error) {
      base.error = content.error;
      return base;
    }
    base.working = true;
    if (content.empty) base.empty = true;
    else base.content = content.text;
    return base;
  } catch (err) {
    base.latencyMs = Math.round(performance.now() - t0);
    base.error = String(err instanceof Error ? err.message : err).slice(0, 160);
    return base;
  }
}

function summarizeError(text: string): string {
  const m = text.match(/"error"\s*:\s*\{[^}]*"message"\s*:\s*"([^"]+)/s);
  if (m) return m[1].slice(0, 200);
  const t = text.trim().replace(/[\r\n]+/g, " ").slice(0, 200);
  return t || "(no body)";
}

function parseContent(text: string): { text?: string; empty?: boolean; error?: string } {
  const trimmed = text.trimStart();
  // JSON completion body
  if (trimmed.startsWith("{")) {
    try {
      const j = JSON.parse(text);
      if (j.error) return { error: String(j.error?.message ?? JSON.stringify(j.error)).slice(0, 200) };
      const msg = j.choices?.[0]?.message;
      const content = msg?.content ?? msg?.reasoning_content ?? "";
      if (typeof content === "string" && content.trim()) return { text: content.slice(0, 120) };
      return { empty: true };
    } catch {
      return { error: "unparseable JSON body" };
    }
  }
  // SSE stream
  let out = "";
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith("data:")) continue;
    const payload = line.slice(5).trim();
    if (payload === "" || payload === "[DONE]") continue;
    try {
      const j = JSON.parse(payload);
      if (j.error) return { error: String(j.error?.message ?? JSON.stringify(j.error)).slice(0, 200) };
      const delta = j.choices?.[0]?.delta;
      if (delta?.content) out += delta.content;
    } catch {
      // ignore non-JSON data lines
    }
  }
  if (out.trim()) return { text: out.slice(0, 120) };
  return { empty: true };
}

// ── Worker pool ────────────────────────────────────────────────────────────
const results: Result[] = new Array(modelList.length);
let next = 0;
let done = 0;

async function worker() {
  while (true) {
    const i = next++;
    if (i >= modelList.length) return;
    const r = await probe(modelList[i]);
    results[i] = r;
    done++;
    if (done % 10 === 0 || done === modelList.length) {
      const pct = Math.round((done / modelList.length) * 100);
      process.stdout.write(`\r${done}/${modelList.length} (${pct}%)`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
process.stdout.write("\n");

// ── Report ─────────────────────────────────────────────────────────────────
const finishedAt = new Date();
const timestampIso = finishedAt.toISOString();
const timestampLocal = finishedAt.toLocaleString(undefined, {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZoneName: "short",
});

const working = results.filter((r) => r.working);
const failed = results.filter((r) => !r.working);

const pad = (s: string, n: number) => s.padEnd(n);
console.log("\n=== WORKING (" + working.length + ") ===");
for (const r of working) {
  const note = r.empty ? " (empty)" : r.content ? ` → ${r.content.replace(/\s+/g, " ")}` : "";
  console.log(`${pad(r.model, 58)} ${String(r.latencyMs).padStart(6)}ms${note}`);
}
console.log("\n=== FAILED (" + failed.length + ") ===");
for (const r of failed) {
  console.log(`${pad(r.model, 58)} ${String(r.latencyMs).padStart(6)}ms [${r.httpStatus ?? "err"}] ${r.error ?? ""}`);
}
console.log(
  `\nTESTED=${modelList.length}  WORKING=${working.length}  FAILED=${failed.length}  date=${timestampLocal}  iso=${timestampIso}`,
);

// JSON snapshot
const snapshot = {
  timestamp: timestampIso,
  timestampLocal,
  base: BASE,
  dataDir: DATA_DIR,
  tested: modelList.length,
  working: working.length,
  failed: failed.length,
  results,
};
fs.writeFileSync(OUT_PATH, JSON.stringify(snapshot, null, 2));
console.log(`\nJSON results → ${OUT_PATH}`);

// Markdown report
if (MD_PATH) {
  const lines: string[] = [];
  lines.push("# Live Test Results");
  lines.push("");
  lines.push(`> **Date:** ${timestampLocal}`);
  lines.push(`> **ISO:** \`${timestampIso}\``);
  lines.push(`> Generated via \`bun scripts/live-test/live-test.ts\` — server \`${BASE}\`.`);
  lines.push("");
  lines.push(`Tested **${modelList.length}** models → **${working.length}** working · **${failed.length}** failed.`);
  lines.push("");
  lines.push("## Working models");
  lines.push("");
  lines.push("| Provider | Model | Latency (ms) |");
  lines.push("| --- | --- | ---: |");
  const sorted = [...working].sort((a, b) => a.provider.localeCompare(b.provider) || a.latencyMs - b.latencyMs);
  for (const r of sorted) {
    lines.push(`| ${r.provider} | \`${r.model}\` | ${r.latencyMs} |`);
  }
  lines.push("");
  lines.push("## Failed");
  lines.push("");
  lines.push("| Provider | Model | Error |");
  lines.push("| --- | --- | --- |");
  for (const r of failed) {
    lines.push(`| ${r.provider} | \`${r.model}\` | ${r.httpStatus ?? "err"} — ${r.error ?? ""} |`);
  }
  lines.push("");
  fs.writeFileSync(MD_PATH, lines.join("\n"));
  console.log(`Markdown report → ${MD_PATH}`);
}
