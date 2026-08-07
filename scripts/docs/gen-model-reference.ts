#!/usr/bin/env node
// Generates docs/reference/MODEL_REFERENCE.md from the provider model registries.
// Run: bun scripts/docs/gen-model-reference.ts

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import type { RegistryModel } from "../../open-sse/config/providers/shared.ts";
import { getAllImageModels } from "../../open-sse/config/imageRegistry.ts";
import {
  EMBEDDING_PROVIDERS,
  type EmbeddingModel,
} from "../../open-sse/config/embeddingRegistry.ts";
import {
  AUDIO_TRANSCRIPTION_PROVIDERS,
  AUDIO_SPEECH_PROVIDERS,
  type AudioProvider,
} from "../../open-sse/config/audioRegistry.ts";
import { getAllVideoModels } from "../../open-sse/config/videoRegistry.ts";
import { getAllMusicModels } from "../../open-sse/config/musicRegistry.ts";
import { getAllModerationModels } from "../../open-sse/config/moderationRegistry.ts";
import { getAllRerankModels } from "../../open-sse/config/rerankRegistry.ts";
import { getAllOcrModels } from "../../open-sse/config/ocrRegistry.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const OUT_FILE = path.join(ROOT, "docs", "reference", "MODEL_REFERENCE.md");

function escapeCell(value: string | number | boolean | null | undefined): string {
  if (value === undefined || value === null) return "—";
  return String(value).replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function fmtTokens(n: number | undefined): string {
  if (typeof n !== "number") return "—";
  return n.toLocaleString("en-US");
}

function check(flag: boolean | undefined): string {
  return flag ? "✓" : "—";
}

// ── Chat / Completions section ────────────────────────────────────────────

function chatCapabilityNotes(m: RegistryModel): string {
  const notes: string[] = [];
  if (m.aliases && m.aliases.length > 0) notes.push(`aliases: ${m.aliases.join(", ")}`);
  if (typeof m.maxInputTokens === "number") notes.push(`max input: ${fmtTokens(m.maxInputTokens)}`);
  if (m.unsupportedParams && m.unsupportedParams.length > 0)
    notes.push(`unsupported: ${m.unsupportedParams.join(", ")}`);
  if (m.strip && m.strip.length > 0) notes.push(`strip: ${m.strip.join(", ")}`);
  if (m.interleavedField) notes.push(`interleaved: ${m.interleavedField}`);
  if (typeof m.timeoutMs === "number") notes.push(`timeout: ${m.timeoutMs}ms`);
  return notes.length > 0 ? notes.join(" · ") : "—";
}

function chatModelRow(m: RegistryModel): string {
  return [
    "|",
    `\`${escapeCell(m.id)}\``,
    escapeCell(m.name),
    fmtTokens(m.contextLength),
    fmtTokens(m.maxOutputTokens),
    check(m.toolCalling),
    check(m.supportsReasoning),
    check(m.supportsVision),
    escapeCell(m.targetFormat || "—"),
    escapeCell(chatCapabilityNotes(m)),
    "|",
  ].join(" ");
}

function buildChatSection(): { body: string; providerCount: number; modelCount: number } {
  const lines: string[] = [];
  let modelCount = 0;
  const ids = Object.keys(REGISTRY).sort((a, b) => a.localeCompare(b));

  for (const id of ids) {
    const entry = REGISTRY[id];
    const models = entry.models ?? [];
    modelCount += models.length;

    const meta: string[] = [];
    if (entry.alias && entry.alias !== id) meta.push(`alias \`${entry.alias}\``);
    meta.push(`format: \`${entry.format}\``);
    meta.push(`auth: \`${entry.authType}\``);
    if (entry.passthroughModels) meta.push("**passthrough** — accepts any model id");
    if (entry.baseUrl) meta.push(entry.baseUrl);
    const defaultCtx =
      typeof entry.defaultContextLength === "number"
        ? `default context: ${fmtTokens(entry.defaultContextLength)}`
        : null;
    if (defaultCtx) meta.push(defaultCtx);

    lines.push(`### \`${id}\``);
    lines.push("");
    lines.push(`_${meta.join(" · ")}_`);
    lines.push("");

    if (models.length === 0) {
      lines.push("_No static catalog — upstream model list is discovered live._");
      lines.push("");
      continue;
    }

    lines.push("| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |");
    lines.push("|----------|------|---------|------------|-------|-----------|--------|---------------|-------|");
    for (const m of models) lines.push(chatModelRow(m));
    lines.push("");
  }

  return { body: lines.join("\n"), providerCount: ids.length, modelCount };
}

// ── Media sections ────────────────────────────────────────────────────────

function buildMediaTable(
  rows: Array<Record<string, unknown>>,
  columns: Array<{ key: string; label: string }>
): string {
  if (rows.length === 0) return "_None registered._\n";
  const header = `| ${columns.map((c) => c.label).join(" | ")} |`;
  const sep = `| ${columns.map(() => "----").join(" | ")} |`;
  const body = rows
    .map((r) => `| ${columns.map((c) => escapeCell((r[c.key] as string) ?? "")).join(" | ")} |`)
    .join("\n");
  return [header, sep, body, ""].join("\n");
}

function buildImageSection(): { body: string; count: number } {
  const rows = getAllImageModels().map((m) => ({
    id: m.id,
    name: m.name,
    provider: m.provider,
    sizes: (m.supportedSizes ?? []).join(", ") || "—",
    input: (m.inputModalities ?? []).join(", ") || "text",
    notes: m.description ?? "—",
  }));
  rows.sort((a, b) => a.provider.localeCompare(b.provider) || a.id.localeCompare(b.id));
  const body = buildMediaTable(rows, [
    { key: "id", label: "Model ID" },
    { key: "name", label: "Name" },
    { key: "provider", label: "Provider" },
    { key: "sizes", label: "Supported sizes" },
    { key: "input", label: "Input modalities" },
    { key: "notes", label: "Notes" },
  ]);
  return { body, count: rows.length };
}

function buildEmbeddingSection(): { body: string; count: number } {
  const rows: Array<Record<string, unknown>> = [];
  for (const [providerId, config] of Object.entries(EMBEDDING_PROVIDERS)) {
    for (const model of config.models) {
      rows.push({
        id: model.id,
        name: model.name,
        provider: providerId,
        dimensions: model.dimensions ?? "—",
        modalities: (model.modalities ?? []).join(", ") || "text",
      });
    }
  }
  rows.sort((a, b) => String(a.provider).localeCompare(String(b.provider)) || String(a.id).localeCompare(String(b.id)));
  const body = buildMediaTable(rows, [
    { key: "id", label: "Model ID" },
    { key: "name", label: "Name" },
    { key: "provider", label: "Provider" },
    { key: "dimensions", label: "Dimensions" },
    { key: "modalities", label: "Modalities" },
  ]);
  return { body, count: rows.length };
}

function buildAudioSection(): { body: string; count: number } {
  const rows: Array<Record<string, unknown>> = [];
  const visit = (registry: Record<string, AudioProvider>, subtype: string) => {
    for (const [providerId, config] of Object.entries(registry)) {
      for (const model of config.models) {
        rows.push({
          id: model.id.startsWith(`${providerId}/`) ? model.id : `${providerId}/${model.id}`,
          name: model.name,
          provider: providerId,
          subtype,
        });
      }
    }
  };
  visit(AUDIO_TRANSCRIPTION_PROVIDERS, "transcription (STT)");
  visit(AUDIO_SPEECH_PROVIDERS, "speech (TTS)");
  rows.sort((a, b) => String(a.provider).localeCompare(String(b.provider)) || String(a.id).localeCompare(String(b.id)));
  const body = buildMediaTable(rows, [
    { key: "id", label: "Model ID" },
    { key: "name", label: "Name" },
    { key: "provider", label: "Provider" },
    { key: "subtype", label: "Kind" },
  ]);
  return { body, count: rows.length };
}

function buildSimpleSection(
  rows: Array<{ id: string; name: string; provider: string }>
): { body: string; count: number } {
  const sorted = [...rows].sort(
    (a, b) => a.provider.localeCompare(b.provider) || a.id.localeCompare(b.id)
  );
  const body = buildMediaTable(
    sorted.map((r) => ({ id: r.id, name: r.name, provider: r.provider })),
    [
      { key: "id", label: "Model ID" },
      { key: "name", label: "Name" },
      { key: "provider", label: "Provider" },
    ]
  );
  return { body, count: sorted.length };
}

// ── Assembling the document ───────────────────────────────────────────────

function buildHeader(totalModels: number): string {
  const date = new Date().toISOString().slice(0, 10);
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")) as {
    version?: string;
  };
  return [
    "---",
    'title: "Model Reference"',
    `version: ${pkg.version || "unknown"}`,
    `lastUpdated: ${date}`,
    "---",
    "",
    "# Model Reference",
    "",
    "> **Auto-generated** from the provider model registries — do not edit by hand.",
    "> Regenerate with: `npm run gen:model-reference`",
    `> **Last generated:** ${date}`,
    "",
    `This reference lists every model catalogued in OmniRoute's provider registries — ` +
      `chat/completions models plus image, video, audio, music, embedding, rerank, ` +
      `moderation, and OCR models. Total catalogue entries: **${totalModels.toLocaleString()}**.`,
    "",
    "Capability flags in the chat tables: `Tools` — native tool/function calling; " +
      "`Reasoning` — supports a reasoning/thinking mode; `Vision` — accepts image input. " +
      "Empty capability cells mean the model does not advertise that capability in the registry. " +
      "Providers marked **passthrough** accept arbitrary model ids; the listed rows are the " +
      "curated catalog defaults.",
    "",
    "Model-level details (per-provider) live in `open-sse/config/providers/registry/*`. " +
      "Free-tier model budgets are documented separately in [FREE_TIERS.md](./FREE_TIERS.md).",
    "",
    "## Model count by category",
    "",
    `| Category | Count |`,
    `|----------|-------|`,
    `| Chat / Completions | ${chat.modelCount} |`,
    `| Image generation | ${image.count} |`,
    `| Video generation | ${video.count} |`,
    `| Audio (STT + TTS) | ${audio.count} |`,
    `| Music generation | ${music.count} |`,
    `| Embedding | ${embedding.count} |`,
    `| Rerank | ${rerank.count} |`,
    `| Moderation | ${moderation.count} |`,
    `| OCR | ${ocr.count} |`,
    "",
    "---",
    "",
  ].join("\n");
}

const chat = buildChatSection();
const image = buildImageSection();
const embedding = buildEmbeddingSection();
const audio = buildAudioSection();
const video = buildSimpleSection(getAllVideoModels());
const music = buildSimpleSection(getAllMusicModels());
const rerank = buildSimpleSection(getAllRerankModels());
const moderation = buildSimpleSection(getAllModerationModels());
const ocr = buildSimpleSection(getAllOcrModels());

const totalModels = chat.modelCount + image.count + video.count + audio.count + music.count +
  embedding.count + rerank.count + moderation.count + ocr.count;

const sections = [
  `## 1. Chat / Completions Models`,
  ``,
  `Providers: **${chat.providerCount}** · Catalogued models: **${chat.modelCount}**`,
  ``,
  chat.body,
  `## 2. Image Generation Models`,
  ``,
  `Models: **${image.count}**`,
  ``,
  image.body,
  `## 3. Video Generation Models`,
  ``,
  `Models: **${video.count}**`,
  ``,
  video.body,
  `## 4. Audio Models (Transcription + Speech)`,
  ``,
  `Models: **${audio.count}**`,
  ``,
  audio.body,
  `## 5. Music Generation Models`,
  ``,
  `Models: **${music.count}**`,
  ``,
  music.body,
  `## 6. Embedding Models`,
  ``,
  `Models: **${embedding.count}**`,
  ``,
  embedding.body,
  `## 7. Rerank Models`,
  ``,
  `Models: **${rerank.count}**`,
  ``,
  rerank.body,
  `## 8. Moderation Models`,
  ``,
  `Models: **${moderation.count}**`,
  ``,
  moderation.body,
  `## 9. OCR Models`,
  ``,
  `Models: **${ocr.count}**`,
  ``,
  ocr.body,
];

const footer = [
  "## Sources of truth",
  "",
  "- Chat registry: [`open-sse/config/providers/index.ts`](../../open-sse/config/providers/index.ts)",
  "- Registry types: [`open-sse/config/providers/shared.ts`](../../open-sse/config/providers/shared.ts)",
  "- Image registry: [`open-sse/config/imageRegistry.ts`](../../open-sse/config/imageRegistry.ts)",
  "- Embedding registry: [`open-sse/config/embeddingRegistry.ts`](../../open-sse/config/embeddingRegistry.ts)",
  "- Audio registry: [`open-sse/config/audioRegistry.ts`](../../open-sse/config/audioRegistry.ts)",
  "- Video registry: [`open-sse/config/videoRegistry.ts`](../../open-sse/config/videoRegistry.ts)",
  "- Music registry: [`open-sse/config/musicRegistry.ts`](../../open-sse/config/musicRegistry.ts)",
  "- Moderation: [`open-sse/config/moderationRegistry.ts`](../../open-sse/config/moderationRegistry.ts)",
  "- Rerank: [`open-sse/config/rerankRegistry.ts`](../../open-sse/config/rerankRegistry.ts)",
  "- OCR: [`open-sse/config/ocrRegistry.ts`](../../open-sse/config/ocrRegistry.ts)",
  "",
  "## See Also",
  "",
  "- [PROVIDER_REFERENCE.md](./PROVIDER_REFERENCE.md) — provider catalog, setup, auth",
  "- [FREE_TIERS.md](./FREE_TIERS.md) — curated free-tier model guide",
  "- [API_REFERENCE.md](./API_REFERENCE.md) — endpoint reference",
  "",
].join("\n");

const content = buildHeader(totalModels) + sections.join("\n") + "\n" + footer;
fs.writeFileSync(OUT_FILE, content);
console.log(`✓ Wrote ${OUT_FILE}`);
console.log(`  Chat providers: ${chat.providerCount}, chat models: ${chat.modelCount}`);
console.log(
  `  image=${image.count} video=${video.count} audio=${audio.count} music=${music.count} ` +
    `embed=${embedding.count} rerank=${rerank.count} moderation=${moderation.count} ocr=${ocr.count}`
);
console.log(`  Total catalogue entries: ${totalModels.toLocaleString()}`);
