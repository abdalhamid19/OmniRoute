# OmniRoute Coding Models — Live Test Report

**Date:** 2026-08-04
**Endpoint:** `http://localhost:20128/v1/chat/completions`
**Test prompt:** "Write a Python one-liner that reverses a string. Reply with only the code, no explanation."
**Max tokens:** 100 (non-streaming)

## Results

| # | Model | Status | Latency | Response (truncated) | Notes |
|---|-------|--------|---------|----------------------|-------|
| 1 | `bzl/claude-opus-4.8-medium` | OK | **6,919 ms** | `reversed_string = lambda s: s[::-1]` | Fastest working model. Correct answer. |
| 2 | `bzl/claude-sonnet-4.6-high` | OK | 10,132 ms | `reversed_string = lambda s: s[::-1]` | Correct answer, slightly slower. |
| 3 | `auto/coding` | OK | 51,395 ms | `s[::-1]` | Works but slowest — combo routing adds overhead (fallbacks/retries). |
| 4 | `bzl/gpt-5.2-codex-high` | FAIL | 4,974 ms | — | HTTP 402 Payment Required (upstream quota/credits exhausted). |
| 5 | `bzl/gemini-3.1-pro-preview-high` | FAIL | 10 ms | — | HTTP 404 Not Found (model not available upstream). |
| 6 | `bzl/deepseek-v4-pro-high` | FAIL | 9 ms | — | HTTP 404 Not Found (model not available upstream). |

## Ranking (working models)

1. **`bzl/claude-opus-4.8-medium`** — best coding model that works right now (6.9s, correct).
2. **`bzl/claude-sonnet-4.6-high`** — solid runner-up (10.1s, correct).
3. **`auto/coding`** — works, but slow due to combo fallback chain (51.4s). Good as a reliability safety net, not for speed.

## Findings

- **Claude models via `bzl/` (BazaarLink) are the most reliable** in this setup — both responded correctly.
- **GPT-5.2 Codex** failed with 402 — the upstream account is out of credits.
- **Gemini / DeepSeek via `bzl/`** return 404 — these models are listed in the catalog but not actually provisioned upstream.
- Recommendation for opencode: use `bzl/claude-opus-4.8-medium` as your primary coding model, with `auto/coding` as fallback.

## Reproduce

Test script: `C:\Users\QUANTUM\AppData\Local\Temp\opencode\test_models.ps1`
Raw results: `C:\Users\QUANTUM\AppData\Local\Temp\opencode\model_test_results.json`

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\QUANTUM\AppData\Local\Temp\opencode\test_models.ps1"
```
