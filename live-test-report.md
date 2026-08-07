# Live Test Results

> **Date:** 08/07/2026, 12:36:46 GMT+3
> **ISO:** `2026-08-07T09:36:46.574Z`
> Generated via `bun scripts/live-test/live-test.ts` — server `http://localhost:20128`.

Tested **468** models → **52** working · **416** failed.

## Working models

| Provider | Model | Latency (ms) |
| --- | --- | ---: |
| agentrouter | `agentrouter/claude-opus-4-8` | 5685 |
| agentrouter | `agentrouter/gpt-5.6-sol` | 6509 |
| aion | `aion/aion-labs/aion-rp-llama-3.1-8b` | 1369 |
| aion | `aion/aion-labs/aion-3.0` | 1758 |
| aion | `aion/aion-labs/aion-2.0` | 2278 |
| aion | `aion/aion-labs/aion-2.5` | 2345 |
| aion | `aion/aion-labs/aion-3.0-mini` | 2559 |
| bazaarlink | `bazaarlink/claude-haiku-4.5` | 8350 |
| bazaarlink | `bazaarlink/grok-4.3` | 8489 |
| bazaarlink | `bazaarlink/claude-opus-4.7` | 19107 |
| bluesminds | `bluesminds/gpt-4o` | 1702 |
| cerebras | `cerebras/gemma-4-31b` | 4069 |
| cloudflare-ai | `cloudflare-ai/@cf/qwen/qwen2.5-coder-32b-instruct` | 890 |
| cloudflare-ai | `cloudflare-ai/@cf/google/gemma-4-26b-a4b-it` | 984 |
| cloudflare-ai | `cloudflare-ai/@cf/zai-org/glm-4.7-flash` | 1259 |
| cloudflare-ai | `cloudflare-ai/@cf/deepseek-ai/deepseek-r1-distill-qwen-32b` | 1459 |
| cloudflare-ai | `cloudflare-ai/@cf/mistral/mistral-7b-instruct-v0.2-lora` | 2192 |
| cloudflare-ai | `cloudflare-ai/@cf/meta/llama-3.2-3b-instruct` | 3420 |
| cloudflare-ai | `cloudflare-ai/@cf/qwen/qwq-32b` | 3898 |
| cloudflare-ai | `cloudflare-ai/@cf/meta/llama-3.3-70b-instruct-fp8-fast` | 4599 |
| codestral | `codestral/codestral-2508` | 450 |
| codestral | `codestral/codestral-latest` | 464 |
| cohere | `cohere/command-a-vision-07-2025` | 502 |
| cohere | `cohere/command-r7b-12-2024` | 528 |
| cohere | `cohere/command-a-03-2025` | 541 |
| cohere | `cohere/command-a-reasoning-08-2025` | 689 |
| cohere | `cohere/command-r-plus-08-2024` | 713 |
| cohere | `cohere/command-r-08-2024` | 1938 |
| dahl | `dahl/MiniMaxAI/MiniMax-M2.7` | 1061 |
| dahl | `dahl/moonshotai/Kimi-K2.6` | 49451 |
| gemini | `gemini/gemini-2.5-flash` | 1889 |
| gemini | `gemini/gemini-3.1-flash-lite` | 1937 |
| gemini | `gemini/gemini-2.5-flash-lite` | 2110 |
| gemini | `gemini/gemini-3.5-flash` | 5030 |
| github | `github/gpt-4o-mini` | 1254 |
| github | `github/gpt-4o-2024-11-20` | 1592 |
| grok-cli | `grok-cli/grok-4.5` | 2640 |
| grok-cli | `grok-cli/grok-composer-2.5-fast` | 2787 |
| kilocode | `kilocode/openrouter/free` | 13416 |
| morph | `morph/morph-dsv4flash` | 2768 |
| morph | `morph/morph-qwen36-27b` | 4080 |
| morph | `morph/morph-minimax3-428b` | 4758 |
| morph | `morph/morph-qwen35-397b` | 5502 |
| morph | `morph/morph-glm52-744b` | 5565 |
| morph | `morph/morph-v3-fast` | 7049 |
| morph | `morph/morph-v3-large` | 8609 |
| openai-compatible-chat-dd20a243-6901-44ab-9e7d-a14f56016af2 | `openai-compatible-chat-dd20a243-6901-44ab-9e7d-a14f56016af2/grok-4.5-free` | 10979 |
| openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918 | `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/gemini-3.6-flash` | 1944 |
| openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918 | `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/grok-4.5` | 2096 |
| opencode | `opencode/nemotron-3-ultra-free` | 3274 |
| opencode | `opencode/deepseek-v4-flash-free` | 3908 |
| opencode | `opencode/big-pickle` | 3951 |

## Failed

| Provider | Model | Error |
| --- | --- | --- |
| agentrouter | `agentrouter/claude-opus-5` | 400 — [400]: output_config.effort: requires ***.type to be enabled (rule_id=claude_effort_requires_thinking) [trace_id=07d3cfd38a6a2a845dcc652c428b1321] (request id: 20260807172838200602000rqhw4d0ipVFJY) |
| cursor | `cursor/auto` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/composer-2.5-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/composer-2.5` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/composer-2-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/composer-2` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-none` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-none-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-low-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-medium-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-high-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-extra-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.5-extra-high-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-low-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-medium-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-high-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-xhigh-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-mini-none` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-mini-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-mini-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-mini-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-mini-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-nano-none` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-nano-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-nano-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-nano-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.4-nano-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-spark-preview-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-spark-preview` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-spark-preview-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-spark-preview-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-low-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-high-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.3-codex-xhigh-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.2-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.2-low-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.2` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.2-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.2-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.2-high-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.2-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gpt-5.2-xhigh-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-low-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-medium-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-high-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-xhigh-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-max` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-max-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-low-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-medium-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-high-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-xhigh-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-max` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-8-thinking-max-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-max` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-thinking-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-thinking-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-thinking-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-thinking-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-fable-5-thinking-max` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-max` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-thinking-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-thinking-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-thinking-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-thinking-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-sonnet-5-thinking-max` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-max` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-thinking-low` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-thinking-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-thinking-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-thinking-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-opus-4-7-thinking-max` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.6-opus-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.6-opus-high-thinking` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.6-opus-high-thinking-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.6-opus-max` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.6-opus-max-thinking` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.6-opus-max-thinking-fast` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.6-sonnet-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.6-sonnet-medium-thinking` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.5-sonnet` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/claude-4.5-sonnet-thinking` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gemini-3.1-pro` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/gemini-3-flash` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/grok-4.3` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/grok-4.5-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/grok-4.5-fast-medium` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/grok-4.5-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/grok-4.5-fast-high` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/grok-4.5-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/grok-4.5-fast-xhigh` | 404 — No active credentials for provider: cursor |
| cursor | `cursor/kimi-k2.5` | 404 — No active credentials for provider: cursor |
| opencode | `opencode/mimo-v2.5-free` | 502 — [opencode-zen/mimo-v2.5-free] upstream returned an empty response without usable output |
| opencode | `opencode/hy3-free` | 401 — [401]: Model hy3-free is not supported |
| opencode | `opencode/north-mini-code-free` | 401 — [401]: Error from provider (Console): Upstream request failed: [401] Provider returned error |
| cloudflare-ai | `cloudflare-ai/@cf/meta/llama-3.3-70b-instruct` | 400 — [400]: {\ |
| cloudflare-ai | `cloudflare-ai/@cf/meta/llama-3.1-8b-instruct` | 410 — [cloudflare-ai/@cf/meta/llama-3.1-8b-instruct] [410]: {\ |
| cloudflare-ai | `cloudflare-ai/@cf/google/gemma-3-12b-it` | 403 — [cloudflare-ai/@cf/google/gemma-3-12b-it] [403]: {\ |
| cloudflare-ai | `cloudflare-ai/@cf/qwen/qwen2.5-coder-15b-instruct` | 400 — [400]: {\ |
| cloudflare-ai | `cloudflare-ai/@cf/moonshotai/kimi-k2.6` | 403 — [cloudflare-ai/@cf/moonshotai/kimi-k2.6] [403]: {\ |
| mimocode | `mimocode/mimo-auto` | 400 — [400]: Unsupported model mimo-auto |
| baseten | `baseten/moonshotai/Kimi-K2.6` | 404 — No active credentials for provider: baseten |
| baseten | `baseten/deepseek-ai/DeepSeek-V4-Pro` | 404 — No active credentials for provider: baseten |
| baseten | `baseten/zai-org/GLM-5` | 404 — No active credentials for provider: baseten |
| baseten | `baseten/MiniMaxAI/MiniMax-M2.5` | 404 — No active credentials for provider: baseten |
| baseten | `baseten/nvidia/Nemotron-120B-A12B` | 404 — No active credentials for provider: baseten |
| baseten | `baseten/openai/gpt-oss-120b` | 404 — No active credentials for provider: baseten |
| agnes | `agnes/agnes-2.0-flash` | err — The operation timed out. |
| agnes | `agnes/agnes-1.5-flash` | 503 — [agnes/agnes-1.5-flash] [503]: No available channel for model agnes-1.5-flash under group default (distributor) (request id: 20260807092849252354305nyBXFQQm) (reset after 3s) |
| tokenrouter | `tokenrouter/minimax-3` | 503 — [tokenrouter/minimax-3] [503]: No available channel for model minimax-3 under group default (distributor) (request id: 20260807092855149705807DwdQ2Dq9) (reset after 1s) |
| tokenrouter | `tokenrouter/deepseek-v4-pro` | 503 — [tokenrouter/deepseek-v4-pro] [503]: No available channel for model deepseek-v4-pro under group default (distributor) (request id: 20260807092900379245033EcsXZnBQ) (reset after 2s) |
| tokenrouter | `tokenrouter/deepseek-v4-flash` | 503 — [tokenrouter/deepseek-v4-flash] [503]: No available channel for model deepseek-v4-flash under group default (distributor) (request id: 20260807092859141224087sWJRpcIO) (reset after 1s) |
| bazaarlink | `bazaarlink/auto:free` | 502 — [bazaarlink/auto:free] upstream returned an empty response without usable output |
| bazaarlink | `bazaarlink/claude-sonnet-4.6` | 402 — [402]: Insufficient credits. Please top up to continue. |
| bazaarlink | `bazaarlink/gpt-5.5` | 402 — [402]: Insufficient credits. Please top up to continue. |
| bazaarlink | `bazaarlink/gpt-5.4` | 402 — [402]: Insufficient credits. Please top up to continue. |
| bazaarlink | `bazaarlink/gpt-5.4-mini` | 402 — [402]: Insufficient credits. Please top up to continue. |
| bazaarlink | `bazaarlink/gpt-5.4-nano` | 402 — [402]: Insufficient credits. Please top up to continue. |
| bazaarlink | `bazaarlink/grok-4.20` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/gemini-3.1-pro-preview` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/gemini-3-flash-preview` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/gemini-3.1-flash-lite-preview` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/gemma-4-31b-it` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/gemma-4-26b-a4b-it` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/deepseek-v3.2` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/kimi-k2.6` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/kimi-k2.5` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/glm-5.1` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/glm-5` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/mimo-v2.5-pro` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/mimo-v2.5` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/minimax-m3` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/minimax-m2.7` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/minimax-m2.5` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/llama-4-maverick` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/llama-4-scout` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/llama-3.3-70b-instruct` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/qwen3.6-plus` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/mistral-large-2512` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/mistral-medium-3.1` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/mistral-small-2603` | 404 — No active credentials for provider: bazaarlink |
| bazaarlink | `bazaarlink/nemotron-3-super-120b-a12b` | 404 — No active credentials for provider: bazaarlink |
| blackbox | `blackbox/claude-fable-5` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=claude-fable-5. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/claude-opus-4.8` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=claude-opus-4.8. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/claude-sonnet-5` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=claude-sonnet-5. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/claude-sonnet-4.6` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=claude-sonnet-4.6. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/gpt-5.5` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=gpt-5.5. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/gpt-5.4-pro` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=gpt-5.4-pro. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/gpt-5.4` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=gpt-5.4. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/gpt-5.3-codex` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=gpt-5.3-codex. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/gpt-5.4-nano` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=gpt-5.4-nano. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/deepseek-v4-flash` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=deepseek-v4-flash. Call `/v1/models` to view available models for your key.'} |
| blackbox | `blackbox/grok-4.3` | 400 — [400]: {'error': '/chat/completions: Invalid model name passed in model=grok-4.3. Call `/v1/models` to view available models for your key.'} |
| bluesminds | `bluesminds/gpt-4o-mini` | 429 — [bluesminds/gpt-4o-mini] [429]: Unknown error (reset after 3s) |
| bluesminds | `bluesminds/gpt-4.1` | 429 — [bluesminds/gpt-4.1] [429]: Unknown error (reset after 3s) |
| bluesminds | `bluesminds/gpt-4.1-mini` | 503 — [bluesminds/gpt-4.1-mini] [503]: No available channel for model gpt-4.1-mini under group default (distributor) (request id: 202608070929508897602888268d9d62ORxk06y) (reset after 3s) |
| bluesminds | `bluesminds/gpt-4.1-nano` | 503 — [bluesminds/gpt-4.1-nano] [503]: No available channel for model gpt-4.1-nano under group default (distributor) (request id: 202608070929556520072458268d9d6HgxyyxX2) (reset after 3s) |
| bluesminds | `bluesminds/claude-sonnet-4-5` | 429 — [bluesminds/claude-sonnet-4-5] [429]: Unknown error (reset after 2s) |
| bluesminds | `bluesminds/claude-haiku-4-5` | 429 — [bluesminds/claude-haiku-4-5] [429]: Unknown error (reset after 6s) |
| bluesminds | `bluesminds/gemini-2.0-flash` | 429 — [bluesminds/gemini-2.0-flash] [429]: Unknown error (reset after 2s) |
| bluesminds | `bluesminds/gemini-2.0-flash-exp` | 429 — [bluesminds/gemini-2.0-flash-exp] [429]: Unknown error (reset after 3s) |
| bluesminds | `bluesminds/deepseek-reasoner` | 429 — [bluesminds/deepseek-reasoner] [429]: Unknown error (reset after 3s) |
| bluesminds | `bluesminds/deepseek-chat` | 503 — [bluesminds/deepseek-chat] [503]: No available channel for model deepseek-chat under group default (distributor) (request id: 202608070930500920817178268d9d69W1nlCEt) (reset after 1s) |
| bluesminds | `bluesminds/qwen-plus` | 503 — [bluesminds/qwen-plus] [503]: No available channel for model qwen-plus under group default (distributor) (request id: 202608070930441471621888268d9d6aInN0BqC) (reset after 3s) |
| bluesminds | `bluesminds/qwen-turbo` | 503 — [bluesminds/qwen-turbo] [503]: No available channel for model qwen-turbo under group default (distributor) (request id: 202608070930482039326968268d9d63iFkVUR7) (reset after 2s) |
| bluesminds | `bluesminds/kimi-k2` | 503 — [bluesminds/kimi-k2] [503]: No available channel for model moonshotai/Kimi-K2 under group default (distributor) (request id: 202608070930478457440518268d9d6sR7hDVKv) (reset after 3s) |
| bluesminds | `bluesminds/kimi-k2-thinking` | 503 — [bluesminds/kimi-k2-thinking] [503]: No available channel for model kimi-k2-thinking under group default (distributor) (request id: 202608070930474838115928268d9d6VtyScOcE) (reset after 3s) |
| bluesminds | `bluesminds/glm-4.7` | 503 — [bluesminds/glm-4.7] [503]: No available channel for model glm-4.7 under group default (distributor) (request id: 202608070930504884811438268d9d6OqguQlLy) (reset after 3s) |
| bluesminds | `bluesminds/glm-4-flash` | 429 — [bluesminds/glm-4-flash] [429]: Unknown error (reset after 6s) |
| bluesminds | `bluesminds/minimax-m2.5` | 429 — [bluesminds/minimax-m2.5] [429]: Unknown error (reset after 3s) |
| bluesminds | `bluesminds/claude-opus-4-5` | 429 — [bluesminds/claude-opus-4-5] [429]: Unknown error (reset after 3s) |
| bluesminds | `bluesminds/gemini-2.5-pro` | 429 — [bluesminds/gemini-2.5-pro] [429]: Unknown error (reset after 2s) |
| bluesminds | `bluesminds/grok-3` | 429 — [bluesminds/grok-3] [429]: Unknown error (reset after 3s) |
| bluesminds | `bluesminds/qwen-max` | 429 — [bluesminds/qwen-max] [429]: Unknown error (reset after 3s) |
| cerebras | `cerebras/zai-glm-4.7` | 502 — [cerebras/zai-glm-4.7] upstream returned an empty response without usable output |
| cerebras | `cerebras/gpt-oss-120b` | 502 — [cerebras/gpt-oss-120b] upstream returned an empty response without usable output |
| gemini | `gemini/gemini-3.1-pro-preview` | 429 — All credentials for model gemini-3.1-pro-preview are cooling down |
| gemini | `gemini/gemini-3-flash-preview` | err — The operation timed out. |
| gemini | `gemini/gemini-3.1-flash-tts-preview` | 400 — [400]: Thinking is not enabled for this model |
| gemini | `gemini/gemini-2.5-pro` | 429 — All credentials for model gemini-2.5-pro are cooling down |
| deepseek | `deepseek/deepseek-v4-pro` | 402 — [402]: Insufficient Balance |
| deepseek | `deepseek/deepseek-v4-flash` | 404 — No active credentials for provider: deepseek |
| pollinations | `pollinations/openai` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/openai-fast` | 502 — [pollinations/openai-fast] upstream returned an empty response without usable output |
| pollinations | `pollinations/openai-large` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/qwen-coder` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/mistral` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/gemini` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/gemini-flash-lite-3.1` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/gemini-fast` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/deepseek` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/grok` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/grok-large` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/gemini-search` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/midijourney` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/midijourney-large` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/claude-fast` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/claude` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/claude-large` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/perplexity-fast` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/perplexity-reasoning` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/kimi` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/gemini-large` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/nova-fast` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/nova` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/glm` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/minimax` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/mistral-large` | 400 — [400]: Invalid model or alias: \ |
| pollinations | `pollinations/polly` | 400 — [400]: Invalid model or alias: \ |
| pollinations | `pollinations/qwen-coder-large` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/qwen-large` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/qwen-vision` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| pollinations | `pollinations/qwen-safety` | 401 — [401]: Authentication required. Please provide an API key via Authorization header (Bearer [REDACTED]) or ?key= query parameter. |
| fireworks | `fireworks/deepseek-v4-flash` | 412 — [fireworks/deepseek-v4-flash] [412]: Account a13ilab-xaloh4r4y8ch is suspended, possibly due to reaching the monthly spending limit or failure to pay past invoices. Please go to https://fireworks.ai/a |
| fireworks | `fireworks/deepseek-v4-pro` | 412 — [fireworks/deepseek-v4-pro] [412]: Account a13ilab-xaloh4r4y8ch is suspended, possibly due to reaching the monthly spending limit or failure to pay past invoices. Please go to https://fireworks.ai/acc |
| fireworks | `fireworks/glm-5p1` | 404 — [fireworks/glm-5p1] [404]: Model not found, inaccessible, and/or not deployed (reset after 2s) |
| fireworks | `fireworks/gpt-oss-120b` | 412 — [fireworks/gpt-oss-120b] [412]: Account abdalhamid-mahrous-b is suspended, possibly due to reaching the monthly spending limit or failure to pay past invoices. Please go to https://fireworks.ai/accoun |
| fireworks | `fireworks/gpt-oss-20b` | 412 — [fireworks/gpt-oss-20b] [412]: Account abdalhamid-mahrous-b is suspended, possibly due to reaching the monthly spending limit or failure to pay past invoices. Please go to https://fireworks.ai/account |
| fireworks | `fireworks/kimi-k2p5` | 404 — [fireworks/kimi-k2p5] [404]: Model not found, inaccessible, and/or not deployed (reset after 3s) |
| fireworks | `fireworks/kimi-k2p6` | 412 — [fireworks/kimi-k2p6] [412]: Account abdalhamid-mahrous-b is suspended, possibly due to reaching the monthly spending limit or failure to pay past invoices. Please go to https://fireworks.ai/account/b |
| fireworks | `fireworks/minimax-m2p5` | 404 — [fireworks/minimax-m2p5] [404]: Model not found, inaccessible, and/or not deployed (reset after 2s) |
| fireworks | `fireworks/minimax-m2p7` | 412 — [fireworks/minimax-m2p7] [412]: Account abdalhamid-mahrous-b is suspended, possibly due to reaching the monthly spending limit or failure to pay past invoices. Please go to https://fireworks.ai/accoun |
| fireworks | `fireworks/qwen3p6-plus` | 404 — [fireworks/qwen3p6-plus] [404]: Model not found, inaccessible, and/or not deployed (reset after 1m 50s) |
| github-models | `github-models/cohere/cohere-command-a` | 410 — [github-models/cohere/cohere-command-a] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 2s) |
| github-models | `github-models/deepseek/deepseek-r1-0528` | 410 — [github-models/deepseek/deepseek-r1-0528] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/deepseek/deepseek-v3-0324` | 410 — [github-models/deepseek/deepseek-v3-0324] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/meta/llama-4-maverick-17b-128e-instruct-fp8` | 410 — [github-models/meta/llama-4-maverick-17b-128e-instruct-fp8] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 2s) |
| github-models | `github-models/meta/llama-3.3-70b-instruct` | 410 — [github-models/meta/llama-3.3-70b-instruct] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/meta/llama-4-scout-17b-16e-instruct` | 410 — [github-models/meta/llama-4-scout-17b-16e-instruct] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/microsoft/phi-4-multimodal-instruct` | 410 — [github-models/microsoft/phi-4-multimodal-instruct] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/microsoft/phi-4-reasoning` | 410 — [github-models/microsoft/phi-4-reasoning] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/mistral-ai/codestral-2501` | 410 — [github-models/mistral-ai/codestral-2501] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 2s) |
| github-models | `github-models/mistral-ai/mistral-medium-2505` | 410 — [github-models/mistral-ai/mistral-medium-2505] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/openai/gpt-4.1` | 410 — [github-models/openai/gpt-4.1] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 2s) |
| github-models | `github-models/openai/gpt-4.1-mini` | 410 — [github-models/openai/gpt-4.1-mini] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/openai/gpt-4o` | 410 — [github-models/openai/gpt-4o] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/openai/gpt-4o-mini` | 410 — [github-models/openai/gpt-4o-mini] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/openai/gpt-5` | 410 — [github-models/openai/gpt-5] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/openai/gpt-5-chat` | 410 — [github-models/openai/gpt-5-chat] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/openai/gpt-5-mini` | 410 — [github-models/openai/gpt-5-mini] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/openai/o3` | 410 — [github-models/openai/o3] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| github-models | `github-models/openai/o4-mini` | 410 — [github-models/openai/o4-mini] [410]: GitHub Models is temporarily unavailable as part of a scheduled retirement brownout. (reset after 3s) |
| groq | `groq/meta-llama/llama-4-scout-17b-16e-instruct` | 403 — [groq/meta-llama/llama-4-scout-17b-16e-instruct] [403]: Access denied. Please check your network settings. (reset after 3s) |
| groq | `groq/llama-3.3-70b-versatile` | 403 — [groq/llama-3.3-70b-versatile] [403]: Access denied. Please check your network settings. (reset after 2s) |
| groq | `groq/openai/gpt-oss-120b` | 403 — [groq/openai/gpt-oss-120b] [403]: Access denied. Please check your network settings. (reset after 2s) |
| groq | `groq/openai/gpt-oss-20b` | 403 — [groq/openai/gpt-oss-20b] [403]: Access denied. Please check your network settings. (reset after 2s) |
| groq | `groq/qwen/qwen3-32b` | 403 — [groq/qwen/qwen3-32b] [403]: Access denied. Please check your network settings. (reset after 3s) |
| groq | `groq/qwen/qwen3.6-27b` | 403 — [groq/qwen/qwen3.6-27b] [403]: Access denied. Please check your network settings. (reset after 3s) |
| groq | `groq/openai/gpt-oss-safeguard-20b` | 403 — [groq/openai/gpt-oss-safeguard-20b] [403]: Access denied. Please check your network settings. (reset after 3s) |
| llm7 | `llm7/gpt-4o-mini-2024-07-18` | 400 — [400]: Model 'gpt-4o-mini-2024-07-18' is currently unavailable. |
| llm7 | `llm7/gpt-4.1-nano-2025-04-14` | 400 — [400]: Model 'gpt-4.1-nano-2025-04-14' is currently unavailable. |
| llm7 | `llm7/deepseek-r1-0528` | 400 — [400]: Model 'deepseek-r1-0528' is currently unavailable. |
| llm7 | `llm7/qwen2.5-coder-32b-instruct` | 400 — [400]: Model 'qwen2.5-coder-32b-instruct' is currently unavailable. |
| inception | `inception/mercury-2` | 502 — [inception/mercury-2] upstream returned an empty response without usable output |
| openrouter | `openrouter/auto` | 402 — [402]: Insufficient credits. This account never purchased credits. Make sure your key is on the correct account or org, and if so, purchase more at https://openrouter.ai/settings/credits |
| openadapter | `openadapter/glm-4.7` | 502 — [openadapter/glm-4.7] upstream returned an empty response without usable output |
| devin-cli | `devin-cli/swe-1-7-lightning` | 502 — [devin-cli/swe-1-7-lightning] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/swe-1-7` | 502 — [devin-cli/swe-1-7] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/swe-1-6-fast` | 502 — [devin-cli/swe-1-6-fast] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/swe-1-6` | 502 — [devin-cli/swe-1-6] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-5-fable-max` | 502 — [devin-cli/claude-5-fable-max] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-5-fable-xhigh` | 502 — [devin-cli/claude-5-fable-xhigh] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-5-fable-high` | 502 — [devin-cli/claude-5-fable-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-5-fable-medium` | 502 — [devin-cli/claude-5-fable-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-5-fable-low` | 502 — [devin-cli/claude-5-fable-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-8-max` | 502 — [devin-cli/claude-opus-4-8-max] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-8-xhigh` | 502 — [devin-cli/claude-opus-4-8-xhigh] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-8-high` | 502 — [devin-cli/claude-opus-4-8-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-8-medium` | 502 — [devin-cli/claude-opus-4-8-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-8-low` | 502 — [devin-cli/claude-opus-4-8-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-7-max` | 502 — [devin-cli/claude-opus-4-7-max] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-7-xhigh` | 502 — [devin-cli/claude-opus-4-7-xhigh] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-7-high` | 502 — [devin-cli/claude-opus-4-7-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-7-medium` | 502 — [devin-cli/claude-opus-4-7-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-7-low` | 502 — [devin-cli/claude-opus-4-7-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-6-thinking-1m` | 502 — [devin-cli/claude-opus-4-6-thinking-1m] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-6-thinking` | 502 — [devin-cli/claude-opus-4-6-thinking] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-6-1m` | 502 — [devin-cli/claude-opus-4-6-1m] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-opus-4-6` | 502 — [devin-cli/claude-opus-4-6] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-sonnet-5-max` | 502 — [devin-cli/claude-sonnet-5-max] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-sonnet-5-xhigh` | 502 — [devin-cli/claude-sonnet-5-xhigh] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-sonnet-5-high` | 502 — [devin-cli/claude-sonnet-5-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-sonnet-5-medium` | 502 — [devin-cli/claude-sonnet-5-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-sonnet-5-low` | 502 — [devin-cli/claude-sonnet-5-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-sonnet-4-6-thinking-1m` | 502 — [devin-cli/claude-sonnet-4-6-thinking-1m] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-sonnet-4-6-thinking` | 502 — [devin-cli/claude-sonnet-4-6-thinking] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-sonnet-4-6-1m` | 502 — [devin-cli/claude-sonnet-4-6-1m] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/claude-sonnet-4-6` | 502 — [devin-cli/claude-sonnet-4-6] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-sol-max` | 502 — [devin-cli/gpt-5-6-sol-max] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-sol-xhigh` | 502 — [devin-cli/gpt-5-6-sol-xhigh] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-sol-high` | 502 — [devin-cli/gpt-5-6-sol-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-sol-medium` | 502 — [devin-cli/gpt-5-6-sol-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-sol-low` | 502 — [devin-cli/gpt-5-6-sol-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-terra-max` | 502 — [devin-cli/gpt-5-6-terra-max] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-terra-xhigh` | 502 — [devin-cli/gpt-5-6-terra-xhigh] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-terra-high` | 502 — [devin-cli/gpt-5-6-terra-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-terra-medium` | 502 — [devin-cli/gpt-5-6-terra-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-terra-low` | 502 — [devin-cli/gpt-5-6-terra-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-luna-max` | 502 — [devin-cli/gpt-5-6-luna-max] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-luna-xhigh` | 502 — [devin-cli/gpt-5-6-luna-xhigh] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-luna-high` | 502 — [devin-cli/gpt-5-6-luna-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-luna-medium` | 502 — [devin-cli/gpt-5-6-luna-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-6-luna-low` | 502 — [devin-cli/gpt-5-6-luna-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-5-xhigh` | 502 — [devin-cli/gpt-5-5-xhigh] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-5-high` | 502 — [devin-cli/gpt-5-5-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-5-medium` | 502 — [devin-cli/gpt-5-5-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gpt-5-5-low` | 502 — [devin-cli/gpt-5-5-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gemini-3-1-pro-high` | 502 — [devin-cli/gemini-3-1-pro-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gemini-3-1-pro-low` | 502 — [devin-cli/gemini-3-1-pro-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gemini-3-5-flash-high` | 502 — [devin-cli/gemini-3-5-flash-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gemini-3-5-flash-medium` | 502 — [devin-cli/gemini-3-5-flash-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gemini-3-5-flash-low` | 502 — [devin-cli/gemini-3-5-flash-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/gemini-3-5-flash-minimal` | 502 — [devin-cli/gemini-3-5-flash-minimal] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/grok-4-5-high` | 502 — [devin-cli/grok-4-5-high] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/grok-4-5-medium` | 502 — [devin-cli/grok-4-5-medium] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/grok-4-5-low` | 502 — [devin-cli/grok-4-5-low] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/glm-5-2-max-1m` | 502 — [devin-cli/glm-5-2-max-1m] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/glm-5-2-max` | 502 — [devin-cli/glm-5-2-max] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/glm-5-2-1m` | 502 — [devin-cli/glm-5-2-1m] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/glm-5-2` | 502 — [devin-cli/glm-5-2] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/deepseek-v4` | 502 — [devin-cli/deepseek-v4] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/nemotron-3-ultra-nvfp4` | 502 — [devin-cli/nemotron-3-ultra-nvfp4] Devin CLI exited with code 1 (reset after 5s) |
| devin-cli | `devin-cli/kimi-k2-7` | 502 — [devin-cli/kimi-k2-7] Devin CLI exited with code 1 (reset after 5s) |
| claude-web | `claude-web/claude-fable-5` | 403 — [claude-web/claude-fable-5] [403]: Claude Web API error (403) (reset after 3s) |
| claude-web | `claude-web/claude-opus-5` | 403 — [claude-web/claude-opus-5] [403]: Claude Web API error (403) (reset after 3s) |
| claude-web | `claude-web/claude-opus-4-8` | 403 — [claude-web/claude-opus-4-8] [403]: Claude Web API error (403) (reset after 3s) |
| claude-web | `claude-web/claude-opus-4-7` | 403 — [claude-web/claude-opus-4-7] [403]: Claude Web API error (403) (reset after 3s) |
| claude-web | `claude-web/claude-opus-4-6` | 403 — [claude-web/claude-opus-4-6] [403]: Claude Web API error (403) (reset after 2s) |
| claude-web | `claude-web/claude-sonnet-5` | 403 — [claude-web/claude-sonnet-5] [403]: Claude Web API error (403) (reset after 3s) |
| claude-web | `claude-web/claude-sonnet-4-6` | 403 — [claude-web/claude-sonnet-4-6] [403]: Claude Web API error (403) (reset after 3s) |
| claude-web | `claude-web/claude-haiku-4-5-20251001` | 403 — [claude-web/claude-haiku-4-5-20251001] [403]: Claude Web API error (403) (reset after 3s) |
| github | `github/claude-fable-5` | 400 — [github/claude-fable-5] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/claude-opus-5` | 400 — [github/claude-opus-5] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/claude-opus-4.8-fast` | 400 — [github/claude-opus-4.8-fast] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/claude-opus-4.8` | 400 — [github/claude-opus-4.8] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/claude-opus-4.7` | 400 — [github/claude-opus-4.7] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/claude-sonnet-4.6` | 400 — [github/claude-sonnet-4.6] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/claude-opus-4.5` | 400 — [github/claude-opus-4-5-20251101] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/claude-sonnet-5` | 400 — [github/claude-sonnet-5] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/claude-sonnet-4.5` | 400 — [github/claude-sonnet-4.5] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/claude-haiku-4.5` | 400 — [github/claude-haiku-4.5] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gemini-3.1-pro-preview` | 400 — [github/gemini-3.1-pro-preview] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gemini-3.5-flash` | 400 — [github/gemini-3.5-flash] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gpt-5.6-sol` | 400 — [github/gpt-5.6-sol] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gpt-5.6-terra` | 400 — [github/gpt-5.6-terra] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gpt-5.6-luna` | 400 — [github/gpt-5.6-luna] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gpt-5.5` | 400 — [github/gpt-5.5] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gpt-5.4` | 400 — [github/gpt-5.4] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gpt-5.4-mini` | 400 — [github/gpt-5.4-mini] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gpt-5.3-codex` | 400 — [400]: The requested model is not available for integrator \ |
| github | `github/gpt-5-mini` | 400 — [github/gpt-5-mini] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/gpt-4-0125-preview` | 400 — [400]: The requested model is not supported. |
| github | `github/kimi-k2.7-code` | 400 — [github/kimi-k2.7-code] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/mai-code-1-flash` | 400 — [github/mai-code-1-flash] [400]: The requested model is not supported. (reset after 2m) |
| github | `github/oswe-vscode-prime` | 400 — [github/oswe-vscode-prime] [400]: The requested model is not supported. (reset after 2m) |
| kilocode | `kilocode/qwen/qwen3.6-plus` | 402 — [kilocode/qwen/qwen3.6-plus] [402]: Add credits to continue, or switch to a free model (reset after 2m) |
| kilocode | `kilocode/qwen/qwen3.5-397b-a17b` | 402 — [kilocode/qwen/qwen3.5-397b-a17b] [402]: Add credits to continue, or switch to a free model (reset after 2m) |
| kilocode | `kilocode/openai/gpt-5.5` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/openai/gpt-5.4-mini` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/anthropic/claude-opus-4.7` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/anthropic/claude-sonnet-4.6` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/anthropic/claude-haiku-4.5` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/google/gemini-3.1-pro-preview` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/google/gemini-3-flash-preview` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/google/gemini-3.1-flash-lite` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/deepseek/deepseek-v4-pro` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/deepseek/deepseek-v4-flash` | 401 — [401]: You need to sign in to use this model. |
| kilocode | `kilocode/moonshotai/kimi-k2.6` | 401 — [401]: You need to sign in to use this model. |
| zenmux | `zenmux/google/gemini-3.1-pro-preview` | 403 — [zenmux/google/gemini-3.1-pro-preview] [403]: You have no permission to access this resource (reset after 2s) |
| zenmux | `zenmux/google/gemini-3-flash-preview` | 403 — [zenmux/google/gemini-3-flash-preview] [403]: You have no permission to access this resource (reset after 3s) |
| zenmux | `zenmux/openai/gpt-5` | 403 — [zenmux/openai/gpt-5] [403]: You have no permission to access this resource (reset after 3s) |
| zenmux | `zenmux/anthropic/claude-sonnet-4.5` | 403 — [zenmux/anthropic/claude-sonnet-4.5] [403]: You have no permission to access this resource (reset after 2s) |
| zenmux | `zenmux/anthropic/claude-opus-4.5` | 403 — [zenmux/claude-opus-4-5-20251101] [403]: You have no permission to access this resource (reset after 2s) |
| zenmux | `zenmux/deepseek/deepseek-chat` | 403 — [zenmux/deepseek/deepseek-chat] [403]: You have no permission to access this resource (reset after 3s) |
| zenmux | `zenmux/x-ai/grok-4.1-fast` | 403 — [zenmux/x-ai/grok-4.1-fast] [403]: You have no permission to access this resource (reset after 3s) |
| zenmux | `zenmux/mistralai/mistral-large-2512` | 403 — [zenmux/mistralai/mistral-large-2512] [403]: You have no permission to access this resource (reset after 3s) |
| zenmux | `zenmux/z-ai/glm-4.6v-flash` | 403 — [zenmux/z-ai/glm-4.6v-flash] [403]: You have no permission to access this resource (reset after 3s) |
| openai-compatible-chat-5406e7fb-0a12-42ef-8608-75ae50e48c9a | `openai-compatible-chat-5406e7fb-0a12-42ef-8608-75ae50e48c9a/claude-sonnet-4-6` | 403 — [openai-compatible-chat-5406e7fb-0a12-42ef-8608-75ae50e48c9a/claude-sonnet-4-6] [403]: Paid subscription is required to use this endpoint. (reset after 24s) |
| openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918 | `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/gpt 5.5` | 503 — [openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/gpt 5.5] [503]: no available channel for group default and model gpt 5.5 (distributor) (request id: 20260807173631222102783coGdipOv) (reset |
| openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918 | `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/gpot` | 503 — [openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/gpot] [503]: no available channel for group default and model gpot (distributor) (request id: 20260807173626739230172LkzTOApy) (reset after |
| openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918 | `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/vs` | 503 — [openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/vs] [503]: no available channel for group default and model vs (distributor) (request id: 20260807173638946972984XcAdrIUY) (reset after 7s) |
| openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918 | `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/fd` | 503 — [openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/fd] [503]: no available channel for group default and model fd (distributor) (request id: 20260807173639288985448GaXTxOHa) (reset after 7s) |
| openai-compatible-chat-dfaa8abc-3a4e-4731-b27f-3049b096a742 | `openai-compatible-chat-dfaa8abc-3a4e-4731-b27f-3049b096a742/minimax-m2.7` | 402 — [openai-compatible-chat-dfaa8abc-3a4e-4731-b27f-3049b096a742/minimax-m2.7] [402]: Credit balance is empty. Add credits or enable auto-reload to resume requests. (reset after 2m) |
| openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918 | `openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/k` | 503 — [openai-compatible-chat-f183e16e-2a1d-4bda-8b57-2ea331ab8918/k] [503]: no available channel for group default and model k (distributor) (request id: 20260807173642102785445cTubebiW) (reset after 1s) |
