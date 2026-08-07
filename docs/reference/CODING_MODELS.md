# Working Models — Ranked for Programming

> **What this is**: Every model verified working on this installation, ranked from
> **strongest to weakest for coding / software engineering**.
>
> Source: the live-verified list in [`WORKING_MODELS.md`](WORKING_MODELS.md) — 49 working
> ids confirmed via live probes on **2026-08-05** (server `http://localhost:20128`).
> `agentrouter` is **excluded** per request (its trio — `claude-opus-5`, `gpt-5.6-sol`,
> `claude-opus-4-8` — would sit at the top of Tier 1).
>
> **Disclaimer**: the order below is a **curated judgment based on model-family coding
> reputation**, not a benchmark. Latencies are real measurements; strength is editorial.
> Re-verify any time with `npm run live-test`.
>
> Duplicate model families (same model reachable through several providers, e.g. Kimi-K3
> on both `baseten` and `blackbox`) are merged into one row listing every working endpoint.

---

## Tier 1 — Frontier flagships (best for coding)

| #   | Model family           | Working endpoints                                                                            |  Latency (ms) | Coding profile                                                  |
| --- | ---------------------- | -------------------------------------------------------------------------------------------- | ------------: | --------------------------------------------------------------- |
| 1   | **Kimi-K3** (Moonshot) | `baseten/moonshotai/Kimi-K3` · `blackbox/blackboxai/moonshotai/kimi-k3`                      | 3 725 / 4 167 | Moonshot's newest flagship; elite agentic coding + long-context |
| 2   | **Grok-4.5** (xAI)     | `grok-cli/grok-4.5` · `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/grok-4.5` | 4 753 / 2 312 | Frontier agentic coding                                         |
| 3   | **GLM-5.2** (Zhipu)    | `baseten/zai-org/GLM-5.2`                                                                    |         4 774 | Flagship GLM; strong at refactors + tool use                    |
| 4   | **Morph-V3-Large**     | `morph/morph-v3-large`                                                                       |         2 901 | Morph flagship, fast + strong                                   |

## Tier 2 — Strong coding flagships & code-specialists

| #   | Model family                      | Working endpoints                                                                                                                          |           Latency (ms) | Coding profile                                                     |
| --- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------: | ------------------------------------------------------------------ |
| 5   | **DeepSeek-V4-Pro**               | `baseten/deepseek-ai/DeepSeek-V4-Pro`                                                                                                      |                  4 354 | Top-tier open-source coder + reasoning                             |
| 6   | **Claude-Sonnet-4.6** (Anthropic) | `claude-web/claude-sonnet-4-6`                                                                                                             |                  4 128 | **intermittent** (OAuth session) — strongest family here when live |
| 7   | **Kimi-K2.7-Code**                | `baseten/moonshotai/Kimi-K2.7-Code` · `blackbox/blackboxai/moonshotai/kimi-k2.7-code`                                                      |          2 834 / 4 873 | Dedicated code model from Moonshot                                 |
| 8   | **GLM-5.2 @ 744B** (via Morph)    | `morph/morph-glm52-744b`                                                                                                                   |                  5 556 | 744B-class GLM routing                                             |
| 9   | **Qwen3.5-397B** (via Morph)      | `morph/morph-qwen35-397b`                                                                                                                  |                 15 535 | Huge Qwen coder, slower                                            |
| 10  | **Codestral** (Mistral)           | `codestral/codestral-latest` · `codestral/codestral-2508`                                                                                  |          2 494 / 4 336 | Mistral's dedicated coding model                                   |
| 11  | **DeepSeek-V4-Flash** (via Morph) | `morph/morph-dsv4flash`                                                                                                                    |                  3 336 | Fast V4-class coder                                                |
| 12  | **Gemini-3.6-Flash** (Google)     | `gemini/gemini-3.6-flash` · `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/gemini-3.6-flash` · `…/gemini-3.6-flash-thinking` | 4 645 / 10 454 / 4 593 | Google flash-tier coding; `-thinking` variant for hard tasks       |
| 13  | **Grok-Composer-2.5-Fast**        | `grok-cli/grok-composer-2.5-fast`                                                                                                          |                  3 924 | Composer mode = agentic code editing                               |
| 14  | **GLM-5.2-Fast**                  | `baseten/zai-org/GLM-5.2-Fast`                                                                                                             |                  4 631 | Fast sibling of the flagship                                       |
| 15  | **Gemini-3.5-Flash**              | `gemini/gemini-3.5-flash`                                                                                                                  |                 44 088 | Good coding, very slow here                                        |
| 16  | **Qwen3.6-27B** (via Morph)       | `morph/morph-qwen36-27b`                                                                                                                   |                 14 527 | Small but modern Qwen coder                                        |
| 17  | **MiniMax-M3-428B** (via Morph)   | `morph/morph-minimax3-428b`                                                                                                                |                  7 622 | 428B-class MiniMax                                                 |
| 18  | **Morph-V3-Fast**                 | `morph/morph-v3-fast`                                                                                                                      |                  2 730 | Fast Morph for quick edits                                         |

## Tier 3 — Capable general / reasoning / open coders

| # | Model family | Working endpoints | Latency (ms) | Coding profile |
| --- | --- | --- | ---: | --- |
| 19 | **Kimi-K2.6** | `baseten/moonshotai/Kimi-K2.6` | 3 038 | Previous-gen Kimi, still capable |
| 20 | **Qwen2.5-Coder-32B** | `cloudflare-ai/@cf/qwen/qwen2.5-coder-32b-instruct` | 2 491 | Solid open coder (free tier) |
| 21 | **GPT-OSS-120B** (OpenAI) | `baseten/openai/gpt-oss-120b` | 4 407 | OpenAI open-weight coder |
| 22 | **QwQ-32B** (reasoning) | `cloudflare-ai/@cf/qwen/qwq-32b` | 11 801 | Reasoning model, slower |
| 23 | **DeepSeek-R1-Distill-Qwen-32B** | `cloudflare-ai/@cf/deepseek-ai/deepseek-r1-distill-qwen-32b` | 5 278 | R1-family reasoning distill |
| 24 | **Gemini-Flash-Latest** | `gemini/gemini-flash-latest` | 4 379 | Rolling flash alias |
| 25 | **Gemini-3.1-Flash-Lite** | `gemini/gemini-3.1-flash-lite` | 3 846 | Lite flash — quick, smaller |
| 26 | **Gemini-2.5-Flash** | `gemini/gemini-2.5-flash` | 3 491 | Older flash, dependable |
| 27 | **Gemini-2.5-Flash-Lite** | `gemini/gemini-2.5-flash-lite` | 3 787 | Cheapest Google option |
| 28 | **Command-A** (Cohere) | `cohere/command-a-03-2025` · `…/command-a-reasoning-08-2025` · `…/command-a-vision-07-2025` | 2 447–2 754 | Generalist; strong RAG, ok coding |
| 29 | **Command-R** family (Cohere) | `cohere/command-r-08-2024` · `…/command-r-plus-08-2024` · `…/command-r7b-12-2024` | 2 558–2 614 | Generalist / smaller |
| 30 | **GPT-4o** | `bluesminds/gpt-4o` | 53 035 | **intermittent** (429 rate-limit) |
| 31 | **OpenRouter Free** | `kilocode/openrouter/free` | 1 045 | Whatever free endpoint OpenRouter serves |
| 32 | **Agnes-2.0-Flash** | `agnes/agnes-2.0-flash` | 17 862 | Small unknown family — verify output |

## Tier 4 — Free lightweight

| # | Model family | Working endpoints | Latency (ms) | Coding profile |
| --- | --- | --- | ---: | --- |
| 33 | **GLM-4.7-Flash** | `cloudflare-ai/@cf/zai-org/glm-4.7-flash` | 7 613 | Older GLM flash |
| 34 | **Llama-3.3-70B** (fp8) | `cloudflare-ai/@cf/meta/llama-3.3-70b-instruct-fp8-fast` | 3 283 | Decent general Llama |
| 35 | **Mistral-7B-LoRA** | `cloudflare-ai/@cf/mistral/mistral-7b-instruct-v0.2-lora` | 3 063 | Small, not for hard coding |
| 36 | **Llama-3.2-3B** | `cloudflare-ai/@cf/meta/llama-3.2-3b-instruct` | 7 719 | Smallest — basic tasks only |

---

## Per-tier combos (ready to route)

Each tier ships as a **priority strategy combo** created in the local DB — send a chat
request with `model=coding-tier-N` and OmniRoute tries the tier's targets in rank order,
falling through automatically when one fails:

| Combo | Route model id | Targets | First target |
| ----- | -------------- | ------- | ------------ |
| Tier 1 | `coding-tier-1` | 6 | `baseten/moonshotai/Kimi-K3` |
| Tier 2 | `coding-tier-2` | 18 | `baseten/deepseek-ai/DeepSeek-V4-Pro` |
| Tier 3 | `coding-tier-3` | 18 | `baseten/moonshotai/Kimi-K2.6` |
| Tier 4 | `coding-tier-4` | 4 | `cloudflare-ai/@cf/zai-org/glm-4.7-flash` |

The intermittent models (`claude-web/claude-sonnet-4-6`, `bluesminds/gpt-4o`) are placed at
the **end** of their tier as last-resort fallbacks, so they never block the reliable targets.

```bash
curl -s http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"coding-tier-1","messages":[{"role":"user","content":"hello"}]}'
```

## Practical picks

- **Default daily driver**: `baseten/moonshotai/Kimi-K3` (frontier) or `baseten/deepseek-ai/DeepSeek-V4-Pro` (still a strong daily coder).
- **Cheap + fast coding**: `morph/morph-v3-fast`, `morph/morph-dsv4flash`, `codestral/codestral-latest`.
- **Free tier**: `cloudflare-ai/@cf/qwen/qwen2.5-coder-32b-instruct` (best free coder) and `cloudflare-ai/@cf/meta/llama-3.3-70b-instruct-fp8-fast`.
- **When the code is hard / reasoning-heavy**: `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/gemini-3.6-flash-thinking`, `grok-cli/grok-4.5`, `baseten/moonshotai/Kimi-K2.7-Code`.

> Remember: `claude-web/claude-sonnet-4-6` and `bluesminds/gpt-4o` are intermittent —
> re-check before relying on them. Refresh this list with `npm run live-test -- --md report.md`.
