---
title: "Model Reference"
version: 3.8.50
lastUpdated: 2026-08-05
---

# Model Reference

> **Auto-generated** from the provider model registries — do not edit by hand.
> Regenerate with: `npm run gen:model-reference`
> **Last generated:** 2026-08-05

This reference lists every model catalogued in OmniRoute's provider registries — chat/completions models plus image, video, audio, music, embedding, rerank, moderation, and OCR models. Total catalogue entries: **2,536**.

Capability flags in the chat tables: `Tools` — native tool/function calling; `Reasoning` — supports a reasoning/thinking mode; `Vision` — accepts image input. Empty capability cells mean the model does not advertise that capability in the registry. Providers marked **passthrough** accept arbitrary model ids; the listed rows are the curated catalog defaults.

Model-level details (per-provider) live in `open-sse/config/providers/registry/*`. Free-tier model budgets are documented separately in [FREE_TIERS.md](./FREE_TIERS.md).

## Model count by category

| Category | Count |
|----------|-------|
| Chat / Completions | 1978 |
| Image generation | 234 |
| Video generation | 126 |
| Audio (STT + TTS) | 98 |
| Music generation | 11 |
| Embedding | 63 |
| Rerank | 22 |
| Moderation | 3 |
| OCR | 1 |

---
## 1. Chat / Completions Models

Providers: **221** · Catalogued models: **1978**

### `adapta-web`

_alias `adp-web` · format: `openai` · auth: `apikey` · https://agent.adapta.one/api/chat/stream/v1_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `adapta-one` Adapta ONE (Auto) — — — — — — — |
| `adapta-gpt` GPT-5 (via Adapta) — — — — — — — |
| `adapta-claude` Claude Sonnet 4.6 (via Adapta) — — — — — — — |
| `adapta-gemini` Gemini 2.5 Pro (via Adapta) — — — — — — — |
| `adapta-grok` Grok 4 (via Adapta) — — — — — — — |
| `adapta-deepseek` DeepSeek R2 (via Adapta) — — — — — — — |
| `adapta-llama` Llama 4 (via Adapta) — — — — — — — |

### `agentrouter`

_format: `claude` · auth: `apikey` · **passthrough** — accepts any model id · https://agentrouter.org/v1/messages · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-opus-4-8` Claude Opus 4.8 — — — — — — — |
| `claude-opus-5` Claude Opus 5 — — — — — — — |
| `gpt-5.6-sol` GPT-5.6 Sol — — — — — — — |

### `agnes`

_format: `openai` · auth: `apikey` · https://apihub.agnes-ai.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `agnes-2.0-flash` Agnes 2.0 Flash 524,288 65,536 ✓ ✓ ✓ — interleaved: reasoning_content |
| `agnes-1.5-flash` Agnes 1.5 Flash 262,144 65,536 — — ✓ — — |

### `agy`

_format: `antigravity` · auth: `oauth` · **passthrough** — accepts any model id_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gemini-3.6-flash-high` Gemini 3.6 Flash (High) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.6-flash-medium` Gemini 3.6 Flash (Medium) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.6-flash-low` Gemini 3.6 Flash (Low) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `claude-opus-4-6-thinking` Claude Opus 4.6 (Thinking) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 (Thinking) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-pro-agent` Gemini 3.1 Pro (High) 1,048,576 65,535 ✓ ✓ ✓ — — |
| `gemini-3.1-pro-low` Gemini 3.1 Pro (Low) 1,048,576 65,535 ✓ ✓ ✓ — — |
| `gemini-3-flash-agent` Gemini 3.5 Flash (High) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.5-flash-low` Gemini 3.5 Flash (Medium) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.5-flash-extra-low` Gemini 3.5 Flash (Low) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.1-flash-lite` Gemini 3.1 Flash Lite 1,048,576 65,535 ✓ — — — — |
| `gemini-2.5-flash-thinking` Gemini 2.5 Flash Thinking 1,048,576 65,535 ✓ ✓ — — — |
| `gemini-2.5-flash` Gemini 2.5 Flash 1,048,576 65,535 ✓ — — — — |
| `gemini-2.5-flash-lite` Gemini 2.5 Flash Lite 1,048,576 65,535 ✓ — — — — |
| `gpt-oss-120b-medium` GPT-OSS 120B (Medium) 131,072 32,768 ✓ ✓ — — — |

### `ai21`

_format: `openai` · auth: `apikey` · https://api.ai21.com/studio/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `jamba-large-1.7` jamba-large-1.7 — — — — — — — |
| `jamba-mini-2` jamba-mini-2 — — — — — — — |

### `aihorde`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://oai.aihorde.net/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `aphrodite/TheDrummer/Cydonia-24B-v4.3` Cydonia 24B (AI Horde) 32,768 — — — — — unsupported: tools, tool_choice, parallel_tool_calls |
| `aphrodite/TheDrummer/Skyfall-31B-v4.2` Skyfall 31B (AI Horde) 32,768 — — — — — unsupported: tools, tool_choice, parallel_tool_calls |
| `google/gemma-4-31b` Gemma 4 31B (AI Horde) 32,768 — — — — — unsupported: tools, tool_choice, parallel_tool_calls |

### `aimlapi`

_alias `aiml` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.aimlapi.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-4o` GPT-4o (via AI/ML API) — — — — — — — |
| `claude-3-5-sonnet-20241022` Claude 3.5 Sonnet (via AI/ML API) — — — — — — — |
| `gemini-1.5-pro` Gemini 1.5 Pro (via AI/ML API) — — — — — — — |
| `meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo` Llama 3.1 70B (via AI/ML API) — — — — — — — |
| `deepseek-chat` DeepSeek Chat (via AI/ML API) — — — — — — — |
| `mistral-large-latest` Mistral Large (via AI/ML API) — — — — — — — |

### `ainative`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.ainative.studio/api/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen3-235b-cerebras` Qwen3 235B (Cerebras) 131,072 — ✓ — — — — |
| `qwen3-32b` Qwen3 32B 131,072 — ✓ — — — — |
| `qwen3-14b` Qwen3 14B 131,072 — ✓ — — — — |
| `qwen3-8b` Qwen3 8B 131,072 — ✓ — — — — |
| `llama-4-maverick` Llama 4 Maverick 131,072 — ✓ — — — — |
| `llama3.1-8b-cerebras` Llama 3.1 8B (Cerebras) 131,072 — ✓ — — — — |
| `deepseek-r1` DeepSeek R1 65,536 — — ✓ — — — |
| `nous-coder` Nous Coder 131,072 — ✓ — — — — |
| `gemini-flash` Gemini Flash 131,072 — ✓ — — — — |

### `aion`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.aionlabs.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `aion-labs/aion-3.0` Aion 3.0 131,072 — — — — — — |
| `aion-labs/aion-3.0-mini` Aion 3.0 Mini 131,072 — — — — — — |
| `aion-labs/aion-2.5` Aion 2.5 131,072 — — — — — — |
| `aion-labs/aion-2.0` Aion 2.0 131,072 — — — — — — |
| `aion-labs/aion-rp-llama-3.1-8b` Aion RP Llama 3.1 8B 32,768 — — — — — — |

### `alibaba`

_alias `ali` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen3.7-max` Qwen3.7 Max — — — — — — — |
| `qwen3.7-plus` Qwen3.7 Plus — — — — — — — |
| `qwen3.6-plus` Qwen3.6 Plus — — — — — — — |
| `qwen3.6-27b` Qwen3.6 27B — — — — — — — |
| `qwen3.6-35b-a3b` Qwen3.6 35B A3B — — — — — — — |
| `qwen3.5-plus` Qwen3.5 Plus — — — — — — — |
| `qwen3.5-122b-a10b` Qwen3.5 122B A10B — — — — — — — |
| `qwen3.5-397b-a17b` Qwen3.5 397B A17B — — — — — — — |
| `glm-5.2` GLM 5.2 — — — — — — — |
| `glm-5.2-fast-preview` GLM 5.2 Fast Preview — — — — — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro — — — — — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — — — — — — |
| `kimi-k2.7-code` Kimi K2.7 Code — — — — — — — |

### `alibaba-cn`

_alias `ali-cn` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen3.7-max` Qwen3.7 Max — — — — — — — |
| `qwen3.7-plus` Qwen3.7 Plus — — — — — — — |
| `qwen3.6-plus` Qwen3.6 Plus — — — — — — — |
| `qwen3.6-27b` Qwen3.6 27B — — — — — — — |
| `qwen3.6-35b-a3b` Qwen3.6 35B A3B — — — — — — — |
| `qwen3.5-plus` Qwen3.5 Plus — — — — — — — |
| `qwen3.5-122b-a10b` Qwen3.5 122B A10B — — — — — — — |
| `qwen3.5-397b-a17b` Qwen3.5 397B A17B — — — — — — — |
| `glm-5.2` GLM 5.2 — — — — — — — |
| `glm-5.2-fast-preview` GLM 5.2 Fast Preview — — — — — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro — — — — — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — — — — — — |
| `kimi-k2.7-code` Kimi K2.7 Code — — — — — — — |

### `ant-ling`

_alias `ling` · format: `openai` · auth: `apikey` · https://api.ant-ling.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `Ling-2.6-1T` Ling 2.6 1T — — — — — — — |
| `Ring-2.6-1T` Ring 2.6 1T — — — — — — — |
| `Ling-2.6-flash` Ling 2.6 Flash — — — — — — — |

### `anthropic`

_format: `claude` · auth: `apikey` · https://api.anthropic.com/v1/messages · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-fable-5` Claude Fable 5 1,048,576 — — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-5` Claude Opus 5 1,000,000 128,000 — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-4.7` Claude Opus 4.7 — — — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-4.8` Claude Opus 4.8 1,048,576 — — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-4.6` Claude Opus 4.6 — — — — — — — |
| `claude-opus-4.5` Claude Opus 4.5 — — — — — — — |
| `claude-sonnet-5` Claude Sonnet 5 1,048,576 — — — — — unsupported: temperature, top_p, top_k |
| `claude-sonnet-4.6` Claude Sonnet 4.6 — — — — — — — |
| `claude-sonnet-4.5` Claude Sonnet 4.6 — — — — — — — |
| `claude-haiku-4.5` Claude Haiku 4.5 — — — — — — — |

### `antigravity`

_format: `antigravity` · auth: `oauth` · **passthrough** — accepts any model id_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gemini-3.6-flash-high` Gemini 3.6 Flash (High) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.6-flash-medium` Gemini 3.6 Flash (Medium) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.6-flash-low` Gemini 3.6 Flash (Low) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `claude-opus-4-6-thinking` Claude Opus 4.6 (Thinking) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 (Thinking) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-pro-agent` Gemini 3.1 Pro (High) 1,048,576 65,535 ✓ ✓ ✓ — — |
| `gemini-3.1-pro-low` Gemini 3.1 Pro (Low) 1,048,576 65,535 ✓ ✓ ✓ — — |
| `gemini-3-flash-agent` Gemini 3.5 Flash (High) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.5-flash-low` Gemini 3.5 Flash (Medium) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.5-flash-extra-low` Gemini 3.5 Flash (Low) 1,048,576 65,536 ✓ ✓ ✓ — — |
| `gemini-3.1-flash-lite` Gemini 3.1 Flash Lite 1,048,576 65,535 ✓ — — — — |
| `gemini-2.5-flash-thinking` Gemini 2.5 Flash Thinking 1,048,576 65,535 ✓ — — — — |
| `gemini-2.5-flash` Gemini 2.5 Flash 1,048,576 65,535 ✓ — — — — |
| `gemini-2.5-flash-lite` Gemini 2.5 Flash Lite 1,048,576 65,535 ✓ — — — — |
| `gpt-oss-120b-medium` GPT-OSS 120B (Medium) 131,072 32,768 ✓ ✓ — — — |

### `api-airforce`

_alias `af` · format: `openai` · auth: `apikey` · https://api.airforce/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `x-ai/grok-3` Grok-3 (Free) 131,072 65,536 — — — — — |
| `x-ai/grok-2-1212` Grok-2 1212 (Free) 131,072 65,536 — — — — — |
| `anthropic/claude-3.7-sonnet` Claude 3.7 Sonnet (Free) 200,000 8,192 — — — — — |
| `qwen/qwen3-32b` Qwen3 32B (Free) 128,000 8,192 — — — — — |
| `moonshot/kimi-k2.6` Kimi K2.6 (Free) 262,144 65,536 — — — — — |
| `google/gemini-2.5-flash` Gemini 2.5 Flash (Free) 1,048,576 65,536 — — — — — |
| `deepseek/deepseek-v3` DeepSeek V3 (Free) 262,144 16,384 — — — — — |

### `auggie`

_alias `aug` · format: `openai` · auth: `none` · auggie://cli/stdio · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `sonnet4.6` Sonnet 4.6 200,000 — — — — — — |
| `fable-5` Claude Fable 5 200,000 — — — — — — |
| `haiku4.5` Haiku 4.5 200,000 — — — — — — |
| `sonnet4.5` Sonnet 4.5 200,000 — — — — — — |
| `sonnet4.6-500k` Sonnet 4.6 (500K) 500,000 — — — — — — |
| `sonnet5-high` Claude Sonnet 5 200,000 — — — — — — |
| `sonnet5-500k` Claude Sonnet 5 (500K) 500,000 — — — — — — |
| `opus4.5` Opus 4.5 200,000 — — — — — — |
| `opus4.6` Opus 4.6 200,000 — — — — — — |
| `opus4.6-500k` Opus 4.6 (500K) 500,000 — — — — — — |
| `opus4.7` Opus 4.7 200,000 — — — — — — |
| `opus4.7-500k` Opus 4.7 (500K) 500,000 — — — — — — |
| `opus4.8` Opus 4.8 200,000 — — — — — — |
| `gemini-3.1-pro-preview` Gemini 3.1 Pro 1,000,000 — — — — — — |
| `gpt5` GPT-5 200,000 — — — — — — |
| `gpt5.1` GPT-5.1 200,000 — — — — — — |
| `gpt5.2` GPT-5.2 200,000 — — — — — — |
| `gpt5.4` GPT-5.4 200,000 — — — — — — |
| `gpt5.4-mini` GPT-5.4 Mini 200,000 — — — — — — |
| `gpt5.5` GPT-5.5 200,000 — — — — — — |
| `gpt5.6-luna` GPT-5.6 Luna 200,000 — — — — — — |
| `gpt5.6-sol` GPT-5.6 Sol 200,000 — — — — — — |
| `gpt5.6-terra` GPT-5.6 Terra 200,000 — — — — — — |
| `glm-5.2` GLM 5.2 200,000 — — — — — — |
| `kimi-k2.6` Kimi K2.6 131,000 — — — — — — |
| `kimi-k2.7` Kimi K2.7 Code 131,000 — — — — — — |
| `prism-a` Prism (Claude + Gemini) 200,000 — — — — — — |
| `prism-b` Prism (GPT + Kimi) 200,000 — — — — — — |

### `bai`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.b.ai/v1/chat/completions_

_No static catalog — upstream model list is discovered live._

### `baichuan`

_format: `openai` · auth: `apikey` · https://api.baichuan-ai.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `Baichuan4-Turbo` Baichuan 4 Turbo 32,768 — — — — — — |
| `Baichuan4-Air` Baichuan 4 Air 32,768 — — — — — — |
| `Baichuan4` Baichuan 4 — — — — — — — |
| `Baichuan3-Turbo` Baichuan 3 Turbo 32,768 — — — — — — |
| `Baichuan3-Turbo-128k` Baichuan 3 Turbo 128k 131,072 — — — — — — |

### `baidu`

_format: `openai` · auth: `apikey` · https://qianfan.baidubce.com/v2/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `ernie-5.1` ERNIE 5.1 131,072 — — — — — — |
| `ernie-5.0` ERNIE 5.0 131,072 — — — — — — |
| `ernie-x1.1` ERNIE X1.1 32,768 — — — — — — |
| `ernie-4.5-turbo-128k` ERNIE 4.5 Turbo 128K 131,072 — — — — — — |
| `ernie-4.5-turbo-32k` ERNIE 4.5 Turbo 32K 32,768 — — — — — — |
| `ernie-4.5-turbo-vl` ERNIE 4.5 Turbo VL 131,072 — — — — — — |
| `ernie-4.5-21b-a3b` ERNIE 4.5 21B A3B 131,072 — — — — — — |
| `ernie-4.5-0.3b` ERNIE 4.5 0.3B 131,072 — — — — — — |
| `ernie-4.0-8k` ERNIE 4.0 8K — — — — — — — |
| `ernie-4.0-turbo-128k` ERNIE 4.0 Turbo 128K 131,072 — — — — — — |
| `ernie-4.0-turbo-8k` ERNIE 4.0 Turbo 8K 8,192 — — — — — — |
| `ernie-3.5-8k` ERNIE 3.5 8K 8,192 — — — — — — |
| `ernie-speed-128k` ERNIE Speed 128K 131,072 — — — — — — |
| `ernie-speed-8k` ERNIE Speed 8K 8,192 — — — — — — |
| `ernie-lite-8k` ERNIE Lite 8K 8,192 — — — — — — |
| `ernie-tiny-8k` ERNIE Tiny 8K 8,192 — — — — — — |

### `bailian-coding-plan`

_alias `bcp` · format: `claude` · auth: `apikey` · https://coding-intl.dashscope.aliyuncs.com/apps/anthropic/v1_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen3.8-max-preview` Qwen3.8 Max Preview 1,000,000 65,536 ✓ ✓ ✓ — — |
| `qwen3.7-max` Qwen3.7 Max 1,000,000 65,536 ✓ ✓ — — — |
| `qwen3.7-plus` Qwen3.7 Plus 1,000,000 65,536 ✓ ✓ ✓ — — |
| `qwen3.6-flash` Qwen3.6 Flash 1,000,000 32,768 ✓ ✓ ✓ — — |
| `glm-5.2` GLM 5.2 1,000,000 16,384 ✓ ✓ — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro 163,840 32,768 ✓ ✓ — — — |

### `baseten`

_format: `openai` · auth: `apikey` · https://inference.baseten.co/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `moonshotai/Kimi-K2.6` moonshotai/Kimi-K2.6 — — — — — — — |
| `deepseek-ai/DeepSeek-V4-Pro` deepseek-ai/DeepSeek-V4-Pro — — — — — — — |
| `zai-org/GLM-5` zai-org/GLM-5 — — — — — — — |
| `MiniMaxAI/MiniMax-M2.5` MiniMaxAI/MiniMax-M2.5 — — — — — — — |
| `nvidia/Nemotron-120B-A12B` nvidia/Nemotron-120B-A12B — — — — — — — |
| `openai/gpt-oss-120b` openai/gpt-oss-120b — — — — — — — |

### `bazaarlink`

_alias `bzl` · format: `openai` · auth: `apikey` · https://bazaarlink.ai/api/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `auto:free` Auto Free (Zero Cost) — — — — — — — |
| `claude-opus-4.7` Claude Opus 4.7 — — — — — — — |
| `claude-sonnet-4.6` Claude Sonnet 4.6 — — — — — — — |
| `claude-haiku-4.5` Claude Haiku 4.5 — — — — — — — |
| `gpt-5.5` GPT-5.5 — — — — — — — |
| `gpt-5.4` GPT-5.4 — — — — — — — |
| `gpt-5.4-mini` GPT-5.4 Mini — — — — — — — |
| `gpt-5.4-nano` GPT-5.4 Nano — — — — — — — |
| `grok-4.3` Grok 4.3 — — — — — — — |
| `grok-4.20` Grok 4.20 — — — — — — — |
| `gemini-3.1-pro-preview` Gemini 3.1 Pro — — — — — — — |
| `gemini-3-flash-preview` Gemini 3 Flash — — — — — — — |
| `gemini-3.1-flash-lite-preview` Gemini 3.1 Flash Lite — — — — — — — |
| `gemma-4-31b-it` Gemma 4 31B — — — — — — — |
| `gemma-4-26b-a4b-it` Gemma 4 26B A4B — — — — — — — |
| `deepseek-v3.2` DeepSeek V3.2 — — — — — — — |
| `kimi-k2.6` Kimi K2.6 — — — — — — — |
| `kimi-k2.5` Kimi K2.5 — — — — — — — |
| `glm-5.1` GLM 5.1 — — — — — — — |
| `glm-5` GLM 5 — — — — — — — |
| `mimo-v2.5-pro` MiMo-V2.5-Pro — — — — — — — |
| `mimo-v2.5` MiMo-V2.5 — — — — — — — |
| `minimax-m3` MiniMax M3 1,048,576 — — — ✓ — — |
| `minimax-m2.7` MiniMax M2.7 — — — — — — — |
| `minimax-m2.5` MiniMax M2.5 — — — — — — — |
| `llama-4-maverick` Llama 4 Maverick — — — — — — — |
| `llama-4-scout` Llama 4 Scout — — — — — — — |
| `llama-3.3-70b-instruct` Llama 3.3 70B — — — — — — — |
| `qwen3.6-plus` Qwen 3.6 Plus — — — — — — — |
| `mistral-large-2512` Mistral Large 3 — — — — — — — |
| `mistral-medium-3.1` Mistral Medium 3.1 — — — — — — — |
| `mistral-small-2603` Mistral Small 4 — — — — — — — |
| `nemotron-3-super-120b-a12b` Nemotron 3 Super — — — — — — — |

### `bedrock`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `anthropic.claude-sonnet-4-6` Claude Sonnet 4.6 (Bedrock) 1,000,000 — ✓ — ✓ — — |
| `anthropic.claude-sonnet-4-5` Claude Sonnet 4.5 (Bedrock) 200,000 — ✓ — ✓ — — |
| `anthropic.claude-opus-4-6` Claude Opus 4.6 (Bedrock) 1,000,000 — ✓ — ✓ — — |
| `anthropic.claude-opus-4-7` Claude Opus 4.7 (Bedrock) 1,000,000 — ✓ — ✓ — — |
| `anthropic.claude-haiku-4-5` Claude Haiku 4.5 (Bedrock) — — ✓ — ✓ — — |
| `openai.gpt-oss-120b-1:0` GPT-OSS 120B (Bedrock) — — — — — — — |

### `blackbox`

_alias `bb` · format: `openai` · auth: `apikey` · https://api.blackbox.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-fable-5` Claude Fable 5 — — — — — — — |
| `claude-opus-4.8` Claude Opus 4.8 — — — — — — — |
| `claude-sonnet-5` Claude Sonnet 5 — — — — — — — |
| `claude-sonnet-4.6` Claude Sonnet 4.6 — — — — — — — |
| `gpt-5.5` GPT-5.5 — — — — — — — |
| `gpt-5.4-pro` GPT-5.4 Pro — — — — — — — |
| `gpt-5.4` GPT-5.4 — — — — — — — |
| `gpt-5.3-codex` GPT-5.3 Codex — — — — — — — |
| `gpt-5.4-nano` GPT-5.4 Nano — — — — — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — — — — — — |
| `grok-4.3` Grok 4.3 — — — — — — — |

### `blackbox-web`

_alias `bb-web` · format: `openai` · auth: `apikey` · https://app.blackbox.ai/api/chat_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-4-turbo` GPT-4 Turbo — — — — — — — |
| `gpt-4` GPT-4 — — — — — — — |
| `gpt-3.5-turbo` GPT-3.5 Turbo — — — — — — — |
| `claude-3-opus` Claude 3 Opus — — — — — — — |
| `claude-3-sonnet` Claude 3 Sonnet — — — — — — — |
| `gemini-pro` Gemini Pro — — — — — — — |

### `bluesminds`

_alias `bm` · format: `openai` · auth: `apikey` · https://api.bluesminds.com/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-4o` GPT-4o — — — — — — — |
| `gpt-4o-mini` GPT-4o Mini — — — — — — — |
| `gpt-4.1` GPT-4.1 — — — — — — — |
| `gpt-4.1-mini` GPT-4.1 Mini — — — — — — — |
| `gpt-4.1-nano` GPT-4.1 Nano — — — — — — — |
| `claude-sonnet-4-5` Claude Sonnet 4.5 — — — — — — — |
| `claude-haiku-4-5` Claude Haiku 4.5 — — — — — — — |
| `gemini-2.0-flash` Gemini 2.0 Flash — — — — — — — |
| `gemini-2.0-flash-exp` Gemini 2.0 Flash (Exp) — — — — — — — |
| `deepseek-reasoner` DeepSeek Reasoner — — — ✓ — — — |
| `deepseek-chat` DeepSeek Chat — — — — — — — |
| `qwen-plus` Qwen Plus — — — — — — — |
| `qwen-turbo` Qwen Turbo — — — — — — — |
| `kimi-k2` Kimi K2 — — — — — — — |
| `kimi-k2-thinking` Kimi K2 Thinking — — — — — — — |
| `glm-4.7` GLM 4.7 — — — — — — — |
| `glm-4-flash` GLM 4 Flash — — — — — — — |
| `minimax-m2.5` MiniMax M2.5 — — — — — — — |
| `claude-opus-4-5` Claude Opus 4.5 (VIP) 200,000 — — — — — — |
| `gemini-2.5-pro` Gemini 2.5 Pro (VIP) 1,048,576 — — — — — — |
| `grok-3` Grok-3 (VIP) 131,072 — — — — — — |
| `qwen-max` Qwen Max (VIP) — — — — — — — |

### `byteplus`

_alias `bpm` · format: `openai` · auth: `apikey` · https://ark.ap-southeast.bytepluses.com/api/v3/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `seed-2.0` Seed 2.0 — — — — — — — |
| `kimi-k2-thinking` Kimi K2 Thinking — — — ✓ — — — |
| `glm-4.7` GLM 4.7 — — — — — — — |
| `gpt-oss-120b` GPT-OSS-120B — — — — — — — |

### `bytez`

_format: `openai` · auth: `apikey` · https://api.bytez.com/models/v2/openai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama/Llama-3.3-70B-Instruct` meta-llama/Llama-3.3-70B-Instruct — — — — — — — |
| `mistralai/Mistral-7B-Instruct-v0.3` mistralai/Mistral-7B-Instruct-v0.3 — — — — — — — |
| `Qwen/Qwen2.5-72B-Instruct` Qwen/Qwen2.5-72B-Instruct — — — — — — — |

### `cerebras`

_format: `openai` · auth: `apikey` · https://api.cerebras.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `zai-glm-4.7` GLM 4.7 — — — — — — — |
| `gemma-4-31b` Gemma 4 31B — — — — — — — |
| `gpt-oss-120b` GPT OSS 120B — — — — — — — |

### `charm-hyper`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://hyper.charm.land/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `hyper/auto` Charm Hyper Auto — — — — — — — |

### `chatgpt-web`

_alias `cgpt-web` · format: `openai` · auth: `apikey` · https://chatgpt.com/backend-api/conversation_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-5.6-pro` GPT-5.6 Pro — — — — — — — |
| `gpt-5.6-thinking` GPT-5.6 Thinking — — — — — — — |
| `gpt-5.5-pro-extended` GPT-5.5 Pro Extended — — — — — — — |
| `gpt-5.5-pro` GPT-5.5 Pro — — — — — — — |
| `gpt-5.5-thinking` GPT-5.5 Thinking — — — — — — — |
| `gpt-5.5` GPT-5.5 Instant — — — — — — — |
| `o3` o3 — — — — — — — |

### `cheaperinference`

_alias `cinf` · format: `openai` · auth: `apikey` · https://api.cheaperinference.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `aion-labs.aion-2-0` Aion 2.0 — — ✓ ✓ — — — |
| `claude-fable-5` Claude Fable 5 — — ✓ ✓ ✓ — — |
| `claude-haiku-4.5` Claude Haiku 4.5 — — ✓ ✓ ✓ — — |
| `claude-opus-4-7-fast` Claude Opus 4.7 Fast — — ✓ ✓ ✓ — — |
| `claude-opus-4-8-fast` Claude Opus 4.8 Fast — — ✓ ✓ ✓ — — |
| `claude-opus-4.5` Claude Opus 4.5 — — ✓ ✓ ✓ — — |
| `claude-opus-4.6` Claude Opus 4.6 — — ✓ ✓ ✓ — — |
| `claude-opus-4.7` Claude Opus 4.7 — — ✓ ✓ ✓ — — |
| `claude-opus-4.8` Claude Opus 4.8 — — ✓ ✓ ✓ — — |
| `claude-opus-5` Claude Opus 5 — — ✓ ✓ ✓ — — |
| `claude-opus-5-fast` Claude Opus 5 Fast — — ✓ ✓ ✓ — — |
| `claude-sonnet-4.5` Claude Sonnet 4.5 — — ✓ ✓ ✓ — — |
| `claude-sonnet-4.6` Claude Sonnet 4.6 — — ✓ ✓ ✓ — — |
| `claude-sonnet-5` Claude Sonnet 5 — — ✓ ✓ ✓ — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — ✓ ✓ — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro — — ✓ ✓ — — — |
| `gemini-2.5-flash` Gemini 2.5 Flash — — ✓ ✓ ✓ — — |
| `gemini-3-5-flash` Gemini 3.5 Flash — — ✓ ✓ ✓ — — |
| `gemini-3-flash-preview` Gemini 3 Flash Preview — — ✓ ✓ ✓ — — |
| `gemini-3.1-flash-lite` Gemini 3.1 Flash Lite — — ✓ ✓ ✓ — — |
| `gemini-3.1-pro` Gemini 3.1 Pro — — ✓ ✓ ✓ — — |
| `gemini-3.1-pro-preview` Gemini 3.1 Pro Preview — — ✓ ✓ — — — |
| `glm-4.5` GLM-4.5 — — ✓ ✓ — — — |
| `glm-4.5-air` GLM-4.5 Air — — ✓ ✓ — — — |
| `glm-4.6` GLM-4.6 — — ✓ ✓ — — — |
| `glm-4.7` GLM-4.7 — — ✓ ✓ — — — |
| `glm-5` GLM-5 — — ✓ ✓ — — — |
| `glm-5.1` GLM-5.1 — — ✓ ✓ — — — |
| `glm-5.2` GLM-5.2 — — ✓ ✓ — — — |
| `google/gemini-3.5-flash-lite` Gemini 3.5 Flash Lite — — ✓ ✓ ✓ — — |
| `gpt-5.4` GPT-5.4 — — ✓ ✓ ✓ openai-responses — |
| `gpt-5.4-mini` GPT-5.4 Mini — — ✓ ✓ ✓ openai-responses — |
| `gpt-5.5` GPT-5.5 — — ✓ ✓ ✓ openai-responses — |
| `gpt-5.6-luna` GPT-5.6 Luna — — ✓ ✓ ✓ openai-responses — |
| `gpt-5.6-sol` GPT-5.6 Sol — — ✓ ✓ ✓ openai-responses — |
| `gpt-5.6-terra` GPT-5.6 Terra — — ✓ ✓ ✓ openai-responses — |
| `grok-4.5` Grok 4.5 — — ✓ ✓ ✓ — — |
| `kimi-k3` Kimi K3 — — ✓ ✓ ✓ — — |
| `minimax-m2.7` MiniMax M2.7 — — ✓ ✓ — — — |

### `chenzk`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://chenzk.top/v1/chat/completions · default context: 128,000_

_No static catalog — upstream model list is discovered live._

### `chipotle`

_alias `pepper` · format: `openai` · auth: `none` · **passthrough** — accepts any model id · https://amelia.chipotle.com_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `pepper-1` Pepper (Chipotle AI 🌯) — — — — — — — |

### `chutes`

_format: `openai` · auth: `apikey` · https://llm.chutes.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `Qwen2.5-72B-Instruct` Qwen2.5 72B — — — — — — — |

### `claude`

_alias `cc` · format: `claude` · auth: `oauth` · https://api.anthropic.com/v1/messages · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-fable-5` Claude Fable 5 1,000,000 128,000 — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-5` Claude Opus 5 1,000,000 128,000 — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-4-8` Claude Opus 4.8 1,000,000 128,000 — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-4-7` Claude Opus 4.7 1,000,000 128,000 — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-4-6` Claude Opus 4.6 1,000,000 128,000 — — — — — |
| `claude-opus-4-5-20251101` Claude Opus 4.5 200,000 64,000 — — — — — |
| `claude-sonnet-5` Claude Sonnet 5 1,000,000 128,000 — — — — unsupported: temperature, top_p, top_k |
| `claude-sonnet-4-6` Claude 4.6 Sonnet 1,000,000 64,000 — — — — — |
| `claude-sonnet-4-5-20250929` Claude 4.5 Sonnet 200,000 64,000 — — — — — |
| `claude-haiku-4-5-20251001` Claude 4.5 Haiku 200,000 64,000 — — — — — |

### `claude-web`

_alias `cw` · format: `openai` · auth: `apikey` · https://claude.ai/api/organizations_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-fable-5` Claude Fable 5 (web) — — — — — — — |
| `claude-opus-5` Claude Opus 5 (web) 1,000,000 128,000 — ✓ ✓ — — |
| `claude-opus-4-8` Claude Opus 4.8 (web) — — — — — — — |
| `claude-opus-4-7` Claude Opus 4.7 (web) — — — — — — — |
| `claude-opus-4-6` Claude Opus 4.6 (web) — — — — — — — |
| `claude-sonnet-5` Claude Sonnet 5 (web) — — — — — — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 (web) — — — — — — — |
| `claude-haiku-4-5-20251001` Claude Haiku 4.5 (web) — — — — — — — |

### `cline`

_alias `cl` · format: `openai` · auth: `oauth` · **passthrough** — accepts any model id · https://api.cline.bot/api/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `zai/glm-5.2` GLM 5.2 1,040,000 128,000 ✓ ✓ — — max input: 1,040,000 |
| `x-ai/grok-4.5` Grok 4.5 500,000 500,000 ✓ ✓ ✓ — max input: 500,000 |
| `openai/gpt-5.6-sol` GPT-5.6 Sol 1,050,000 128,000 ✓ ✓ ✓ — max input: 922,000 |
| `moonshotai/kimi-k3` Kimi K3 1,048,576 1,048,576 ✓ ✓ ✓ — max input: 1,048,576 |
| `anthropic/claude-opus-4.8` Claude Opus 4.8 1,000,000 128,000 ✓ ✓ ✓ — max input: 1,000,000 |
| `openrouter/free` Free Models Router 200,000 — ✓ ✓ ✓ — max input: 200,000 |
| `deepseek/deepseek-v4-flash` DeepSeek V4 Flash (Free) 1,048,576 65,536 ✓ ✓ — — max input: 1,048,576 |
| `tencent/hy3:free` Tencent Hy3 (Free) 262,144 262,144 ✓ ✓ — — max input: 262,144 |
| `stepfun/step-3.7-flash` Step 3.7 Flash (Free) 256,000 256,000 ✓ ✓ ✓ — max input: 256,000 |
| `poolside/laguna-m.1:free` Laguna M.1 (Free) 262,144 32,768 ✓ ✓ — — max input: 262,144 |
| `google/gemma-4-31b-it:free` Gemma 4 31B (Free) 262,144 32,768 ✓ ✓ ✓ — max input: 262,144 |
| `nvidia/nemotron-3-ultra-550b-a55b:free` Nemotron 3 Ultra (Free) 1,000,000 65,536 ✓ ✓ — — max input: 1,000,000 |
| `minimax/minimax-m3` MiniMax M3 (Free) 1,048,576 65,536 ✓ ✓ ✓ — max input: 1,048,576 |

### `clinepass`

_alias `cp` · format: `openai` · auth: `oauth` · **passthrough** — accepts any model id · https://api.cline.bot/api/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `cline-pass/glm-5.2` GLM-5.2 1,048,576 131,072 ✓ ✓ — — max input: 1,048,576 |
| `cline-pass/minimax-m3` MiniMax-M3 1,048,576 512,000 ✓ ✓ ✓ — max input: 1,048,576 |
| `cline-pass/deepseek-v4-pro` DeepSeek V4 Pro 1,048,576 384,000 ✓ ✓ — — max input: 1,048,576 |
| `cline-pass/deepseek-v4-flash` DeepSeek V4 Flash 1,048,576 65,536 ✓ ✓ — — max input: 1,048,576 |
| `cline-pass/kimi-k3` Kimi K3 1,048,576 1,048,576 ✓ ✓ ✓ — max input: 1,048,576 |
| `cline-pass/kimi-k2.7-code` Kimi K2.7 Code 262,144 262,144 ✓ ✓ ✓ — max input: 262,144 |
| `cline-pass/mimo-v2.5-pro` MiMo-V2.5-Pro 1,048,576 131,072 ✓ ✓ — — max input: 1,048,576 |
| `cline-pass/mimo-v2.5` MiMo-V2.5 1,048,576 131,072 ✓ ✓ ✓ — max input: 1,048,576 |
| `cline-pass/qwen3.7-max` Qwen3.7 Max 1,000,000 65,536 ✓ ✓ — — max input: 1,000,000 |
| `cline-pass/qwen3.7-plus` Qwen3.7 Plus 1,000,000 65,536 ✓ ✓ ✓ — max input: 1,000,000 |

### `cloudflare-ai`

_alias `cf` · format: `openai` · auth: `apikey` · https://api.cloudflare.com/client/v4/accounts_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `@cf/meta/llama-3.3-70b-instruct` Llama 3.3 70B (🆓 ~150 resp/day) — — — — — — — |
| `@cf/meta/llama-3.1-8b-instruct` Llama 3.1 8B (🆓) — — — — — — — |
| `@cf/google/gemma-3-12b-it` Gemma 3 12B (🆓) — — — — — — — |
| `@cf/mistral/mistral-7b-instruct-v0.2-lora` Mistral 7B (🆓) — — — — — — — |
| `@cf/qwen/qwen2.5-coder-15b-instruct` Qwen 2.5 Coder 15B (🆓) — — — — — — — |
| `@cf/qwen/qwen2.5-coder-32b-instruct` Qwen 2.5 Coder 32B (🆓) — — — — — — — |
| `@cf/deepseek-ai/deepseek-r1-distill-qwen-32b` DeepSeek R1 Distill 32B (🆓) — — — — — — — |
| `@cf/meta/llama-3.3-70b-instruct-fp8-fast` Llama 3.3 70B (FP8 Fast 🆓) — — — — — — — |
| `@cf/meta/llama-3.2-3b-instruct` Llama 3.2 3B (🆓) — — — — — — — |
| `@cf/qwen/qwq-32b` QwQ 32B (🆓) — — — — — — — |
| `@cf/zai-org/glm-4.7-flash` GLM 4.7 Flash (🆓) 131,072 — — — — — — |
| `@cf/moonshotai/kimi-k2.6` Kimi K2.6 (🆓) 262,144 — — — — — — |
| `@cf/google/gemma-4-26b-a4b-it` Gemma 4 26B (🆓) 262,144 — — — — — — |

### `clova-studio`

_alias `clova` · format: `openai` · auth: `apikey` · https://clovastudio.stream.ntruss.com/v1/openai/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `HCX-007` HCX-007 — — — — — — — |
| `HCX-005` HCX-005 — — — — — — — |

### `codebuddy-cn`

_alias `cbcn` · format: `openai` · auth: `oauth` · https://copilot.tencent.com/v2/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `glm-5.2` GLM-5.2 1,000,000 48,000 — ✓ — — — |
| `glm-5.1` GLM-5.1 200,000 48,000 — ✓ — — — |
| `glm-5.0` GLM-5.0 200,000 48,000 — ✓ — — — |
| `glm-5.0-turbo` GLM-5.0-Turbo 200,000 48,000 — ✓ — — — |
| `glm-5v-turbo` GLM-5v-Turbo 200,000 38,000 — ✓ ✓ — — |
| `glm-4.7` GLM-4.7 200,000 48,000 — ✓ — — — |
| `minimax-m3` MiniMax-M3 512,000 48,000 — ✓ ✓ — — |
| `minimax-m2.7` MiniMax-M2.7 200,000 48,000 — ✓ ✓ — — |
| `kimi-k2.7` Kimi-K2.7-Code 256,000 32,000 — ✓ ✓ — — |
| `kimi-k2.6` Kimi-K2.6 256,000 32,000 — ✓ ✓ — — |
| `kimi-k2.5` Kimi-K2.5 164,000 32,000 — ✓ ✓ — — |
| `hy3-preview` Hy3 Preview 192,000 64,000 — ✓ ✓ — — |
| `deepseek-v4-pro` DeepSeek-V4-Pro 1,000,000 50,000 — ✓ ✓ — — |
| `deepseek-v4-flash` DeepSeek-V4-Flash 1,000,000 50,000 — ✓ ✓ — — |
| `deepseek-v3-2-volc` DeepSeek-V3.2 96,000 32,000 — ✓ — — — |

### `codestral`

_format: `openai` · auth: `apikey` · https://codestral.mistral.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `codestral-2508` codestral-2508 — — — — — — — |
| `codestral-latest` codestral-latest — — — — — — — |

### `codex`

_alias `cx` · format: `openai-responses` · auth: `oauth` · https://chatgpt.com/backend-api/codex/responses · default context: 400,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-5.6-sol` GPT 5.6 Sol 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-sol-ultra` GPT 5.6 Sol (Ultra) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-sol-max` GPT 5.6 Sol (Max) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-sol-xhigh` GPT 5.6 Sol (xHigh) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 · timeout: 1200000ms |
| `gpt-5.6-sol-high` GPT 5.6 Sol (High) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 · timeout: 1200000ms |
| `gpt-5.6-sol-medium` GPT 5.6 Sol (Medium) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-sol-low` GPT 5.6 Sol (Low) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-terra` GPT 5.6 Terra 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-terra-ultra` GPT 5.6 Terra (Ultra) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-terra-max` GPT 5.6 Terra (Max) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-terra-xhigh` GPT 5.6 Terra (xHigh) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 · timeout: 1200000ms |
| `gpt-5.6-terra-high` GPT 5.6 Terra (High) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 · timeout: 1200000ms |
| `gpt-5.6-terra-medium` GPT 5.6 Terra (Medium) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-terra-low` GPT 5.6 Terra (Low) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-luna` GPT 5.6 Luna 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-luna-max` GPT 5.6 Luna (Max) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-luna-xhigh` GPT 5.6 Luna (xHigh) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 · timeout: 1200000ms |
| `gpt-5.6-luna-high` GPT 5.6 Luna (High) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 · timeout: 1200000ms |
| `gpt-5.6-luna-medium` GPT 5.6 Luna (Medium) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.6-luna-low` GPT 5.6 Luna (Low) 272,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.5` GPT 5.5 400,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.5-xhigh` GPT 5.5 (xHigh) 400,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 · timeout: 1200000ms |
| `gpt-5.5-high` GPT 5.5 (High) 400,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 · timeout: 1200000ms |
| `gpt-5.5-medium` GPT 5.5 (Medium) 400,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.5-low` GPT 5.5 (Low) 400,000 128,000 ✓ ✓ ✓ openai-responses max input: 272,000 |
| `gpt-5.3-codex-spark` GPT 5.3 Codex Spark — — — — — — — |

### `cohere`

_format: `openai` · auth: `apikey` · https://api.cohere.com/compatibility/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `command-a-reasoning-08-2025` Command A Reasoning (Aug 2025) — — — — — — — |
| `command-a-vision-07-2025` Command A Vision (Jul 2025) — — — — — — — |
| `command-a-03-2025` Command A (Mar 2025) — — — — — — — |
| `command-r7b-12-2024` Command R7B (Dec 2024) — — — — — — — |
| `command-r-plus-08-2024` Command R Plus (Aug 2024) — — — — — — — |
| `command-r-08-2024` Command R (Aug 2024) — — — — — — — |

### `command-code`

_alias `cmd` · format: `openai` · auth: `apikey` · https://api.commandcode.ai · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-opus-4-7` Claude Opus 4.7 (CC) 200,000 32,000 — ✓ — — — |
| `claude-opus-4-6` Claude Opus 4.6 (CC) 200,000 32,000 — ✓ — — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 (CC) 200,000 16,384 — ✓ — — — |
| `claude-haiku-4-5-20251001` Claude Haiku 4.5 (CC) 200,000 8,192 — ✓ — — — |
| `gpt-5.5` GPT-5.5 (CC) 256,000 128,000 — ✓ — — — |
| `gpt-5.4` GPT-5.4 (CC) 256,000 128,000 — ✓ — — — |
| `gpt-5.3-codex` GPT-5.3 Codex (CC) 256,000 128,000 — ✓ — — — |
| `gpt-5.4-mini` GPT-5.4 Mini (CC) 256,000 128,000 — — — — — |
| `deepseek/deepseek-v4-pro` DeepSeek V4 Pro (CC) 1,000,000 131,072 — ✓ — — — |
| `deepseek/deepseek-v4-flash` DeepSeek V4 Flash (CC) 1,000,000 131,072 — ✓ — — — |
| `moonshotai/Kimi-K2.6` Kimi K2.6 (CC) 262,144 65,536 — ✓ — — — |
| `moonshotai/Kimi-K2.5` Kimi K2.5 (CC) 262,144 65,536 — ✓ — — — |
| `zai-org/GLM-5.1` GLM-5.1 (CC) 200,000 32,768 — ✓ — — — |
| `zai-org/GLM-5` GLM-5 (CC) 200,000 32,768 — ✓ — — — |
| `MiniMaxAI/MiniMax-M2.7` MiniMax M2.7 (CC) 1,048,576 65,536 — ✓ — — — |
| `MiniMaxAI/MiniMax-M2.5` MiniMax M2.5 (CC) 1,048,576 65,536 — ✓ — — — |
| `Qwen/Qwen3.6-Max-Preview` Qwen 3.6 Max (CC) 1,000,000 32,768 — ✓ — — — |
| `Qwen/Qwen3.6-Plus` Qwen 3.6 Plus (CC) 1,000,000 32,768 — ✓ — — — |

### `copilot-m365-web`

_alias `m365copilot` · format: `openai` · auth: `apikey` · wss://substrate.office.com/m365Copilot/Chathub_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `copilot-m365` Microsoft 365 Copilot (BizChat) — — — — — — — |
| `copilot-m365-claude-opus` Microsoft 365 Copilot — Claude Opus — — — — — — — |
| `copilot-m365-gpt-5-6-reasoning` Microsoft 365 Copilot — GPT 5.6 Reasoning — — — — — — — |
| `copilot-m365-gpt-5-5-chat` Microsoft 365 Copilot — GPT 5.5 Chat — — — — — — — |

### `copilot-web`

_format: `openai` · auth: `apikey` · wss://copilot.microsoft.com/c/api/chat?api-version=2_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `copilot-pro` Copilot Pro (web) — — — — — — — |
| `gpt-4-turbo` GPT-4 Turbo (via Copilot) — — — — — — — |
| `gpt-4` GPT-4 (via Copilot) — — — — — — — |

### `coze`

_format: `openai` · auth: `apikey` · https://api.coze.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-3-7-sonnet-20250514` Claude 3.7 Sonnet — — — — — — — |

### `crof`

_format: `openai` · auth: `apikey` · https://crof.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek-v4-pro-precision` DeepSeek V4 Pro (Precision) — — — ✓ — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro — — — ✓ — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — — ✓ — — — |
| `deepseek-v3.2` DeepSeek V3.2 — — — — — — — |
| `kimi-k2.6-precision` Kimi K2.6 (Precision) — — — ✓ — — — |
| `kimi-k2.6` Kimi K2.6 — — — ✓ — — — |
| `kimi-k2.5-lightning` Kimi K2.5 (Lightning) — — — ✓ — — — |
| `kimi-k2.5` Kimi K2.5 — — — ✓ — — — |
| `glm-5.1-precision` GLM 5.1 (Precision) — — — ✓ — — — |
| `glm-5.1` GLM 5.1 — — — ✓ — — — |
| `glm-4.7` GLM 4.7 — — — — — — — |
| `glm-4.7-flash` GLM 4.7 Flash — — — — — — — |
| `mimo-v2.5-pro-precision` Mimo 2.5 Pro (Precision) — — — ✓ — — — |
| `mimo-v2.5-pro` Mimo 2.5 Pro — — — ✓ — — — |
| `gemma-4-31b-it` Gemma 4 31B — — — ✓ — — — |
| `minimax-m2.5` MiniMax M2.5 — — — — — — — |
| `qwen3.6-27b` Qwen3.6 27B — — — ✓ — — — |
| `qwen3.5-397b-a17b` Qwen3.5 397B A17B — — — ✓ — — — |
| `qwen3.5-9b` Qwen3.5 9B — — — ✓ — — — |

### `cursor`

_alias `cu` · format: `cursor` · auth: `oauth` · https://api2.cursor.sh · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `auto` Auto (Server Picks) — — — — — — — |
| `composer-2.5-fast` Composer 2.5 Fast — — — — — — — |
| `composer-2.5` Composer 2.5 — — — — — — — |
| `composer-2-fast` Composer 2 Fast — — — — — — — |
| `composer-2` Composer 2 — — — — — — — |
| `gpt-5.5-none` GPT 5.5 None — — — — — — — |
| `gpt-5.5-none-fast` GPT 5.5 None Fast — — — — — — — |
| `gpt-5.5-low` GPT 5.5 Low — — — — — — — |
| `gpt-5.5-low-fast` GPT 5.5 Low Fast — — — — — — — |
| `gpt-5.5-medium` GPT 5.5 Medium — — — — — — — |
| `gpt-5.5-medium-fast` GPT 5.5 Medium Fast — — — — — — — |
| `gpt-5.5-high` GPT 5.5 High — — — — — — — |
| `gpt-5.5-high-fast` GPT 5.5 High Fast — — — — — — — |
| `gpt-5.5-extra-high` GPT 5.5 Extra High — — — — — — — |
| `gpt-5.5-extra-high-fast` GPT 5.5 Extra High Fast — — — — — — — |
| `gpt-5.4-low` GPT 5.4 Low — — — — — — — |
| `gpt-5.4-low-fast` GPT 5.4 Low Fast — — — — — — — |
| `gpt-5.4-medium` GPT 5.4 Medium — — — — — — — |
| `gpt-5.4-medium-fast` GPT 5.4 Medium Fast — — — — — — — |
| `gpt-5.4-high` GPT 5.4 High — — — — — — — |
| `gpt-5.4-high-fast` GPT 5.4 High Fast — — — — — — — |
| `gpt-5.4-xhigh` GPT 5.4 XHigh — — — — — — — |
| `gpt-5.4-xhigh-fast` GPT 5.4 XHigh Fast — — — — — — — |
| `gpt-5.4-mini-none` GPT 5.4 Mini None — — — — — — — |
| `gpt-5.4-mini-low` GPT 5.4 Mini Low — — — — — — — |
| `gpt-5.4-mini-medium` GPT 5.4 Mini Medium — — — — — — — |
| `gpt-5.4-mini-high` GPT 5.4 Mini High — — — — — — — |
| `gpt-5.4-mini-xhigh` GPT 5.4 Mini XHigh — — — — — — — |
| `gpt-5.4-nano-none` GPT 5.4 Nano None — — — — — — — |
| `gpt-5.4-nano-low` GPT 5.4 Nano Low — — — — — — — |
| `gpt-5.4-nano-medium` GPT 5.4 Nano Medium — — — — — — — |
| `gpt-5.4-nano-high` GPT 5.4 Nano High — — — — — — — |
| `gpt-5.4-nano-xhigh` GPT 5.4 Nano XHigh — — — — — — — |
| `gpt-5.3-codex-spark-preview-low` GPT 5.3 Codex Spark Preview Low — — — — — — — |
| `gpt-5.3-codex-spark-preview` GPT 5.3 Codex Spark Preview — — — — — — — |
| `gpt-5.3-codex-spark-preview-high` GPT 5.3 Codex Spark Preview High — — — — — — — |
| `gpt-5.3-codex-spark-preview-xhigh` GPT 5.3 Codex Spark Preview XHigh — — — — — — — |
| `gpt-5.3-codex-low` GPT 5.3 Codex Low — — — — — — — |
| `gpt-5.3-codex-low-fast` GPT 5.3 Codex Low Fast — — — — — — — |
| `gpt-5.3-codex` GPT 5.3 Codex — — — — — — — |
| `gpt-5.3-codex-fast` GPT 5.3 Codex Fast — — — — — — — |
| `gpt-5.3-codex-high` GPT 5.3 Codex High — — — — — — — |
| `gpt-5.3-codex-high-fast` GPT 5.3 Codex High Fast — — — — — — — |
| `gpt-5.3-codex-xhigh` GPT 5.3 Codex XHigh — — — — — — — |
| `gpt-5.3-codex-xhigh-fast` GPT 5.3 Codex XHigh Fast — — — — — — — |
| `gpt-5.2-low` GPT 5.2 Low — — — — — — — |
| `gpt-5.2-low-fast` GPT 5.2 Low Fast — — — — — — — |
| `gpt-5.2` GPT 5.2 — — — — — — — |
| `gpt-5.2-fast` GPT 5.2 Fast — — — — — — — |
| `gpt-5.2-high` GPT 5.2 High — — — — — — — |
| `gpt-5.2-high-fast` GPT 5.2 High Fast — — — — — — — |
| `gpt-5.2-xhigh` GPT 5.2 XHigh — — — — — — — |
| `gpt-5.2-xhigh-fast` GPT 5.2 XHigh Fast — — — — — — — |
| `claude-opus-4-8-low` Claude Opus 4.8 Low — — — — — — — |
| `claude-opus-4-8-low-fast` Claude Opus 4.8 Low Fast — — — — — — — |
| `claude-opus-4-8-medium` Claude Opus 4.8 Medium — — — — — — — |
| `claude-opus-4-8-medium-fast` Claude Opus 4.8 Medium Fast — — — — — — — |
| `claude-opus-4-8-high` Claude Opus 4.8 High — — — — — — — |
| `claude-opus-4-8-high-fast` Claude Opus 4.8 High Fast — — — — — — — |
| `claude-opus-4-8-xhigh` Claude Opus 4.8 XHigh — — — — — — — |
| `claude-opus-4-8-xhigh-fast` Claude Opus 4.8 XHigh Fast — — — — — — — |
| `claude-opus-4-8-max` Claude Opus 4.8 Max — — — — — — — |
| `claude-opus-4-8-max-fast` Claude Opus 4.8 Max Fast — — — — — — — |
| `claude-opus-4-8-thinking-low` Claude Opus 4.8 Thinking Low — — — — — — — |
| `claude-opus-4-8-thinking-low-fast` Claude Opus 4.8 Thinking Low Fast — — — — — — — |
| `claude-opus-4-8-thinking-medium` Claude Opus 4.8 Thinking Medium — — — — — — — |
| `claude-opus-4-8-thinking-medium-fast` Claude Opus 4.8 Thinking Medium Fast — — — — — — — |
| `claude-opus-4-8-thinking-high` Claude Opus 4.8 Thinking High — — — — — — — |
| `claude-opus-4-8-thinking-high-fast` Claude Opus 4.8 Thinking High Fast — — — — — — — |
| `claude-opus-4-8-thinking-xhigh` Claude Opus 4.8 Thinking XHigh — — — — — — — |
| `claude-opus-4-8-thinking-xhigh-fast` Claude Opus 4.8 Thinking XHigh Fast — — — — — — — |
| `claude-opus-4-8-thinking-max` Claude Opus 4.8 Thinking Max — — — — — — — |
| `claude-opus-4-8-thinking-max-fast` Claude Opus 4.8 Thinking Max Fast — — — — — — — |
| `claude-fable-5-low` Claude Fable 5 Low — — — — — — — |
| `claude-fable-5-medium` Claude Fable 5 Medium — — — — — — — |
| `claude-fable-5-high` Claude Fable 5 High — — — — — — — |
| `claude-fable-5-xhigh` Claude Fable 5 XHigh — — — — — — — |
| `claude-fable-5-max` Claude Fable 5 Max — — — — — — — |
| `claude-fable-5-thinking-low` Claude Fable 5 Thinking Low — — — — — — — |
| `claude-fable-5-thinking-medium` Claude Fable 5 Thinking Medium — — — — — — — |
| `claude-fable-5-thinking-high` Claude Fable 5 Thinking High — — — — — — — |
| `claude-fable-5-thinking-xhigh` Claude Fable 5 Thinking XHigh — — — — — — — |
| `claude-fable-5-thinking-max` Claude Fable 5 Thinking Max — — — — — — — |
| `claude-sonnet-5-low` Claude Sonnet 5 Low — — — — — — — |
| `claude-sonnet-5-medium` Claude Sonnet 5 Medium — — — — — — — |
| `claude-sonnet-5-high` Claude Sonnet 5 High — — — — — — — |
| `claude-sonnet-5-xhigh` Claude Sonnet 5 XHigh — — — — — — — |
| `claude-sonnet-5-max` Claude Sonnet 5 Max — — — — — — — |
| `claude-sonnet-5-thinking-low` Claude Sonnet 5 Thinking Low — — — — — — — |
| `claude-sonnet-5-thinking-medium` Claude Sonnet 5 Thinking Medium — — — — — — — |
| `claude-sonnet-5-thinking-high` Claude Sonnet 5 Thinking High — — — — — — — |
| `claude-sonnet-5-thinking-xhigh` Claude Sonnet 5 Thinking XHigh — — — — — — — |
| `claude-sonnet-5-thinking-max` Claude Sonnet 5 Thinking Max — — — — — — — |
| `claude-opus-4-7-low` Claude Opus 4.7 Low — — — — — — — |
| `claude-opus-4-7-medium` Claude Opus 4.7 Medium — — — — — — — |
| `claude-opus-4-7-high` Claude Opus 4.7 High — — — — — — — |
| `claude-opus-4-7-xhigh` Claude Opus 4.7 XHigh — — — — — — — |
| `claude-opus-4-7-max` Claude Opus 4.7 Max — — — — — — — |
| `claude-opus-4-7-thinking-low` Claude Opus 4.7 Thinking Low — — — — — — — |
| `claude-opus-4-7-thinking-medium` Claude Opus 4.7 Thinking Medium — — — — — — — |
| `claude-opus-4-7-thinking-high` Claude Opus 4.7 Thinking High — — — — — — — |
| `claude-opus-4-7-thinking-xhigh` Claude Opus 4.7 Thinking XHigh — — — — — — — |
| `claude-opus-4-7-thinking-max` Claude Opus 4.7 Thinking Max — — — — — — — |
| `claude-4.6-opus-high` Claude 4.6 Opus High — — — — — — — |
| `claude-4.6-opus-high-thinking` Claude 4.6 Opus High Thinking — — — — — — — |
| `claude-4.6-opus-high-thinking-fast` Claude 4.6 Opus High Thinking Fast — — — — — — — |
| `claude-4.6-opus-max` Claude 4.6 Opus Max — — — — — — — |
| `claude-4.6-opus-max-thinking` Claude 4.6 Opus Max Thinking — — — — — — — |
| `claude-4.6-opus-max-thinking-fast` Claude 4.6 Opus Max Thinking Fast — — — — — — — |
| `claude-4.6-sonnet-medium` Claude 4.6 Sonnet Medium — — — — — — — |
| `claude-4.6-sonnet-medium-thinking` Claude 4.6 Sonnet Medium Thinking — — — — — — — |
| `claude-4.5-sonnet` Claude 4.5 Sonnet — — — — — — — |
| `claude-4.5-sonnet-thinking` Claude 4.5 Sonnet Thinking — — — — — — — |
| `gemini-3.1-pro` Gemini 3.1 Pro — — — — — — — |
| `gemini-3-flash` Gemini 3 Flash — — — — — — — |
| `grok-4.3` Grok 4.3 — — — — — — — |
| `grok-4.5-medium` Grok 4.5 Medium — — — — — — — |
| `grok-4.5-fast-medium` Grok 4.5 Fast Medium — — — — — — — |
| `grok-4.5-high` Grok 4.5 High — — — — — — — |
| `grok-4.5-fast-high` Grok 4.5 Fast High — — — — — — — |
| `grok-4.5-xhigh` Grok 4.5 XHigh — — — — — — — |
| `grok-4.5-fast-xhigh` Grok 4.5 Fast XHigh — — — — — — — |
| `kimi-k2.5` Kimi K2.5 — — — — — — — |

### `dahl`

_format: `openai` · auth: `apikey` · https://inference.dahl.global/v1/chat/completions · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `MiniMaxAI/MiniMax-M2.7` MiniMax M2.7 — — — — — — — |
| `moonshotai/Kimi-K2.6` Kimi K2.6 — — — — — — — |

### `databricks`

_format: `openai` · auth: `apikey` · https://adb-0000000000000000.0.azuredatabricks.net/serving-endpoints_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `databricks-gpt-5` databricks-gpt-5 — — — — — — — |
| `databricks-meta-llama-3-3-70b-instruct` databricks-meta-llama-3-3-70b-instruct — — — — — — — |
| `databricks-claude-sonnet-4` databricks-claude-sonnet-4 — — — — — — — |
| `databricks-gemini-2-5-pro` databricks-gemini-2-5-pro — — — — — — — |

### `deepinfra`

_format: `openai` · auth: `apikey` · https://api.deepinfra.com/v1/openai/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `anthropic/claude-4-opus` anthropic/claude-4-opus — — — — — — — |
| `anthropic/claude-4-sonnet` anthropic/claude-4-sonnet — — — — — — — |
| `openai/gpt-oss-120b` openai/gpt-oss-120b — — — — — — — |
| `openai/gpt-oss-20b` openai/gpt-oss-20b — — — — — — — |
| `google/gemma-4-31B-it` google/gemma-4-31B-it — — — — — — — |
| `google/gemma-4-26B-A4B-it` google/gemma-4-26B-A4B-it — — — — — — — |
| `nvidia/NVIDIA-Nemotron-3-Super-120B-A12B` nvidia/NVIDIA-Nemotron-3-Super-120B-A12B — — — — — — — |
| `nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning` nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning — — — — — — — |
| `meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8` meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8 — — — — — — — |
| `meta-llama/Llama-4-Scout-17B-16E-Instruct` meta-llama/Llama-4-Scout-17B-16E-Instruct — — — — — — — |
| `meta-llama/Llama-3.3-70B-Instruct-Turbo` meta-llama/Llama-3.3-70B-Instruct-Turbo — — — — — — — |
| `NousResearch/Hermes-3-Llama-3.1-405B` NousResearch/Hermes-3-Llama-3.1-405B — — — — — — — |
| `deepseek-ai/DeepSeek-V4-Pro` deepseek-ai/DeepSeek-V4-Pro — — — — — — — |
| `deepseek-ai/DeepSeek-V4-Flash` deepseek-ai/DeepSeek-V4-Flash — — — — — — — |
| `zai-org/GLM-5.1` zai-org/GLM-5.1 — — — — — — — |
| `moonshotai/Kimi-K2.6` moonshotai/Kimi-K2.6 — — — — — — — |
| `MiniMaxAI/MiniMax-M2.5` MiniMaxAI/MiniMax-M2.5 — — — — — — — |
| `Qwen/Qwen3.6-35B-A3B` Qwen/Qwen3.6-35B-A3B — — — — — — — |
| `Qwen/Qwen3.5-397B-A17B` Qwen/Qwen3.5-397B-A17B — — — — — — — |
| `Qwen/Qwen3.5-122B-A10B` Qwen/Qwen3.5-122B-A10B — — — — — — — |
| `XiaomiMiMo/MiMo-V2.5-Pro` XiaomiMiMo/MiMo-V2.5-Pro — — — — — — — |
| `XiaomiMiMo/MiMo-V2.5` XiaomiMiMo/MiMo-V2.5 — — — — — — — |

### `deepseek`

_alias `ds` · format: `openai` · auth: `apikey` · https://api.deepseek.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek-v4-pro` DeepSeek V4 Pro — — — ✓ — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — — ✓ — — — |

### `deepseek-web`

_alias `ds-web` · format: `openai` · auth: `apikey` · https://chat.deepseek.com/api/v0/chat/completion_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek-v4-pro` DeepSeek V4 Pro — — — — — — — |
| `deepseek-v4-pro-think` DeepSeek V4 Pro Think — — — ✓ — — — |
| `deepseek-v4-pro-search` DeepSeek V4 Pro Search — — — — — — — |
| `deepseek-v4-pro-think-search` DeepSeek V4 Pro Think+Search — — — ✓ — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — — — — — — |
| `deepseek-v4-flash-think` DeepSeek V4 Flash Think — — — ✓ — — — |
| `deepseek-v4-flash-search` DeepSeek V4 Flash Search — — — — — — — |
| `deepseek-v4-flash-think-search` DeepSeek V4 Flash Think+Search — — — ✓ — — — |
| `deepseek-chat` DeepSeek Chat — — — — — — — |
| `deepseek-reasoner` DeepSeek Reasoner — — — ✓ — — — |
| `DeepSeek-R1` DeepSeek R1 — — — ✓ — — — |
| `DeepSeek-R1-Search` DeepSeek R1 Search — — — ✓ — — — |
| `DeepSeek-V3.2` DeepSeek V3.2 — — — — — — — |
| `DeepSeek-Search` DeepSeek Search — — — — — — — |

### `devin-cli`

_alias `dv` · format: `openai` · auth: `oauth` · devin://acp/stdio · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `swe-1-7-lightning` SWE-1.7 Lightning 202,752 — — — — — — |
| `swe-1-7` SWE-1.7 262,000 — — — — — — |
| `swe-1-6-fast` SWE-1.6 Fast — — — — — — — |
| `swe-1-6` SWE-1.6 — — — — — — — |
| `claude-5-fable-max` Claude Fable 5 Max 1,000,000 — — — — — — |
| `claude-5-fable-xhigh` Claude Fable 5 XHigh 1,000,000 — — — — — — |
| `claude-5-fable-high` Claude Fable 5 High 1,000,000 — — — — — — |
| `claude-5-fable-medium` Claude Fable 5 Medium 1,000,000 — — — — — — |
| `claude-5-fable-low` Claude Fable 5 Low 1,000,000 — — — — — — |
| `claude-opus-4-8-max` Claude Opus 4.8 Max 1,000,000 — — — — — — |
| `claude-opus-4-8-xhigh` Claude Opus 4.8 XHigh 1,000,000 — — — — — — |
| `claude-opus-4-8-high` Claude Opus 4.8 High 1,000,000 — — — — — — |
| `claude-opus-4-8-medium` Claude Opus 4.8 Medium 1,000,000 — — — — — — |
| `claude-opus-4-8-low` Claude Opus 4.8 Low 1,000,000 — — — — — — |
| `claude-opus-4-7-max` Claude Opus 4.7 Max 1,000,000 — — — — — — |
| `claude-opus-4-7-xhigh` Claude Opus 4.7 XHigh 1,000,000 — — — — — — |
| `claude-opus-4-7-high` Claude Opus 4.7 High 1,000,000 — — — — — — |
| `claude-opus-4-7-medium` Claude Opus 4.7 Medium 1,000,000 — — — — — — |
| `claude-opus-4-7-low` Claude Opus 4.7 Low 1,000,000 — — — — — — |
| `claude-opus-4-6-thinking-1m` Claude Opus 4.6 Thinking 1M 1,000,000 — — — — — — |
| `claude-opus-4-6-thinking` Claude Opus 4.6 Thinking 200,000 — — — — — — |
| `claude-opus-4-6-1m` Claude Opus 4.6 1M 1,000,000 — — — — — — |
| `claude-opus-4-6` Claude Opus 4.6 200,000 — — — — — — |
| `claude-sonnet-5-max` Claude Sonnet 5 Max 1,000,000 — — — — — — |
| `claude-sonnet-5-xhigh` Claude Sonnet 5 XHigh 1,000,000 — — — — — — |
| `claude-sonnet-5-high` Claude Sonnet 5 High 1,000,000 — — — — — — |
| `claude-sonnet-5-medium` Claude Sonnet 5 Medium 1,000,000 — — — — — — |
| `claude-sonnet-5-low` Claude Sonnet 5 Low 1,000,000 — — — — — — |
| `claude-sonnet-4-6-thinking-1m` Claude Sonnet 4.6 Thinking 1M 1,000,000 — — — — — — |
| `claude-sonnet-4-6-thinking` Claude Sonnet 4.6 Thinking 200,000 — — — — — — |
| `claude-sonnet-4-6-1m` Claude Sonnet 4.6 1M 1,000,000 — — — — — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 200,000 — — — — — — |
| `gpt-5-6-sol-max` GPT-5.6 Sol Max 1,000,000 — — — — — — |
| `gpt-5-6-sol-xhigh` GPT-5.6 Sol XHigh 1,000,000 — — — — — — |
| `gpt-5-6-sol-high` GPT-5.6 Sol High 1,000,000 — — — — — — |
| `gpt-5-6-sol-medium` GPT-5.6 Sol Medium 1,000,000 — — — — — — |
| `gpt-5-6-sol-low` GPT-5.6 Sol Low 1,000,000 — — — — — — |
| `gpt-5-6-terra-max` GPT-5.6 Terra Max 1,000,000 — — — — — — |
| `gpt-5-6-terra-xhigh` GPT-5.6 Terra XHigh 1,000,000 — — — — — — |
| `gpt-5-6-terra-high` GPT-5.6 Terra High 1,000,000 — — — — — — |
| `gpt-5-6-terra-medium` GPT-5.6 Terra Medium 1,000,000 — — — — — — |
| `gpt-5-6-terra-low` GPT-5.6 Terra Low 1,000,000 — — — — — — |
| `gpt-5-6-luna-max` GPT-5.6 Luna Max 1,000,000 — — — — — — |
| `gpt-5-6-luna-xhigh` GPT-5.6 Luna XHigh 1,000,000 — — — — — — |
| `gpt-5-6-luna-high` GPT-5.6 Luna High 1,000,000 — — — — — — |
| `gpt-5-6-luna-medium` GPT-5.6 Luna Medium 1,000,000 — — — — — — |
| `gpt-5-6-luna-low` GPT-5.6 Luna Low 1,000,000 — — — — — — |
| `gpt-5-5-xhigh` GPT-5.5 XHigh 272,000 — — — — — — |
| `gpt-5-5-high` GPT-5.5 High 272,000 — — — — — — |
| `gpt-5-5-medium` GPT-5.5 Medium 272,000 — — — — — — |
| `gpt-5-5-low` GPT-5.5 Low 272,000 — — — — — — |
| `gemini-3-1-pro-high` Gemini 3.1 Pro High 1,048,576 — — — — — — |
| `gemini-3-1-pro-low` Gemini 3.1 Pro Low 1,048,576 — — — — — — |
| `gemini-3-5-flash-high` Gemini 3.5 Flash High 1,048,576 — — — — — — |
| `gemini-3-5-flash-medium` Gemini 3.5 Flash Medium 1,048,576 — — — — — — |
| `gemini-3-5-flash-low` Gemini 3.5 Flash Low 1,048,576 — — — — — — |
| `gemini-3-5-flash-minimal` Gemini 3.5 Flash Minimal 1,048,576 — — — — — — |
| `grok-4-5-high` Grok 4.5 High 500,000 — — — — — — |
| `grok-4-5-medium` Grok 4.5 Medium 500,000 — — — — — — |
| `grok-4-5-low` Grok 4.5 Low 500,000 — — — — — — |
| `glm-5-2-max-1m` GLM-5.2 Max 1M 1,000,000 — — — — — — |
| `glm-5-2-max` GLM-5.2 Max — — — — — — — |
| `glm-5-2-1m` GLM-5.2 High 1M 1,000,000 — — — — — — |
| `glm-5-2` GLM-5.2 High — — — — — — — |
| `deepseek-v4` DeepSeek V4 Pro 1,048,576 — — — — — — |
| `nemotron-3-ultra-nvfp4` Nemotron 3 Ultra 262,144 — — — — — — |
| `kimi-k2-7` Kimi K2.7 262,144 — — — — — — |

### `dgrid`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.dgrid.ai/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `dgridai/free` DGrid Free Models Router — — — — — — — |

### `dify`

_format: `openai` · auth: `apikey` · https://api.dify.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `auto` Auto — — — — — — — |

### `digitalocean`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://inference.do-ai.run/v1/chat/completions_

_No static catalog — upstream model list is discovered live._

### `dit`

_alias `dai` · format: `openai` · auth: `apikey` · https://api.dit.ai/v1/chat/completions · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-5.4` GPT-5.4 (DIT.ai) 400,000 — ✓ ✓ ✓ — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 (DIT.ai) 200,000 — ✓ ✓ ✓ — — |

### `doubao`

_format: `openai` · auth: `apikey` · https://ark.cn-beijing.volces.com/api/v3/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `doubao-seed-2-0-pro-260215` Doubao Seed 2.0 Pro 262,144 — — — — — — |
| `doubao-seed-2-0-lite-260215` Doubao Seed 2.0 Lite 262,144 — — — — — — |
| `doubao-seed-2-0-mini-260215` Doubao Seed 2.0 Mini 262,144 — — — — — — |
| `doubao-seed-2-0-code-preview-260215` Doubao Seed 2.0 Code 262,144 — — — — — — |
| `doubao-seed-1-8-251228` Doubao Seed 1.8 262,144 — — — — — — |
| `doubao-seed-1-6-251015` Doubao Seed 1.6 262,144 — — — — — — |
| `doubao-seed-1-6-flash-250828` Doubao Seed 1.6 Flash 262,144 — — — — — — |
| `doubao-1-5-pro-32k-250115` Doubao 1.5 Pro 32K 32,768 — — — — — — |
| `doubao-pro-32k` Doubao Pro 32K — — — — — — — |

### `doubao-web`

_alias `db` · format: `openai` · auth: `apikey` · https://www.dola.com/chat/completion_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `dola-speed` Dola Speed — — — — — — — |
| `dola-pro` Dola Pro — — — — — — — |

### `duckduckgo-web`

_alias `ddgw` · format: `openai` · auth: `none` · https://duckduckgo.com/duckchat/v1/chat_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-5.4-mini` GPT-5.4 Mini — — — — — — — |
| `gpt-5.4-nano` GPT-5.4 Nano — — — — — — — |
| `claude-haiku-4-5` Claude Haiku 4.5 — — — — — — — |
| `mistral-small-2603` Mistral Small 4 — — — — — — — |
| `tinfoil/gpt-oss-120b` gpt-oss 120B — — — — — — — |
| `tinfoil/gemma4-31b` Gemma 4 31B — — — — — — — |

### `factory`

_format: `openai` · auth: `apikey` · https://api.factory.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `auto` Factory Auto (best model) — — — — — — — |

### `featherless-ai`

_alias `featherless` · format: `openai` · auth: `apikey` · https://api.featherless.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `featherless-ai/Qwerky-72B` featherless-ai/Qwerky-72B — — — — — — — |
| `featherless-ai/Qwerky-QwQ-32B` featherless-ai/Qwerky-QwQ-32B — — — — — — — |

### `felo-web`

_alias `felo` · format: `openai` · auth: `none` · https://felo.ai/api-proxy/main/search/threads_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `felo-chat` Felo Chat — — — — — — — |
| `felo-search` Felo Search — — — — — — — |
| `felo-scholar` Felo Scholar — — — — — — — |
| `felo-social` Felo Social — — — — — — — |
| `felo-document` Felo Document — — — — — — — |

### `fireworks`

_format: `openai` · auth: `apikey` · https://api.fireworks.ai/inference/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek-v4-flash` DeepSeek V4 Flash — — — ✓ — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro — — — ✓ — — — |
| `glm-5p1` GLM 5.1 — — — — — — — |
| `gpt-oss-120b` OpenAI gpt-oss-120b — — — — — — — |
| `gpt-oss-20b` OpenAI gpt-oss-20b — — — — — — — |
| `kimi-k2p5` Kimi K2.5 — — — — — — — |
| `kimi-k2p6` Kimi K2.6 — — — — — — — |
| `minimax-m2p5` MiniMax M2.5 — — — — — — — |
| `minimax-m2p7` MiniMax M2.7 — — — — — — — |
| `qwen3p6-plus` Qwen3.6 Plus — — — — — — — |

### `freeaiapikey`

_alias `faik` · format: `openai` · auth: `apikey` · https://freeaiapikey.com/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `openai/gpt-5` GPT-5 (via FreeAIAPIKey) 400,000 — — — — — — |
| `openai/gpt-4o` GPT-4o (via FreeAIAPIKey) — — — — — — — |
| `openai/gpt-5.2-codex` GPT-5.2 Codex (via FreeAIAPIKey) — — — — — — — |
| `anthropic/claude-opus-4.6` Claude Opus 4.6 (via FreeAIAPIKey) 1,000,000 — — — — — — |
| `anthropic/claude-sonnet-4.6` Claude Sonnet 4.6 (via FreeAIAPIKey) 1,000,000 — — — — — — |
| `Alibaba/qwen3.5` Qwen 3.5 (via FreeAIAPIKey) 128,000 — — — — — — |
| `Alibaba/qwen3-vl:235b` Qwen 3 VL 235B (via FreeAIAPIKey) 128,000 — — — — — — |

### `freemodel-dev`

_alias `fmd` · format: `openai` · auth: `apikey` · https://api.freemodel.dev/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-5.5` GPT-5.5 400,000 — — — — — — |
| `gpt-5.4` GPT-5.4 400,000 — — — — — — |
| `gpt-5.4-mini` GPT-5.4 Mini — — — — — — — |
| `gpt-5.3-codex` GPT-5.3 Codex — — — — — — — |

### `freetheai`

_alias `fta` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.freetheai.xyz/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-4o-mini` GPT-4o Mini — — — — — — — |
| `llama-3.3-70b-instruct` Llama 3.3 70B — — — — — — — |
| `deepseek-chat` DeepSeek Chat — — — — — — — |

### `friendliai`

_alias `friendli` · format: `openai` · auth: `apikey` · https://api.friendli.ai/serverless/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama-3.1-70b-instruct` meta-llama-3.1-70b-instruct — — — — — — — |
| `meta-llama-3.1-8b-instruct` meta-llama-3.1-8b-instruct — — — — — — — |

### `g4f-gemini`

_alias `g4fgem` · format: `openai` · auth: `optional` · **passthrough** — accepts any model id · https://g4f.space/api/gemini/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `models/gemini-2.5-flash` Gemini 2.5 Flash (g4f) — — — — — — — |
| `models/gemini-2.5-pro` Gemini 2.5 Pro (g4f) — — — — — — — |

### `g4f-groq`

_alias `g4fgroq` · format: `openai` · auth: `optional` · **passthrough** — accepts any model id · https://g4f.space/api/groq/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `llama-3.3-70b-versatile` Llama 3.3 70B (g4f/Groq) — — — — — — — |
| `llama-3.1-8b-instant` Llama 3.1 8B Instant (g4f/Groq) — — — — — — — |

### `g4f-nvidia`

_alias `g4fnv` · format: `openai` · auth: `optional` · **passthrough** — accepts any model id · https://g4f.space/api/nvidia/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `nvidia/nemotron-3-nano-30b-a3b` Nemotron 3 Nano 30B (g4f/NVIDIA) — — — — — — — |
| `z-ai/glm-5.2` GLM 5.2 (g4f/NVIDIA) — — — — — — — |
| `minimaxai/minimax-m2.7` MiniMax M2.7 (g4f/NVIDIA) — — — — — — — |

### `g4f-ollama`

_alias `g4foll` · format: `openai` · auth: `optional` · **passthrough** — accepts any model id · https://g4f.space/api/ollama/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gemma3:4b` Gemma 3 4B (g4f/Ollama) — — — — — — — |

### `g4f-pollinations`

_alias `g4fpol` · format: `openai` · auth: `optional` · **passthrough** — accepts any model id · https://g4f.space/api/pollinations/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `openai` OpenAI (g4f/Pollinations) — — — — — — — |
| `openai-fast` OpenAI Fast (g4f/Pollinations) — — — — — — — |

### `galadriel`

_format: `openai` · auth: `apikey` · https://api.galadriel.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `galadriel-latest` galadriel-latest — — — — — — — |

### `gemini`

_format: `gemini` · auth: `apikey` · https://generativelanguage.googleapis.com/v1beta/models · default context: 1,048,576_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gemini-3.1-pro-preview` Gemini 3.1 Pro Preview — — ✓ — ✓ — — |
| `gemini-3-flash-preview` Gemini 3 Flash Preview — — ✓ — ✓ — — |
| `gemini-3.1-flash-lite` Gemini 3.1 Flash Lite — — ✓ — ✓ — — |
| `gemini-3.5-flash` Gemini 3.5 Flash — — ✓ — ✓ — — |
| `gemini-3.1-flash-tts-preview` Gemini 3.1 Flash TTS — — — — — — — |
| `gemini-2.5-pro` Gemini 2.5 Pro — — ✓ — ✓ — — |
| `gemini-2.5-flash` Gemini 2.5 Flash — — ✓ — ✓ — — |
| `gemini-2.5-flash-lite` Gemini 2.5 Flash Lite — — ✓ — ✓ — — |

### `gemini-web`

_alias `gweb` · format: `openai` · auth: `apikey` · https://gemini.google.com/app_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gemini-3.1-pro` Gemini 3.1 Pro — — — — — — — |
| `gemini-3.5-flash` Gemini 3.5 Flash — — — — — — — |
| `gemini-3.1-flash-lite` Gemini 3.1 Flash-Lite — — — — — — — |

### `ghe-copilot`

_format: `openai` · auth: `oauth` · https://api.githubcopilot.com/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-fable-5` Claude Fable 5 1,000,000 64,000 — — — — — |
| `claude-opus-5` Claude Opus 5 1,000,000 64,000 — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-4.8-fast` Claude Opus 4.8 (fast mode) 1,000,000 64,000 — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-4.8` Claude Opus 4.8 1,000,000 64,000 — — — — unsupported: temperature, top_p, top_k |
| `claude-opus-4.7` Claude Opus 4.7 1,000,000 64,000 — — — — — |
| `claude-sonnet-4.6` Claude Sonnet 4.6 1,000,000 64,000 — — — — — |
| `claude-opus-4.5` Claude Opus 4.5 200,000 32,000 — — — — — |
| `claude-sonnet-5` Claude Sonnet 5 1,000,000 64,000 — — — — — |
| `claude-sonnet-4.5` Claude Sonnet 4.5 200,000 32,000 — — — — — |
| `claude-haiku-4.5` Claude Haiku 4.5 200,000 32,000 — — — — — |
| `gemini-3.1-pro-preview` Gemini 3.1 Pro 1,000,000 64,000 — — — — — |
| `gemini-3.5-flash` Gemini 3.5 Flash 1,000,000 64,000 — — — — — |
| `gpt-5.6-sol` GPT-5.6 Sol — 128,000 — — — openai-responses — |
| `gpt-5.6-terra` GPT-5.6 Terra — 128,000 — — — openai-responses — |
| `gpt-5.6-luna` GPT-5.6 Luna — 128,000 — — — openai-responses — |
| `gpt-5.5` GPT-5.5 1,050,000 128,000 ✓ ✓ ✓ openai-responses — |
| `gpt-5.4` GPT-5.4 1,050,000 128,000 — — — openai-responses — |
| `gpt-5.4-mini` GPT-5.4 mini 400,000 128,000 — — — openai-responses — |
| `gpt-5.3-codex` GPT-5.3-Codex 400,000 128,000 — — — openai-responses — |
| `gpt-5-mini` GPT-5 mini 264,000 64,000 — — — openai-responses — |
| `gpt-4o-2024-11-20` GPT-4o 128,000 16,384 — — — — — |
| `gpt-4o-mini` GPT-4o mini 128,000 4,096 — — — — — |
| `gpt-4-0125-preview` GPT 4 Turbo 128,000 4,096 — — — — — |
| `kimi-k2.7-code` Kimi K2.7 Code 256,000 32,000 — — — — — |
| `mai-code-1-flash` MAI-Code-1-Flash 256,000 128,000 — — — openai-responses — |
| `oswe-vscode-prime` Raptor mini 264,000 64,000 — — — openai-responses — |

### `gigachat`

_format: `openai` · auth: `apikey` · https://gigachat.devices.sberbank.ru/api/v1_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `GigaChat-2-Max` GigaChat-2-Max — — — — — — — |
| `GigaChat-2-Pro` GigaChat-2-Pro — — — — — — — |
| `GigaChat-2-Lite` GigaChat-2-Lite — — — — — — — |

### `github`

_alias `gh` · format: `openai` · auth: `oauth` · https://api.githubcopilot.com/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-fable-5` Claude Fable 5 1,000,000 64,000 — — — claude — |
| `claude-opus-5` Claude Opus 5 1,000,000 64,000 — — — claude unsupported: temperature, top_p, top_k |
| `claude-opus-4.8-fast` Claude Opus 4.8 (fast mode) 1,000,000 64,000 — — — claude unsupported: temperature, top_p, top_k |
| `claude-opus-4.8` Claude Opus 4.8 1,000,000 64,000 — — — claude unsupported: temperature, top_p, top_k |
| `claude-opus-4.7` Claude Opus 4.7 1,000,000 64,000 — — — claude — |
| `claude-sonnet-4.6` Claude Sonnet 4.6 1,000,000 64,000 — — — claude — |
| `claude-opus-4.5` Claude Opus 4.5 200,000 32,000 — — — claude — |
| `claude-sonnet-5` Claude Sonnet 5 1,000,000 64,000 — — — claude — |
| `claude-sonnet-4.5` Claude Sonnet 4.5 200,000 32,000 — — — claude — |
| `claude-haiku-4.5` Claude Haiku 4.5 200,000 32,000 — — — claude — |
| `gemini-3.1-pro-preview` Gemini 3.1 Pro 1,000,000 64,000 — — — — — |
| `gemini-3.5-flash` Gemini 3.5 Flash 1,000,000 64,000 — — — — — |
| `gpt-5.6-sol` GPT-5.6 Sol — 128,000 — — — — — |
| `gpt-5.6-terra` GPT-5.6 Terra — 128,000 — — — — — |
| `gpt-5.6-luna` GPT-5.6 Luna — 128,000 — — — — — |
| `gpt-5.5` GPT-5.5 1,050,000 128,000 ✓ ✓ ✓ openai-responses — |
| `gpt-5.4` GPT-5.4 1,050,000 128,000 — — — openai-responses — |
| `gpt-5.4-mini` GPT-5.4 mini 400,000 128,000 — — — openai-responses — |
| `gpt-5.3-codex` GPT-5.3-Codex 400,000 128,000 — — — openai-responses — |
| `gpt-5-mini` GPT-5 mini 264,000 64,000 — — — openai-responses — |
| `gpt-4o-2024-11-20` GPT-4o 128,000 16,384 — — — — — |
| `gpt-4o-mini` GPT-4o mini 128,000 4,096 — — — — — |
| `gpt-4-0125-preview` GPT 4 Turbo 128,000 4,096 — — — — — |
| `kimi-k2.7-code` Kimi K2.7 Code 256,000 32,000 — — — — — |
| `mai-code-1-flash` MAI-Code-1-Flash 256,000 128,000 — — — openai-responses — |
| `oswe-vscode-prime` Raptor mini 264,000 64,000 — — — openai-responses — |

### `github-models`

_alias `ghm` · format: `openai` · auth: `apikey` · https://models.github.ai/inference/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `cohere/cohere-command-a` Cohere Command A 131,072 4,096 — — — — max input: 131,072 |
| `deepseek/deepseek-r1-0528` DeepSeek-R1-0528 128,000 4,096 ✓ ✓ — — max input: 128,000 |
| `deepseek/deepseek-v3-0324` DeepSeek-V3-0324 128,000 4,096 ✓ — — — max input: 128,000 |
| `meta/llama-4-maverick-17b-128e-instruct-fp8` Llama 4 Maverick 17B 128E Instruct FP8 1,000,000 4,096 ✓ — ✓ — max input: 1,000,000 |
| `meta/llama-3.3-70b-instruct` Llama-3.3-70B-Instruct 128,000 4,096 — — — — max input: 128,000 |
| `meta/llama-4-scout-17b-16e-instruct` Llama 4 Scout 17B 16E Instruct 10,000,000 4,096 ✓ — ✓ — max input: 10,000,000 |
| `microsoft/phi-4-multimodal-instruct` Phi-4-multimodal-instruct 128,000 4,096 — — ✓ — max input: 128,000 |
| `microsoft/phi-4-reasoning` Phi-4-reasoning 32,768 4,096 — ✓ — — max input: 32,768 |
| `mistral-ai/codestral-2501` Codestral 25.01 256,000 4,096 — — — — max input: 256,000 |
| `mistral-ai/mistral-medium-2505` Mistral Medium 3 (25.05) 128,000 4,096 ✓ — ✓ — max input: 128,000 |
| `openai/gpt-4.1` OpenAI GPT-4.1 1,048,576 32,768 ✓ — ✓ — max input: 1,048,576 |
| `openai/gpt-4.1-mini` OpenAI GPT-4.1-mini 1,048,576 32,768 ✓ — ✓ — max input: 1,048,576 |
| `openai/gpt-4o` OpenAI GPT-4o 131,072 16,384 ✓ — ✓ — max input: 131,072 |
| `openai/gpt-4o-mini` OpenAI GPT-4o mini 131,072 4,096 ✓ — ✓ — max input: 131,072 |
| `openai/gpt-5` OpenAI gpt-5 200,000 100,000 ✓ ✓ ✓ — max input: 200,000 |
| `openai/gpt-5-chat` OpenAI gpt-5-chat (preview) 200,000 100,000 ✓ ✓ ✓ — max input: 200,000 |
| `openai/gpt-5-mini` OpenAI gpt-5-mini 200,000 100,000 ✓ ✓ ✓ — max input: 200,000 |
| `openai/o3` OpenAI o3 200,000 100,000 ✓ ✓ ✓ — max input: 200,000 |
| `openai/o4-mini` OpenAI o4-mini 200,000 100,000 ✓ ✓ ✓ — max input: 200,000 |

### `gitlab-duo`

_alias `gld` · format: `openai` · auth: `oauth` · https://gitlab.com/api/v4/code_suggestions/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-sonnet-4-6` Claude Sonnet 4.6 (GitLab Duo) — — — — — — — |
| `claude-haiku-4-5` Claude Haiku 4.5 (GitLab Duo) — — — — — — — |

### `gitlawb`

_alias `glb` · format: `openai` · auth: `apikey` · https://opengateway.gitlawb.com/v1/xiaomi-mimo_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `mimo-v2.5-pro` MiMo-V2.5-Pro 1,048,576 131,072 — — — — — |
| `mimo-v2.5` MiMo-V2.5 1,048,576 131,072 — — — — — |
| `mimo-v2-pro` MiMo-V2-Pro 262,144 131,072 — — — — — |
| `mimo-v2-omni` MiMo-V2-Omni 262,144 131,072 — — — — — |
| `mimo-v2-flash` MiMo-V2-Flash 262,144 65,536 — — — — — |

### `gitlawb-gmi`

_alias `glb-gmi` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://opengateway.gitlawb.com/v1/gmi-cloud_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `XiaomiMiMo/MiMo-V2.5-Pro` MiMo-V2.5-Pro (GMI) 1,050,000 131,072 — — — — — |
| `XiaomiMiMo/MiMo-V2.5` MiMo-V2.5 (GMI) 1,050,000 131,072 — — — — — |
| `openai/gpt-5.5` GPT-5.5 1,050,000 131,072 — — — — — |
| `openai/gpt-5.4-pro` GPT-5.4 Pro 409,600 131,072 — — — — — |
| `openai/gpt-5.4` GPT-5.4 409,600 131,072 — — — — — |
| `openai/gpt-5.4-mini` GPT-5.4 Mini 409,600 131,072 — — — — — |
| `openai/gpt-5.4-nano` GPT-5.4 Nano 409,600 131,072 — — — — — |
| `openai/gpt-5.3-codex` GPT-5.3 Codex 409,600 131,072 — — — — — |
| `openai/gpt-5.2-codex` GPT-5.2 Codex 409,600 131,072 — — — — — |
| `openai/gpt-5.2` GPT-5.2 409,600 131,072 — — — — — |
| `openai/gpt-5.1` GPT-5.1 409,600 131,072 — — — — — |
| `openai/gpt-5` GPT-5 409,600 131,072 — — — — — |
| `openai/gpt-4o` GPT-4o 131,072 16,384 — — — — — |
| `openai/gpt-4o-mini` GPT-4o Mini 131,072 16,384 — — — — — |
| `anthropic/claude-opus-4.7` Claude Opus 4.7 409,600 131,072 — — — claude — |
| `anthropic/claude-opus-4.6` Claude Opus 4.6 409,600 131,072 — — — claude — |
| `anthropic/claude-opus-4.5` Claude Opus 4.5 409,600 131,072 — — — claude — |
| `anthropic/claude-opus-4.1` Claude Opus 4.1 409,600 131,072 — — — claude — |
| `anthropic/claude-sonnet-4.6` Claude Sonnet 4.6 409,600 131,072 — — — claude — |
| `anthropic/claude-sonnet-4.5` Claude Sonnet 4.5 409,600 131,072 — — — claude — |
| `anthropic/claude-sonnet-4` Claude Sonnet 4 409,600 131,072 — — — claude — |
| `anthropic/claude-haiku-4.5` Claude Haiku 4.5 409,600 131,072 — — — claude — |
| `deepseek-ai/DeepSeek-V4-Pro` DeepSeek V4 Pro 1,048,576 131,072 — ✓ — — — |
| `deepseek-ai/DeepSeek-V4-Flash` DeepSeek V4 Flash 1,048,575 131,072 — ✓ — — — |
| `deepseek-ai/DeepSeek-R1-0528` DeepSeek R1 163,840 131,072 — ✓ — — — |
| `deepseek-ai/DeepSeek-V3.2` DeepSeek V3.2 163,840 131,072 — — — — — |
| `google/gemini-3.1-pro-preview` Gemini 3.1 Pro 1,048,576 131,072 — — — — — |
| `google/gemini-3.1-flash-lite-preview` Gemini 3.1 Flash Lite 1,048,576 131,072 — — — — — |
| `google/gemini-3-flash-preview` Gemini 3 Flash 1,048,576 131,072 — — — — — |
| `zai-org/GLM-5.1-FP8` GLM-5.1 202,752 131,072 — — — — — |
| `zai-org/GLM-5-FP8` GLM-5 202,752 131,072 — — — — — |
| `moonshotai/Kimi-K2.6` Kimi K2.6 65,536 131,072 — — — — — |
| `moonshotai/Kimi-K2.5` Kimi K2.5 262,144 131,072 — — — — — |
| `MiniMaxAI/MiniMax-M2.7` MiniMax M2.7 196,608 131,072 — — — — — |
| `MiniMaxAI/MiniMax-M2.5` MiniMax M2.5 196,608 131,072 — — — — — |
| `Qwen/Qwen3.6-Max-Preview` Qwen3.6 Max 262,144 131,072 — — — — — |
| `Qwen/Qwen3.6-Plus` Qwen3.6 Plus 262,144 131,072 — — — — — |
| `Qwen/Qwen3.5-397B-A17B` Qwen3.5 397B 262,144 131,072 — — — — — |
| `Qwen/Qwen3-Coder-480B-A35B-Instruct-FP8` Qwen3 Coder 480B 262,128 131,072 — — — — — |
| `nvidia/NVIDIA-Nemotron-3-Nano-Omni` Nemotron 3 Nano 262,144 131,072 — — — — — |

### `glm`

_format: `openai` · auth: `apikey` · https://api.z.ai/api/coding/paas/v4/chat/completions · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `glm-5.2` GLM 5.2 1,000,000 131,072 ✓ ✓ — — — |
| `glm-5.2-high` GLM 5.2 High 1,000,000 131,072 ✓ ✓ — — — |
| `glm-5.2-max` GLM 5.2 Max 1,000,000 131,072 ✓ ✓ — — — |
| `glm-5.1` GLM 5.1 204,800 131,072 ✓ ✓ — — — |
| `glm-5` GLM 5 200,000 131,072 ✓ ✓ — — — |
| `glm-5-turbo` GLM 5 Turbo 200,000 131,072 ✓ ✓ — — — |
| `glm-4.7-flash` GLM 4.7 Flash 200,000 131,072 ✓ ✓ — — — |
| `glm-4.7` GLM 4.7 200,000 131,072 ✓ ✓ — — — |
| `glm-4.6v` GLM 4.6V (Vision) 128,000 32,768 ✓ ✓ ✓ — — |
| `glm-4.6` GLM 4.6 200,000 32,768 ✓ ✓ — — — |
| `glm-4.5v` GLM 4.5V (Vision) 16,000 32,768 ✓ ✓ ✓ — — |
| `glm-4.5` GLM 4.5 128,000 32,768 ✓ ✓ — — — |
| `glm-4.5-air` GLM 4.5 Air 128,000 32,768 ✓ ✓ — — — |

### `glm-cn`

_alias `glmcn` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://open.bigmodel.cn/api/coding/paas/v4/chat/completions · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `glm-5.2` GLM 5.2 1,000,000 131,072 ✓ ✓ — — — |
| `glm-5.2-high` GLM 5.2 High 1,000,000 131,072 ✓ ✓ — — — |
| `glm-5.2-max` GLM 5.2 Max 1,000,000 131,072 ✓ ✓ — — — |
| `glm-5.1` GLM 5.1 204,800 131,072 ✓ ✓ — — — |
| `glm-5` GLM 5 200,000 131,072 ✓ ✓ — — — |
| `glm-5-turbo` GLM 5 Turbo 200,000 131,072 ✓ ✓ — — — |
| `glm-4.7-flash` GLM 4.7 Flash 200,000 131,072 ✓ ✓ — — — |
| `glm-4.7` GLM 4.7 200,000 131,072 ✓ ✓ — — — |
| `glm-4.6v` GLM 4.6V (Vision) 128,000 32,768 ✓ ✓ ✓ — — |
| `glm-4.6` GLM 4.6 200,000 32,768 ✓ ✓ — — — |
| `glm-4.5v` GLM 4.5V (Vision) 16,000 32,768 ✓ ✓ ✓ — — |
| `glm-4.5` GLM 4.5 128,000 32,768 ✓ ✓ — — — |
| `glm-4.5-air` GLM 4.5 Air 128,000 32,768 ✓ ✓ — — — |

### `glmt`

_format: `openai` · auth: `apikey` · https://api.z.ai/api/coding/paas/v4/chat/completions · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `glm-5.2` GLM 5.2 1,000,000 131,072 ✓ ✓ — — — |
| `glm-5.2-high` GLM 5.2 High 1,000,000 131,072 ✓ ✓ — — — |
| `glm-5.2-max` GLM 5.2 Max 1,000,000 131,072 ✓ ✓ — — — |
| `glm-5.1` GLM 5.1 204,800 131,072 ✓ ✓ — — — |
| `glm-5` GLM 5 200,000 131,072 ✓ ✓ — — — |
| `glm-5-turbo` GLM 5 Turbo 200,000 131,072 ✓ ✓ — — — |
| `glm-4.7-flash` GLM 4.7 Flash 200,000 131,072 ✓ ✓ — — — |
| `glm-4.7` GLM 4.7 200,000 131,072 ✓ ✓ — — — |
| `glm-4.6v` GLM 4.6V (Vision) 128,000 32,768 ✓ ✓ ✓ — — |
| `glm-4.6` GLM 4.6 200,000 32,768 ✓ ✓ — — — |
| `glm-4.5v` GLM 4.5V (Vision) 16,000 32,768 ✓ ✓ ✓ — — |
| `glm-4.5` GLM 4.5 128,000 32,768 ✓ ✓ — — — |
| `glm-4.5-air` GLM 4.5 Air 128,000 32,768 ✓ ✓ — — — |

### `grok-cli`

_alias `gc` · format: `openai` · auth: `oauth` · **passthrough** — accepts any model id · https://cli-chat-proxy.grok.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `grok-4.5` Grok 4.5 500,000 — ✓ ✓ — openai-responses unsupported: presencePenalty, frequencyPenalty, logprobs, topLogprobs |
| `grok-composer-2.5-fast` Composer 2.5 200,000 — ✓ — — openai-responses unsupported: presencePenalty, frequencyPenalty, logprobs, topLogprobs |

### `grok-web`

_alias `gw` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://grok.com/rest/app-chat/conversations/new_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `fast` Grok 4.20 — — ✓ — — — — |
| `expert` Grok 4.20 Thinking — — ✓ — — — — |
| `heavy` Grok 4.20 Multi Agent — — ✓ — — — — |
| `grok-420-computer-use-sa` Grok 4.3 (Beta) — — ✓ — — — — |

### `groq`

_format: `openai` · auth: `apikey` · https://api.groq.com/openai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama/llama-4-scout-17b-16e-instruct` Llama 4 Scout — — — — — — — |
| `llama-3.3-70b-versatile` Llama 3.3 70B — — — — — — — |
| `openai/gpt-oss-120b` GPT-OSS 120B — — — — — — — |
| `openai/gpt-oss-20b` GPT-OSS 20B — — — — — — — |
| `qwen/qwen3-32b` Qwen3 32B — — — — — — — |
| `qwen/qwen3.6-27b` Qwen3.6 27B — — — — — — — |
| `openai/gpt-oss-safeguard-20b` GPT-OSS Safeguard 20B — — — — — — — |

### `hackclub`

_alias `hc` · format: `openai` · auth: `optional` · **passthrough** — accepts any model id · https://ai.hackclub.com/proxy/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama/llama-3.3-70b-instruct` Llama 3.3 70B — — — — — — — |
| `mistralai/mistral-7b-instruct` Mistral 7B — — — — — — — |
| `deepseek-ai/deepseek-coder-33b` DeepSeek Coder 33B — — — — — — — |

### `hailuo-web`

_format: `openai` · auth: `apikey` · https://www.hailuo.ai_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `hailuo` Hailuo (MiniMax) — — — — — — — |

### `haiper`

_alias `hp` · format: `openai` · auth: `apikey` · https://api.haiper.ai/v1_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gen2` Gen 2 Video — — — — — — — |
| `gen2-image` Gen 2 Image — — — — — — — |

### `hcnsec`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.hcnsec.cn/v1/chat/completions_

_No static catalog — upstream model list is discovered live._

### `heroku`

_format: `openai` · auth: `apikey` · https://us.inference.heroku.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-opus-4-7` claude-opus-4-7 — — — — — — — |
| `claude-4-6-sonnet` claude-4-6-sonnet — — — — — — — |
| `claude-4-5-haiku` claude-4-5-haiku — — — — — — — |
| `glm-4-7` glm-4-7 — — — — — — — |
| `kimi-k2-5` kimi-k2-5 — — — — — — — |
| `minimax-m2-1` minimax-m2-1 — — — — — — — |
| `deepseek-v3-2` deepseek-v3-2 — — — — — — — |
| `qwen3-coder-480b` qwen3-coder-480b — — — — — — — |
| `qwen3-235b` qwen3-235b — — — — — — — |
| `gpt-oss-120b` gpt-oss-120b — — — — — — — |
| `nova-pro` nova-pro — — — — — — — |
| `nova-2-lite` nova-2-lite — — — — — — — |

### `huggingchat`

_format: `openai` · auth: `apikey` · https://huggingface.co/chat/conversation_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `baidu/ERNIE-4.5-VL-424B-A47B-Base-PT` ERNIE 4.5 VL 424B A47B Base PT — — — — ✓ — — |
| `CohereLabs/c4ai-command-r7b-12-2024` Command R7B 12-2024 — — ✓ — — — — |
| `CohereLabs/command-a-reasoning-08-2025` Command A Reasoning 08-2025 — — ✓ — — — — |
| `CohereLabs/command-a-vision-07-2025` Command A Vision 07-2025 — — — — ✓ — — |
| `deepseek-ai/DeepSeek-V4-Pro` DeepSeek V4 Pro — — ✓ ✓ — — — |
| `deepseek-ai/DeepSeek-V4-Flash` DeepSeek V4 Flash — — ✓ — — — — |
| `google/gemma-4-31B-it` Gemma 4 31B — — ✓ — ✓ — — |
| `google/gemma-4-26B-A4B-it` Gemma 4 26B A4B — — ✓ — ✓ — — |
| `inclusionAI/Ling-2.6-1T` Ling 2.6 1T — — ✓ — — — — |
| `meta-llama/Llama-4-Scout-17B-16E-Instruct` Llama 4 Scout 17B 16E Instruct — — ✓ — ✓ — — |
| `meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8` Llama 4 Maverick 17B 128E Instruct FP8 — — — — ✓ — — |
| `MiniMaxAI/MiniMax-M3` MiniMax M3 — — ✓ ✓ ✓ — — |
| `moonshotai/Kimi-K2.7-Code` Kimi K2.7 Code — — ✓ ✓ ✓ — — |
| `moonshotai/Kimi-K2.6` Kimi K2.6 — — ✓ — ✓ — — |
| `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4` NVIDIA Nemotron 3 Ultra 550B A55B NVFP4 — — ✓ ✓ — — — |
| `openai/gpt-oss-120b` GPT-OSS 120B — — ✓ ✓ — — — |
| `openai/gpt-oss-20b` GPT-OSS 20B — — ✓ ✓ — — — |
| `Qwen/Qwen3.5-122B-A10B` Qwen3.5 122B A10B — — ✓ — ✓ — — |
| `Qwen/Qwen3.5-397B-A17B` Qwen3.5 397B A17B — — ✓ — ✓ — — |
| `Qwen/Qwen3.6-27B` Qwen3.6 27B — — ✓ — ✓ — — |
| `Qwen/Qwen3.6-35B-A3B` Qwen3.6 35B A3B — — ✓ — ✓ — — |
| `stepfun-ai/Step-3.7-Flash` Step 3.7 Flash — — ✓ — ✓ — — |
| `XiaomiMiMo/MiMo-V2.5-Pro` MiMo V2.5 Pro — — ✓ — — — — |
| `zai-org/GLM-5.2` GLM 5.2 — — ✓ ✓ — — — |

### `huggingface`

_alias `hf` · format: `openai` · auth: `apikey` · https://router.huggingface.co/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama/llama-3.1-8b-instruct` Llama 3.1 8B — — — — — — — |
| `meta-llama/llama-3.2-11b-instruct` Llama 3.2 11B — — — — — — — |
| `mistralai/mistral-7b-instruct` Mistral 7B — — — — — — — |
| `google/gemma-2-9b-it` Gemma 2 9B — — — — — — — |
| `Qwen/Qwen2.5-7B-Instruct` Qwen 2.5 7B — — — — — — — |
| `deepseek-ai/DeepSeek-V3` DeepSeek V3 — — — — — — — |

### `hyperagent`

_alias `ha` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://hyperagent.com/api/threads · default context: 1,000,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `fable-latest` Fable 5 1,000,000 — — — — — — |
| `claude-fable-5` Claude Fable 5 1,000,000 — — — — — — |
| `opus-latest` Claude Opus Latest 1,000,000 — — — — — — |
| `claude-opus-4-8` Claude Opus 4.8 1,000,000 — — — — — — |
| `sonnet-latest` Claude Sonnet Latest 1,000,000 — — — — — — |
| `claude-sonnet-5` Claude Sonnet 5 1,000,000 — — — — — — |

### `hyperbolic`

_alias `hyp` · format: `openai` · auth: `apikey` · https://api.hyperbolic.xyz/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `Qwen/QwQ-32B` QwQ 32B — — — — — — — |
| `deepseek-ai/DeepSeek-R1` DeepSeek R1 — — — — — — — |
| `deepseek-ai/DeepSeek-V3` DeepSeek V3 — — — — — — — |
| `meta-llama/Llama-3.3-70B-Instruct` Llama 3.3 70B — — — — — — — |
| `meta-llama/Llama-3.2-3B-Instruct` Llama 3.2 3B — — — — — — — |
| `Qwen/Qwen2.5-72B-Instruct` Qwen 2.5 72B — — — — — — — |
| `Qwen/Qwen2.5-Coder-32B-Instruct` Qwen 2.5 Coder 32B — — — — — — — |
| `NousResearch/Hermes-3-Llama-3.1-70B` Hermes 3 70B — — — — — — — |

### `ideogram`

_alias `ideo` · format: `openai` · auth: `apikey` · https://api.ideogram.ai_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `V_3` Ideogram V3 — — — — — — — |
| `V_2A` Ideogram V2A — — — — — — — |

### `iflytek`

_format: `openai` · auth: `apikey` · https://spark-api-open.xf-yun.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `4.0Ultra` Spark 4.0 Ultra 32,768 — — — — — — |
| `generalv3.5` Spark Max (V3.5) — — — — — — — |
| `max-32k` Spark Max 32K 32,768 — — — — — — |
| `generalv3` Spark Pro 8,192 — — — — — — |
| `pro-128k` Spark Pro 128K 131,072 — — — — — — |
| `lite` Spark Lite 4,096 — — — — — — |

### `inception`

_format: `openai` · auth: `apikey` · https://api.inceptionlabs.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `mercury-2` Mercury 2 128,000 50,000 — — — — — |

### `inference-net`

_alias `inet` · format: `openai` · auth: `apikey` · https://api.inference.net/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama/Llama-3.3-70B-Instruct` meta-llama/Llama-3.3-70B-Instruct — — — — — — — |
| `deepseek-ai/DeepSeek-R1` deepseek-ai/DeepSeek-R1 — — — — — — — |
| `Qwen/Qwen2.5-72B-Instruct` Qwen/Qwen2.5-72B-Instruct — — — — — — — |

### `inner-ai`

_alias `in-ai` · format: `openai` · auth: `apikey` · https://chatapi.innerai.com/chat_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-4o` GPT-4o (via Inner.ai) — — — — — — — |
| `gpt-4.1` GPT-4.1 (via Inner.ai) — — — — — — — |
| `gpt-4.1-mini` GPT-4.1 Mini (via Inner.ai) — — — — — — — |
| `o3` o3 (via Inner.ai) — — — ✓ — — — |
| `o4-mini` o4-mini (via Inner.ai) — — — ✓ — — — |
| `claude-opus-4-5` Claude Opus 4.5 (via Inner.ai) — — — — — — — |
| `claude-sonnet-4-5` Claude Sonnet 4.5 (via Inner.ai) — — — — — — — |
| `claude-3-7-sonnet-20250219` Claude 3.7 Sonnet (via Inner.ai) — — — — — — — |
| `claude-3-5-sonnet-20241022` Claude 3.5 Sonnet (via Inner.ai) — — — — — — — |
| `gemini-2.5-pro` Gemini 2.5 Pro (via Inner.ai) — — — — — — — |
| `gemini-2.5-flash` Gemini 2.5 Flash (via Inner.ai) — — — — — — — |
| `gemini-2.0-flash` Gemini 2.0 Flash (via Inner.ai) — — — — — — — |
| `deepseek-r1` DeepSeek R1 (via Inner.ai) — — — ✓ — — — |
| `deepseek-v3` DeepSeek V3 (via Inner.ai) — — — — — — — |
| `grok-3` Grok 3 (via Inner.ai) — — — — — — — |
| `grok-3-mini` Grok 3 Mini (via Inner.ai) — — — ✓ — — — |
| `llama-4-maverick` Llama 4 Maverick (via Inner.ai) — — — — — — — |
| `llama-3.3-70b-instruct` Llama 3.3 70B (via Inner.ai) — — — — — — — |
| `mistral-large-2411` Mistral Large (via Inner.ai) — — — — — — — |

### `internlm`

_format: `openai` · auth: `apikey` · https://chat.intern-ai.org.cn/api/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `intern-s1-pro` Intern-S1 Pro — — — — — — — |
| `intern-s1` Intern-S1 — — — — — — — |
| `intern-s1-mini` Intern-S1 Mini — — — — — — — |
| `internvl3.5-latest` InternVL3.5 Latest — — — — — — — |
| `intern-latest` Intern Latest — — — — — — — |

### `kenari`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://kenari.id/v1/chat/completions_

_No static catalog — upstream model list is discovered live._

### `kie`

_format: `openai` · auth: `apikey` · https://api.kie.ai/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-opus-4-8` Claude 4.8 Opus — — — — — — — |
| `claude-opus-4-7` Claude 4.7 Opus — — — — — — — |
| `claude-sonnet-4-6` Claude 4.6 Sonnet — — — — — — — |
| `claude-haiku-4-5` Claude 4.5 Haiku — — — — — — — |
| `gpt-5-5` GPT 5.5 — — — — — — — |
| `gpt-5-4` GPT 5.4 — — — — — — — |
| `gpt-5-2` GPT 5.2 — — — — — — — |
| `gemini-3-1-pro` Gemini 3.1 Pro — — — — — — — |
| `gemini-2-5-pro` Gemini 2.5 Pro — — — — — — — |
| `gemini-3-flash` Gemini 3 Flash — — — — — — — |
| `gemini-3-5-flash` Gemini 3.5 Flash — — — — — — — |

### `kilo-gateway`

_alias `kg` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.kilo.ai/api/gateway/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `kilo-auto/frontier` Kilo Auto Frontier — — — — — — — |
| `kilo-auto/balanced` Kilo Auto Balanced — — — — — — — |
| `kilo-auto/free` Kilo Auto Free — — — — — — — |
| `nvidia/nemotron-3-super-120b-a12b:free` Nemotron 3 Super 120B (Free) — — — — — — — |
| `minimax/minimax-m2.5:free` MiniMax M2.5 (Free) — — — — — — — |
| `arcee-ai/trinity-large-preview:free` Trinity Large Preview (Free) — — — — — — — |

### `kilocode`

_alias `kc` · format: `openai` · auth: `oauth` · **passthrough** — accepts any model id · https://api.kilo.ai/api/openrouter/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `openrouter/free` Free Models Router — — — — — — — |
| `qwen/qwen3.6-plus` Qwen3.6 Plus — — — — — — — |
| `qwen/qwen3.5-397b-a17b` Qwen3.5 397B A17B — — — — — — — |
| `openai/gpt-5.5` GPT-5.5 — — — — — — — |
| `openai/gpt-5.4-mini` GPT-5.4 Mini — — — — — — — |
| `anthropic/claude-opus-4.7` Claude Opus 4.7 — — — — — — — |
| `anthropic/claude-sonnet-4.6` Claude Sonnet 4.6 — — — — — — — |
| `anthropic/claude-haiku-4.5` Claude Haiku 4.5 — — — — — — — |
| `google/gemini-3.1-pro-preview` Gemini 3.1 Pro — — — — — — — |
| `google/gemini-3-flash-preview` Gemini 3 Flash — — — — — — — |
| `google/gemini-3.1-flash-lite` Gemini 3.1 Flash Lite — — — — — — — |
| `deepseek/deepseek-v4-pro` DeepSeek V4 Pro — — — ✓ — — — |
| `deepseek/deepseek-v4-flash` DeepSeek V4 Flash — — — ✓ — — — |
| `moonshotai/kimi-k2.6` Kimi K2.6 — — — — — — — |

### `kimi`

_format: `openai` · auth: `apikey` · https://api.moonshot.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `kimi-k3` Kimi K3 1,048,576 1,048,576 ✓ ✓ ✓ — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n · interleaved: reasoning_content |
| `kimi-k2.7-code` Kimi K2.7 Code 262,144 262,144 ✓ ✓ ✓ — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n · interleaved: reasoning_content |
| `kimi-k2.7-code-highspeed` Kimi K2.7 Code (High Speed) 262,144 262,144 ✓ ✓ ✓ — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n · interleaved: reasoning_content |
| `kimi-k2.6` Kimi K2.6 262,144 262,144 ✓ ✓ ✓ — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n · interleaved: reasoning_content |

### `kimi-coding`

_alias `kmc` · format: `claude` · auth: `oauth` · https://api.kimi.com/coding/v1/messages?beta=true · default context: 262,144_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `k3` Kimi K3 1,048,576 — — ✓ — — — |
| `kimi-for-coding` Kimi K2.7 Code 262,144 — — ✓ — — — |
| `kimi-for-coding-highspeed` Kimi K2.7 Code (High Speed) 262,144 — — ✓ — — — |

### `kimi-coding-apikey`

_alias `kmca` · format: `claude` · auth: `apikey` · https://api.kimi.com/coding/v1/messages?beta=true · default context: 262,144_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `k3` Kimi K3 1,048,576 — — ✓ — — — |
| `kimi-for-coding` Kimi K2.7 Code 262,144 — — ✓ — — — |
| `kimi-for-coding-highspeed` Kimi K2.7 Code (High Speed) 262,144 — — ✓ — — — |

### `kimi-web`

_format: `openai` · auth: `apikey` · https://www.kimi.com_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `k3` K3 — — — ✓ — — — |
| `k2d6` K2.6 — — — ✓ — — — |

### `kiro`

_alias `kr` · format: `kiro` · auth: `oauth` · https://codewhisperer.us-east-1.amazonaws.com/generateAssistantResponse · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-sonnet-5` Claude Sonnet 5 1,000,000 128,000 — — — — — |
| `claude-sonnet-4.5` Claude Sonnet 4.5 200,000 64,000 — — — — — |
| `claude-haiku-4.5` Claude Haiku 4.5 200,000 64,000 — — — — — |
| `deepseek-3.2` DeepSeek V3.2 — — — — — — — |
| `minimax-m2.5` MiniMax M2.5 — — — — — — — |
| `minimax-m2.1` MiniMax M2.1 — — — — — — — |
| `glm-5` GLM-5 — — — — — — — |
| `qwen3-coder-next` Qwen3 Coder Next — — — — — — — |
| `gpt-5.6-sol` GPT-5.6 Sol 272,000 128,000 — — — — — |
| `gpt-5.6-terra` GPT-5.6 Terra 272,000 128,000 — — — — — |
| `gpt-5.6-luna` GPT-5.6 Luna 272,000 128,000 — — — — — |

### `lambda-ai`

_alias `lambda` · format: `openai` · auth: `apikey` · https://api.lambda.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek-r1-671b` deepseek-r1-671b — — — — — — — |
| `llama3.3-70b-instruct-fp8` llama3.3-70b-instruct-fp8 — — — — — — — |
| `qwen25-coder-32b-instruct` qwen25-coder-32b-instruct — — — — — — — |

### `leonardo`

_alias `leo` · format: `openai` · auth: `apikey` · https://cloud.leonardo.ai/api/rest/v1_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `phoenix` Phoenix — — — — — — — |
| `sdxl` SDXL — — — — — — — |

### `liquid`

_format: `openai` · auth: `apikey` · https://inference.liquid.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `liquid-lfm-40b` Liquid LFM 40B — — — — — — — |

### `llamagate`

_format: `openai` · auth: `apikey` · https://llamagate.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen2.5-coder-7b` qwen2.5-coder-7b — — — — — — — |
| `deepseek-coder-6.7b` deepseek-coder-6.7b — — — — — — — |
| `qwen3-vl-8b` qwen3-vl-8b — — — — — — — |

### `llm7`

_format: `openai` · auth: `apikey` · https://api.llm7.io/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-4o-mini-2024-07-18` GPT-4o mini (LLM7) — — — — — — — |
| `gpt-4.1-nano-2025-04-14` GPT-4.1 nano (LLM7) — — — — — — — |
| `deepseek-r1-0528` DeepSeek R1 (LLM7) — — — — — — — |
| `qwen2.5-coder-32b-instruct` Qwen2.5 Coder 32B (LLM7) — — — — — — — |

### `lmarena`

_alias `lma` · format: `openai` · auth: `apikey` · https://arena.ai/nextjs-api/stream/create-evaluation_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `amazon.nova-pro-v1:0` amazon.nova-pro-v1:0 — — — — ✓ — — |
| `claude-haiku-4-5-20251001` claude-haiku-4-5-20251001 — — — — — — — |
| `claude-sonnet-5` claude-sonnet-5-high — — — — ✓ — — |
| `deepseek-v4-pro-thinking` deepseek-v4-pro-thinking — — — — — — — |
| `dola-seed-2.0-preview-vision` dola-seed-2.0-preview-vision — — — — ✓ — — |
| `ernie-5.0-preview-1220` ernie-5.0-preview-1220 — — — — ✓ — — |
| `gemini-3.1-flash-lite` gemini-3.1-flash-lite — — — — ✓ — — |
| `gemini-3.1-pro-preview` gemini-3.1-pro-preview — — — — ✓ — — |
| `gemini-3.5-flash-high` gemini-3.5-flash-high — — — — ✓ — — |
| `significant-otter` gemma-4-26b-a4b — — — — ✓ — — |
| `pteronura` gemma-4-31b — — — — ✓ — — |
| `glm-5.1` glm-5.2 (max) — — — — — — — |
| `glm-5v-turbo` glm-5v-turbo — — — — ✓ — — |
| `gpt-oss-120b` gpt-oss-120b — — — — — — — |
| `gpt-5.2-high` gpt-5.2-high — — — — ✓ — — |
| `gpt-5.4-mini-high` gpt-5.4-mini-high — — — — ✓ — — |
| `gpt-5.4-nano-high` gpt-5.4-nano-high — — — — ✓ — — |
| `gpt-5.5-instant` gpt-5.5-instant — — — — ✓ — — |
| `grok-4.3/text` grok-4.5 — — — — ✓ — — |
| `hunyuan-vision-1.5-thinking` hunyuan-vision-1.5-thinking — — — — ✓ — — |
| `hy3` hy3 — — — — — — — |
| `kimi-k2.6` kimi-k2.6 — — — — ✓ — — |
| `ling-2.5-1t` ling-2.5-1t — — — — — — — |
| `longcat-2.0` longcat-2.0 — — — — — — — |
| `mercury-2` mercury-2 — — — — — — — |
| `mimo-v2.5` mimo-v2.5 — — — — ✓ — — |
| `mimo-v2.5-pro` mimo-v2.5-pro — — — — — — — |
| `minimax-m3` minimax-m3 — — — — ✓ — — |
| `mistral-large-3` mistral-large-3 — — — — ✓ — — |
| `mistral-medium-3.5` mistral-medium-3.5 — — — — ✓ — — |
| `mistral-small-2603` mistral-small-2603 — — — — — — — |
| `nova-2-lite` nova-2-lite — — — — — — — |
| `nvidia-nemotron-3-nano-30b-a3b-bf16` nvidia-nemotron-3-nano-30b-a3b-bf16 — — — — — — — |
| `march26-chatbot1-public` nvidia-nemotron-3-super-120b-a12b — — — — — — — |
| `may26-chatbot4-public` nvidia-nemotron-3-ultra-550b-a55b-nvfp4 — — — — — — — |
| `o3-2025-04-16` o3-2025-04-16 — — — — ✓ — — |
| `qwen3.5-397b-a17b` qwen3.5-397b-a17b — — — — ✓ — — |
| `qwen3.7-max` qwen3.7-max — — — — — — — |
| `qwen3.7-plus` qwen3.7-plus — — — — ✓ — — |
| `ring-2.5-1t` ring-2.5-1t — — — — — — — |
| `step-3.5-flash` step-3.5-flash — — — — — — — |
| `trinity-large-thinking` trinity-large-thinking — — — — — — — |
| `claude-sonnet-5-search` claude-sonnet-5-search — — — — — — — |
| `gemini-2.5-pro-grounding` gemini-2.5-pro-grounding — — — — — — — |
| `gemini-3-flash-grounding` gemini-3-flash-grounding — — — — — — — |
| `gpt-5.2-search` gpt-5.2-search — — — — — — — |
| `grok-4.3/search` grok-4.3 — — — — — — — |
| `o3-search` o3-search — — — — — — — |

### `longcat`

_alias `lc` · format: `openai` · auth: `apikey` · https://api.longcat.chat/openai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `LongCat-2.0` LongCat 2.0 (10M tok free 🆓) 1,048,576 — — — — — — |

### `maritalk`

_format: `openai` · auth: `apikey` · https://chat.maritaca.ai/api_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `sabia-4` sabia-4 — — — — — — — |
| `sabia-4-thinking` sabia-4-thinking — — — — — — — |
| `sabiazinho-4` sabiazinho-4 — — — — — — — |

### `meta-llama`

_alias `meta` · format: `openai` · auth: `apikey` · https://api.llama.com/compat/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `Llama-4-Maverick-17B-128E-Instruct-FP8` Llama-4-Maverick-17B-128E-Instruct-FP8 — — — — — — — |
| `Llama-4-Scout-17B-16E-Instruct-FP8` Llama-4-Scout-17B-16E-Instruct-FP8 — — — — — — — |
| `Llama-3.3-70B-Instruct` Llama-3.3-70B-Instruct — — — — — — — |
| `Llama-3.3-8B-Instruct` Llama-3.3-8B-Instruct — — — — — — — |

### `mimocode`

_alias `mcode` · format: `openai` · auth: `none` · https://api.xiaomimimo.com_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `mimo-auto` MiMo Auto 1,000,000 128,000 — — — — — |

### `minimax`

_format: `claude` · auth: `apikey` · https://api.minimax.io/anthropic/v1/messages_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `MiniMax-M3` MiniMax M3 1,048,576 — — — ✓ — — |
| `MiniMax-M2.7` MiniMax M2.7 — — — — — — — |
| `MiniMax-M2.7-highspeed` MiniMax M2.7 Highspeed — — — — — — — |
| `MiniMax-M2.5` MiniMax M2.5 — — — — — — — |
| `MiniMax-M2.5-highspeed` MiniMax M2.5 Highspeed — — — — — — — |

### `minimax-cn`

_format: `claude` · auth: `apikey` · https://api.minimaxi.com/anthropic/v1/messages_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `MiniMax-M3` MiniMax M3 1,048,576 — — — ✓ — — |
| `MiniMax-M2.7` MiniMax M2.7 — — — — — — — |
| `MiniMax-M2.7-highspeed` MiniMax M2.7 Highspeed — — — — — — — |
| `MiniMax-M2.5` MiniMax M2.5 — — — — — — — |
| `MiniMax-M2.5-highspeed` MiniMax M2.5 Highspeed — — — — — — — |

### `mistral`

_format: `openai` · auth: `apikey` · https://api.mistral.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `mistral-large-latest` Mistral Large 3 — — — — — — — |
| `mistral-medium-3-5` Mistral Medium 3.5 — — — — — — — |
| `mistral-small-latest` Mistral Small 4 — — — — — — — |
| `devstral-latest` Devstral 2 — — — — — — — |
| `codestral-latest` Codestral — — — — — — — |

### `modal`

_format: `openai` · auth: `apikey` · https://api.modal.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `google/gemini-2.0-flash` Gemini 2.0 Flash — — — — — — — |

### `modelscope`

_alias `ms` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api-inference.modelscope.cn/v1/chat/completions_

_No static catalog — upstream model list is discovered live._

### `monsterapi`

_alias `monster` · format: `openai` · auth: `apikey` · https://api.monsterapi.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama/Meta-Llama-3.1-8B-Instruct` Llama 3.1 8B Instruct — — — — — — — |
| `meta-llama/Llama-3.3-70B-Instruct` Llama 3.3 70B Instruct — — — — — — — |

### `moonshot`

_format: `openai` · auth: `apikey` · https://api.moonshot.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `kimi-k3` Kimi K3 1,048,576 1,048,576 ✓ ✓ ✓ — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n · interleaved: reasoning_content |
| `kimi-k2.7-code` Kimi K2.7 Code 262,144 262,144 ✓ ✓ ✓ — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n · interleaved: reasoning_content |
| `kimi-k2.7-code-highspeed` Kimi K2.7 Code (High Speed) 262,144 262,144 ✓ ✓ ✓ — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n · interleaved: reasoning_content |
| `kimi-k2.6` Kimi K2.6 262,144 262,144 ✓ ✓ ✓ — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n · interleaved: reasoning_content |

### `morph`

_format: `openai` · auth: `apikey` · https://api.morphllm.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `morph-v3-large` morph-v3-large — — — — — — — |
| `morph-v3-fast` morph-v3-fast — — — — — — — |
| `morph-glm52-744b` GLM-5.2 744B (Morph) 1,048,576 — — — — — — |
| `morph-qwen35-397b` Qwen 3.5 397B (Morph) 262,144 — — — — — — |
| `morph-qwen36-27b` Qwen 3.6 27B (Morph) 131,072 — — — — — — |
| `morph-minimax3-428b` MiniMax M3 (Morph) 262,144 — — — — — — |
| `morph-dsv4flash` DeepSeek V4 Flash (Morph) 1,048,576 — — — — — — |

### `muse-spark-web`

_alias `ms-web` · format: `openai` · auth: `apikey` · https://www.meta.ai/api/graphql_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `muse-spark` Muse Spark — — — — — — — |
| `muse-spark-thinking` Muse Spark Thinking — — — ✓ — — — |
| `muse-spark-contemplating` Muse Spark Contemplating — — — ✓ — — — |

### `nanogpt`

_format: `openai` · auth: `apikey` · https://nano-gpt.com/api/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `chatgpt-4o-latest` chatgpt-4o-latest — — — — — — — |
| `claude-3.5-sonnet` claude-3.5-sonnet — — — — — — — |
| `gpt-4o-mini` gpt-4o-mini — — — — — — — |

### `nara`

_format: `openai` · auth: `apikey` · https://router.bynara.id/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `tencent-hy3` Tencent Hy3 1,000,000 — — — — — — |
| `mistral-large` Mistral Large 252,000 — ✓ — — — — |
| `mistral-medium-3-5` Mistral Medium 3.5 256,000 — ✓ — ✓ — — |

### `navy`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.navy/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `llama-3.3-70b-instruct` Llama 3.3 70B Instruct 131,072 — ✓ — — — — |
| `gemma-4-31b-it` Gemma 4 31B IT 262,144 — ✓ ✓ ✓ — — |
| `deepseek-v4-flash` DeepSeek V4 Flash 1,048,576 — ✓ ✓ — — — |
| `deepseek-chat` DeepSeek Chat 131,072 — ✓ — — — — |
| `mistral-small-latest` Mistral Small 262,144 — ✓ ✓ ✓ — — |
| `llama-4-scout` Llama 4 Scout 10,000,000 — ✓ — ✓ — — |

### `nebius`

_format: `openai` · auth: `apikey` · https://api.tokenfactory.nebius.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama/Llama-3.3-70B-Instruct` Llama 3.3 70B Instruct — — — — — — — |

### `nlpcloud`

_alias `nlpc` · format: `openai` · auth: `apikey` · https://api.nlpcloud.io/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `chatdolphin` ChatDolphin 8,192 — — — — — — |
| `dolphin` Dolphin 16,384 — — — — — — |
| `finetuned-llama-3-70b` Fine-tuned LLaMA 3.3 70B — — — — — — — |
| `llama-3-1-405b` LLaMA 3.1 405B — — — — — — — |
| `llama-3-8b-instruct` Llama 3 8B — — — — — — — |

### `notion-web`

_alias `nw` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://app.notion.com/api/v3/runInferenceTranscript_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `notion-ai` Notion AI (default) — — — — — — — |
| `gpt-5.6-sol` GPT-5.6 Sol — — — — — — — |
| `gpt-5.6-terra` GPT-5.6 Terra — — — — — — — |
| `gpt-5.6-luna` GPT-5.6 Luna — — — — — — — |
| `gpt-5.2` GPT-5.2 — — — — — — — |
| `gpt-5.4` GPT-5.4 — — — — — — — |
| `gpt-5.5` GPT-5.5 — — — — — — — |
| `gpt-5.4-mini` GPT-5.4 Mini — — — — — — — |
| `gpt-5.4-nano` GPT-5.4 Nano — — — — — — — |
| `gemini-3.5-flash` Gemini 3.5 Flash — — — — — — — |
| `gemini-3-flash` Gemini 3 Flash — — — — — — — |
| `gemini-3.1-pro` Gemini 3.1 Pro — — — — — — — |
| `sonnet-4.6` Sonnet 4.6 — — — — — — — |
| `sonnet-5` Sonnet 5 — — — — — — — |
| `opus-4.6` Opus 4.6 — — — — — — — |
| `opus-4.7` Opus 4.7 — — — — — — — |
| `opus-4.8` Opus 4.8 — — — — — — — |
| `haiku-4.5` Haiku 4.5 — — — — — — — |
| `fable-5` Fable 5 — — — — — — — |
| `kimi-k2.6` Kimi K2.6 — — — — — — — |
| `kimi-k2.7-code` Kimi K2.7 Code — — — — — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro — — — — — — — |
| `glm-5.2` GLM 5.2 — — — — — — — |
| `grok-4.3` Grok 4.3 — — — — — — — |
| `grok-4.5` Grok 4.5 — — — — — — — |
| `grok-build-0.1` Grok Build 0.1 — — — — — — — |

### `nous-research`

_alias `nous` · format: `openai` · auth: `apikey` · https://inference-api.nousresearch.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `Hermes-4-405B` Hermes 4 7B (Nous Research) — — — — — — — |
| `Hermes-4-70B` Hermes 4 70B (Nous Research) — — — — — — — |

### `novita`

_format: `openai` · auth: `apikey` · https://api.novita.ai/openai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama/llama-3.1-8b-instruct` Llama 3.1 8B Instruct — — — — — — — |

### `nscale`

_format: `openai` · auth: `apikey` · https://inference.api.nscale.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `moonshotai/Kimi-K2.5` moonshotai/Kimi-K2.5 — — — — — — — |
| `Qwen/Qwen3-235B-A22B-Instruct-2507` Qwen/Qwen3-235B-A22B-Instruct-2507 — — — — — — — |
| `openai/gpt-oss-120b` openai/gpt-oss-120b — — — — — — — |
| `openai/gpt-oss-20b` openai/gpt-oss-20b — — — — — — — |
| `meta-llama/Llama-4-Scout-17B-16E-Instruct` meta-llama/Llama-4-Scout-17B-16E-Instruct — — — — — — — |
| `meta-llama/Llama-3.3-70B-Instruct` meta-llama/Llama-3.3-70B-Instruct — — — — — — — |

### `nube`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://ai.nube.sh/api/v1/chat/completions_

_No static catalog — upstream model list is discovered live._

### `nvidia`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://integrate.api.nvidia.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `z-ai/glm-5.2` GLM 5.2 — — — — — — — |
| `minimaxai/minimax-m2.7` MiniMax M2.7 — — — — — — — |
| `google/gemma-4-31b-it` Gemma 4 31B — — — — — — — |
| `mistralai/mistral-small-4-119b-2603` Mistral Small 4 2603 — — — — — — — |
| `mistralai/mistral-large-3-675b-instruct-2512` Mistral Large 3 675B — — — — — — — |
| `mistralai/devstral-2-123b-instruct-2512` Devstral 2 123B — — — — — — — |
| `qwen/qwen3.5-397b-a17b` Qwen3.5-397B-A17B — — — — — — — |
| `qwen/qwen3.5-122b-a10b` Qwen3.5-122B-A10B — — — — — — — |
| `stepfun-ai/step-3.5-flash` Step 3.5 Flash — — — — — — — |
| `stepfun-ai/step-3.7-flash` Step 3.7 Flash — — — — — — — |
| `deepseek-ai/deepseek-v4-pro` DeepSeek V4 Pro — — — ✓ — — — |
| `deepseek-ai/deepseek-v4-flash` DeepSeek V4 Flash — — — ✓ — — — |
| `moonshotai/kimi-k2.6` Kimi K2.6 — — — — — — — |
| `openai/gpt-oss-120b` GPT OSS 120B — — — — — — — |
| `openai/gpt-oss-20b` GPT OSS 20B — — — — — — — |
| `nvidia/nemotron-3-super-120b-a12b` Nemotron 3 Super 120B A12B — — — — — — — |
| `nvidia/nemotron-3-ultra-550b-a55b` Nemotron 3 Ultra 550B — — — — — — — |
| `abacusai/dracarys-llama-3.1-70b-instruct` Dracarys Llama 3.1 70B Instruct — — — — — — — |
| `google/gemma-2-2b-it` Gemma 2 2B IT — — — — — — — |
| `google/gemma-3n-e2b-it` Gemma 3n E2B IT — — — — — — — |
| `meta/llama-3.1-8b-instruct` Llama 3.1 8B Instruct — — — — — — — |
| `meta/llama-3.2-11b-vision-instruct` Llama 3.2 11B Vision Instruct — — — — ✓ — — |
| `meta/llama-3.2-1b-instruct` Llama 3.2 1B Instruct — — — — — — — |
| `meta/llama-3.2-3b-instruct` Llama 3.2 3B Instruct — — — — — — — |
| `meta/llama-3.2-90b-vision-instruct` Llama 3.2 90B Vision Instruct — — — — ✓ — — |
| `meta/llama-4-maverick-17b-128e-instruct` Llama 4 Maverick 17B 128E Instruct — — — — — — — |
| `meta/llama-guard-4-12b` Llama Guard 4 12B — — — — — — — |
| `mistralai/ministral-14b-instruct-2512` Ministral 14B Instruct 2512 — — — — — — — |
| `mistralai/mistral-medium-3.5-128b` Mistral Medium 3.5 128B — — — — — — — |
| `mistralai/mistral-nemotron` Mistral Nemotron — — — — — — — |
| `mistralai/mixtral-8x7b-instruct-v0.1` Mixtral 8x7B Instruct v0.1 — — — — — — — |
| `nvidia/ising-calibration-1-35b-a3b` Ising Calibration 1 35B A3B — — — ✓ — — — |
| `nvidia/llama-3.1-nemoguard-8b-content-safety` Llama 3.1 Nemoguard 8B Content Safety — — — — — — — |
| `nvidia/llama-3.1-nemoguard-8b-topic-control` Llama 3.1 Nemoguard 8B Topic Control — — — — — — — |
| `nvidia/llama-3.1-nemotron-nano-8b-v1` Llama 3.1 Nemotron Nano 8B v1 — — — — — — — |
| `nvidia/llama-3.1-nemotron-nano-vl-8b-v1` Llama 3.1 Nemotron Nano VL 8B v1 — — — — ✓ — — |
| `nvidia/llama-3.1-nemotron-safety-guard-8b-v3` Llama 3.1 Nemotron Safety Guard 8B v3 — — — — — — — |
| `nvidia/llama-3.3-nemotron-super-49b-v1` Llama 3.3 Nemotron Super 49B v1 — — — — — — — |
| `nvidia/llama-3.3-nemotron-super-49b-v1.5` Llama 3.3 Nemotron Super 49B v1.5 — — — — — — — |
| `nvidia/nemotron-3-content-safety` Nemotron 3 Content Safety — — — — — — — |
| `nvidia/nemotron-3-nano-30b-a3b` Nemotron 3 Nano 30B A3B — — — ✓ — — — |
| `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` Nemotron 3 Nano Omni 30B A3B Reasoning — — — ✓ ✓ — — |
| `nvidia/nemotron-3.5-content-safety` Nemotron 3.5 Content Safety — — — — — — — |
| `nvidia/nemotron-mini-4b-instruct` Nemotron Mini 4B Instruct — — — — — — — |
| `nvidia/nemotron-nano-12b-v2-vl` Nemotron Nano 12B v2 VL — — — ✓ ✓ — — |
| `nvidia/nvidia-nemotron-nano-9b-v2` NVIDIA Nemotron Nano 9B v2 — — — ✓ — — — |
| `nvidia/riva-translate-4b-instruct-v1.1` Riva Translate 4B Instruct v1.1 — — — — — — — |
| `qwen/qwen3-next-80b-a3b-instruct` Qwen3 Next 80B A3B Instruct — — — ✓ — — — |
| `sarvamai/sarvam-m` Sarvam M — — — — — — — |
| `stockmark/stockmark-2-100b-instruct` Stockmark 2 100B Instruct — — — — — — — |
| `upstage/solar-10.7b-instruct` Solar 10.7B Instruct — — — — — — — |

### `ollama-cloud`

_alias `ollamacloud` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://ollama.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek-v4-pro` DeepSeek V4 Pro — — — ✓ — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — — ✓ — — — |
| `kimi-k2.6` Kimi K2.6 — — — — — — — |
| `glm-5.1` GLM 5.1 — — — — — — — |
| `minimax-m3` MiniMax M3 1,048,576 — — — ✓ — — |
| `minimax-m2.7` MiniMax M2.7 — — — — — — — |
| `gemma4:31b` Gemma 4 31B — — — — — — — |
| `nemotron-3-super` NVIDIA Nemotron 3 Super — — — — — — — |
| `qwen3.5:397b` Qwen 3.5 397B — — — — — — — |

### `openadapter`

_alias `oad` · format: `openai` · auth: `apikey` · https://api.openadapter.in/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `glm-4.7` GLM 4.7 (OpenAdapter) 128,000 — ✓ — — — — |

### `openai`

_format: `openai` · auth: `apikey` · https://api.openai.com/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-5.6` GPT-5.6 1,050,000 128,000 ✓ ✓ ✓ openai-responses max input: 922,000 |
| `gpt-5.6-sol` GPT-5.6 Sol 1,050,000 128,000 ✓ ✓ ✓ openai-responses max input: 922,000 |
| `gpt-5.6-terra` GPT-5.6 Terra 1,050,000 128,000 ✓ ✓ ✓ openai-responses max input: 922,000 |
| `gpt-5.6-luna` GPT-5.6 Luna 1,050,000 128,000 ✓ ✓ ✓ openai-responses max input: 922,000 |
| `gpt-5.5` GPT-5.5 1,050,000 — — — — — — |
| `gpt-5.5-pro` GPT-5.5 Pro 1,050,000 — — — — openai-responses — |
| `gpt-5.4` GPT-5.4 1,050,000 — — — — — — |
| `gpt-5.4-pro` GPT-5.4 Pro 1,050,000 — — — — openai-responses — |
| `gpt-5.4-mini` GPT-5.4 Mini 400,000 — — — — — — |
| `gpt-5.4-nano` GPT-5.4 Nano 400,000 — — — — — — |
| `gpt-4.1` GPT-4.1 1,047,576 — — — — — — |
| `gpt-4.1-mini` GPT-4.1 Mini 1,047,576 — — — — — — |
| `gpt-4.1-nano` GPT-4.1 Nano 1,047,576 — — — — — — |
| `gpt-4o` GPT-4o 128,000 — — — — — — |
| `gpt-4o-2024-11-20` GPT-4o (Nov 2024) 128,000 — — — — — — |
| `gpt-4o` GPT-4o 128,000 — — — — — — |
| `gpt-4o-mini` GPT-4o Mini 128,000 — — — — — — |
| `o3` O3 200,000 — — — — — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n |
| `o3-mini` O3 Mini 200,000 — — — — — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n |
| `o4-mini` O4 Mini 200,000 — — — — — unsupported: temperature, top_p, frequency_penalty, presence_penalty, logprobs, top_logprobs, n |

### `opencode`

_alias `oc` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://opencode.ai/zen/v1 · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `big-pickle` Big Pickle — — — ✓ — — interleaved: reasoning_content |
| `deepseek-v4-flash-free` DeepSeek V4 Flash Free — — — ✓ — — — |
| `mimo-v2.5-free` MiMo V2.5 Free 131,000 — — — — — — |
| `hy3-free` HY3 Free 131,000 — — — — — — |
| `nemotron-3-ultra-free` Nemotron 3 Ultra Free 1,000,000 — — — — — — |
| `north-mini-code-free` North Mini Code Free 131,000 — — — — — — |

### `opencode-go`

_format: `openai` · auth: `apikey` · https://opencode.ai/zen/go/v1 · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `glm-5.2` GLM-5.2 — — — ✓ — — — |
| `glm-5.2-high` GLM-5.2 (high effort) — — — ✓ — — — |
| `glm-5.2-max` GLM-5.2 (max effort) — — — ✓ — — — |
| `glm-5.1` GLM-5.1 — — — — — — — |
| `glm-5` GLM-5 — — — — — — — |
| `kimi-k2.7-code` Kimi K2.7 Code — — — — — — — |
| `kimi-k2.6` Kimi K2.6 — — — — — — — |
| `kimi-k2.5` Kimi K2.5 — — — — — — — |
| `kimi-k3` Kimi K3 — — — ✓ — — — |
| `kimi-k3-max` Kimi K3 (max effort) — — — ✓ — — — |
| `mimo-v2.5-pro` MiMo-V2.5-Pro — — — ✓ — — — |
| `mimo-v2.5` MiMo-V2.5 — — — ✓ — — — |
| `mimo-v2.5-high` MiMo-V2.5 (high effort) — — — ✓ — — — |
| `mimo-v2.5-max` MiMo-V2.5 (max effort) — — — ✓ — — — |
| `minimax-m3` MiniMax M3 1,048,576 — — — ✓ claude — |
| `minimax-m2.7` MiniMax M2.7 — — — — — claude — |
| `minimax-m2.5` MiniMax M2.5 — — — — — claude — |
| `qwen3.7-max` Qwen3.7 Max — — — — — claude — |
| `qwen3.7-max-high` Qwen3.7 Max (high effort) — — — ✓ — claude — |
| `qwen3.7-max-max` Qwen3.7 Max (max effort) — — — ✓ — claude — |
| `qwen3.7-plus` Qwen3.7 Plus — — — — — claude — |
| `qwen3.7-plus-high` Qwen3.7 Plus (high effort) — — — ✓ — claude — |
| `qwen3.7-plus-max` Qwen3.7 Plus (max effort) — — — ✓ — claude — |
| `qwen3.6-plus` Qwen3.6 Plus — — — — — claude — |
| `qwen3.6-plus-high` Qwen3.6 Plus (high effort) — — — ✓ — claude — |
| `qwen3.6-plus-max` Qwen3.6 Plus (max effort) — — — ✓ — claude — |
| `qwen3.5-plus` Qwen3.5 Plus — — — — — claude — |
| `hy3` Hunyuan3 256,000 — — ✓ — — — |
| `hy3-none` Hunyuan3 (none effort) 256,000 — — ✓ — — — |
| `hy3-low` Hunyuan3 (low effort) 256,000 — — ✓ — — — |
| `hy3-high` Hunyuan3 (high effort) 256,000 — — ✓ — — — |
| `hy3-preview` Hunyuan3 Preview — — — — — — — |
| `grok-4.5` Grok 4.5 — — — ✓ — — — |
| `grok-4.5-low` Grok 4.5 (low effort) — — — ✓ — — — |
| `grok-4.5-medium` Grok 4.5 (medium effort) — — — ✓ — — — |
| `grok-4.5-high` Grok 4.5 (high effort) — — — ✓ — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro — — — ✓ — — — |
| `deepseek-v4-pro-low` DeepSeek V4 Pro (low effort) — — — ✓ — — — |
| `deepseek-v4-pro-medium` DeepSeek V4 Pro (medium effort) — — — ✓ — — — |
| `deepseek-v4-pro-high` DeepSeek V4 Pro (high effort) — — — ✓ — — — |
| `deepseek-v4-pro-max` DeepSeek V4 Pro (max effort) — — — ✓ — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — — ✓ — — — |
| `deepseek-v4-flash-high` DeepSeek V4 Flash (high effort) — — — ✓ — — — |
| `deepseek-v4-flash-max` DeepSeek V4 Flash (max effort) — — — ✓ — — — |

### `opencode-zen`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://opencode.ai/zen/v1 · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `big-pickle` Big Pickle — — — ✓ — — interleaved: reasoning_content |
| `gpt-5-nano` GPT 5 Nano 400,000 — — — — — — |
| `gpt-5` GPT 5 — — — — — — — |
| `gpt-5-codex` GPT 5 Codex — — — — — — — |
| `gpt-5.1` GPT 5.1 — — — — — — — |
| `gpt-5.1-codex` GPT 5.1 Codex — — — — — — — |
| `gpt-5.1-codex-max` GPT 5.1 Codex Max — — — — — — — |
| `gpt-5.1-codex-mini` GPT 5.1 Codex Mini — — — — — — — |
| `gpt-5.2` GPT 5.2 — — — — — — — |
| `gpt-5.2-codex` GPT 5.2 Codex — — — — — — — |
| `gpt-5.3-codex` GPT 5.3 Codex — — — — — — — |
| `gpt-5.3-codex-spark` GPT 5.3 Codex Spark — — — — — — — |
| `gpt-5.4` GPT 5.4 — — — — — — — |
| `gpt-5.4-mini` GPT 5.4 Mini — — — — — — — |
| `gpt-5.4-nano` GPT 5.4 Nano — — — — — — — |
| `gpt-5.4-pro` GPT 5.4 Pro — — — — — — — |
| `gpt-5.5` GPT 5.5 — — — — — — — |
| `gpt-5.5-pro` GPT 5.5 Pro — — — — — — — |
| `claude-haiku-4-5` Claude Haiku 4.5 — — — — — — — |
| `claude-sonnet-4` Claude Sonnet 4 — — — — — — — |
| `claude-sonnet-4-5` Claude Sonnet 4.5 — — — — — — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 — — — — — — — |
| `claude-opus-4-1` Claude Opus 4.1 — — — — — — — |
| `claude-opus-4-5` Claude Opus 4.5 — — — — — — — |
| `claude-opus-4-6` Claude Opus 4.6 — — — — — — — |
| `claude-opus-4-7` Claude Opus 4.7 — — — — — — — |
| `gemini-3-flash` Gemini 3 Flash — — — — — — — |
| `gemini-3.1-pro` Gemini 3.1 Pro — — — — — — — |
| `gemini-3.5-flash` Gemini 3.5 Flash — — — — — — — |
| `grok-build-0.1` Grok Build 0.1 — — — — — — — |
| `glm-5` GLM-5 — — — — — — — |
| `glm-5.1` GLM-5.1 — — — — — — — |
| `minimax-m3` MiniMax M3 1,048,576 — — — ✓ — — |
| `minimax-m2.5` MiniMax M2.5 — — — — — — — |
| `minimax-m2.7` MiniMax M2.7 — — — — — — — |
| `kimi-k2.5` Kimi K2.5 — — — — — — — |
| `kimi-k2.6` Kimi K2.6 — — — — — — — |
| `qwen3.5-plus` Qwen3.5 Plus — — — — — claude — |
| `qwen3.6-plus` Qwen3.6 Plus — — — — — claude — |
| `deepseek-v4-flash-free` DeepSeek V4 Flash Free — — — ✓ — — — |
| `minimax-m2.5-free` MiniMax M2.5 Free 204,800 — — — — — — |
| `nemotron-3-super-free` Nemotron 3 Super Free 1,000,000 — — — — — — |
| `qwen3.6-plus-free` Qwen3.6 Plus Free 200,000 — — — — claude — |

### `openrouter`

_format: `openai` · auth: `apikey` · https://openrouter.ai/api/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `auto` Auto (Best Available) — — — — — — — |

### `openvecta`

_format: `openai` · auth: `apikey` · https://api.openvecta.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `glm-4.7-flash` GLM 4.7 Flash 131,072 — — — — — — |
| `claude-sonnet-4.6` Claude Sonnet 4.6 1,000,000 — — — — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash 131,072 — — — — — — |
| `gpt-oss-120b` GPT OSS 120B 131,072 — — — — — — |
| `gemma-4-31b` Gemma 4 31B 262,144 — — — — — — |
| `kimi-k2.6` Kimi K2.6 200,000 — — — — — — |
| `llama-3.3-70b-instruct` Llama 3.3 70B Instruct 131,072 — — — — — — |
| `llama-4-maverick` Llama 4 Maverick 1,048,576 — — — — — — |
| `nemotron-3-super-120b` Nemotron 3 Super 120B 262,144 — — — — — — |

### `orcarouter`

_format: `openai` · auth: `apikey` · https://api.orcarouter.ai/v1 · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `orcarouter/auto` Auto (smart routing) — — ✓ — — — — |
| `openai/gpt-5.5` GPT-5.5 1,050,000 128,000 ✓ ✓ ✓ — — |
| `google/gemini-3.5-flash` Gemini 3.5 Flash 1,048,576 65,536 ✓ ✓ ✓ — — |
| `anthropic/claude-opus-4.8` Claude Opus 4.8 1,000,000 128,000 ✓ ✓ ✓ — — |
| `grok/grok-4.3` Grok 4.3 1,000,000 — ✓ ✓ ✓ — — |
| `deepseek/deepseek-v4-pro` DeepSeek V4 Pro 1,048,576 384,000 ✓ ✓ — — — |
| `minimax/minimax-m2.7` MiniMax M2.7 204,800 2,048 ✓ ✓ — — — |
| `qwen/qwen3.7-max` Qwen3.7 Max 1,000,000 64,000 ✓ — — — — |

### `ovhcloud`

_alias `ovh` · format: `openai` · auth: `optional` · https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `Meta-Llama-3_3-70B-Instruct` Meta-Llama-3_3-70B-Instruct — — — — — — — |
| `Qwen2.5-Coder-32B-Instruct` Qwen2.5-Coder-32B-Instruct — — — — — — — |
| `Mistral-Small-3.2-24B-Instruct-2506` Mistral-Small-3.2-24B-Instruct-2506 — — — — — — — |

### `perplexity`

_alias `pplx` · format: `openai` · auth: `apikey` · https://api.perplexity.ai/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `sonar-deep-research` Sonar Deep Research — — — — — — — |
| `sonar-reasoning-pro` Sonar Reasoning Pro — — — — — — — |
| `sonar-pro` Sonar Pro — — — — — — — |
| `sonar` Sonar — — — — — — — |

### `perplexity-web`

_alias `pplx-web` · format: `openai` · auth: `apikey` · https://www.perplexity.ai/rest/sse/perplexity_ask_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `pplx-auto` Perplexity Best — — — — — — — |
| `pplx-sonar` Sonar 2 (via Perplexity) — — — — — — — |
| `pplx-gpt-5.6-terra` GPT-5.6 Terra (via Perplexity) — — — — — — — |
| `pplx-gpt-5.6-sol` GPT-5.6 Sol (via Perplexity) — — — — — — — |
| `pplx-gemini` Gemini 3.1 Pro (via Perplexity) — — — — — — — |
| `pplx-sonnet` Claude Sonnet 5.0 (via Perplexity) — — — — — — — |
| `pplx-opus` Claude Opus 4.8 (via Perplexity) — — — — — — — |
| `pplx-glm` GLM-5.2 (via Perplexity) — — — — — — — |
| `pplx-kimi` Kimi K2.6 (via Perplexity) — — — — — — — |
| `pplx-grok-4.5` Grok 4.5 (via Perplexity) — — — — — — — |
| `pplx-nemotron` Nemotron 3 Ultra (via Perplexity) — — — — — — — |

### `pioneer`

_alias `pn` · format: `openai` · auth: `apikey` · https://api.pioneer.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `Qwen/Qwen3-32B` Qwen3 32B — — — — — — — |
| `Qwen/Qwen3.6-27B` Qwen3.6 27B — — — — — — — |
| `Qwen/Qwen3.5-9B` Qwen3.5 9B — — — — — — — |
| `Qwen/Qwen3-8B` Qwen3 8B — — — — — — — |
| `Qwen/Qwen3-4B-Base` Qwen3 4B Base — — — — — — — |
| `Qwen/Qwen3-1.7B-Base` Qwen3 1.7B Base — — — — — — — |
| `meta-llama/Llama-3.1-8B-Instruct` Llama 3.1 8B Instruct — — — — — — — |
| `meta-llama/Llama-3.2-1B-Instruct` Llama 3.2 1B Instruct — — — — — — — |
| `google/gemma-3-4b-pt` Gemma 3 4B (Pretrained) — — — — — — — |
| `HuggingFaceTB/SmolLM3-3B-Base` SmolLM3 3B Base — — — — — — — |

### `plamo`

_format: `openai` · auth: `apikey` · https://api.platform.preferredai.jp/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `plamo-3.0-prime` PLaMo 3.0 Prime 262,144 20,000 — — — — — |

### `poe`

_format: `openai` · auth: `apikey` · https://api.poe.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-5.2` GPT-5.2 — — — — — — — |
| `claude-opus-4.8` Claude Opus 4.8 — — — — — — — |
| `gemini-3.0-pro` Gemini 3.0 Pro — — — — — — — |

### `pollinations`

_alias `pol` · format: `openai` · auth: `optional` · https://gen.pollinations.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `openai` OpenAI (Pollinations) — — — — — — — |
| `openai-fast` OpenAI Fast (Pollinations) — — — — — — — |
| `openai-large` OpenAI Large (Pollinations) — — — — — — — |
| `qwen-coder` Qwen Coder (Pollinations) — — — — — — — |
| `mistral` Mistral (Pollinations) — — — — — — — |
| `gemini` Gemini (Pollinations) — — — — — — — |
| `gemini-flash-lite-3.1` Gemini Flash Lite 3.1 (Pollinations) — — — — — — — |
| `gemini-fast` Gemini Fast (Pollinations) — — — — — — — |
| `deepseek` DeepSeek (Pollinations) — — — — — — — |
| `grok` Grok (Pollinations) — — — — — — — |
| `grok-large` Grok Large (Pollinations) — — — — — — — |
| `gemini-search` Gemini Search (Pollinations) — — — — — — — |
| `midijourney` Midijourney (Pollinations) — — — — — — — |
| `midijourney-large` Midijourney Large (Pollinations) — — — — — — — |
| `claude-fast` Claude Fast (Pollinations) — — — — — — — |
| `claude` Claude (Pollinations) — — — — — — — |
| `claude-large` Claude Large (Pollinations) — — — — — — — |
| `perplexity-fast` Perplexity Fast (Pollinations) — — — — — — — |
| `perplexity-reasoning` Perplexity Reasoning (Pollinations) — — — — — — — |
| `kimi` Kimi (Pollinations) — — — — — — — |
| `gemini-large` Gemini Large (Pollinations) — — — — — — — |
| `nova-fast` Nova Fast (Pollinations) — — — — — — — |
| `nova` Nova (Pollinations) — — — — — — — |
| `glm` GLM (Pollinations) — — — — — — — |
| `minimax` MiniMax (Pollinations) — — — — — — — |
| `mistral-large` Mistral Large (Pollinations) — — — — — — — |
| `polly` Polly (Pollinations) — — — — — — — |
| `qwen-coder-large` Qwen Coder Large (Pollinations) — — — — — — — |
| `qwen-large` Qwen Large (Pollinations) — — — — — — — |
| `qwen-vision` Qwen Vision (Pollinations) — — — — — — — |
| `qwen-safety` Qwen Safety (Pollinations) — — — — — — — |

### `predibase`

_format: `openai` · auth: `apikey` · https://serving.app.predibase.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `llama-3.3-70b` llama-3.3-70b — — — — — — — |

### `promptql`

_alias `pql` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://data.prompt.ql.app/promptql/playground-v2-hge/v1/graphql_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `vertex-claude-fable-5` Claude Fable 5 — — — — — — — |
| `bedrock-claude-opus-4-8` Claude Opus 4.8 — — — — — — — |
| `bedrock-claude-sonnet-4-5` Claude Sonnet 4.5 — — — — — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro — — — — — — — |
| `gemini-3.1-pro-preview` Gemini 3.1 Pro Preview — — — — — — — |
| `gemini-3.5-flash` Gemini 3.5 Flash — — — — — — — |
| `glm-5.2` GLM 5.2 — — — — — — — |
| `gpt-5.5` GPT 5.5 — — — — — — — |
| `gpt-5.6-luna` GPT-5.6 Luna — — — — — — — |
| `gpt-5.6-sol` GPT-5.6 Sol — — — — — — — |
| `gpt-5.6-terra` GPT-5.6 Terra — — — — — — — |
| `xai-grok-4-5` Grok 4.5 — — — — — — — |
| `kimi-k2.6` Kimi K2.6 — — — — — — — |
| `kimi-k2.7-code` Kimi K2.7 Code — — — — — — — |
| `minimax-m3` Minimax M3 — — — — ✓ — — |

### `publicai`

_format: `openai` · auth: `apikey` · https://api.publicai.co/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `swiss-ai/apertus-70b-instruct` swiss-ai/apertus-70b-instruct — — — — — — — |
| `swiss-ai/Apertus-8B-Instruct-2509` swiss-ai/Apertus-8B-Instruct-2509 — — — — — — — |
| `aisingapore/Qwen-SEA-LION-v4-32B-IT` aisingapore/Qwen-SEA-LION-v4-32B-IT — — — — — — — |
| `aisingapore/Gemma-SEA-LION-v4-27B-IT` aisingapore/Gemma-SEA-LION-v4-27B-IT — — — — — — — |
| `allenai/Olmo-3-32B-Think` allenai/Olmo-3-32B-Think — — — — — — — |
| `allenai/Olmo-3-7B-Instruct` allenai/Olmo-3-7B-Instruct — — — — — — — |
| `utter-project/EuroLLM-22B-Instruct-2512` utter-project/EuroLLM-22B-Instruct-2512 — — — — — — — |

### `puter`

_alias `pu` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.puter.com/puterai/openai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gpt-5.5` GPT-5.5 (Puter) — — — — — — — |
| `gpt-5.4` GPT-5.4 (Puter) — — — — — — — |
| `gpt-5.4-mini` GPT-5.4 Mini (Puter) — — — — — — — |
| `gpt-5.4-nano` GPT-5.4 Nano (Puter) — — — — — — — |
| `gpt-4o` GPT-4o (Puter) — — — — — — — |
| `gpt-4o-mini` GPT-4o Mini (🆓 Puter) — — — — — — — |
| `o3` OpenAI o3 (Puter) — — — — — — — |
| `claude-haiku-4-5` Claude Haiku 4.5 (Puter) — — — — — — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 (Puter) — — — — — — — |
| `claude-opus-4-7` Claude Opus 4.7 (Puter) — — — — — — — |
| `google/gemini-3.5-flash` Gemini 3.5 Flash (Puter) — — — — — — — |
| `google/gemini-3.1-flash-lite-preview` Gemini 3.1 Flash Lite (Puter) — — — — — — — |
| `google/gemini-3-flash` Gemini 3 Flash (Puter) — — — — — — — |
| `google/gemini-3.1-pro-preview` Gemini 3.1 Pro (Puter) — — — — — — — |
| `deepseek/deepseek-v4-pro` DeepSeek V4 Pro (Puter) — — — ✓ — — — |
| `deepseek/deepseek-v4-flash` DeepSeek V4 Flash (Puter) — — — ✓ — — — |
| `x-ai/grok-4.3` Grok 4.3 (Puter) — — — — — — — |
| `x-ai/grok-4.20` Grok 4.20 (Puter) — — — — — — — |
| `llama-4-scout` Llama 4 Scout (Puter) — — — — — — — |
| `llama-4-maverick` Llama 4 Maverick (Puter) — — — — — — — |
| `llama-3.3-70b-instruct` Llama 3.3 70B (Puter) — — — — — — — |
| `mistral-small-2603` Mistral Small 4 (Puter) — — — — — — — |
| `mistral-medium-3-5` Mistral Medium 3.5 (Puter) — — — — — — — |
| `mistral-large-2512` Mistral Large (Puter) — — — — — — — |
| `devstral-2512` Devstral 2 (Puter) — — — — — — — |
| `codestral-2508` Codestral (Puter) — — — — — — — |
| `mistral-nemo` Mistral Nemo (Puter) — — — — — — — |
| `qwen/qwen3.6-plus` Qwen 3.6 Plus (Puter) — — — — — — — |
| `qwen/qwen3.5-397b-a17b` Qwen 3.5 397B (Puter) — — — — — — — |
| `perplexity/sonar-deep-research` Perplexity Sonar Deep Research (Puter) — — — — — — — |
| `perplexity/sonar-pro-search` Perplexity Sonar Pro Search (Puter) — — — — — — — |
| `perplexity/sonar-pro` Perplexity Sonar Pro (Puter) — — — — — — — |
| `perplexity/sonar-reasoning-pro` Perplexity Sonar Reasoning Pro (Puter) — — — — — — — |
| `perplexity/sonar` Perplexity Sonar (Puter) — — — — — — — |

### `qianfan`

_format: `openai` · auth: `apikey` · https://qianfan.baidubce.com/v2/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `ernie-5.1` ERNIE 5.1 — — — — — — — |
| `ernie-5.0-thinking-latest` ERNIE 5.0 Thinking Latest — — — — — — — |
| `ernie-x1.1` ERNIE X1.1 64,000 — — — — — — |

### `qiniu`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.qnaigc.com/v1/chat/completions · default context: 128,000_

_No static catalog — upstream model list is discovered live._

### `qoder`

_alias `if` · format: `openai` · auth: `apikey` · https://api.qoder.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen3.8-max-preview` Qwen3.8-Max-Preview 1,000,000 — — ✓ ✓ — max input: 180,000 |
| `qwen3.7-max` Qwen3.7-Max 1,000,000 — — — ✓ — — |
| `qwen3.7-plus` Qwen3.7-Plus 1,000,000 — — — ✓ — — |
| `kimi-k3` Kimi-K3 1,000,000 — — — ✓ — max input: 180,000 |
| `kimi-k2.7-code` Kimi-K2.7-Code 256,000 — — — ✓ — — |
| `glm-5.2` GLM-5.2 1,000,000 — — ✓ ✓ — — |
| `deepseek-v4-pro` DeepSeek-V4-Pro 1,000,000 — — ✓ ✓ — — |
| `deepseek-v4-flash` DeepSeek-V4-Flash 1,000,000 — — ✓ ✓ — — |
| `minimax-m3` MiniMax-M3 1,000,000 — — — ✓ — — |

### `qwen-cloud`

_alias `qwc` · format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen3.7-max-2026-06-08` Qwen3.7 Max (2026-06-08) — — — — — — — |
| `qwen3.7-plus` Qwen3.7 Plus — — — — — — — |
| `qwen3.6-plus` Qwen3.6 Plus — — — — — — — |
| `qwen3.6-27b` Qwen3.6 27B — — — — — — — |
| `qwen3.6-35b-a3b` Qwen3.6 35B A3B — — — — — — — |
| `qwen3.5-plus-2026-04-20` Qwen3.5 Plus (2026-04-20) — — — — — — — |
| `qwen3.5-122b-a10b` Qwen3.5 122B A10B — — — — — — — |
| `qwen3.5-397b-a17b` Qwen3.5 397B A17B — — — — — — — |
| `glm-5.2` GLM 5.2 — — — — — — — |
| `glm-5.2-fast-preview` GLM 5.2 Fast Preview — — — — — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro — — — — — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash — — — — — — — |
| `kimi-k2.7-code` Kimi K2.7 Code — — — — — — — |

### `qwen-cloud-token-plan`

_alias `qct` · format: `openai` · auth: `apikey` · https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen3.8-max-preview` Qwen3.8 Max Preview 1,000,000 65,536 ✓ ✓ ✓ — — |
| `qwen3.7-max` Qwen3.7 Max 1,000,000 65,536 ✓ ✓ — — — |
| `qwen3.7-plus` Qwen3.7 Plus 1,000,000 65,536 ✓ ✓ ✓ — — |
| `qwen3.6-flash` Qwen3.6 Flash 1,000,000 32,768 ✓ ✓ ✓ — — |
| `glm-5.2` GLM 5.2 1,000,000 16,384 ✓ ✓ — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro 163,840 32,768 ✓ ✓ — — — |

### `qwen-web`

_format: `openai` · auth: `apikey` · https://chat.qwen.ai/api/v2/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen3.8-max-preview` Qwen3.8 Max Preview 1,000,000 65,536 — ✓ ✓ — — |
| `qwen3.7-max` Qwen3.7 Max 1,000,000 65,536 — ✓ — — — |
| `qwen3.7-plus` Qwen3.7 Plus 1,000,000 65,536 — ✓ ✓ — — |
| `qwen3.6-plus` Qwen3.6 Plus 1,000,000 65,536 — ✓ ✓ — — |

### `reka`

_format: `openai` · auth: `apikey` · https://api.reka.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `reka-flash-3` Reka Flash 3 — — — — — — — |
| `reka-flash` Reka Flash — — — — — — — |
| `reka-edge-2603` Reka Edge 2603 — — — — — — — |

### `requesty`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://router.requesty.ai/v1/chat/completions_

_No static catalog — upstream model list is discovered live._

### `routeway`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.routeway.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `llama-3.3-70b-instruct:free` Llama 3.3 70B Instruct (free) 131,072 — ✓ — — — — |
| `nemotron-3-nano-30b-a3b:free` Nemotron 3 Nano 30B (free) 256,000 — ✓ — — — — |
| `nemotron-nano-9b-v2:free` Nemotron Nano 9B v2 (free) 128,000 — ✓ — — — — |
| `step-3.7-flash:free` Step 3.7 Flash (free) 256,000 — ✓ — ✓ — — |
| `step-3.5-flash:free` Step 3.5 Flash (free) 65,536 — ✓ — — — — |
| `laguna-m.1:free` Laguna M.1 (free) 131,072 — ✓ — — — — |
| `laguna-xs.2:free` Laguna XS.2 (free) 131,072 — ✓ — — — — |
| `llama-3.2-3b-instruct:free` Llama 3.2 3B Instruct (free) 16,000 — ✓ — — — — |

### `sambanova`

_alias `samba` · format: `openai` · auth: `apikey` · https://api.sambanova.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `MiniMax-M2.7` MiniMax-M2.7 — — — — — — — |
| `DeepSeek-V3.2` DeepSeek-V3.2 — — — — — — — |
| `Llama-4-Maverick-17B-128E-Instruct` Llama-4-Maverick-17B-128E-Instruct — — — — — — — |
| `Meta-Llama-3.3-70B-Instruct` Meta-Llama-3.3-70B-Instruct — — — — — — — |
| `gpt-oss-120b` gpt-oss-120b — — — — — — — |

### `sarvam`

_format: `openai` · auth: `apikey` · https://api.sarvam.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `sarvam-105b` Sarvam 105B 131,072 — — — — — — |
| `sarvam-30b` Sarvam 30B 65,536 — — — — — — |

### `scaleway`

_alias `scw` · format: `openai` · auth: `apikey` · https://api.scaleway.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `qwen3-235b-a22b-instruct-2507` Qwen3 235B A22B (1M free tok 🆓) — — — — — — — |
| `llama-3.1-70b-instruct` Llama 3.1 70B (🆓 EU) — — — — — — — |
| `llama-3.1-8b-instruct` Llama 3.1 8B (🆓 EU) — — — — — — — |
| `mistral-small-3.2-24b-instruct-2506` Mistral Small 3.2 (🆓 EU) — — — — — — — |
| `deepseek-v3-0324` DeepSeek V3 (🆓 EU) — — — — — — — |
| `gpt-oss-120b` GPT-OSS 120B (🆓 EU) — — — — — — — |

### `sealion`

_format: `openai` · auth: `apikey` · https://api.sea-lion.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `aisingapore/Llama-SEA-LION-v3.5-70B-R` Llama SEA-LION v3.5 70B R 131,072 — — — — — — |
| `aisingapore/Llama-SEA-LION-v3-70B-IT` Llama SEA-LION v3 70B IT 131,072 — — — — — — |
| `aisingapore/Gemma-SEA-LION-v4-27B-IT` Gemma SEA-LION v4 27B IT 131,072 — — — — — — |
| `aisingapore/Qwen-SEA-LION-v4.5-27B-IT` Qwen SEA-LION v4.5 27B IT 32,768 — — — — — — |
| `aisingapore/Qwen-SEA-LION-v4-32B-IT` Qwen SEA-LION v4 32B IT 32,768 — — — — — — |

### `sensenova`

_format: `openai` · auth: `apikey` · https://token.sensenova.cn/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `sensenova-6.7-flash-lite` SenseNova 6.7 Flash-Lite 262,144 65,536 ✓ — ✓ — — |
| `deepseek-v4-flash` DeepSeek V4 Flash 1,048,576 65,536 — ✓ — — interleaved: reasoning_content |
| `glm-5.2` GLM 5.2 1,048,576 65,536 — ✓ — — interleaved: reasoning_content |

### `siliconflow`

_format: `openai` · auth: `apikey` · https://api.siliconflow.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek-ai/DeepSeek-V3.2` DeepSeek V3.2 — — — — — — — |
| `deepseek-ai/DeepSeek-V3.2-Exp` DeepSeek V3.2 Exp — — — — — — — |
| `deepseek-ai/DeepSeek-V3.1` DeepSeek V3.1 — — — — — — — |
| `deepseek-ai/DeepSeek-V3.1-Terminus` DeepSeek V3.1 Terminus — — — — — — — |
| `deepseek-ai/DeepSeek-V3` DeepSeek V3 — — — — — — — |
| `deepseek-ai/DeepSeek-R1` DeepSeek R1 — — — — — — — |
| `deepseek-ai/deepseek-vl2` DeepSeek VL2 — — — — — — — |
| `nex-agi/DeepSeek-V3.1-Nex-N1` DeepSeek V3.1 Nex N1 — — — — — — — |
| `Qwen/Qwen3.6-35B-A3B` Qwen 3.6 35B A3B — — — — — — — |
| `Qwen/Qwen3.6-27B` Qwen 3.6 27B — — — — — — — |
| `Qwen/Qwen3.5-397B-A17B` Qwen 3.5 397B A17B — — — — — — — |
| `Qwen/Qwen3.5-122B-A10B` Qwen 3.5 122B A10B — — — — — — — |
| `Qwen/Qwen3.5-35B-A3B` Qwen 3.5 35B A3B — — — — — — — |
| `Qwen/Qwen3.5-27B` Qwen 3.5 27B — — — — — — — |
| `Qwen/Qwen3.5-9B` Qwen 3.5 9B — — — — — — — |
| `Qwen/Qwen3-Next-80B-A3B-Instruct` Qwen3 Next 80B Instruct — — — — — — — |
| `Qwen/Qwen3-Next-80B-A3B-Thinking` Qwen3 Next 80B Thinking — — — — — — — |
| `Qwen/Qwen3-235B-A22B` Qwen3 235B A22B — — — — — — — |
| `Qwen/Qwen3-235B-A22B-Instruct-2507` Qwen3 235B A22B Instruct — — — — — — — |
| `Qwen/Qwen3-235B-A22B-Thinking-2507` Qwen3 235B A22B Thinking — — — — — — — |
| `Qwen/Qwen3-32B` Qwen3 32B — — — — — — — |
| `Qwen/Qwen3-30B-A3B-Instruct-2507` Qwen3 30B A3B Instruct — — — — — — — |
| `Qwen/Qwen3-30B-A3B-Thinking-2507` Qwen3 30B A3B Thinking — — — — — — — |
| `Qwen/Qwen3-14B` Qwen3 14B — — — — — — — |
| `Qwen/Qwen3-8B` Qwen3 8B — — — — — — — |
| `Qwen/Qwen3-Coder-480B-A35B-Instruct` Qwen3 Coder 480B — — — — — — — |
| `Qwen/Qwen3-Coder-30B-A3B-Instruct` Qwen3 Coder 30B — — — — — — — |
| `Qwen/Qwen3-Omni-30B-A3B-Instruct` Qwen3 Omni 30B Instruct — — — — — — — |
| `Qwen/Qwen3-Omni-30B-A3B-Thinking` Qwen3 Omni 30B Thinking — — — — — — — |
| `Qwen/Qwen3-Omni-30B-A3B-Captioner` Qwen3 Omni 30B Captioner — — — — — — — |
| `Qwen/Qwen2.5-72B-Instruct` Qwen 2.5 72B — — — — — — — |
| `Qwen/Qwen2.5-72B-Instruct-128K` Qwen 2.5 72B 128K — — — — — — — |
| `Qwen/Qwen2.5-32B-Instruct` Qwen 2.5 32B — — — — — — — |
| `Qwen/Qwen2.5-14B-Instruct` Qwen 2.5 14B — — — — — — — |
| `Qwen/Qwen2.5-7B-Instruct` Qwen 2.5 7B — — — — — — — |
| `Qwen/Qwen2.5-VL-7B-Instruct` Qwen 2.5 VL 7B — — — — — — — |
| `zai-org/GLM-5.1` GLM 5.1 — — — — — — — |
| `zai-org/GLM-5` GLM 5 — — — — — — — |
| `zai-org/GLM-5V-Turbo` GLM 5V Turbo — — — — — — — |
| `zai-org/GLM-4.7` GLM 4.7 — — — — — — — |
| `zai-org/GLM-4.6` GLM 4.6 — — — — — — — |
| `zai-org/GLM-4.6V` GLM 4.6V — — — — — — — |
| `zai-org/GLM-4.5` GLM 4.5 — — — — — — — |
| `zai-org/GLM-4.5-Air` GLM 4.5 Air — — — — — — — |
| `zai-org/GLM-4.5V` GLM 4.5V — — — — — — — |
| `THUDM/GLM-4-32B-0414` GLM 4 32B — — — — — — — |
| `THUDM/GLM-4-9B-0414` GLM 4 9B — — — — — — — |
| `THUDM/GLM-Z1-32B-0414` GLM Z1 32B — — — — — — — |
| `THUDM/GLM-Z1-9B-0414` GLM Z1 9B — — — — — — — |
| `moonshotai/Kimi-K2.6` Kimi K2.6 — — — — — — — |
| `moonshotai/Kimi-K2.5` Kimi K2.5 — — — — — — — |
| `moonshotai/Kimi-K2-Instruct` Kimi K2 Instruct — — — — — — — |
| `moonshotai/Kimi-K2-Instruct-0905` Kimi K2 Instruct 0905 — — — — — — — |
| `moonshotai/Kimi-K2-Thinking` Kimi K2 Thinking — — — — — — — |
| `openai/gpt-oss-120b` GPT OSS 120B — — — — — — — |
| `openai/gpt-oss-20b` GPT OSS 20B — — — — — — — |
| `baidu/ERNIE-4.5-300B-A47B` ERNIE 4.5 300B — — — — — — — |
| `tencent/Hunyuan-A13B-Instruct` Hunyuan A13B — — — — — — — |
| `tencent/Hunyuan-MT-7B` Hunyuan MT 7B — — — — — — — |
| `tencent/Hy3-preview` Hunyuan Hy3 Preview — — — — — — — |
| `meta-llama/Meta-Llama-3.1-8B-Instruct` Llama 3.1 8B — — — — — — — |
| `MiniMaxAI/MiniMax-M2.5` MiniMax M2.5 — — — — — — — |
| `MiniMaxAI/MiniMax-M2.1` MiniMax M2.1 — — — — — — — |
| `inclusionAI/Ling-flash-2.0` Ling Flash 2.0 — — — — — — — |
| `inclusionAI/Ling-mini-2.0` Ling Mini 2.0 — — — — — — — |
| `inclusionAI/Ring-flash-2.0` Ring Flash 2.0 — — — — — — — |
| `google/gemma-4-31B-it` Gemma 4 31B — — — — — — — |
| `google/gemma-4-26B-A4B-it` Gemma 4 26B — — — — — — — |
| `ByteDance-Seed/Seed-OSS-36B-Instruct` Seed OSS 36B — — — — — — — |

### `snowflake`

_format: `openai` · auth: `apikey` · https://{account}.snowflakecomputing.com/api/v2_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `llama3.1-70b` llama3.1-70b — — — — — — — |
| `llama3.3-70b` llama3.3-70b — — — — — — — |
| `deepseek-r1` deepseek-r1 — — — — — — — |
| `claude-3-5-sonnet` claude-3-5-sonnet — — — — — — — |

### `sparkdesk`

_format: `openai` · auth: `apikey` · https://spark-api-open.xf-yun.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `4.0Ultra` Spark 4.0 Ultra 32,768 — — — — — — |
| `generalv3` Spark Pro 8,192 — — — — — — |
| `pro-128k` Spark Pro 128K 131,072 — — — — — — |
| `lite` Spark Lite 4,096 — — — — — — |

### `stepfun`

_format: `openai` · auth: `apikey` · https://api.stepfun.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `step-3.7-flash` Step 3.7 Flash 262,144 — — — — — — |
| `step-3.5-flash` Step 3.5 Flash 262,144 — — — — — — |
| `step-3.5-flash-2603` Step 3.5 Flash 2603 262,144 — — — — — — |
| `step-1o-turbo-vision` Step 1o Turbo Vision 32,768 — — — — — — |
| `step-1v` Step 1V — — — — — — — |

### `sumopod`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://ai.sumopod.com/v1/chat/completions · default context: 128,000_

_No static catalog — upstream model list is discovered live._

### `suno`

_format: `openai` · auth: `cookie` · https://studio-api.suno.ai/api/generate/v2/_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `chirp-fenix` Chirp V5.5 — — — — — — — |
| `chirp-crow` Chirp V5 — — — — — — — |
| `chirp-v4` Chirp V4 — — — — — — — |
| `chirp-v3-5` Chirp V3.5 — — — — — — — |

### `synthetic`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.synthetic.new/openai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `hf:openai/gpt-oss-120b` openai/gpt-oss-120b 131,072 65,536 ✓ ✓ — — aliases: syn:gpt-oss-120b |
| `hf:zai-org/GLM-5.2` zai-org/GLM-5.2 524,288 65,536 ✓ ✓ — — aliases: syn:large:text |
| `hf:moonshotai/Kimi-K2.7-Code` moonshotai/Kimi-K2.7-Code 262,144 65,536 ✓ ✓ ✓ — aliases: syn:large:vision |
| `hf:Qwen/Qwen3.6-27B` Qwen/Qwen3.6-27B 262,144 65,536 ✓ ✓ ✓ — aliases: syn:small:vision |
| `hf:MiniMaxAI/MiniMax-M3` MiniMaxAI/MiniMax-M3 262,144 65,536 ✓ ✓ ✓ — aliases: syn:minimax-m3 |
| `hf:zai-org/GLM-4.7-Flash` zai-org/GLM-4.7-Flash 196,608 65,536 ✓ ✓ — — aliases: syn:small:text |
| `hf:nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-NVFP4` nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-NVFP4 262,144 65,536 ✓ ✓ — — aliases: syn:nemotron-3-super |

### `t3-web`

_alias `t3chat` · format: `openai` · auth: `apikey` · https://t3.chat/api/chat_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `claude-opus-4` Claude Opus 4 (via t3.chat) — — — — — — — |
| `claude-sonnet-4` Claude Sonnet 4 (via t3.chat) — — — — — — — |
| `claude-haiku-4` Claude Haiku 4 (via t3.chat) — — — — — — — |
| `claude-3.7` Claude 3.7 Sonnet (via t3.chat) — — — — — — — |
| `gpt-5` GPT-5 (via t3.chat) — — — — — — — |
| `gpt-4o` GPT-4o (via t3.chat) — — — — — — — |
| `gpt-4.1` GPT-4.1 (via t3.chat) — — — — — — — |
| `o3` o3 (via t3.chat) — — — — — — — |
| `o4-mini` o4-mini (via t3.chat) — — — — — — — |
| `gemini-2.5-pro` Gemini 2.5 Pro (via t3.chat) — — — — — — — |
| `gemini-2.5-flash` Gemini 2.5 Flash (via t3.chat) — — — — — — — |
| `deepseek-r1` DeepSeek R1 (via t3.chat) — — — ✓ — — — |
| `deepseek-v3` DeepSeek V3 (via t3.chat) — — — — — — — |
| `grok-3` Grok 3 (via t3.chat) — — — — — — — |
| `grok-3-mini` Grok 3 Mini (via t3.chat) — — — — — — — |
| `llama-4-maverick` Llama 4 Maverick (via t3.chat) — — — — — — — |
| `llama-4-scout` Llama 4 Scout (via t3.chat) — — — — — — — |
| `llama-3.3-70b` Llama 3.3 70B (via t3.chat) — — — — — — — |
| `devstral` Devstral (via t3.chat) — — — — — — — |
| `mistral-large` Mistral Large (via t3.chat) — — — — — — — |
| `qwen3-235b` Qwen3 235B (via t3.chat) — — — ✓ — — — |
| `qwen3-32b` Qwen3 32B (via t3.chat) — — — ✓ — — — |
| `kimi-k2` Kimi K2 (via t3.chat) — — — — — — — |

### `tencent`

_format: `openai` · auth: `apikey` · https://api.hunyuan.cloud.tencent.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `hunyuan-turbos-latest` Hunyuan TurboS Latest 200,000 — — — — — — |
| `hunyuan-t1-latest` Hunyuan T1 Latest 256,000 — — — — — — |
| `hunyuan-pro` Hunyuan Pro — — — — — — — |
| `hunyuan-vision` Hunyuan Vision — — — — — — — |
| `hunyuan-functioncall` Hunyuan FunctionCall — — — — — — — |
| `hunyuan-lite` Hunyuan Lite — — — — — — — |

### `theoldllm`

_alias `tllm` · format: `openai` · auth: `none` · **passthrough** — accepts any model id · https://theoldllm.vercel.app/api/chatgpt · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `GPT_5_4` GPT-5.4 (The Old LLM 🆓) 400,000 — — — — — — |
| `GPT_5_3` GPT-5.3 (The Old LLM 🆓) 400,000 — — — — — — |
| `GPT_5_2` GPT-5.2 (The Old LLM 🆓) 400,000 — — — — — — |
| `GPT_5_1` GPT-5.1 (The Old LLM 🆓) 400,000 — — — — — — |
| `GPT_5` GPT-5 (The Old LLM 🆓) 400,000 — — — — — — |
| `GPT_o4_mini` o4-mini (The Old LLM 🆓) — — — — — — — |
| `GPT_o3_mini` o3-mini (The Old LLM 🆓) — — — — — — — |
| `gemini_3_pro` Gemini 3 Pro (The Old LLM 🆓) 1,000,000 — — — — — — |
| `gemini_2_5_pro` Gemini 2.5 Pro (The Old LLM 🆓) 1,000,000 — — — — — — |
| `gemini_2_0_flash` Gemini 2.0 Flash (The Old LLM 🆓) 1,000,000 — — — — — — |
| `gemini_1_5_flash` Gemini 1.5 Flash (The Old LLM 🆓) 1,000,000 — — — — — — |
| `CLAUDE_4_6_OPUS` Claude 4.6 Opus (The Old LLM 🆓) 200,000 — — — — — — |
| `CLAUDE_4_6_SONNET` Claude 4.6 Sonnet (The Old LLM 🆓) 200,000 — — — — — — |
| `CLAUDE_4_5_HAIKU` Claude 4.5 Haiku (The Old LLM 🆓) 200,000 — — — — — — |
| `openrouter_gpt_4_o` GPT-4o (The Old LLM 🆓) — — — — — — — |
| `openrouter_gpt_4_o_mini` GPT-4o mini (The Old LLM 🆓) — — — — — — — |
| `openrouter_grok_4` Grok 4 (The Old LLM 🆓) — — — — — — — |
| `together_deepseek_v3` DeepSeek V3 (The Old LLM 🆓) — — — — — — — |
| `openrouter_deepseek_r1` DeepSeek R1 (The Old LLM 🆓) — — — — — — — |
| `sonar-pro` Sonar Pro (The Old LLM 🆓) — — — — — — — |
| `GPT_4o` GPT-4o (The Old LLM 🆓) — — — — — — — |
| `claude_opus_4` Claude Opus 4 (The Old LLM 🆓) 200,000 — — — — — — |
| `claude_sonnet_4` Claude Sonnet 4 (The Old LLM 🆓) 200,000 — — — — — — |
| `claude_haiku_3_5` Claude Haiku 3.5 (The Old LLM 🆓) 200,000 — — — — — — |
| `deepseek_v4` DeepSeek V4 (The Old LLM 🆓) 200,000 — — — — — — |
| `gemini_3_flash` Gemini 3 Flash (The Old LLM 🆓) 1,000,000 — — — — — — |

### `together`

_format: `openai` · auth: `apikey` · https://api.together.xyz/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `meta-llama/Llama-3.3-70B-Instruct-Turbo-Free` Llama 3.3 70B Turbo (🆓 Free) — — — — — — — |
| `meta-llama/Llama-Vision-Free` Llama Vision (🆓 Free) — — — — — — — |
| `deepseek-ai/DeepSeek-R1-Distill-Llama-70B-Free` DeepSeek R1 Distill 70B (🆓 Free) — — — — — — — |
| `meta-llama/Llama-3.3-70B-Instruct-Turbo` Llama 3.3 70B Turbo — — — — — — — |
| `deepseek-ai/DeepSeek-R1` DeepSeek R1 — — — — — — — |
| `Qwen/Qwen3-235B-A22B` Qwen3 235B — — — — — — — |
| `meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8` Llama 4 Maverick — — — — — — — |

### `tokenrouter`

_alias `trk` · format: `openai` · auth: `apikey` · https://api.tokenrouter.com/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `minimax-3` MiniMax 3 (free, TokenRouter) 128,000 — ✓ — — — — |
| `deepseek-v4-pro` DeepSeek V4 Pro (TokenRouter) 163,840 — ✓ ✓ — — — |
| `deepseek-v4-flash` DeepSeek V4 Flash (TokenRouter) 163,840 — ✓ ✓ — — — |

### `trae`

_alias `tr` · format: `openai` · auth: `oauth` · https://core-normal.trae.ai/api/remote/v1 · default context: 272,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `auto` Auto (Code · Server Picks) — — — — — — — |
| `work` Work (Auto · fast) — — — — — — — |
| `gemini-3.1-pro` Gemini 3.1 Pro — — — — — — — |
| `gemini-3-flash-solo` Gemini 3 Flash — — — — — — — |
| `minimax-m3` MiniMax M3 1,048,576 — — — ✓ — — |
| `minimax-m2.7` MiniMax M2.7 — — — — — — — |
| `kimi-k2.5` Kimi K2.5 — — — — — — — |
| `gpt-5.4` GPT 5.4 — — — — — — — |
| `gpt-5.2` GPT 5.2 — — — — — — — |

### `typhoon`

_format: `openai` · auth: `apikey` · https://api.opentyphoon.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `typhoon-v2.5-30b-a3b-instruct` Typhoon v2.5 30B A3B Instruct 131,072 — — — — — — |

### `udio`

_format: `openai` · auth: `apikey` · https://www.udio.com/api/generate-proxy_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `udio-default` Udio Default — — — — — — — |

### `uncloseai`

_alias `unc` · format: `openai` · auth: `optional` · https://hermes.ai.unturf.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `adamo1139/Hermes-3-Llama-3.1-8B-FP8-Dynamic` Hermes 3 Llama 3.1 8B (🆓 Free) — — — — — — — |
| `qwen3.6:27b` Qwen3 Coder 27B (🆓 Free) — — — — — — — |
| `gemma4:31b` Gemma 4 31B (🆓 Free) — — — — — — — |

### `upstage`

_format: `openai` · auth: `apikey` · https://api.upstage.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `solar-pro3` solar-pro3 — — — — — — — |
| `solar-mini` solar-mini — — — — — — — |

### `v0-vercel`

_alias `v0` · format: `openai` · auth: `apikey` · https://api.v0.dev/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `v0-1.0-md` v0-1.0-md — — — — — — — |
| `v0-1.5-lg` v0-1.5-lg — — — — — — — |
| `v0-1.5-md` v0-1.5-md — — — — — — — |

### `venice`

_format: `openai` · auth: `apikey` · https://api.venice.ai/api/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `venice-latest` venice-latest — — — — — — — |

### `veoaifree-web`

_alias `veo-free` · format: `openai` · auth: `none` · https://veoaifree.com/wp-admin/admin-ajax.php_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `veo` VEO 3.1 — — — — — — — |
| `seedance` Seedance — — — — — — — |

### `vercel-ai-gateway`

_alias `vag` · format: `openai` · auth: `apikey` · https://ai-gateway.vercel.sh/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `openai/gpt-4.1` openai/gpt-4.1 — — — — — — — |
| `anthropic/claude-4-sonnet` anthropic/claude-4-sonnet — — — — — — — |
| `google/gemini-2.5-pro` google/gemini-2.5-pro — — — — — — — |
| `moonshotai/kimi-k2` moonshotai/kimi-k2 — — — — — — — |
| `vercel/v0-1.5-md` vercel/v0-1.5-md — — — — — — — |

### `vertex`

_format: `gemini` · auth: `apikey` · https://us-central1-aiplatform.googleapis.com/v1/projects_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `gemini-3.1-pro-preview` Gemini 3.1 Pro Preview (Vertex) — — — — — — — |
| `gemini-3.1-flash-lite` Gemini 3.1 Flash Lite (Vertex) — — — — — — — |
| `gemini-3-flash-preview` Gemini 3 Flash Preview (Vertex) — — — — — — — |
| `gemma-4-31b-it` Gemma 4 31B (Vertex) — — — — — — — |
| `DeepSeek-V4-Flash` DeepSeek V4 Flash (Vertex Partner) — — — — — — — |
| `DeepSeek-V4-Pro` DeepSeek V4 Pro (Vertex Partner) — — — — — — — |
| `Qwen3.6-35B-A3B` Qwen3.6 35B A3B (Vertex Partner) — — — — — — — |
| `GLM-5.1-FP8` GLM-5.1 (Vertex Partner) — — — — — — — |
| `claude-opus-4-7` Claude Opus 4.7 (Vertex) — — — — — — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 (Vertex) — — — — — — — |

### `vertex-partner`

_alias `vp` · format: `gemini` · auth: `apikey` · https://us-central1-aiplatform.googleapis.com/v1/projects_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `DeepSeek-V4-Flash` DeepSeek V4 Flash — — — — — — — |
| `DeepSeek-V4-Pro` DeepSeek V4 Pro — — — — — — — |
| `Qwen3.6-35B-A3B` Qwen 3.6 35B A3B — — — — — — — |
| `GLM-5.1-FP8` GLM 5.1 — — — — — — — |
| `claude-opus-4-8` Claude Opus 4.8 — — — — — — — |
| `claude-opus-4-7` Claude Opus 4.7 — — — — — — — |
| `claude-opus-4-6` Claude Opus 4.6 — — — — — — — |
| `claude-sonnet-4-6` Claude Sonnet 4.6 — — — — — — — |

### `volcengine`

_format: `openai` · auth: `apikey` · https://ark.cn-beijing.volces.com/api/v3/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek-v3-2-251201` deepseek-v3-2-251201 — — — — — — — |
| `doubao-seed-2-0-pro-260215` doubao-seed-2-0-pro-260215 — — — — — — — |
| `doubao-seed-2-0-code-preview-260215` doubao-seed-2-0-code-preview-260215 — — — — — — — |
| `kimi-k2-5-260127` kimi-k2-5-260127 — — — — — — — |
| `glm-4-7-251222` glm-4-7-251222 — — — — — — — |
| `DeepSeek-V4-Flash` DeepSeek-V4-Flash — — — — — — — |
| `DeepSeek-V4-Pro` DeepSeek-V4-Pro — — — — — — — |

### `wafer`

_format: `claude` · auth: `apikey` · https://pass.wafer.ai/v1/messages_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `DeepSeek-V4-Pro` DeepSeek V4 Pro — — — — — — — |
| `MiniMax-M2.7` MiniMax M2.7 — — — — — — — |
| `Qwen3.5-397B-A17B` Qwen3.5 397B A17B — — — — — — — |
| `GLM-5.1` GLM 5.1 — — — — — — — |

### `wandb`

_format: `openai` · auth: `apikey` · https://api.inference.wandb.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `openai/gpt-oss-120b` openai/gpt-oss-120b — — — — — — — |
| `Qwen/Qwen3-Coder-480B-A35B-Instruct` Qwen/Qwen3-Coder-480B-A35B-Instruct — — — — — — — |
| `deepseek-ai/DeepSeek-V3.1` deepseek-ai/DeepSeek-V3.1 — — — — — — — |

### `windsurf`

_alias `ws` · format: `windsurf` · auth: `oauth` · https://server.self-serve.windsurf.com · default context: 200,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `swe-1.6-fast` SWE-1.6 Fast — — — — — — — |
| `swe-1.6` SWE-1.6 — — — — — — — |
| `swe-1.5-fast` SWE-1.5 Fast — — — — — — — |
| `swe-1.5` SWE-1.5 — — — — — — — |
| `claude-opus-4.7-max` Claude Opus 4.7 Max 200,000 — — — — — — |
| `claude-opus-4.7-xhigh` Claude Opus 4.7 XHigh 200,000 — — — — — — |
| `claude-opus-4.7-high` Claude Opus 4.7 High 200,000 — — — — — — |
| `claude-opus-4.7-medium` Claude Opus 4.7 Medium 200,000 — — — — — — |
| `claude-opus-4.7-low` Claude Opus 4.7 Low 200,000 — — — — — — |
| `claude-opus-4.7-review` Claude Opus 4.7 Review 200,000 — — — — — — |
| `claude-sonnet-4.6-thinking-1m` Claude Sonnet 4.6 Thinking 1M 1,000,000 — — — — — — |
| `claude-sonnet-4.6-1m` Claude Sonnet 4.6 1M 1,000,000 — — — — — — |
| `claude-sonnet-4.6-thinking` Claude Sonnet 4.6 Thinking 200,000 — — — — — — |
| `claude-sonnet-4.6` Claude Sonnet 4.6 200,000 — — — — — — |
| `claude-opus-4.6-thinking` Claude Opus 4.6 Thinking 200,000 — — — — — — |
| `claude-opus-4.6` Claude Opus 4.6 200,000 — — — — — — |
| `claude-opus-4.5-thinking` Claude Opus 4.5 Thinking 200,000 — — — — — — |
| `claude-opus-4.5` Claude Opus 4.5 200,000 — — — — — — |
| `claude-sonnet-4.5-thinking` Claude Sonnet 4.5 Thinking 200,000 — — — — — — |
| `claude-sonnet-4.5` Claude Sonnet 4.5 200,000 — — — — — — |
| `claude-haiku-4.5` Claude Haiku 4.5 200,000 — — — — — — |
| `gpt-5.5-xhigh-fast` GPT-5.5 XHigh Fast 200,000 — — — — — — |
| `gpt-5.5-xhigh` GPT-5.5 XHigh 200,000 — — — — — — |
| `gpt-5.5-high-fast` GPT-5.5 High Fast 200,000 — — — — — — |
| `gpt-5.5-high` GPT-5.5 High 200,000 — — — — — — |
| `gpt-5.5-medium-fast` GPT-5.5 Medium Fast 200,000 — — — — — — |
| `gpt-5.5-medium` GPT-5.5 Medium 200,000 — — — — — — |
| `gpt-5.5-low-fast` GPT-5.5 Low Fast 200,000 — — — — — — |
| `gpt-5.5-low` GPT-5.5 Low 200,000 — — — — — — |
| `gpt-5.5-none-fast` GPT-5.5 None Fast 200,000 — — — — — — |
| `gpt-5.5-none` GPT-5.5 None 200,000 — — — — — — |
| `gpt-5.4-xhigh-fast` GPT-5.4 XHigh Fast 200,000 — — — — — — |
| `gpt-5.4-xhigh` GPT-5.4 XHigh 200,000 — — — — — — |
| `gpt-5.4-high-fast` GPT-5.4 High Fast 200,000 — — — — — — |
| `gpt-5.4-high` GPT-5.4 High 200,000 — — — — — — |
| `gpt-5.4-medium-fast` GPT-5.4 Medium Fast 200,000 — — — — — — |
| `gpt-5.4-medium` GPT-5.4 Medium 200,000 — — — — — — |
| `gpt-5.4-low-fast` GPT-5.4 Low Fast 200,000 — — — — — — |
| `gpt-5.4-low` GPT-5.4 Low 200,000 — — — — — — |
| `gpt-5.4-none-fast` GPT-5.4 None Fast 200,000 — — — — — — |
| `gpt-5.4-none` GPT-5.4 None 200,000 — — — — — — |
| `gpt-5.4-mini-xhigh` GPT-5.4 Mini XHigh 128,000 — — — — — — |
| `gpt-5.4-mini-high` GPT-5.4 Mini High 128,000 — — — — — — |
| `gpt-5.4-mini-medium` GPT-5.4 Mini Medium 128,000 — — — — — — |
| `gpt-5.4-mini-low` GPT-5.4 Mini Low 128,000 — — — — — — |
| `gpt-5.3-codex-xhigh-fast` GPT-5.3 Codex XHigh Fast 200,000 — — — — — — |
| `gpt-5.3-codex-xhigh` GPT-5.3 Codex XHigh 200,000 — — — — — — |
| `gpt-5.3-codex-high-fast` GPT-5.3 Codex High Fast 200,000 — — — — — — |
| `gpt-5.3-codex-high` GPT-5.3 Codex High 200,000 — — — — — — |
| `gpt-5.3-codex-medium-fast` GPT-5.3 Codex Medium Fast 200,000 — — — — — — |
| `gpt-5.3-codex-medium` GPT-5.3 Codex Medium 200,000 — — — — — — |
| `gpt-5.3-codex-low-fast` GPT-5.3 Codex Low Fast 200,000 — — — — — — |
| `gpt-5.3-codex-low` GPT-5.3 Codex Low 200,000 — — — — — — |
| `gpt-5.2-xhigh` GPT-5.2 XHigh 200,000 — — — — — — |
| `gpt-5.2-high` GPT-5.2 High 200,000 — — — — — — |
| `gpt-5.2-medium` GPT-5.2 Medium 200,000 — — — — — — |
| `gpt-5.2-low` GPT-5.2 Low 200,000 — — — — — — |
| `gpt-5.2-none` GPT-5.2 None 200,000 — — — — — — |
| `gpt-5` GPT-5 200,000 — — — — — — |
| `gpt-4.1` GPT-4.1 200,000 — — — — — — |
| `gpt-4.1-mini` GPT-4.1 Mini 128,000 — — — — — — |
| `gpt-4.1-nano` GPT-4.1 Nano 32,000 — — — — — — |
| `gpt-4o` GPT-4o 128,000 — — — — — — |
| `gpt-4o-mini` GPT-4o Mini 128,000 — — — — — — |
| `gemini-3.1-pro-high` Gemini 3.1 Pro High 1,000,000 — — — — — — |
| `gemini-3.1-pro-low` Gemini 3.1 Pro Low 1,000,000 — — — — — — |
| `gemini-3.0-flash-high` Gemini 3 Flash High 1,000,000 — — — — — — |
| `gemini-3.0-flash-medium` Gemini 3 Flash Medium 1,000,000 — — — — — — |
| `gemini-3.0-flash-low` Gemini 3 Flash Low 1,000,000 — — — — — — |
| `gemini-3.0-flash-minimal` Gemini 3 Flash Minimal 1,000,000 — — — — — — |
| `gemini-2.5-pro` Gemini 2.5 Pro 1,000,000 — — — — — — |
| `deepseek-v4` DeepSeek V4 64,000 — — — — — — |
| `kimi-k2.6` Kimi K2.6 131,000 — — — — — — |
| `kimi-k2.5` Kimi K2.5 131,000 — — — — — — |
| `glm-5.1` GLM-5.1 128,000 — — — — — — |

### `writer`

_format: `openai` · auth: `apikey` · https://api.writer.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `palmyra-x5` Palmyra X5 1,048,576 — — — — — — |
| `palmyra-x4` Palmyra X4 131,072 — — — — — — |

### `x5lab`

_format: `openai` · auth: `apikey` · **passthrough** — accepts any model id · https://api.x5lab.dev/v1/chat/completions · default context: 128,000_

_No static catalog — upstream model list is discovered live._

### `xai`

_format: `openai` · auth: `apikey` · https://api.x.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `grok-4.3` Grok 4.3 — — — — — — — |
| `grok-build-0.1` Grok Build 0.1 256,000 — — — — — — |
| `grok-4.20-multi-agent-0309` Grok 4.20 Multi Agent — — — — — openai-responses — |
| `grok-4.20-0309-reasoning` Grok 4.20 Reasoning — — — — — — — |
| `grok-4.20-0309-non-reasoning` Grok 4.20 — — — — — — — |

### `xai-oauth`

_alias `xao` · format: `openai` · auth: `oauth` · **passthrough** — accepts any model id · https://api.x.ai/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `grok-4.5` Grok 4.5 500,000 — — — — — — |
| `grok-4.3` Grok 4.3 — — — — — — — |
| `grok-build-0.1` Grok Build 0.1 256,000 — — — — — — |
| `grok-4.20-multi-agent-0309` Grok 4.20 Multi Agent — — — — — openai-responses — |
| `grok-4.20-0309-reasoning` Grok 4.20 Reasoning — — — — — — — |
| `grok-4.20-0309-non-reasoning` Grok 4.20 — — — — — — — |

### `xiaomi-mimo`

_alias `mimo` · format: `openai` · auth: `apikey` · https://api.xiaomimimo.com/v1_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `mimo-v2.5-pro` MiMo-V2.5-Pro 1,048,576 131,072 — — — — — |
| `mimo-v2.5` MiMo-V2.5 1,048,576 131,072 — — — — — |

### `xiaomi-mimo-token-plan`

_alias `mimotp` · format: `openai` · auth: `apikey` · https://token-plan-sgp.xiaomimimo.com/v1_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `mimo-v2.5-pro` MiMo-V2.5-Pro 1,048,576 131,072 — — — — — |
| `mimo-v2.5` MiMo-V2.5 1,048,576 131,072 — — — — — |

### `yi`

_format: `openai` · auth: `apikey` · https://api.lingyiwanwu.com/v1/chat/completions_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `yi-large` Yi Large — — — — — — — |

### `yuanbao-web`

_alias `ybw` · format: `openai` · auth: `apikey` · https://yuanbao.tencent.com/api/chat_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek-v3` DeepSeek V3 (via Yuanbao) — — — — — — — |
| `deepseek-r1` DeepSeek R1 (via Yuanbao) — — — ✓ — — — |
| `hunyuan` Hunyuan (via Yuanbao) — — — — — — — |
| `hunyuan-t1` Hunyuan T1 (via Yuanbao) — — — ✓ — — — |
| `deepseek-v3-search` DeepSeek V3 + Web Search (via Yuanbao) — — — — — — — |
| `deepseek-r1-search` DeepSeek R1 + Web Search (via Yuanbao) — — — ✓ — — — |
| `hunyuan-search` Hunyuan + Web Search (via Yuanbao) — — — — — — — |
| `hunyuan-t1-search` Hunyuan T1 + Web Search (via Yuanbao) — — — ✓ — — — |

### `zai`

_format: `claude` · auth: `apikey` · https://api.z.ai/api/anthropic/v1/messages_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `glm-5.2` GLM 5.2 — — — — — — — |
| `glm-5.1` GLM 5.1 — — — — — — — |
| `glm-5` GLM 5 — — — — — — — |
| `glm-5-turbo` GLM 5 Turbo — — — — — — — |
| `glm-4.7-flash` GLM 4.7 Flash — — — — — — — |
| `glm-4.7` GLM 4.7 — — — — — — — |

### `zai-web`

_alias `zw` · format: `openai` · auth: `apikey` · https://chat.z.ai_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `glm-4.6` GLM-4.6 — — — — — — — |
| `glm-4.5` GLM-4.5 — — — — — — — |
| `glm-4.5v` GLM-4.5V (Vision) — — — — — — — |

### `zed-hosted`

_format: `openai` · auth: `oauth` · **passthrough** — accepts any model id · https://cloud.zed.dev/completions_

_No static catalog — upstream model list is discovered live._

### `zenmux`

_alias `zm` · format: `openai` · auth: `apikey` · https://zenmux.ai/api/v1/chat/completions · default context: 128,000_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `google/gemini-3.1-pro-preview` Gemini 3.1 Pro Preview (ZenMux) 1,048,576 — ✓ ✓ ✓ — — |
| `google/gemini-3-flash-preview` Gemini 3 Flash Preview (ZenMux) 1,048,576 — ✓ ✓ ✓ — — |
| `openai/gpt-5` GPT-5 (ZenMux) 400,000 — ✓ ✓ ✓ — — |
| `anthropic/claude-sonnet-4.5` Claude Sonnet 4.5 (ZenMux) 200,000 — ✓ ✓ ✓ — — |
| `anthropic/claude-opus-4.5` Claude Opus 4.5 (ZenMux) 200,000 — ✓ ✓ ✓ — — |
| `deepseek/deepseek-chat` DeepSeek V3.2 Chat (ZenMux) 128,000 — ✓ — — — — |
| `x-ai/grok-4.1-fast` Grok 4.1 Fast (ZenMux) 131,072 — ✓ ✓ — — — |
| `mistralai/mistral-large-2512` Mistral Large 2512 (ZenMux) 128,000 — ✓ — ✓ — — |
| `z-ai/glm-4.6v-flash` GLM 4.6V Flash (ZenMux) 128,000 — ✓ — ✓ — — |

### `zenmux-free`

_alias `zmf` · format: `openai` · auth: `apikey` · https://zenmux.ai/api/anthropic/v1/messages_

| Model ID | Name | Context | Max output | Tools | Reasoning | Vision | Target format | Notes |
|----------|------|---------|------------|-------|-----------|--------|---------------|-------|
| `deepseek/deepseek-chat` DeepSeek V3.2 (Non-thinking) — — — — — — — |
| `deepseek/deepseek-reasoner` DeepSeek V3.2 (Thinking) — — — ✓ — — — |
| `deepseek/deepseek-v4-pro` DeepSeek V4 Pro — — — ✓ — — — |
| `kuaishou/kat-coder-pro-v1-free` KAT Coder Pro V1 Free — — — — — — — |
| `z-ai/glm-4.7-flash-free` GLM 4.7 Flash Free — — — — — — — |
| `stepfun/step-3.5-flash-free` Step 3.5 Flash Free — — — — — — — |
| `inclusionai/ling-1t` Ling 1T — — — — — — — |
| `inclusionai/ling-mini-2.0` Ling Mini 2.0 — — — — — — — |
| `inclusionai/ring-1t` Ring 1T — — — — — — — |
| `sapiens-ai/agnes-1.5-lite` Agnes 1.5 Lite — — — — — — — |
| `sapiens-ai/agnes-1.5-pro` Agnes 1.5 Pro — — — — — — — |

## 2. Image Generation Models

Models: **234**

| Model ID | Name | Provider | Supported sizes | Input modalities | Notes |
| ---- | ---- | ---- | ---- | ---- | ---- |
| adobe-firefly/flux-2 | Firefly Flux 2 | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/flux-pro | Firefly Flux 1.1 Pro | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/flux-ultra | Firefly Flux 1.1 Ultra | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/gpt-image | Firefly GPT Image 2 | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/gpt-image-1.5 | Firefly GPT Image 1.5 | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/gpt-image-2 | Firefly GPT Image 2 | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/nano-banana | Firefly Gemini 2.5 (Nano Banana) | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/nano-banana-2 | Firefly Gemini 3.1 (Nano Banana 2) | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/nano-banana-pro | Firefly Gemini 3.0 (Nano Banana Pro) | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/runway-gen4-image | Firefly Runway Gen-4 Image | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/seedream-4 | Firefly Seedream 4.0 | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| adobe-firefly/seedream-5-lite | Firefly Seedream 5.0 Lite | adobe-firefly | 1:1, 16:9, 9:16, 4:3, 3:4, 1024x1024, 1792x1024, 1024x1792 | text, image | — |
| alibaba/qwen-image-2.0 | Qwen Image 2.0 | alibaba | 1024x1024, 1280x1280, 2048x2048 | text, image | — |
| alibaba/qwen-image-2.0-pro-2026-06-22 | Qwen Image 2.0 Pro (2026-06-22) | alibaba | 1024x1024, 1280x1280, 2048x2048 | text, image | — |
| alibaba/qwen-image-3.0-pro | Qwen Image 3.0 Pro | alibaba | 1024x1024, 1280x1280, 2048x2048 | text, image | — |
| alibaba/wan2.6-t2i | Wan 2.6 T2I | alibaba | 1024x1024, 1280x1280, 2048x2048 | text | — |
| alibaba/z-image-turbo | Z-Image Turbo | alibaba | 1024x1024, 1280x1280, 2048x2048 | text | — |
| antigravity/gemini-3.1-flash-image | Gemini 3.1 Flash Image | antigravity | 1024x1024 | text | — |
| bailian-coding-plan/qwen-image-2.0 | Qwen Image 2.0 | bailian-coding-plan | 1024x1024, 2048x2048 | text, image | — |
| bailian-coding-plan/qwen-image-2.0-pro | Qwen Image 2.0 Pro | bailian-coding-plan | 1024x1024, 2048x2048 | text, image | — |
| bailian-coding-plan/wan2.7-image | Wan 2.7 Image | bailian-coding-plan | 1024x1024, 2048x2048 | text, image | — |
| bailian-coding-plan/wan2.7-image-pro | Wan 2.7 Image Pro | bailian-coding-plan | 1024x1024, 2048x2048 | text, image | — |
| black-forest-labs/flux-2-flex | FLUX.2 Flex | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text | — |
| black-forest-labs/flux-2-klein-4b | flux 2 Klein 4B | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text | — |
| black-forest-labs/flux-2-klein-9b | flux 2 Klein 9B | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text | — |
| black-forest-labs/flux-2-max | FLUX.2 Max | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text | — |
| black-forest-labs/flux-2-pro | FLUX.2 Pro | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text | — |
| black-forest-labs/flux-dev | flux-dev | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text | — |
| black-forest-labs/flux-kontext-max | flux-kontext-max | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| black-forest-labs/flux-kontext-pro | flux-kontext-pro | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| black-forest-labs/flux-pro | flux-pro | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text | — |
| black-forest-labs/flux-pro-1.1 | flux-pro-1.1 | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text | — |
| black-forest-labs/flux-pro-1.1-ultra | flux-pro-1.1-ultra | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text | — |
| flux-2-flex | FLUX.2 Flex | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| flux-2-max | FLUX.2 Max | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| flux-2-pro | FLUX.2 Pro | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| flux-kontext | FLUX Kontext Pro | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| flux-kontext-max | FLUX Kontext Max | black-forest-labs | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| chatgpt-web/gpt-5.5 | GPT-5.5 Instant (ChatGPT Web Image) | chatgpt-web | 1024x1024, 1024x1536, 1536x1024 | text | — |
| cheaperinference/grok-imagine | Grok Imagine (Cheaper Inference) | cheaperinference | 1024x1024, 2048x2048, 4096x4096 | text | — |
| cheaperinference/nano-banana-2 | Nano Banana 2 (Cheaper Inference) | cheaperinference | 1024x1024, 2048x2048, 4096x4096 | text | — |
| cheaperinference/nano-banana-pro | Nano Banana Pro (Cheaper Inference) | cheaperinference | 1024x1024, 2048x2048, 4096x4096 | text | — |
| codex/gpt-5.6-luna | GPT 5.6 Luna (Codex Image) | codex | 1024x1024, 1024x1536, 1536x1024 | text | — |
| codex/gpt-5.6-sol | GPT 5.6 Sol (Codex Image) | codex | 1024x1024, 1024x1536, 1536x1024 | text | — |
| codex/gpt-5.6-terra | GPT 5.6 Terra (Codex Image) | codex | 1024x1024, 1024x1536, 1536x1024 | text | — |
| comfyui/flux-dev | FLUX Dev | comfyui | 512x512, 768x768, 1024x1024 | text | — |
| comfyui/sdxl | SDXL | comfyui | 512x512, 768x768, 1024x1024 | text | — |
| fal-ai/bria/text-to-image/3.2 | Bria 3.2 | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/bytedance/dreamina/v3.1/text-to-image | Dreamina V3.1 | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/bytedance/seedream/v4.5/text-to-image | SeeDream V4.5 | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/flux-2-flex | FLUX.2 Flex | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/flux-2-max | FLUX.2 Max | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/flux-2-pro | FLUX.2 Pro | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/ideogram/v3 | Ideogram V3 | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/nano-banana-2 | Nano Banana 2 | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/nano-banana-pro | Nano Banana Pro | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/recraft/v4/pro/text-to-image | Recraft V4 Pro via Fal | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/recraft/v4/text-to-image | Recraft V4 via Fal | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fal-ai/fal-ai/stable-diffusion-v35-medium | Stable Diffusion v3.5 Medium | fal-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| fireworks/accounts/fireworks/flux-1-schnell-fp8 | FLUX.1 schnell | fireworks | 1024x1024, 512x512 | text | — |
| fireworks/accounts/fireworks/flux-kontext-max | FLUX Kontext Max | fireworks | 1024x1024, 512x512 | text | — |
| fireworks/accounts/fireworks/flux-kontext-pro | FLUX Kontext Pro | fireworks | 1024x1024, 512x512 | text | — |
| fireworks/accounts/fireworks/models/flux-1-dev-fp8 | FLUX 1 Dev FP8 | fireworks | 1024x1024, 512x512 | text | — |
| fireworks/accounts/fireworks/models/stable-diffusion-xl-1024-v1-0 | SDXL 1024 v1.0 | fireworks | 1024x1024, 512x512 | text | — |
| freepik/editorial_portraits | Mystic Editorial Portraits | freepik | 1024x1024, 1024x1792, 1792x1024 | text | — |
| freepik/flexible | Mystic Flexible | freepik | 1024x1024, 1024x1792, 1792x1024 | text | — |
| freepik/fluid | Mystic Fluid (Imagen 3) | freepik | 1024x1024, 1024x1792, 1792x1024 | text | — |
| freepik/realism | Mystic Realism | freepik | 1024x1024, 1024x1792, 1792x1024 | text | — |
| freepik/super_real | Mystic Super Real | freepik | 1024x1024, 1024x1792, 1792x1024 | text | — |
| freepik/zen | Mystic Zen | freepik | 1024x1024, 1024x1792, 1792x1024 | text | — |
| gemini/imagen-4.0-fast-generate-001 | Imagen 4 Fast | gemini | 1024x1024, 1792x1024, 1024x1792 | text | — |
| gemini/imagen-4.0-generate-001 | Imagen 4 | gemini | 1024x1024, 1792x1024, 1024x1792 | text | — |
| gemini/imagen-4.0-ultra-generate-001 | Imagen 4 Ultra | gemini | 1024x1024, 1792x1024, 1024x1792 | text | — |
| haiper/gen2 | Gen 2 Image | haiper | 16:9, 9:16, 1:1, 4:3, 3:4 | text | — |
| huggingface/black-forest-labs/FLUX.1-dev | FLUX.1 Dev (HF) | huggingface | 1024x1024 | text | — |
| huggingface/black-forest-labs/FLUX.1-schnell | FLUX.1 Schnell (HF) | huggingface | 1024x1024 | text | — |
| huggingface/stabilityai/stable-diffusion-xl-base-1.0 | Stable Diffusion XL (HF) | huggingface | 1024x1024 | text | — |
| hyperbolic/SDXL1.0-base | No Model yet | hyperbolic | 1024x1024 | text | — |
| ideogram/V_2A | Ideogram V2A | ideogram | 1024x1024, 1024x1792, 1792x1024 | text | — |
| ideogram/V_3 | Ideogram V3 | ideogram | 1024x1024, 1024x1792, 1792x1024 | text | — |
| kie/flux/2-image-to-image | Flux 2 I2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/flux/2-pro-image-to-image | Flux 2 Pro I2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/flux/2-pro-text-to-image | Flux 2 Pro T2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/flux/2-text-to-image | Flux 2 T2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/flux/kontext | Flux Kontext | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/google-imagen/imagen4 | Imagen 4 | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/google-imagen/imagen4-fast | Imagen 4 Fast | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/google-imagen/imagen4-ultra | Imagen 4 Ultra | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/google-imagen/nano-banana | Nano Banana | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/google-imagen/nano-banana-2 | Nano Banana 2 | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/google-imagen/nano-banana-edit | Nano Banana Edit | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/google-imagen/nano-banana-pro | Nano Banana Pro | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/gpt/gpt-image-1.5-image-to-image | GPT Image 1.5 I2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/gpt/gpt-image-1.5-text-to-image | GPT Image 1.5 T2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/gpt/gpt-image-2-image-to-image | GPT Image 2 I2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/gpt/gpt-image-2-text-to-image | GPT Image 2 T2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/gpt4o-image | KIE 4o Image | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/grok-imagine/image-to-image | Grok Imagine I2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/grok-imagine/text-to-image | Grok Imagine T2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/ideogram/v3-edit | Ideogram v3 Edit | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/ideogram/v3-reframe | Ideogram v3 Reframe | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/ideogram/v3-remix | Ideogram v3 Remix | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/ideogram/v3-text-to-image | Ideogram v3 | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/qwen/image-edit | Qwen Edit | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/qwen/image-to-image | Qwen I2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/qwen/text-to-image | Qwen T2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/qwen2/image-edit | Qwen2 Edit | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/qwen2/text-to-image | Qwen2 T2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/seedream/4.5-edit | Seedream 4.5 Edit | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/seedream/4.5-text-to-image | Seedream 4.5 | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/seedream/5.0-lite-image-to-image | Seedream 5.0 Lite I2I | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/seedream/5.0-lite-text-to-image | Seedream 5.0 Lite | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/wan/2.7-image | Wan 2.7 Image | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/wan/2.7-image-pro | Wan 2.7 Image Pro | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/z-image/4.0-text-to-image | Z-Image v4.0 | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| kie/z-image/4.5-text-to-image | Z-Image v4.5 | kie | 1:1, 16:9, 9:16, 4:3, 3:4 | text | — |
| leonardo/phoenix | Phoenix | leonardo | 1024x1024, 1024x576, 576x1024 | text | — |
| leonardo/sdxl | SDXL | leonardo | 1024x1024, 1024x576, 576x1024 | text | — |
| lmarena/avalon | reve-2.0 (image-edit) | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/babylon | reve-2.0 (text-to-image) | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/baryonyx | mai-image-2.5 (text-to-image) | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/blue-crab | grok-imagine-image-quality (20260519) | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/cosmos3-super | cosmos3-super | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/cosmos3-super-agentic | cosmos3-super-agentic | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/flux-2-dev | flux-2-dev | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/flux-2-pro | flux-2-pro | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/gemini-2.5-flash-image-preview (nano-banana) | gemini-2.5-flash-image-preview (nano-banana) | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/gpt-image-1 | gpt-image-1 | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/hidream-o1-image | hidream-o1-image | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/ideogram-v3-quality | ideogram-v3-quality | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/instant-ramen | gemini-3.1-flash-lite-image (nano-banana-2-lite) | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/iron-bloom | muse-image | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/kakarot-v2 | mai-image-2.5 (image-edit) | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/krea-2-large | krea-2-large | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/krea-2-turbo | krea-2-turbo | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/lucid-origin | lucid-origin | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/photon | photon | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/qwen-image-2.0 | qwen-image-2.0 | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/qwen-image-2.0-pro | qwen-image-2.0-pro | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/recraft-v4 | recraft-v4 | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| lmarena/seedream-5.0-pro | seedream-5.0-pro | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/sungod | hunyuan-image-3.0-instruct | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/uni-1.1-max | uni-1.1-max | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/wan2.7-image-pro | wan2.7-image-pro | lmarena | 1024x1024, 1024x1792, 1792x1024 | text, image | — |
| lmarena/zen-bear-v3 | zen-bear-v3 | lmarena | 1024x1024, 1024x1792, 1792x1024 | text | — |
| microsoft-designer-web/dall-e-3 | DALL-E 3 (Microsoft Designer Web) | microsoft-designer-web | 1024x1024, 1792x1024, 1024x1792 | text | — |
| minimax/image-01 | MiniMax Image-01 | minimax | 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3, 1024x1024 | text | — |
| minimax/image-01-live | MiniMax Image-01 Live | minimax | 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3, 1024x1024 | text | — |
| nanobanana/nanobanana-flash | NanoBanana Flash (Gemini 2.5 Flash) | nanobanana | 1024x1024, 1024x1280, 1024x1536, 1536x1024, 1280x1024 | text | — |
| nanobanana/nanobanana-pro | NanoBanana Pro (Gemini 3 Pro) | nanobanana | 1024x1024, 1024x1280, 1024x1536, 1536x1024, 1280x1024 | text | — |
| nanogpt/chroma | Chroma | nanogpt | 1024x1024, 1024x1280, 1280x1024 | text | — |
| nanogpt/hidream | Hidream I1 Full | nanogpt | 1024x1024, 1024x1280, 1280x1024 | text | — |
| nanogpt/qwen-image | Qwen Image | nanogpt | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| nanogpt/z-image-turbo | Z Image Turbo | nanogpt | 1024x1024, 1024x1280, 1280x1024 | text | — |
| nebius/black-forest-labs/flux-schnell | No Model yet | nebius | 1024x1024 | text | — |
| nvidia/black-forest-labs/flux.1-dev | FLUX.1 Dev | nvidia | 1024x1024, 768x1344, 512x512 | text, image | — |
| nvidia/black-forest-labs/flux.1-kontext-dev | FLUX.1 Kontext Dev (Edit) | nvidia | 1024x1024, 768x1344, 512x512 | text, image | — |
| nvidia/black-forest-labs/flux.1-schnell | FLUX.1 Schnell | nvidia | 1024x1024, 768x1344, 512x512 | text | — |
| nvidia/black-forest-labs/flux.2-klein-4b | FLUX.2 Klein 4B | nvidia | 1024x1024, 768x1344, 512x512 | text, image | — |
| openai/gpt-image-1-mini | GPT Image 1 Mini | openai | 1024x1024, 1024x1792, 1792x1024 | text | — |
| openai/gpt-image-1.5 | GPT Image 1.5 | openai | 1024x1024, 1024x1792, 1792x1024 | text | — |
| openai/gpt-image-2 | GPT Image 2 | openai | 1024x1024, 1024x1792, 1792x1024 | text | — |
| openrouter/black-forest-labs/flux.2-flex | FLUX.2 Flex (via OpenRouter) | openrouter | 1024x1024, 1024x1792, 1792x1024 | text | — |
| openrouter/black-forest-labs/flux.2-max | FLUX.2 Max (via OpenRouter) | openrouter | 1024x1024, 1024x1792, 1792x1024 | text | — |
| openrouter/black-forest-labs/flux.2-pro | FLUX.2 Pro (via OpenRouter) | openrouter | 1024x1024, 1024x1792, 1792x1024 | text | — |
| openrouter/google/gemini-3-pro-image-preview | Nano Banana Pro (via OpenRouter) | openrouter | 1024x1024, 1024x1792, 1792x1024 | text | — |
| openrouter/google/gemini-3.1-flash-image-preview | Nano Banana 2 (via OpenRouter) | openrouter | 1024x1024, 1024x1792, 1792x1024 | text | — |
| openrouter/openai/gpt-5-image-mini | GPT Image 1 Mini (via OpenRouter) | openrouter | 1024x1024, 1024x1792, 1792x1024 | text | — |
| openrouter/openai/gpt-5.4-image-2 | GPT Image 2 (via OpenRouter) | openrouter | 1024x1024, 1024x1792, 1792x1024 | text | — |
| pollinations/flux | Flux Schnell | pollinations | 1024x1024, 512x512 | text | — |
| pollinations/gpt-image-2 | GPT Image 2 | pollinations | 1024x1024, 512x512 | text | — |
| pollinations/gptimage | GPT Image 1 Mini | pollinations | 1024x1024, 512x512 | text | — |
| pollinations/gptimage-large | GPT Image 1.5 | pollinations | 1024x1024, 512x512 | text | — |
| pollinations/klein | FLUX.2 Klein 4B | pollinations | 1024x1024, 512x512 | text | — |
| pollinations/qwen-image | Qwen Image Plus | pollinations | 1024x1024, 512x512 | text | — |
| pollinations/wan-image | Wan 2.7 Image | pollinations | 1024x1024, 512x512 | text | — |
| pollinations/zimage | Z-Image Turbo | pollinations | 1024x1024, 512x512 | text | — |
| qwen-cloud/qwen-image-2.0-2026-03-03 | Qwen Image 2.0 (2026-03-03) | qwen-cloud | 1024x1024, 2048x2048 | text, image | — |
| qwen-cloud/qwen-image-2.0-pro-2026-06-22 | Qwen Image 2.0 Pro (2026-06-22) | qwen-cloud | 1024x1024, 2048x2048 | text, image | — |
| qwen-cloud/qwen-image-3.0-pro | Qwen Image 3.0 Pro | qwen-cloud | 1024x1024, 2048x2048 | text, image | — |
| qwen-cloud/wan2.7-image | Wan 2.7 Image | qwen-cloud | 1024x1024, 2048x2048 | text, image | — |
| qwen-cloud/wan2.7-image-pro | Wan 2.7 Image Pro | qwen-cloud | 1024x1024, 2048x2048 | text, image | — |
| qwen-cloud/z-image-turbo | Z-Image Turbo | qwen-cloud | 1024x1024, 2048x2048 | text | — |
| qwen-cloud-token-plan/wan2.7-image | Wan 2.7 Image | qwen-cloud-token-plan | 1024x1024, 2048x2048 | text, image | — |
| qwen-cloud-token-plan/wan2.7-image-pro | Wan 2.7 Image Pro | qwen-cloud-token-plan | 1024x1024, 2048x2048 | text, image | — |
| recraft/recraftv2 | Recraft V2 | recraft | 1024x1024, 1024x1280, 1280x1024 | text | — |
| recraft/recraftv3 | Recraft V3 | recraft | 1024x1024, 1024x1280, 1280x1024 | text | — |
| recraft/recraftv4 | Recraft V4 | recraft | 1024x1024, 1024x1280, 1280x1024 | text | — |
| recraft/recraftv4_pro | Recraft V4 Pro | recraft | 1024x1024, 1024x1280, 1280x1024 | text | — |
| sdwebui/sdxl-base-1.0 | SDXL Base 1.0 | sdwebui | 512x512, 768x768, 1024x1024 | text | — |
| sdwebui/stable-diffusion-v1-5 | Stable Diffusion v1.5 | sdwebui | 512x512, 768x768, 1024x1024 | text | — |
| segmind/flux-1.1-pro | FLUX 1.1 Pro | segmind | 512x512, 1024x1024, 1024x1792, 1792x1024 | text | — |
| segmind/flux-dev | FLUX.1 Dev | segmind | 512x512, 1024x1024, 1024x1792, 1792x1024 | text | — |
| segmind/flux-schnell | FLUX.1 Schnell | segmind | 512x512, 1024x1024, 1024x1792, 1792x1024 | text | — |
| segmind/kandinsky2.2-txt2img | Kandinsky 2.2 | segmind | 512x512, 1024x1024, 1024x1792, 1792x1024 | text | — |
| segmind/sd3.5-large-txt2img | Stable Diffusion 3.5 Large | segmind | 512x512, 1024x1024, 1024x1792, 1792x1024 | text | — |
| segmind/sdxl1.0-txt2img | Stable Diffusion XL 1.0 | segmind | 512x512, 1024x1024, 1024x1792, 1792x1024 | text | — |
| sensenova/sensenova-u1-fast | SenseNova U1 Fast | sensenova | 1024x1024 | text | — |
| stability-ai/conservative | Conservative Upscale | stability-ai | 1024x1024, 1024x1280, 1280x1024 | image | — |
| stability-ai/creative | Creative Upscale | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| stability-ai/erase | Erase | stability-ai | 1024x1024, 1024x1280, 1280x1024 | image | — |
| stability-ai/fast | Fast Upscale | stability-ai | 1024x1024, 1024x1280, 1280x1024 | image | — |
| stability-ai/inpaint | Inpaint | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| stability-ai/outpaint | Outpaint | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| stability-ai/remove-background | Remove Background | stability-ai | 1024x1024, 1024x1280, 1280x1024 | image | — |
| stability-ai/replace-background-and-relight | Replace Background and Relight | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| stability-ai/sd3.5-flash | sd3.5-flash | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| stability-ai/sd3.5-large | sd3.5-large | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| stability-ai/sd3.5-large-turbo | sd3.5-large-turbo | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| stability-ai/sd3.5-medium | sd3.5-medium | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| stability-ai/search-and-recolor | Search and Recolor | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| stability-ai/search-and-replace | Search and Replace | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| stability-ai/sketch | Sketch Control | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| stability-ai/stable-image-core | Stable Image Core | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| stability-ai/stable-image-ultra | Stable Image Ultra | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text | — |
| stability-ai/structure | Structure Control | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| stability-ai/style | Style Control | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| stability-ai/style-transfer | Style Transfer | stability-ai | 1024x1024, 1024x1280, 1280x1024 | text, image | — |
| flux-2-dev | FLUX.2 Dev | together | 1024x1024, 512x512 | text, image | — |
| together/black-forest-labs/FLUX.2-dev | FLUX.2 Dev | together | 1024x1024, 512x512 | text, image | — |
| together/black-forest-labs/FLUX.2-flex | FLUX.2 Flex | together | 1024x1024, 512x512 | text, image | — |
| together/black-forest-labs/FLUX.2-max | FLUX.2 Max | together | 1024x1024, 512x512 | text, image | — |
| together/black-forest-labs/FLUX.2-pro | FLUX.2 Pro | together | 1024x1024, 512x512 | text, image | — |
| together/google/flash-image-3.1 | NanoBanana 2 | together | 1024x1024, 512x512 | text, image | — |
| together/google/gemini-3-pro-image | NanoBanana Pro | together | 1024x1024, 512x512 | text, image | — |
| together/openai/gpt-image-1.5 | GPT Image 1.5 | together | 1024x1024, 512x512 | text, image | — |
| together/Qwen/Qwen-Image-2.0 | Qwen Image 2.0 | together | 1024x1024, 512x512 | text, image | — |
| together/Qwen/Qwen-Image-2.0-Pro | Qwen Image 2.0 Pro | together | 1024x1024, 512x512 | text, image | — |
| together/Wan-AI/Wan2.6-image | Wan 2.6 Image | together | 1024x1024, 512x512 | text, image | — |
| topaz/topaz-enhance | topaz-enhance | topaz | 1024x1024 | image | — |
| vercel-ai-gateway/black-forest-labs/flux-1.1-pro | FLUX 1.1 Pro | vercel-ai-gateway | 1024x1024, 1024x1792, 1792x1024 | text | — |
| vercel-ai-gateway/gpt-image-1 | GPT Image 1 | vercel-ai-gateway | 1024x1024, 1024x1792, 1792x1024 | text | — |
| xai/grok-imagine-image | Grok Imagine Image | xai | 1024x1024, 2048x2048 | text | — |
| xai/grok-imagine-image-quality | Grok Imagine Image Quality | xai | 1024x1024, 2048x2048 | text | — |

## 3. Video Generation Models

Models: **126**

| Model ID | Name | Provider |
| ---- | ---- | ---- |
| adobe-firefly/kling-3 | Firefly Kling v3 Standard I2V | adobe-firefly |
| adobe-firefly/kling-v3-pro-i2v | Firefly Kling v3 Pro I2V | adobe-firefly |
| adobe-firefly/kling-v3-t2v | Firefly Kling v3 Standard T2V | adobe-firefly |
| adobe-firefly/luma-ray3 | Firefly Ray3 | adobe-firefly |
| adobe-firefly/runway-gen4-turbo | Firefly Runway Gen-4 Video | adobe-firefly |
| adobe-firefly/sora-2 | Firefly Sora 2 | adobe-firefly |
| adobe-firefly/sora-2-pro | Firefly Sora 2 Pro | adobe-firefly |
| adobe-firefly/veo-3.1 | Firefly Veo 3.1 | adobe-firefly |
| adobe-firefly/veo-3.1-fast | Firefly Veo 3.1 Fast | adobe-firefly |
| adobe-firefly/veo-3.1-ref | Firefly Veo 3.1 Reference | adobe-firefly |
| firefly/kling-3 | Firefly Kling v3 Standard I2V | adobe-firefly |
| firefly/kling-v3-pro-i2v | Firefly Kling v3 Pro I2V | adobe-firefly |
| firefly/kling-v3-t2v | Firefly Kling v3 Standard T2V | adobe-firefly |
| firefly/luma-ray3 | Firefly Ray3 | adobe-firefly |
| firefly/runway-gen4-turbo | Firefly Runway Gen-4 Video | adobe-firefly |
| firefly/sora-2 | Firefly Sora 2 | adobe-firefly |
| firefly/sora-2-pro | Firefly Sora 2 Pro | adobe-firefly |
| firefly/veo-3.1 | Firefly Veo 3.1 | adobe-firefly |
| firefly/veo-3.1-fast | Firefly Veo 3.1 Fast | adobe-firefly |
| firefly/veo-3.1-ref | Firefly Veo 3.1 Reference | adobe-firefly |
| ali/happyhorse-1.0-video-edit | HappyHorse 1.0 Video Edit | alibaba |
| ali/happyhorse-1.1-i2v | HappyHorse 1.1 I2V | alibaba |
| ali/happyhorse-1.1-r2v | HappyHorse 1.1 R2V | alibaba |
| ali/happyhorse-1.1-t2v | HappyHorse 1.1 T2V | alibaba |
| ali/wan2.6-i2v-flash | Wan 2.6 I2V Flash | alibaba |
| ali/wan2.7-i2v-2026-04-25 | Wan 2.7 I2V (2026-04-25) | alibaba |
| ali/wan2.7-r2v-2026-06-12 | Wan 2.7 R2V (2026-06-12) | alibaba |
| ali/wan2.7-t2v-2026-06-12 | Wan 2.7 T2V (2026-06-12) | alibaba |
| ali/wan2.7-videoedit | Wan 2.7 Video Edit | alibaba |
| alibaba/happyhorse-1.0-video-edit | HappyHorse 1.0 Video Edit | alibaba |
| alibaba/happyhorse-1.1-i2v | HappyHorse 1.1 I2V | alibaba |
| alibaba/happyhorse-1.1-r2v | HappyHorse 1.1 R2V | alibaba |
| alibaba/happyhorse-1.1-t2v | HappyHorse 1.1 T2V | alibaba |
| alibaba/wan2.6-i2v-flash | Wan 2.6 I2V Flash | alibaba |
| alibaba/wan2.7-i2v-2026-04-25 | Wan 2.7 I2V (2026-04-25) | alibaba |
| alibaba/wan2.7-r2v-2026-06-12 | Wan 2.7 R2V (2026-06-12) | alibaba |
| alibaba/wan2.7-t2v-2026-06-12 | Wan 2.7 T2V (2026-06-12) | alibaba |
| alibaba/wan2.7-videoedit | Wan 2.7 Video Edit | alibaba |
| bailian-coding-plan/happyhorse-1.1-i2v | HappyHorse 1.1 I2V | bailian-coding-plan |
| bailian-coding-plan/happyhorse-1.1-r2v | HappyHorse 1.1 R2V | bailian-coding-plan |
| bailian-coding-plan/happyhorse-1.1-t2v | HappyHorse 1.1 T2V | bailian-coding-plan |
| bcp/happyhorse-1.1-i2v | HappyHorse 1.1 I2V | bailian-coding-plan |
| bcp/happyhorse-1.1-r2v | HappyHorse 1.1 R2V | bailian-coding-plan |
| bcp/happyhorse-1.1-t2v | HappyHorse 1.1 T2V | bailian-coding-plan |
| comfyui/animatediff | AnimateDiff | comfyui |
| comfyui/svd-xt | Stable Video Diffusion XT | comfyui |
| deepinfra/Lightricks/LTX-2.3-Distilled | LTX 2.3 Distilled | deepinfra |
| deepinfra/Wan-AI/Wan2.2-T2V-A14B | Wan 2.2 T2V A14B | deepinfra |
| deepinfra/Wan-AI/Wan2.2-TI2V-5B | Wan 2.2 TI2V 5B | deepinfra |
| deepinfra/Wan-AI/Wan2.7-T2V | Wan 2.7 T2V | deepinfra |
| flow/veo-3.0-generate | Veo 3.0 (Google Flow) | googleflow |
| flow/veo-3.1-fast-generate | Veo 3.1 Fast (Google Flow) | googleflow |
| flow/veo-3.1-generate | Veo 3.1 (Google Flow) | googleflow |
| googleflow/veo-3.0-generate | Veo 3.0 (Google Flow) | googleflow |
| googleflow/veo-3.1-fast-generate | Veo 3.1 Fast (Google Flow) | googleflow |
| googleflow/veo-3.1-generate | Veo 3.1 (Google Flow) | googleflow |
| haiper/gen2 | Gen 2 | haiper |
| kie/bytedance/seedance-2 | Seedance v2.0 | kie |
| kie/grok-imagine/image-to-video | Grok Imagine I2V | kie |
| kie/grok-imagine/text-to-video | Grok Imagine T2V | kie |
| kie/hailuo/02-text-to-video-pro | Hailuo Pro T2V | kie |
| kie/hailuo/2-3-image-to-video-pro | Hailuo 2.3 Pro I2V | kie |
| kie/happyhorse/image-to-video | HappyHorse I2V | kie |
| kie/happyhorse/text-to-video | HappyHorse T2V | kie |
| kie/kling-3.0/video | Kling 3.0 | kie |
| kie/sora-2-image-to-video | Sora 2 I2V | kie |
| kie/sora-2-pro-image-to-video | Sora 2 Pro I2V | kie |
| kie/sora-2-pro-text-to-video | Sora 2 Pro T2V | kie |
| kie/sora-2-text-to-video | Sora 2 T2V | kie |
| kie/veo/veo-3-1 | Veo 3.1 | kie |
| kie/veo/veo-3-1-fast | Veo 3.1 Fast | kie |
| kie/wan/2-7-image-to-video | Wan 2.7 I2V | kie |
| kie/wan/2-7-text-to-video | Wan 2.7 T2V | kie |
| leonardo/phoenix | Phoenix Video | leonardo |
| minimax/MiniMax-Hailuo-02 | Hailuo 02 | minimax |
| minimax/MiniMax-Hailuo-2.3 | Hailuo 2.3 | minimax |
| minimax/T2V-01-Director | T2V 01 Director | minimax |
| novita/kling-v1.6-t2v | Kling V1.6 Text-to-Video | novita |
| novita/wan-t2v | Wan 2.1 Text-to-Video | novita |
| pollinations/default | Pollinations Video (Free) | pollinations |
| qwc/happyhorse-1.0-video-edit | HappyHorse 1.0 Video Edit | qwen-cloud |
| qwc/happyhorse-1.1-i2v | HappyHorse 1.1 I2V | qwen-cloud |
| qwc/happyhorse-1.1-r2v | HappyHorse 1.1 R2V | qwen-cloud |
| qwc/happyhorse-1.1-t2v | HappyHorse 1.1 T2V | qwen-cloud |
| qwc/wan2.7-i2v | Wan 2.7 I2V | qwen-cloud |
| qwc/wan2.7-r2v-2026-06-12 | Wan 2.7 R2V (2026-06-12) | qwen-cloud |
| qwc/wan2.7-t2v | Wan 2.7 T2V | qwen-cloud |
| qwc/wan2.7-videoedit | Wan 2.7 Video Edit | qwen-cloud |
| qwen-cloud/happyhorse-1.0-video-edit | HappyHorse 1.0 Video Edit | qwen-cloud |
| qwen-cloud/happyhorse-1.1-i2v | HappyHorse 1.1 I2V | qwen-cloud |
| qwen-cloud/happyhorse-1.1-r2v | HappyHorse 1.1 R2V | qwen-cloud |
| qwen-cloud/happyhorse-1.1-t2v | HappyHorse 1.1 T2V | qwen-cloud |
| qwen-cloud/wan2.7-i2v | Wan 2.7 I2V | qwen-cloud |
| qwen-cloud/wan2.7-r2v-2026-06-12 | Wan 2.7 R2V (2026-06-12) | qwen-cloud |
| qwen-cloud/wan2.7-t2v | Wan 2.7 T2V | qwen-cloud |
| qwen-cloud/wan2.7-videoedit | Wan 2.7 Video Edit | qwen-cloud |
| qct/happyhorse-1.1-i2v | HappyHorse 1.1 I2V | qwen-cloud-token-plan |
| qct/happyhorse-1.1-r2v | HappyHorse 1.1 R2V | qwen-cloud-token-plan |
| qct/happyhorse-1.1-t2v | HappyHorse 1.1 T2V | qwen-cloud-token-plan |
| qwen-cloud-token-plan/happyhorse-1.1-i2v | HappyHorse 1.1 I2V | qwen-cloud-token-plan |
| qwen-cloud-token-plan/happyhorse-1.1-r2v | HappyHorse 1.1 R2V | qwen-cloud-token-plan |
| qwen-cloud-token-plan/happyhorse-1.1-t2v | HappyHorse 1.1 T2V | qwen-cloud-token-plan |
| replicate/minimax/video-01 | MiniMax Video 01 | replicate |
| replicate/tencent/hunyuan-video | Hunyuan Video | replicate |
| replicate/wan-ai/wan2.1-t2v-480p | Wan 2.1 T2V | replicate |
| runwayml/gen3a_turbo | Gen-3 Alpha Turbo | runwayml |
| runwayml/gen4_turbo | Gen-4 Turbo | runwayml |
| runwayml/gen4.5 | Gen-4.5 | runwayml |
| runwayml/veo3.1 | Veo 3.1 | runwayml |
| runwayml/veo3.1_fast | Veo 3.1 Fast | runwayml |
| sdwebui/animatediff-webui | AnimateDiff (WebUI) | sdwebui |
| segmind/hunyuan-video-t2v | Hunyuan Video Text-to-Video | segmind |
| segmind/kling-video-t2v | Kling Video Text-to-Video | segmind |
| segmind/ltx-video-t2v | LTX Video Text-to-Video | segmind |
| segmind/wan2.1-t2v | Wan 2.1 Text-to-Video | segmind |
| segmind/wan2.7-i2v | Wan 2.7 Image-to-Video | segmind |
| together/wan-ai/wan2.1-t2v-480p | Wan 2.1 T2V 480p | together |
| together/wan-ai/wan2.7-t2v | Wan 2.7 T2V | together |
| veo-free/seedance | Seedance | veoaifree-web |
| veo-free/veo | VEO 3.1 | veoaifree-web |
| veoaifree-web/seedance | Seedance | veoaifree-web |
| veoaifree-web/veo | VEO 3.1 | veoaifree-web |
| vertex/veo-2.0-generate-001 | Veo 2.0 (Vertex) | vertex |
| vertex/veo-3.0-fast-generate-001 | Veo 3.0 Fast (Vertex) | vertex |
| vertex/veo-3.0-generate-001 | Veo 3.0 (Vertex) | vertex |
| xai/grok-imagine-video | Grok Imagine Video | xai |

## 4. Audio Models (Transcription + Speech)

Models: **98**

| Model ID | Name | Provider | Kind |
| ---- | ---- | ---- | ---- |
| assemblyai/universal-2 | Universal 2 | assemblyai | transcription (STT) |
| assemblyai/universal-3-pro | Universal 3 Pro | assemblyai | transcription (STT) |
| aws-polly/generative | Polly Generative | aws-polly | speech (TTS) |
| aws-polly/long-form | Polly Long-Form | aws-polly | speech (TTS) |
| aws-polly/neural | Polly Neural | aws-polly | speech (TTS) |
| aws-polly/standard | Polly Standard | aws-polly | speech (TTS) |
| cartesia/sonic-2 | Sonic 2 | cartesia | speech (TTS) |
| cartesia/sonic-3 | Sonic 3 | cartesia | speech (TTS) |
| cohere/cohere-transcribe-03-2026 | Cohere Transcribe 2026-03 | cohere | transcription (STT) |
| coqui/tts_models/en/ljspeech/tacotron2-DDC | Tacotron2 DDC (LJSpeech) | coqui | speech (TTS) |
| deepgram/aura-asteria-en | Aura Asteria (EN) | deepgram | speech (TTS) |
| deepgram/aura-luna-en | Aura Luna (EN) | deepgram | speech (TTS) |
| deepgram/aura-stella-en | Aura Stella (EN) | deepgram | speech (TTS) |
| deepgram/nova-2 | Nova 2 | deepgram | transcription (STT) |
| deepgram/nova-3 | Nova 3 | deepgram | transcription (STT) |
| deepgram/whisper-large | Whisper Large | deepgram | transcription (STT) |
| edgetts/de-DE-KatjaNeural | Katja (DE-DE, Female) | edgetts | speech (TTS) |
| edgetts/en-GB-RyanNeural | Ryan (EN-GB, Male) | edgetts | speech (TTS) |
| edgetts/en-GB-SoniaNeural | Sonia (EN-GB, Female) | edgetts | speech (TTS) |
| edgetts/en-US-AriaNeural | Aria (EN-US, Female) | edgetts | speech (TTS) |
| edgetts/en-US-GuyNeural | Guy (EN-US, Male) | edgetts | speech (TTS) |
| edgetts/es-ES-ElviraNeural | Elvira (ES-ES, Female) | edgetts | speech (TTS) |
| edgetts/fr-FR-DeniseNeural | Denise (FR-FR, Female) | edgetts | speech (TTS) |
| edgetts/ja-JP-NanamiNeural | Nanami (JA-JP, Female) | edgetts | speech (TTS) |
| edgetts/pt-BR-AntonioNeural | Antonio (PT-BR, Male) | edgetts | speech (TTS) |
| edgetts/pt-BR-FranciscaNeural | Francisca (PT-BR, Female) | edgetts | speech (TTS) |
| edgetts/zh-CN-XiaoxiaoNeural | Xiaoxiao (ZH-CN, Female) | edgetts | speech (TTS) |
| elevenlabs/eleven_multilingual_v2 | Eleven Multilingual v2 | elevenlabs | speech (TTS) |
| elevenlabs/eleven_turbo_v2_5 | Eleven Turbo v2.5 | elevenlabs | speech (TTS) |
| fishaudio/s1 | Fish Speech S1 | fishaudio | speech (TTS) |
| fishaudio/speech-1.5 | Fish Speech 1.5 | fishaudio | speech (TTS) |
| fishaudio/speech-1.6 | Fish Speech 1.6 | fishaudio | speech (TTS) |
| gladia/solaria-1 | Solaria 1 | gladia | transcription (STT) |
| gladia/solaria-mini | Solaria Mini | gladia | transcription (STT) |
| groq/distil-whisper-large-v3-en | Distil Whisper Large v3 EN | groq | transcription (STT) |
| groq/whisper-large-v3 | Whisper Large v3 | groq | transcription (STT) |
| groq/whisper-large-v3-turbo | Whisper Large v3 Turbo | groq | transcription (STT) |
| gtts/default | Google Translate TTS (Free) | gtts | speech (TTS) |
| huggingface/canopylabs/orpheus-3b-0.1-ft | Orpheus 3B | huggingface | speech (TTS) |
| huggingface/hexgrad/Kokoro-82M | Kokoro TTS | huggingface | speech (TTS) |
| huggingface/openai/whisper-large-v3 | Whisper Large v3 (HF) | huggingface | transcription (STT) |
| huggingface/openai/whisper-large-v3-turbo | Whisper Large v3 Turbo (HF) | huggingface | transcription (STT) |
| huggingface/ResembleAI/chatterbox | Chatterbox | huggingface | speech (TTS) |
| hyperbolic/melo-tts | Melo TTS | hyperbolic | speech (TTS) |
| inworld/inworld-tts-1.5-mini | Inworld TTS 1.5 Mini | inworld | speech (TTS) |
| inworld/inworld-tts-2 | Inworld TTS 2 | inworld | speech (TTS) |
| kie/elevenlabs/audio-isolation | ElevenLabs Audio Isolation | kie | transcription (STT) |
| kie/elevenlabs/sound-effect-v2 | ElevenLabs Sound Effect v2 | kie | speech (TTS) |
| kie/elevenlabs/speech-to-text | ElevenLabs STT | kie | transcription (STT) |
| kie/elevenlabs/text-to-dialogue-v3 | ElevenLabs Text to Dialogue v3 | kie | speech (TTS) |
| kie/elevenlabs/text-to-speech-multilingual-v2 | ElevenLabs TTS v2 | kie | speech (TTS) |
| kie/elevenlabs/text-to-speech-turbo-2-5 | ElevenLabs TTS Turbo 2.5 | kie | speech (TTS) |
| minimax/speech-2.8-hd | Speech 2.8 HD | minimax | speech (TTS) |
| nvidia/fastpitch | FastPitch | nvidia | speech (TTS) |
| nvidia/openai/whisper-large-v3 | Whisper Large v3 (NVIDIA) | nvidia | transcription (STT) |
| nvidia/parakeet-ctc-1.1b-asr | Parakeet CTC 1.1B | nvidia | transcription (STT) |
| nvidia/tacotron2 | Tacotron2 | nvidia | speech (TTS) |
| openai/gpt-4o-mini-tts | GPT-4o Mini TTS | openai | speech (TTS) |
| openai/gpt-4o-transcription | GPT-4o Transcription | openai | transcription (STT) |
| openai/tts-1 | TTS 1 | openai | speech (TTS) |
| openai/tts-1-hd | TTS 1 HD | openai | speech (TTS) |
| openai/whisper-1 | Whisper 1 | openai | transcription (STT) |
| openrouter/deepgram/nova-3 | Deepgram Nova-3 | openrouter | transcription (STT) |
| openrouter/google/chirp-3 | Google Chirp 3 | openrouter | transcription (STT) |
| openrouter/microsoft/mai-transcribe-1.5 | Microsoft MAI-Transcribe 1.5 | openrouter | transcription (STT) |
| openrouter/mistralai/voxtral-mini-transcribe | Mistral Voxtral Mini Transcribe | openrouter | transcription (STT) |
| openrouter/nvidia/parakeet-tdt-0.6b-v3 | NVIDIA Parakeet TDT 0.6B v3 | openrouter | transcription (STT) |
| openrouter/openai/gpt-4o-mini-transcribe | OpenAI GPT-4o Mini Transcribe | openrouter | transcription (STT) |
| openrouter/openai/gpt-4o-transcribe | OpenAI GPT-4o Transcribe | openrouter | transcription (STT) |
| openrouter/openai/whisper-1 | OpenAI Whisper 1 | openrouter | transcription (STT) |
| openrouter/openai/whisper-large-v3 | OpenAI Whisper Large v3 | openrouter | transcription (STT) |
| openrouter/openai/whisper-large-v3-turbo | OpenAI Whisper Large v3 Turbo | openrouter | transcription (STT) |
| openrouter/qwen/qwen3-asr-flash-2026-02-10 | Qwen3 ASR Flash 2026-02-10 | openrouter | transcription (STT) |
| playht/Play3.0-mini | Play3.0 Mini | playht | speech (TTS) |
| playht/PlayDialog | PlayDialog | playht | speech (TTS) |
| pollinations/default | Pollinations TTS (Free) | pollinations | speech (TTS) |
| pollinations/whisper | Pollinations Whisper (Free) | pollinations | transcription (STT) |
| qwen/qwen3-asr | Qwen3 ASR | qwen | transcription (STT) |
| qwen/qwen3-tts | Qwen3 TTS | qwen | speech (TTS) |
| rev-ai/fusion | Fusion ASR | rev-ai | transcription (STT) |
| rev-ai/low_cost | Low-Cost ASR | rev-ai | transcription (STT) |
| rev-ai/machine | Reverb ASR | rev-ai | transcription (STT) |
| speechmatics/enhanced | Enhanced | speechmatics | transcription (STT) |
| together/canopylabs/orpheus-3b-0.1-ft | Orpheus 3B | together | speech (TTS) |
| together/cartesia/sonic-2 | Cartesia Sonic 2 | together | speech (TTS) |
| together/hexgrad/Kokoro-82M | Kokoro 82M | together | speech (TTS) |
| together/openai/whisper-large-v3 | Whisper Large v3 | together | transcription (STT) |
| together/openai/whisper-large-v3-turbo | Whisper Large v3 Turbo | together | transcription (STT) |
| tortoise/tortoise-v2 | Tortoise v2 | tortoise | speech (TTS) |
| vertex/gemini-2.0-flash | Gemini 2.0 Flash (Vertex Transcribe) | vertex | transcription (STT) |
| vertex/gemini-2.5-flash | Gemini 2.5 Flash (Vertex Transcribe) | vertex | transcription (STT) |
| vertex/gemini-2.5-flash-preview-tts | Gemini 2.5 Flash TTS (Vertex) | vertex | speech (TTS) |
| vertex/gemini-2.5-pro | Gemini 2.5 Pro (Vertex Transcribe) | vertex | transcription (STT) |
| vertex/gemini-2.5-pro-preview-tts | Gemini 2.5 Pro TTS (Vertex) | vertex | speech (TTS) |
| vertex/gemini-3.1-flash-tts-preview | Gemini 3.1 Flash TTS (Vertex) | vertex | speech (TTS) |
| xiaomi-mimo/mimo-v2.5-tts | MiMo V2.5 TTS | xiaomi-mimo | speech (TTS) |
| xiaomi-mimo/mimo-v2.5-tts-voiceclone | MiMo V2.5 Voice Clone | xiaomi-mimo | speech (TTS) |
| xiaomi-mimo/mimo-v2.5-tts-voicedesign | MiMo V2.5 Voice Design | xiaomi-mimo | speech (TTS) |

## 5. Music Generation Models

Models: **11**

| Model ID | Name | Provider |
| ---- | ---- | ---- |
| comfyui/musicgen-medium | MusicGen Medium | comfyui |
| comfyui/stable-audio-open | Stable Audio Open | comfyui |
| kie/suno-v3.5 | Suno V3.5 | kie |
| kie/suno-v4.0 | Suno V4.0 | kie |
| minimax/music-2.6 | Music 2.6 | minimax |
| minimax/music-2.6-free | Music 2.6 Free | minimax |
| minimax/music-cover | Music Cover | minimax |
| suno/chirp-v3-5 | Chirp V3.5 | suno |
| suno/chirp-v4 | Chirp V4 | suno |
| udio/udio-default | Udio Default | udio |
| vertex/lyria-002 | Lyria 2 (Vertex) | vertex |

## 6. Embedding Models

Models: **63**

| Model ID | Name | Provider | Dimensions | Modalities |
| ---- | ---- | ---- | ---- | ---- |
| embed-multilingual-light-v3.0 | Embed Multilingual Light v3.0 | cohere | — | text |
| embed-multilingual-light-v3.0-images | Embed Multilingual Light v3.0 Image | cohere | — | text |
| embed-multilingual-v3.0 | Embed Multilingual v3.0 | cohere | — | text |
| embed-multilingual-v3.0-images | Embed Multilingual v3.0 Image | cohere | — | text |
| embed-v4.0 | Embed v4.0 | cohere | — | text |
| BAAI/bge-base-en-v1.5 | BGE Base EN v1.5 | deepinfra | 768 | text |
| BAAI/bge-large-en-v1.5 | BGE Large EN v1.5 | deepinfra | 1024 | text |
| BAAI/bge-m3 | BGE-M3 | deepinfra | 1024 | text |
| intfloat/e5-large-v2 | E5 Large v2 | deepinfra | 1024 | text |
| Qwen/Qwen3-Embedding-0.6B | Qwen3 Embedding 0.6B | deepinfra | 1024 | text |
| Qwen/Qwen3-Embedding-4B | Qwen3 Embedding 4B | deepinfra | 2560 | text |
| Qwen/Qwen3-Embedding-8B | Qwen3 Embedding 8B | deepinfra | 4096 | text |
| thenlper/gte-large | GTE Large | deepinfra | 1024 | text |
| accounts/fireworks/models/qwen3-embedding-8b | Qwen3 Embedding 8B | fireworks | 4096 | text |
| nomic-ai/nomic-embed-text-v1.5 | Nomic Embed Text v1.5 | fireworks | 768 | text |
| gemini-embedding-001 | Gemini Embedding 001 | gemini | 768 | text |
| gemini-embedding-2 | Gemini Embedding 2 | gemini | 768 | text, image, audio, video, document |
| gemini-embedding-2-preview | Gemini Embedding 2 Preview | gemini | 768 | text, image, audio, video, document |
| text-embedding-3-large | Text Embedding 3 Large (GitHub) | github | 3072 | text |
| text-embedding-3-small | Text Embedding 3 Small (GitHub) | github | 1536 | text |
| openai/text-embedding-3-large | OpenAI Text Embedding 3 (large) | github-models | 3072 | text |
| openai/text-embedding-3-small | OpenAI Text Embedding 3 (small) | github-models | 1536 | text |
| jina-clip-v2 | Jina CLIP v2 | jina-ai | 1024 | text, image |
| jina-code-embeddings-0.5b | Jina Code Embeddings 0.5B | jina-ai | 896 | text |
| jina-code-embeddings-1.5b | Jina Code Embeddings 1.5B | jina-ai | 1536 | text |
| jina-colbert-v2 | Jina ColBERT v2 | jina-ai | 128 | text |
| jina-embeddings-v4 | Jina Embeddings v4 | jina-ai | 2048 | text, image, document |
| jina-embeddings-v5-omni-nano | Jina Embeddings v5 Omni Nano | jina-ai | 768 | text, image, audio, video, document |
| jina-embeddings-v5-omni-small | Jina Embeddings v5 Omni Small | jina-ai | 1024 | text, image, audio, video, document |
| jina-embeddings-v5-text-nano | Jina Embeddings v5 Text Nano | jina-ai | 768 | text |
| jina-embeddings-v5-text-small | Jina Embeddings v5 Text Small | jina-ai | 1024 | text |
| mistral-embed | Mistral Embed | mistral | 1024 | text |
| mixedbread-ai/mxbai-embed-2d-large-v1 | Mixedbread Embed 2D Large v1 | mixedbread | 1024 | text |
| mixedbread-ai/mxbai-embed-large-v1 | Mixedbread Embed Large v1 | mixedbread | 1024 | text |
| Qwen/Qwen3-Embedding-8B | Qwen3 Embedding 8B | nebius | 4096 | text |
| nvidia/nv-embedqa-e5-v5 | NV EmbedQA E5 v5 | nvidia | 1024 | text |
| text-embedding-3-large | Text Embedding 3 Large | openai | 3072 | text |
| text-embedding-3-small | Text Embedding 3 Small | openai | 1536 | text |
| text-embedding-ada-002 | Text Embedding Ada 002 | openai | 1536 | text |
| baai/bge-m3 | BGE-M3 (OpenRouter) | openrouter | 1024 | text |
| google/gemini-embedding-001 | Gemini Embedding 001 (OpenRouter) | openrouter | 768 | text |
| mistralai/mistral-embed-2312 | Mistral Embed (OpenRouter) | openrouter | 1024 | text |
| openai/text-embedding-3-large | Text Embedding 3 Large (OpenRouter) | openrouter | 3072 | text |
| openai/text-embedding-3-small | Text Embedding 3 Small (OpenRouter) | openrouter | 1536 | text |
| qwen/qwen3-embedding-4b | Qwen3 Embedding 4B (OpenRouter) | openrouter | 2560 | text |
| qwen/qwen3-embedding-8b | Qwen3 Embedding 8B (OpenRouter) | openrouter | 4096 | text |
| BAAI/bge-large-en-v1.5 | BGE Large EN v1.5 | together | 1024 | text |
| togethercomputer/m2-bert-80M-8k-retrieval | M2 BERT 80M 8K | together | 768 | text |
| embedding-passage | Embedding Passage | upstage | 4096 | text |
| embedding-query | Embedding Query | upstage | 4096 | text |
| text-embedding-3-large | Text Embedding 3 Large | vercel-ai-gateway | 3072 | text |
| text-embedding-3-small | Text Embedding 3 Small | vercel-ai-gateway | 1536 | text |
| voyage-3-large | Voyage 3 Large | voyage-ai | 1024 | text |
| voyage-3.5 | Voyage 3.5 | voyage-ai | 1024 | text |
| voyage-3.5-lite | Voyage 3.5 Lite | voyage-ai | 512 | text |
| voyage-4 | Voyage 4 | voyage-ai | 1024 | text |
| voyage-4-large | Voyage 4 Large | voyage-ai | 1024 | text |
| voyage-4-lite | Voyage 4 Lite | voyage-ai | 1024 | text |
| voyage-code-2 | Voyage Code 2 | voyage-ai | 1536 | text |
| voyage-code-3 | Voyage Code 3 | voyage-ai | 1024 | text |
| voyage-finance-2 | Voyage Finance 2 | voyage-ai | 1024 | text |
| voyage-law-2 | Voyage Law 2 | voyage-ai | 1024 | text |
| voyage-multilingual-2 | Voyage Multilingual 2 | voyage-ai | 1024 | text |

## 7. Rerank Models

Models: **22**

| Model ID | Name | Provider |
| ---- | ---- | ---- |
| cohere/rerank-multilingual-v3.0 | Rerank Multilingual v3.0 | cohere |
| cohere/rerank-v3.5 | Rerank v3.5 | cohere |
| cohere/rerank-v4.0-fast | Rerank v4.0 Fast | cohere |
| cohere/rerank-v4.0-pro | Rerank v4.0 Pro | cohere |
| deepinfra/Qwen/Qwen3-Reranker-0.6B | Qwen3 Reranker 0.6B | deepinfra |
| deepinfra/Qwen/Qwen3-Reranker-4B | Qwen3 Reranker 4B | deepinfra |
| deepinfra/Qwen/Qwen3-Reranker-8B | Qwen3 Reranker 8B | deepinfra |
| fireworks/accounts/fireworks/models/nomic-rerank-v1 | Nomic Rerank v1 | fireworks |
| fireworks/accounts/fireworks/models/qwen3-reranker-8b | Qwen3 Reranker 8B | fireworks |
| jina-ai/jina-reranker-m0 | Jina Reranker m0 | jina-ai |
| jina-ai/jina-reranker-v3 | Jina Reranker v3 | jina-ai |
| nvidia/nv-rerankqa-mistral-4b-v3 | NV RerankQA Mistral 4B v3 | nvidia |
| openrouter/cohere/rerank-4-fast | Cohere Rerank 4 Fast (via OpenRouter) | openrouter |
| openrouter/cohere/rerank-4-pro | Cohere Rerank 4 Pro (via OpenRouter) | openrouter |
| openrouter/cohere/rerank-v3.5 | Cohere Rerank v3.5 (via OpenRouter) | openrouter |
| siliconflow/BAAI/bge-reranker-v2-m3 | BGE Reranker v2 m3 | siliconflow |
| siliconflow/Qwen/Qwen3-Reranker-0.6B | Qwen3 Reranker 0.6B | siliconflow |
| siliconflow/Qwen/Qwen3-Reranker-4B | Qwen3 Reranker 4B | siliconflow |
| siliconflow/Qwen/Qwen3-Reranker-8B | Qwen3 Reranker 8B | siliconflow |
| together/Salesforce/Llama-Rank-V2 | Llama Rank V2 | together |
| voyage-ai/rerank-2.5 | Rerank 2.5 | voyage-ai |
| voyage-ai/rerank-2.5-lite | Rerank 2.5 Lite | voyage-ai |

## 8. Moderation Models

Models: **3**

| Model ID | Name | Provider |
| ---- | ---- | ---- |
| mistral/mistral-moderation-latest | Mistral Moderation | mistral |
| openai/omni-moderation-latest | Omni Moderation Latest | openai |
| openai/text-moderation-latest | Text Moderation Latest | openai |

## 9. OCR Models

Models: **1**

| Model ID | Name | Provider |
| ---- | ---- | ---- |
| mistral/mistral-ocr-latest | Mistral OCR | mistral |

## Sources of truth

- Chat registry: [`open-sse/config/providers/index.ts`](../../open-sse/config/providers/index.ts)
- Registry types: [`open-sse/config/providers/shared.ts`](../../open-sse/config/providers/shared.ts)
- Image registry: [`open-sse/config/imageRegistry.ts`](../../open-sse/config/imageRegistry.ts)
- Embedding registry: [`open-sse/config/embeddingRegistry.ts`](../../open-sse/config/embeddingRegistry.ts)
- Audio registry: [`open-sse/config/audioRegistry.ts`](../../open-sse/config/audioRegistry.ts)
- Video registry: [`open-sse/config/videoRegistry.ts`](../../open-sse/config/videoRegistry.ts)
- Music registry: [`open-sse/config/musicRegistry.ts`](../../open-sse/config/musicRegistry.ts)
- Moderation: [`open-sse/config/moderationRegistry.ts`](../../open-sse/config/moderationRegistry.ts)
- Rerank: [`open-sse/config/rerankRegistry.ts`](../../open-sse/config/rerankRegistry.ts)
- OCR: [`open-sse/config/ocrRegistry.ts`](../../open-sse/config/ocrRegistry.ts)

## See Also

- [PROVIDER_REFERENCE.md](./PROVIDER_REFERENCE.md) — provider catalog, setup, auth
- [FREE_TIERS.md](./FREE_TIERS.md) — curated free-tier model guide
- [API_REFERENCE.md](./API_REFERENCE.md) — endpoint reference
