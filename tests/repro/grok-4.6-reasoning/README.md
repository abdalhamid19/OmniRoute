# Reproduction Tests: gc/grok-4.6 reasoning issues

> **Status:** Both issues confirmed and **fixed**. The reproduction tests pin
> both the pre-fix behavior (proving the bugs existed) and the post-fix
> behavior (proving the fix is correct), and the same `node --test` suite
> serves as the regression guard for the rest of the release.

## Layout

| File                                | Purpose                                                                                                                                                                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `repro-stream-readiness.test.ts`    | Pinpoint that the `STREAM_READINESS_TIMEOUT` gate fires under realistic grok-4.6 conditions, and that the readiness budget for `grok-cli` + `grok-4.x` + `high` effort is now +30s (matching the Codex GPT-5.x bucket).                                       |
| `repro-encrypted-reasoning.test.ts` | Pinpoint the legacy `getVisibleResponsesReasoningSummaryText` behavior (long English placeholder for encrypted-only reasoning items) — kept to prove the bug existed and the legacy path remains intact for backwards compat.                                 |
| `repro-fixes-verification.test.ts`  | Verify the new `getClientVisibleResponsesReasoningSummaryText` helper returns empty for chat-completions clients on encrypted-only items, while still returning the placeholder for Responses-API clients and any other call sites that haven't been updated. |

## How to run

```bash
# Single test file
node --import tsx/esm --test tests/repro/grok-4.6-reasoning/repro-fixes-verification.test.ts

# All three
node --import tsx/esm --test tests/repro/grok-4.6-reasoning/*.test.ts
```

## Why these tests live in `tests/repro/`

`tests/repro/` is the convention used elsewhere in the repo for non-DB,
single-issue regression tests that don't fit the broader `tests/unit/`
collections. They are intentionally lightweight (no DB, no Polyfill, no
isolation setup) so they run in well under a second each.
