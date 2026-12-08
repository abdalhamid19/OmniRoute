#!/usr/bin/env bun
// Build an importable OmniRoute combo from the verified fastest-models report.
//
// The emitted JSON matches POST /api/combos (createComboSchema): priority order
// = fastest first, so the router walks the list and stops at the first success.
//
// Run: bun scripts/live-test/make-combo.ts [--top 30] [--min-success 0.8] [--name fastest-30]

import fs from "node:fs";
import path from "node:path";

function arg(name: string, fallback: string): string {
  const index = process.argv.indexOf(name);
  if (index < 0) return fallback;

  const argument = process.argv[index + 1];
  if (!argument?.trim() || argument.startsWith("--")) {
    console.error(`${name} requires a value.`);
    process.exit(1);
  }
  return argument;
}

const TOP = Number(arg("--top", "30"));
if (!Number.isSafeInteger(TOP) || TOP < 1) {
  console.error("--top must be a positive integer.");
  process.exit(1);
}

const MIN_SUCCESS = Number(arg("--min-success", "0.8"));
if (!Number.isFinite(MIN_SUCCESS) || MIN_SUCCESS < 0 || MIN_SUCCESS > 1) {
  console.error("--min-success must be a number between 0 and 1.");
  process.exit(1);
}

const NAME = arg("--name", "fastest-30");
const IN_PATH = path.resolve(process.cwd(), arg("--in", "fastest-models-verified.json"));
const OUT_PATH = path.resolve(process.cwd(), arg("--out", `${NAME}-combo.json`));

type Verified = {
  model: string;
  provider: string;
  successRate: number;
  medianTotalMs: number;
};
const source: { timestamp: string; verified: Verified[] } = JSON.parse(
  fs.readFileSync(IN_PATH, "utf8")
);

const picked = source.verified
  .filter((row) => row.successRate >= MIN_SUCCESS)
  .sort((first, second) => first.medianTotalMs - second.medianTotalMs)
  .slice(0, TOP);

const combo = {
  name: NAME,
  description:
    `Fastest ${picked.length} live-verified models — measured ${source.timestamp} ` +
    `(median TTFT/total over 5 sequential streaming probes each).`,
  strategy: "priority",
  models: picked.map((row) => ({
    kind: "model",
    providerId: row.provider,
    model: row.model,
  })),
};

fs.writeFileSync(OUT_PATH, JSON.stringify(combo, null, 2));
console.log(`combo: ${picked.length} models → ${OUT_PATH}`);
for (const [index, row] of picked.entries()) {
  console.log(`${String(index + 1).padStart(2)}. ${row.model} (${row.medianTotalMs} ms)`);
}
