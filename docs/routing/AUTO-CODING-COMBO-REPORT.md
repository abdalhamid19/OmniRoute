# auto/coding — Current Candidate Model Pool (Report)

> **Snapshot date:** 2026-08-05 ~14:25 UTC
> **Source of truth:** live `~/.omniroute/storage.sqlite` (`provider_connections`) +
> provider model catalogs in `open-sse/config/providers/registry/**`.
>
> `auto/coding` is a **virtual auto-combo**. Its pool is built on demand, so this
> report documents the pool as it resolves on this instance **at snapshot time**.
> The pool changes as connections are added/removed, tokens expire/refresh, and
> providers rotate their catalogs.

---

## TL;DR

- `auto/coding` → flat `coding` variant → **quality-first** scoring weights
  (`open-sse/services/autoCombo/virtualFactory.ts:551`, `modePacks.ts:46`).
- **No category/tier candidate filter** — `auto/coding` does **not** restrict the
  pool to "coding" models; it scores the **entire connected+credentialed pool**
  (`buildAutoCandidateFilter` returns `null` for category `coding` with no tier,
  `suffixComposition.ts:104`).
- **35 provider entries** feed the pool this snapshot →
  **357 candidate model entries** total (before scoring/fallback).
- Routing strategy: `lkgp` (default for all auto variants), exploration 5%.
- Scoring is dynamic (quota, health, cost, latency, taskFit, stability,
  tierPriority, connectionDensity) — the pool below is the **input** to that scorer,
  not the ranked output.

---

## How the pool is built

`createVirtualAutoCombo("coding", undefined)` in
`open-sse/services/autoCombo/virtualFactory.ts:321`:

1. **Active connections with usable credentials** (`hasUsableConnectionCredential`,
   `virtualFactory.ts:356`) — API key present, unexpired OAuth token, or usable web
   session.
2. For each such provider: one logical candidate **per model** from the provider
   registry catalog (`registry[providerId].models`) **plus** any connection-level
   `default_model` not in the registry (`virtualFactory.ts:370-406`).
3. **No-auth allowlisted providers** (`opencode`, `felo-web` —
   `AUTO_COMBO_NOAUTH_ALLOWLIST`, `virtualFactory.ts:167`) enter the pool even
   without a `provider_connections` row (`getNoAuthCandidates`).
4. Resilience filter drops locked-out / cooling-down connections
   (`filterResilienceBlockedCandidates`). `hidePaidModels` is **off** here, so the
   paid-tier filter does not apply. Per-API-key candidate overrides
   (`auto_candidate_overrides`) are **empty**.
5. `auto/coding` resolves via `AUTO_TEMPLATE_VARIANTS["auto/coding"] = "coding"`
   (`builtinCatalog.ts:32`) with **no `AutoComboSpec`** → no category/tier/family
   narrowing.

### Excluded at snapshot time

| Provider | Reason |
| --- | --- |
| `cursor` | OAuth token expired (2026-07-31), `last_error: Token expired` |
| `mimocode` | No usable credential + validation endpoint error |
| `jina-ai`, `firecrawl` | Connected, but **no registry entry** → no cataloged models |
| `api-airforce` | All connections `is_active=0` |

---

## Connected providers feeding `auto/coding` (35)

| # | Provider | Type | Active conns | Models |
| --- | --- | --- | --- | --- |
| 1 | agentrouter | API key | 1 | 3 |
| 2 | agnes | API key | 1 | 2 |
| 3 | aion | API key | 3 | 5 |
| 4 | baseten | API key | 1 | 6 |
| 5 | bazaarlink | API key | 3 | 33 |
| 6 | blackbox | API key | 6 | 11 |
| 7 | bluesminds | API key | 2 | 22 |
| 8 | cerebras | API key | 2 | 3 |
| 9 | claude-web | API key (cookie) | 1 | 8 |
| 10 | cloudflare-ai | API key | 2 | 13 |
| 11 | codestral | API key | 2 | 2 |
| 12 | cohere | API key | 1 | 6 |
| 13 | dahl | API key | 1 | 2 |
| 14 | deepseek | API key | 1 | 2 |
| 15 | devin-cli | OAuth token | 1 | 67 |
| 16 | fireworks | API key | 3 | 10 |
| 17 | gemini | API key | 1 | 8 |
| 18 | github | OAuth token | 1 | 26 |
| 19 | github-models | API key | 1 | 19 |
| 20 | grok-cli | OAuth token | 1 valid (of 4) | 2 |
| 21 | groq | API key | 1 | 7 |
| 22 | inception | API key | 4 | 1 |
| 23 | kilocode | OAuth token | 1 | 14 |
| 24 | kiro | OAuth token | 1 | 11 |
| 25 | llm7 | API key | 5 | 4 |
| 26 | morph | API key | 6 | 7 |
| 27 | openadapter | API key | 5 | 1 |
| 28 | openrouter | API key | 2 | 1 |
| 29 | pollinations | API key (optional) | 3 | 31 |
| 30 | tokenrouter | API key | 2 | 3 |
| 31 | zenmux | API key | 1 | 9 |
| 32 | opencode | No-auth (allowlist) | — | 6 |
| 33 | felo-web | No-auth (allowlist) | — | 5 |
| 34 | openai-compatible-chat-5406… | API key (custom) | 1 | 1 |
| 35 | openai-compatible-chat-f183… | API key (custom) | 6 | 6 |

---

## Full model list (per provider)

### 1. agentrouter (`agentrouter/index.ts`) — 3
```
claude-opus-4-8, claude-opus-5, gpt-5.6-sol
```

### 2. agnes (`agnes/index.ts`) — 2
```
agnes-2.0-flash, agnes-1.5-flash
```

### 3. aion (`aion/index.ts`) — 5
```
aion-labs/aion-3.0, aion-labs/aion-3.0-mini, aion-labs/aion-2.5,
aion-labs/aion-2.0, aion-labs/aion-rp-llama-3.1-8b
```

### 4. baseten (`shared.ts` → `CHAT_OPENAI_COMPAT_MODELS.baseten`) — 6
```
moonshotai/Kimi-K2.6, deepseek-ai/DeepSeek-V4-Pro, zai-org/GLM-5,
MiniMaxAI/MiniMax-M2.5, nvidia/Nemotron-120B-A12B, openai/gpt-oss-120b
```

### 5. bazaarlink (`bazaarlink/index.ts`) — 33
```
auto:free, claude-opus-4.7, claude-sonnet-4.6, claude-haiku-4.5,
gpt-5.5, gpt-5.4, gpt-5.4-mini, gpt-5.4-nano, grok-4.3, grok-4.20,
gemini-3.1-pro-preview, gemini-3-flash-preview, gemini-3.1-flash-lite-preview,
gemma-4-31b-it, gemma-4-26b-a4b-it, deepseek-v3.2, kimi-k2.6, kimi-k2.5,
glm-5.1, glm-5, mimo-v2.5-pro, mimo-v2.5, minimax-m3, minimax-m2.7,
minimax-m2.5, llama-4-maverick, llama-4-scout, llama-3.3-70b-instruct,
qwen3.6-plus, mistral-large-2512, mistral-medium-3.1, mistral-small-2603,
nemotron-3-super-120b-a12b
```

### 6. blackbox (`blackbox/index.ts`) — 11
```
claude-fable-5, claude-opus-4.8, claude-sonnet-5, claude-sonnet-4.6,
gpt-5.5, gpt-5.4-pro, gpt-5.4, gpt-5.3-codex, gpt-5.4-nano,
deepseek-v4-flash, grok-4.3
```

### 7. bluesminds (`bluesminds/index.ts`) — 22
```
gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini, gpt-4.1-nano,
claude-sonnet-4-5, claude-haiku-4-5, gemini-2.0-flash, gemini-2.0-flash-exp,
deepseek-reasoner, deepseek-chat, qwen-plus, qwen-turbo, kimi-k2,
kimi-k2-thinking, glm-4.7, glm-4-flash, minimax-m2.5, claude-opus-4-5,
gemini-2.5-pro, grok-3, qwen-max
```

### 8. cerebras (`cerebras/index.ts`) — 3
```
zai-glm-4.7, gemma-4-31b, gpt-oss-120b
```

### 9. claude-web (`claude/web/index.ts`) — 8
```
claude-fable-5, claude-opus-5, claude-opus-4-8, claude-opus-4-7,
claude-opus-4-6, claude-sonnet-5, claude-sonnet-4-6, claude-haiku-4-5-20251001
```

### 10. cloudflare-ai (`cloudflare-ai/index.ts`) — 13
```
@cf/meta/llama-3.3-70b-instruct, @cf/meta/llama-3.1-8b-instruct,
@cf/google/gemma-3-12b-it, @cf/mistral/mistral-7b-instruct-v0.2-lora,
@cf/qwen/qwen2.5-coder-15b-instruct, @cf/qwen/qwen2.5-coder-32b-instruct,
@cf/deepseek-ai/deepseek-r1-distill-qwen-32b,
@cf/meta/llama-3.3-70b-instruct-fp8-fast, @cf/meta/llama-3.2-3b-instruct,
@cf/qwen/qwq-32b, @cf/zai-org/glm-4.7-flash, @cf/moonshotai/kimi-k2.6,
@cf/google/gemma-4-26b-a4b-it
```

### 11. codestral (`shared.ts` → `CHAT_OPENAI_COMPAT_MODELS.codestral`) — 2
```
codestral-2508, codestral-latest
```

### 12. cohere (`cohere/index.ts`) — 6
```
command-a-reasoning-08-2025, command-a-vision-07-2025, command-a-03-2025,
command-r7b-12-2024, command-r-plus-08-2024, command-r-08-2024
```

### 13. dahl (`dahl/index.ts`) — 2
```
MiniMaxAI/MiniMax-M2.7, moonshotai/Kimi-K2.6
```

### 14. deepseek (`deepseek/index.ts`) — 2
```
deepseek-v4-pro, deepseek-v4-flash
```

### 15. devin-cli (`devin/catalog.ts` → `DEVIN_MODEL_CATALOG`) — 67
```
swe-1-7-lightning, swe-1-7, swe-1-6-fast, swe-1-6,
claude-5-fable-max, claude-5-fable-xhigh, claude-5-fable-high,
claude-5-fable-medium, claude-5-fable-low,
claude-opus-4-8-max, claude-opus-4-8-xhigh, claude-opus-4-8-high,
claude-opus-4-8-medium, claude-opus-4-8-low,
claude-opus-4-7-max, claude-opus-4-7-xhigh, claude-opus-4-7-high,
claude-opus-4-7-medium, claude-opus-4-7-low,
claude-opus-4-6-thinking-1m, claude-opus-4-6-thinking, claude-opus-4-6-1m,
claude-opus-4-6,
claude-sonnet-5-max, claude-sonnet-5-xhigh, claude-sonnet-5-high,
claude-sonnet-5-medium, claude-sonnet-5-low,
claude-sonnet-4-6-thinking-1m, claude-sonnet-4-6-thinking, claude-sonnet-4-6-1m,
claude-sonnet-4-6,
gpt-5-6-sol-max, gpt-5-6-sol-xhigh, gpt-5-6-sol-high, gpt-5-6-sol-medium,
gpt-5-6-sol-low,
gpt-5-6-terra-max, gpt-5-6-terra-xhigh, gpt-5-6-terra-high,
gpt-5-6-terra-medium, gpt-5-6-terra-low,
gpt-5-6-luna-max, gpt-5-6-luna-xhigh, gpt-5-6-luna-high, gpt-5-6-luna-medium,
gpt-5-6-luna-low,
gpt-5-5-xhigh, gpt-5-5-high, gpt-5-5-medium, gpt-5-5-low,
gemini-3-1-pro-high, gemini-3-1-pro-low,
gemini-3-5-flash-high, gemini-3-5-flash-medium, gemini-3-5-flash-low,
gemini-3-5-flash-minimal,
grok-4-5-high, grok-4-5-medium, grok-4-5-low,
glm-5-2-max-1m, glm-5-2-max, glm-5-2-1m, glm-5-2,
deepseek-v4, nemotron-3-ultra-nvfp4, kimi-k2-7
```

### 16. fireworks (`fireworks/index.ts`) — 10
```
deepseek-v4-flash, deepseek-v4-pro, glm-5p1, gpt-oss-120b, gpt-oss-20b,
kimi-k2p5, kimi-k2p6, minimax-m2p5, minimax-m2p7, qwen3p6-plus
```

### 17. gemini (`gemini/index.ts`) — 8
```
gemini-3.1-pro-preview, gemini-3-flash-preview, gemini-3.1-flash-lite,
gemini-3.5-flash, gemini-3.1-flash-tts-preview, gemini-2.5-pro,
gemini-2.5-flash, gemini-2.5-flash-lite
```

### 18. github (`github/index.ts`) — 26
```
claude-fable-5, claude-opus-5, claude-opus-4.8-fast, claude-opus-4.8,
claude-opus-4.7, claude-sonnet-4.6, claude-opus-4.5, claude-sonnet-5,
claude-sonnet-4.5, claude-haiku-4.5, gemini-3.1-pro-preview,
gemini-3.5-flash, gpt-5.6-sol, gpt-5.6-terra, gpt-5.6-luna, gpt-5.5,
gpt-5.4, gpt-5.4-mini, gpt-5.3-codex, gpt-5-mini, gpt-4o-2024-11-20,
gpt-4o-mini, gpt-4-0125-preview, kimi-k2.7-code, mai-code-1-flash,
oswe-vscode-prime
```

### 19. github-models (`github/models/index.ts`) — 19
```
cohere/cohere-command-a, deepseek/deepseek-r1-0528,
deepseek/deepseek-v3-0324, meta/llama-4-maverick-17b-128e-instruct-fp8,
meta/llama-3.3-70b-instruct, meta/llama-4-scout-17b-16e-instruct,
microsoft/phi-4-multimodal-instruct, microsoft/phi-4-reasoning,
mistral-ai/codestral-2501, mistral-ai/mistral-medium-2505,
openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4o, openai/gpt-4o-mini,
openai/gpt-5, openai/gpt-5-chat, openai/gpt-5-mini, openai/o3, openai/o4-mini
```

### 20. grok-cli (`grok-cli/index.ts`) — 2
```
grok-4.5, grok-composer-2.5-fast
```

### 21. groq (`groq/index.ts`) — 7
```
meta-llama/llama-4-scout-17b-16e-instruct, llama-3.3-70b-versatile,
openai/gpt-oss-120b, openai/gpt-oss-20b, qwen/qwen3-32b,
qwen/qwen3.6-27b, openai/gpt-oss-safeguard-20b
```

### 22. inception (`inception/index.ts`) — 1
```
mercury-2
```

### 23. kilocode (`kilocode/index.ts`) — 14
```
openrouter/free, qwen/qwen3.6-plus, qwen/qwen3.5-397b-a17b,
openai/gpt-5.5, openai/gpt-5.4-mini, anthropic/claude-opus-4.7,
anthropic/claude-sonnet-4.6, anthropic/claude-haiku-4.5,
google/gemini-3.1-pro-preview, google/gemini-3-flash-preview,
google/gemini-3.1-flash-lite, deepseek/deepseek-v4-pro,
deepseek/deepseek-v4-flash, moonshotai/kimi-k2.6
```

### 24. kiro (`kiro/index.ts`) — 11
```
claude-sonnet-5, claude-sonnet-4.5, claude-haiku-4.5, deepseek-3.2,
minimax-m2.5, minimax-m2.1, glm-5, qwen3-coder-next, gpt-5.6-sol,
gpt-5.6-terra, gpt-5.6-luna
```

### 25. llm7 (`llm7/index.ts`) — 4
```
gpt-4o-mini-2024-07-18, gpt-4.1-nano-2025-04-14, deepseek-r1-0528,
qwen2.5-coder-32b-instruct
```

### 26. morph (`shared.ts` → `CHAT_OPENAI_COMPAT_MODELS.morph`) — 7
```
morph-v3-large, morph-v3-fast, morph-glm52-744b, morph-qwen35-397b,
morph-qwen36-27b, morph-minimax3-428b, morph-dsv4flash
```

### 27. openadapter (`openadapter/index.ts`) — 1
```
glm-4.7
```

### 28. openrouter (`openrouter/index.ts`) — 1
```
auto
```

### 29. pollinations (`pollinations/index.ts`) — 31
```
openai, openai-fast, openai-large, qwen-coder, mistral, gemini,
gemini-flash-lite-3.1, gemini-fast, deepseek, grok, grok-large,
gemini-search, midijourney, midijourney-large, claude-fast, claude,
claude-large, perplexity-fast, perplexity-reasoning, kimi, gemini-large,
nova-fast, nova, glm, minimax, mistral-large, polly, qwen-coder-large,
qwen-large, qwen-vision, qwen-safety
```

### 30. tokenrouter (`tokenrouter/index.ts`) — 3
```
minimax-3, deepseek-v4-pro, deepseek-v4-flash
```

### 31. zenmux (`zenmux/index.ts`) — 9
```
google/gemini-3.1-pro-preview, google/gemini-3-flash-preview,
openai/gpt-5, anthropic/claude-sonnet-4.5, anthropic/claude-opus-4.5,
deepseek/deepseek-chat, x-ai/grok-4.1-fast, mistralai/mistral-large-2512,
z-ai/glm-4.6v-flash
```

### 32. opencode (no-auth allowlist, `opencode/index.ts`) — 6
```
big-pickle, deepseek-v4-flash-free, mimo-v2.5-free, hy3-free,
nemotron-3-ultra-free, north-mini-code-free
```

### 33. felo-web (no-auth allowlist, `felo-web/index.ts`) — 5
```
felo-chat, felo-search, felo-scholar, felo-social, felo-document
```

### 34. openai-compatible-chat-5406e7fb (custom, no registry) — 1
```
claude-sonnet-4-6
```

### 35. openai-compatible-chat-f183e16e (custom, no registry) — 6
```
grok-4.5, gemini-3.6-flash, gpt 5.5, gpot, vs, fd
```

---

## Totals

| Metric | Value |
| --- | --- |
| Provider entries in pool | **35** |
| Total candidate model entries | **357** |
| Largest catalog | devin-cli (67) |
| No-auth (keyless) entries | opencode (6) + felo-web (5) = 11 |
| Custom passthrough defaults | 7 (`openai-compatible-chat-*`) |

## Caveats

- The pool is the **candidate set**; actual selection per request depends on the
  LKGP scorer + exploration (5%) + circuit-breaker health + request context.
- Token-backed providers (grok-cli, kiro, cursor, github, kilocode, devin-cli) are
  only included while ≥1 connection has an **unexpired** token; `tokenRefresh` may
  re-include them minutes later.
- Counts derive from the static catalogs in `open-sse/config/providers/registry/`
  at snapshot time; models marked `passthroughModels` (e.g. openrouter, agentrouter)
  may accept more model ids than the static list.

## Methodology (reproduce)

```sql
-- connected + usable provider set
SELECT provider, is_active,
       CASE WHEN (api_key IS NOT NULL AND trim(api_key) != '')
             OR (access_token IS NOT NULL AND trim(access_token) != '') THEN 1 ELSE 0 END AS usable
FROM provider_connections
WHERE is_active = 1 AND usable = 1
GROUP BY provider;
```

Then map each `provider` id → `open-sse/config/providers/registry/<id>/index.ts`
(`models` array, or the referenced catalog for `baseten`/`codestral`/`morph` via
`CHAT_OPENAI_COMPAT_MODELS` in `shared.ts`, `devin-cli` via
`DEVIN_MODEL_CATALOG` in `devin/catalog.ts`) and add each custom
`openai-compatible-chat-*` connection's `default_model`.
