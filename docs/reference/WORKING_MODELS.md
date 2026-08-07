# Working Models (Verified Live)

> **What this is**: A report of OmniRoute models that actually respond **on this
> installation** — every model in the "Verified working" tables below was called through
> the live server (`http://localhost:20128/v1/chat/completions`, `max_tokens=16`,
> prompt "Reply with exactly: OK") and returned content.
>
> This is the practical complement to the full static catalog
> ([`MODEL_REFERENCE.md`](MODEL_REFERENCE.md)): that file lists **2,536** catalogued
> entries, but many of them fail at runtime on this machine (auth, balance, invalid id,
> provider-side 4xx/5xx). This report is the filtered list of **what you can actually use**.
>
> Three verification runs were executed on **2026-08-05** (~150 probes): run 1 covered
> every active provider, run 2 covered the full catalogues of the proven providers
> (`baseten`, `blackbox`, `gemini`, `morph`, `cohere`, `cloudflare-ai`, `bluesminds`,
> `grok-cli`, `kilocode`), run 3 covered the remaining providers plus combo-referenced
> ids (`agentrouter`, `claude-web`, `bluesminds`, `kilocode`, the two custom
> `openai-compatible-chat-*` passthrough providers).
>
> **Re-run anytime with the built-in tool** (no manual editing needed):
>
> ```
> # all active providers, catalogue only
> npm run live-test
>
> # scoped to specific providers + combo ids
> npm run live-test -- --providers baseten,blackbox,gemini --include-combos --md report.md
>
> # full CLI reference
> bun scripts/live-test/live-test.ts --help # see options in the file header
> ```
>
> The tool reads your active connections from `~/.omniroute/storage.sqlite` (via
> `bun:sqlite`), probes each model through the running server, prints the working/failed
> lists, and writes a JSON snapshot plus an optional Markdown report.

## Quick summary

| Metric | Value |
| --- | --- |
| Active provider connections (SQLite `provider_connections`, `is_active=1`) | 89 |
| Distinct active provider ids | 37 |
| Models probed live (distinct, 3 runs) | ≈150 |
| **Verified working (distinct)** | **49** |
| Failed (auth / balance / invalid id / upstream 4xx/5xx / no creds) | rest |
| Fastest verified | `cohere/command-a-vision-07-2025` (≈2.4s) |
| Slowest verified | `agentrouter/claude-opus-4-8` (≈55s) |
| Providers whose **full** catalogue works | `morph` (7/7), `cohere` (6/6), `codestral` (2/2), `grok-cli` (2/2), `agentrouter` (3/3) |
| Intermittent (worked in one run, failed in a later run) | `claude-web/claude-sonnet-4-6`, `bluesminds/gpt-4o` |

---

## 1. Verified working models (49)

Grouped by provider. Latency is end-to-end time for a tiny reply.

### agentrouter (3 — full catalogue)
| Model | Latency (ms) |
| --- | ---: |
| `agentrouter/gpt-5.6-sol` | 4 140 |
| `agentrouter/claude-opus-5` | 7 044 |
| `agentrouter/claude-opus-4-8` | 55 185 |

### baseten (7)
| Model | Latency (ms) |
| --- | ---: |
| `baseten/moonshotai/Kimi-K2.7-Code` | 2 834 |
| `baseten/moonshotai/Kimi-K2.6` | 3 038 |
| `baseten/moonshotai/Kimi-K3` | 3 725 |
| `baseten/deepseek-ai/DeepSeek-V4-Pro` | 4 354 |
| `baseten/openai/gpt-oss-120b` | 4 407 |
| `baseten/zai-org/GLM-5.2-Fast` | 4 631 |
| `baseten/zai-org/GLM-5.2` | 4 774 |

### blackbox (2 — passthrough `blackboxai/...` style ids only)
| Model | Latency (ms) |
| --- | ---: |
| `blackbox/blackboxai/moonshotai/kimi-k3` | 4 167 |
| `blackbox/blackboxai/moonshotai/kimi-k2.7-code` | 4 873 |

> The whole static catalogue of `blackbox` returns **400 invalid id**. Only ids written in
> the `blackbox/blackboxai/...` passthrough form work.

### gemini (6 — flash family)
| Model | Latency (ms) |
| --- | ---: |
| `gemini/gemini-2.5-flash` | 3 491 |
| `gemini/gemini-2.5-flash-lite` | 3 787 |
| `gemini/gemini-3.1-flash-lite` | 3 846 |
| `gemini/gemini-flash-latest` | 4 379 |
| `gemini/gemini-3.6-flash` | 4 645 |
| `gemini/gemini-3.5-flash` | 44 088 |

> Pro models (`3.1-pro-preview`, `2.5-pro`) fail with "All credentials for model" — the
> Gemini API key does not cover them. `3.1-flash-tts-preview` is TTS-only (400).

### morph (7 — full catalogue)
| Model | Latency (ms) |
| --- | ---: |
| `morph/morph-v3-fast` | 2 730 |
| `morph/morph-v3-large` | 2 901 |
| `morph/morph-dsv4flash` | 3 336 |
| `morph/morph-glm52-744b` | 5 556 |
| `morph/morph-minimax3-428b` | 7 622 |
| `morph/morph-qwen36-27b` | 14 527 |
| `morph/morph-qwen35-397b` | 15 535 |

### cohere (6 — full catalogue)
| Model | Latency (ms) |
| --- | ---: |
| `cohere/command-a-vision-07-2025` | 2 447 |
| `cohere/command-r-plus-08-2024` | 2 558 |
| `cohere/command-r-08-2024` | 2 565 |
| `cohere/command-a-reasoning-08-2025` | 2 582 |
| `cohere/command-r7b-12-2024` | 2 614 |
| `cohere/command-a-03-2025` | 2 754 |

### cloudflare-ai (7)
| Model | Latency (ms) |
| --- | ---: |
| `cloudflare-ai/@cf/qwen/qwen2.5-coder-32b-instruct` | 2 491 |
| `cloudflare-ai/@cf/mistral/mistral-7b-instruct-v0.2-lora` | 3 063 |
| `cloudflare-ai/@cf/meta/llama-3.3-70b-instruct-fp8-fast` | 3 283 |
| `cloudflare-ai/@cf/deepseek-ai/deepseek-r1-distill-qwen-32b` | 5 278 |
| `cloudflare-ai/@cf/zai-org/glm-4.7-flash` | 7 613 |
| `cloudflare-ai/@cf/meta/llama-3.2-3b-instruct` | 7 719 |
| `cloudflare-ai/@cf/qwen/qwq-32b` | 11 801 |

### codestral (2 — full catalogue)
| Model | Latency (ms) |
| --- | ---: |
| `codestral/codestral-latest` | 2 494 |
| `codestral/codestral-2508` | 4 336 |

### grok-cli (2 — full catalogue, OAuth)
| Model | Latency (ms) |
| --- | ---: |
| `grok-cli/grok-composer-2.5-fast` | 3 924 |
| `grok-cli/grok-4.5` | 4 753 |

### openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918 (3 — passthrough)
| Model | Latency (ms) |
| --- | ---: |
| `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/grok-4.5` | 2 312 / 5 013 |
| `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/gemini-3.6-flash` | 10 454 |
| `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/gemini-3.6-flash-thinking` | 4 593 / 18 630 |

> Other default ids of this custom provider (`fd`, `gpot`, `vs`, `gpt 5.5`) → 503 no channel.

### Other working (4)
| Model | Latency (ms) | Notes |
| --- | ---: | --- |
| `kilocode/openrouter/free` | 1 045 / 3 404 | OAuth session |
| `agnes/agnes-2.0-flash` | 17 862 | |
| `claude-web/claude-sonnet-4-6` | 4 128 | **intermittent** — 403 in a later run (session expired) |
| `bluesminds/gpt-4o` | 53 035 | **intermittent** — 429 in a later run (rate-limited) |

---

## 2. Tested but failing

### Provider-wide failures

| Provider | Failure mode |
| --- | --- |
| `kiro` | 403 — OAuth session expired / account blocked (`claude-sonnet-4.5`) |
| `bazaarlink` | 403 — access revoked (was OK in earlier `MODEL_TEST_REPORT.md`) |
| `deepseek` | 402 — **Insufficient Balance** (`deepseek-v4-flash`) |
| `openrouter` | 402 — **Insufficient credits** (`auto`) |
| `cerebras` | 403 — key / region issue |
| `groq` | 403 — key / org issue |
| `aion` | 403 — auth |
| `dahl` | 403 — auth |
| `openadapter` | 403 — auth |
| `zenmux` | upstream error |
| `tokenrouter` | 503 — **No available account** |
| `pollinations` | upstream retry error |
| `fireworks` | 412 — account state |
| `github-models` | 410 — endpoint moved / unsupported |
| `inception` | upstream error |
| `github` (OAuth) | 400 — session / bad request |
| `opencode` | 403 `<!doctype html>` — login needed |
| `devin-cli` | Devin cloud-agent task service (not a chat model) |
| `openai-compatible-chat-5406e7fb-0a12-42ef-8608-75ae50e48c9a` | 403 — paid subscription required (`claude-sonnet-4-6`) |

### blackbox catalogue (all 400 invalid id — use `blackboxai/...` form instead)
`claude-fable-5`, `claude-opus-4.8`, `claude-sonnet-5`, `claude-sonnet-4.6`, `gpt-5.5`,
`gpt-5.4-pro`, `gpt-5.4`, `gpt-5.3-codex`, `gpt-5.4-nano`, `deepseek-v4-flash`, `grok-4.3`

### baseten partial failures
`baseten/MiniMaxAI/MiniMax-M2.5` (upstream error), `baseten/zai-org/GLM-5` (410),
`baseten/nvidia/Nemotron-120B-A12B` (upstream error)

### gemini partial failures
`gemini-3.1-pro-preview`, `gemini-2.5-pro` (no credentials for pro tier),
`gemini-3-flash-preview` (error, ≈41s), `gemini-3.1-flash-tts-preview` (TTS-only)

### cloudflare-ai partial failures
`@cf/meta/llama-3.1-8b-instruct`, `@cf/meta/llama-3.3-70b-instruct`,
`@cf/qwen/qwen2.5-coder-15b-instruct`, `@cf/google/gemma-3-12b-it`,
`@cf/google/gemma-4-26b-a4b-it`, `@cf/moonshotai/kimi-k2.6` (upstream/400 errors)

### claude-web (full catalogue 403 — Claude Web API session)
`claude-fable-5`, `claude-opus-5`, `claude-opus-4-8`, `claude-opus-4-7`,
`claude-opus-4-6`, `claude-sonnet-5`, `claude-sonnet-4-6`, `claude-haiku-4-5-20251001`

### kilocode passthrough failures
`qwen/qwen3.6-plus` (402 — add credits / use free model), `qwen/qwen3.5-397b-a17b` (401),
`openai/gpt-5.5` (401), `openai/gpt-5.4-mini` (401),
`anthropic/claude-opus-4.7` (401), `anthropic/claude-sonnet-4.6` (401),
`anthropic/claude-haiku-4.5` (401), `google/gemini-3.1-pro-preview` (401),
`google/gemini-3-flash-preview` (401), `google/gemini-3.1-flash-lite` (401),
`deepseek/deepseek-v4-pro` (401), `deepseek/deepseek-v4-flash` (401),
`moonshotai/kimi-k2.6` (401) — only `openrouter/free` works without sign-in

### bluesminds partial failures
`gpt-4o-mini`, `gpt-4.1`, `gpt-4.1-mini`, `gpt-4.1-nano`, `claude-sonnet-4-5`,
`claude-haiku-4-5`, `gemini-2.0-flash`, `gemini-2.0-flash-exp`, `deepseek-reasoner`,
`deepseek-chat`, `qwen-plus`, `qwen-turbo`, `kimi-k2`, `kimi-k2-thinking`,
`minimax-m2.5`, `claude-opus-4-5`, `gemini-2.5-pro`, `qwen-max` (429 rate limit),
`glm-4.7`, `glm-4-flash`, `grok-3` (503 no available channel)

### Other single failures
`llm7/gpt-4o-mini-2024-07-18` (400 model not found), `agnes/agnes-1.5-flash` (503 no
account), `kiro/claude-sonnet-4.5` (403)

> `kiro/claude-sonnet-4.5`, the two `bazaarlink` ids, and `blackbox/gpt-5.5` are still
> inside the `only_work` combo in the DB — the first three no longer pass live checks and
> should be pruned.

---

## 3. Active provider map (37)

| Provider id | Catalogue | Verified working | Notes |
| --- | ---: | ---: | --- |
| `agentrouter` | 3 (passthrough) | 3 | full catalogue works |
| `kiro` | 11 | 0 | 403 on `claude-sonnet-4.5` |
| `opencode` | 6 (passthrough) | 0 | 403 login needed |
| `cloudflare-ai` | 14 | 7 | fp8-fast, qwen coder 32b, mistral, r1-distill, glm-4.7, llama-3.2, qwq |
| `dahl` | 2 | 0 | 403 |
| `baseten` | 6 | 7 (incl. passthrough ids) | Kimi-K3/K2.6/K2.7-Code, GLM-5.2×2, DS-V4-Pro, gpt-oss-120b |
| `agnes` | 2 | 1 | `agnes-2.0-flash` OK; `1.5-flash` 503 |
| `aion` | 5 (passthrough) | 0 | 403 |
| `tokenrouter` | 3 | 0 | 503 no account |
| `bazaarlink` | 34 | 0 | 403 |
| `blackbox` | 10 | 2 | only `blackboxai/...` passthrough ids |
| `bluesminds` | 23 | 1 (intermittent) | `gpt-4o` OK but rate-limited; rest 429/503 |
| `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918` | passthrough | 3 | `grok-4.5`, `gemini-3.6-flash`, `gemini-3.6-flash-thinking` |
| `openai-compatible-chat-5406e7fb-0a12-42ef-8608-75ae50e48c9a` | passthrough | 0 | 403 paid subscription |
| `cerebras` | 3 | 0 | 403 |
| `cohere` | 6 | 6 | full catalogue works |
| `codestral` | 2 | 2 | full catalogue works |
| `gemini` | 8 | 6 | flash family only (pro needs different key) |
| `deepseek` | 2 | 0 | 402 balance |
| `pollinations` | 32 | 0 | upstream error |
| `fireworks` | 10 | 0 | 412 |
| `github-models` | 19 | 0 | 410 |
| `groq` | 7 | 0 | 403 |
| `llm7` | 4 | 0 | 400 bad id |
| `morph` | 7 | 7 | full catalogue works |
| `firecrawl` | search provider | — | not a chat registry |
| `inception` | 1 | 0 | upstream error |
| `jina-ai` | search provider | — | not a chat registry |
| `openrouter` | 1 (`auto`) | 0 | 402 credits |
| `openadapter` | 1 | 0 | 403 |
| `devin-cli` | 82 (cloud agent) | 0 | Devin task service |
| `claude-web` | 8 | 1 (intermittent) | `claude-sonnet-4-6` OK, then 403 |
| `github` | 24 | 0 | 400 |
| `grok-cli` | 2 (passthrough) | 2 | full catalogue works |
| `kilocode` | 13 (passthrough) | 1 | only `openrouter/free` |
| `zenmux` | 10 | 0 | upstream error |

---

## 4. Re-running the verification

Use the built-in tool — no manual list editing:

```
npm run live-test                                        # all active providers, catalogue only
npm run live-test -- --providers baseten,blackbox,gemini # scope to specific providers
npm run live-test -- --include-combos                    # also probe combo-referenced ids
npm run live-test -- --md report.md                      # write a Markdown report too
npm run live-test -- --out results.json --base http://localhost:20128
```

Prerequisites: the server must be running (`npm run dev` or the desktop app) and reachable
at the `--base` URL (default `http://localhost:20128`); Bun is required (the tool reads the
DB via the built-in `bun:sqlite`).

Status reflects **this machine on 2026-08-05**. Re-run after topping up balances
(DeepSeek, OpenRouter, KiloCode), fixing keys (Cerebras, Groq, OpenAdapter, Aion, Dahl),
or re-authenticating OAuth sessions (Kiro, BazaarLink, GitHub, opencode, claude-web).
