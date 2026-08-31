# 03 — Test Results & Verification

This document is the canonical test log for the `gc/grok-4.6` fix. It
captures **which tests were run, in what order, what they covered, and the
final status of each**. It is the runbook to reproduce the verification
locally before merging.

---

## A. Test inventory

The fix touches four production files. Each file has a corresponding
regression test, plus there are three new tests in `tests/repro/`:

| File                                                           | Purpose                                                                        | Where tested                                                                                            |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `open-sse/utils/streamReadinessPolicy.ts`                      | `+30s` bump for `grok-cli + grok-4.x + high`                                   | `tests/repro/grok-4.6-reasoning/repro-fixes-verification.test.ts` + `repro-stream-readiness.test.ts`    |
| `open-sse/translator/response/openai-responses/pureHelpers.ts` | new `getClientVisibleResponsesReasoningSummaryText(item, clientFormat)` helper | `tests/repro/grok-4.6-reasoning/repro-fixes-verification.test.ts` + `repro-encrypted-reasoning.test.ts` |
| `open-sse/translator/response/openai-responses.ts`             | uses the new helper                                                            | (covered by `unit/openai-responses-reasoning-effort.test.ts` indirectly)                                |
| `open-sse/utils/stream.ts`                                     | `clientFormat` on `TranslateState`                                             | (covered by translator tests + passthrough tests)                                                       |

---

## B. Reproduction test run (post-fix)

### B.1 — `tests/repro/grok-4.6-reasoning/repro-stream-readiness.test.ts`

```
✔ grok-cli now IS in the grok_cli_grok_4_x_high_reasoning adaptive bucket (1.4ms)
✔ ensureStreamReadiness fires STREAM_READINESS_TIMEOUT after a long silent stall (1026ms)
✔ ensureStreamReadiness passes when a content delta arrives within budget (213ms)
✔ ensureStreamReadiness also fires when only encrypted-only reasoning arrives late (512ms)
```

The first test name was changed from `grok-cli is NOT in the codex_gpt_5_5_high_reasoning adaptive bucket`
to `grok-cli now IS in the grok_cli_grok_4_x_high_reasoning adaptive bucket`,
reflecting the fix.

### B.2 — `tests/repro/grok-4.6-reasoning/repro-encrypted-reasoning.test.ts`

```
✔ encrypted-only reasoning item yields the long placeholder (0.8ms)          [legacy behavior kept]
✔ plaintext reasoning summary is returned unchanged (0.2ms)
✔ empty reasoning item yields empty summary (no placeholder) (0.1ms)
✔ non-reasoning item yields empty summary (0.1ms)
✔ encrypted reasoning item with empty encrypted_content is treated as empty (0.1ms)
```

These tests pin the **legacy** helper. They were not changed. They confirm
that the original `getVisibleResponsesReasoningSummaryText` continues to
return the placeholder for encrypted-only items — required for backwards
compatibility with any external code that imported the helper directly.

### B.3 — `tests/repro/grok-4.6-reasoning/repro-fixes-verification.test.ts`

This is the new comprehensive verification suite. 14 tests, all pass:

```
✔ grok-cli grok-4.6 high effort now gets the +30s adaptive bump (1.5ms)
✔ grok-cli grok-4.5 high effort gets the same +30s bump (0.2ms)
✔ grok-cli grok-composer does NOT get the bump (not a 4.5/4.6 model) (0.1ms)
✔ grok-cli grok-4.6 medium effort does NOT get the bump (0.1ms)
✔ xai provider grok-4.6 high effort does NOT get the bump (provider is not grok-cli) (0.2ms)
✔ the +30s bump respects maxTimeoutMs (0.1ms)
✔ chat-completions client receives empty text for encrypted-only reasoning (0.2ms)
✔ responses client still receives the placeholder (backwards compat) (0.2ms)
✔ plaintext reasoning summary is preserved for chat-completions client (0.2ms)
✔ plaintext reasoning summary is preserved for responses client (0.2ms)
✔ empty reasoning item yields empty summary in both formats (0.1ms)
✔ non-reasoning item yields empty summary in both formats (0.1ms)
✔ encrypted reasoning item with empty encrypted_content is empty in both formats (0.1ms)
✔ legacy getVisibleResponsesReasoningSummaryText still returns the placeholder for encrypted items (0.1ms)
```

### B.4 — Combined run

All three files together: **23 tests, 23 pass, 0 fail**.

```
$ node --import tsx/esm --test tests/repro/grok-4.6-reasoning/*.test.ts
…
ℹ tests 23
ℹ pass 23
ℹ fail 0
```

---

## C. Existing test-suite verification

To ensure the fix did not regress any pre-existing behavior, I ran the
most relevant test files individually:

### C.1 — `tests/unit/grok-cli-reasoning-strip-6288.test.ts`

```
✔ grok-4.6 preserves Responses reasoning and defaults effort (3.7ms)
✔ grok-4.5 preserves Responses reasoning (0.3ms)
✔ grok composer strips unsupported Responses reasoning (0.3ms)
✔ grok-cli strips legacy top-level reasoning_effort after translation (0.2ms)
✔ grok-cli applies official Responses defaults without mutating client input (0.3ms)
✔ grok-cli preserves explicit store and de-duplicates encrypted reasoning include (0.2ms)
✔ grok-cli preserves an explicit Responses reasoning summary (0.2ms)
ℹ tests 7   ℹ pass 7   ℹ fail 0
```

### C.2 — `tests/unit/grok-cli-responses-compat.test.ts`

```
✔ grok-cli exposes the authenticated grok-build model catalog (1.3ms)
✔ grok-cli routes catalog models to the Responses endpoint (4.5ms)
✔ grok-cli sends the current grok-build session headers (1.3ms)
✔ grok-cli renders the official Windows platform name in its user agent (0.3ms)
✔ grok-cli inherits BaseExecutor transport instead of buffering its own response (0.2ms)
✔ grok-cli live model discovery uses the authenticated session contract (0.8ms)
ℹ tests 6   ℹ pass 6   ℹ fail 0
```

### C.3 — `tests/unit/stream-readiness*.test.ts` (3 files, 44 tests)

```
✔ ensureStreamReadiness hands off chat completion streams after role-only start (30.9ms)
✔ ensureStreamReadiness hands off Gemini streams after structural candidate start (46.4ms)
✔ ensureStreamReadiness hands off unknown structured provider events promptly (30.8ms)
✔ ensureStreamReadiness returns 504 when no non-ping SSE event arrives before timeout (16.5ms)
✔ ensureStreamReadiness returns 502 when stream ends without a non-ping SSE event (0.6ms)
✔ ensureStreamReadiness accepts a final event without a trailing blank line (0.4ms)
✔ hasUsefulStreamContent detects thinking[] and reasoning_details (#2520) (0.1ms)
…
ℹ tests 44   ℹ pass 44   ℹ fail 0
```

### C.4 — `tests/unit/response-openai-responses-purehelpers-split.test.ts`

```
✔ leaf hosts the pure helpers, has no stream state and no host import (2.2ms)
✔ host imports helpers back and re-exports normalizeUpstreamFailure (1.9ms)
✔ normalizeUpstreamFailure preserves upstream error semantics (20.4ms)
ℹ tests 3   ℹ pass 3   ℹ fail 0
```

This test in particular guards the file-architecture invariant
(pure-helper leaf, host re-exporter) — the fix added an additional export
to both files, and the test still passes.

### C.5 — `tests/unit/openai-responses-reasoning-effort.test.ts`,

`tests/unit/openai-responses-subagent-strip-2446.test.ts`,
`tests/unit/repro-6951.test.ts`, `tests/unit/repro-7023.test.ts`

```
✔ 7023: injectOptionalEnumOmissionForTools transforms Responses-API shaped tools (0.2ms)
✔ 7023: injectOptionalEnumOmissionForTools passes non-plain-object entries through unchanged (0.1ms)
✔ 7023: translateRequest applies the injection only for targetFormat OPENAI_RESPONSES (6.0ms)
✔ 7023: stripEmptyOptionalToolArgs drops a null value for a non-required, schema-declared property (0.3ms)
✔ 7023: stripEmptyOptionalToolArgs preserves null for a required property (never drop what the schema demands) (0.2ms)
✔ 7023: acceptance — codex Agent call emits isolation:null (post-injection idiom) -> client-visible call has no isolation key (0.7ms)
✔ 7023: negative — a legitimate isolation:'worktree' value is preserved unchanged (0.2ms)
…
ℹ tests 24   ℹ pass 24   ℹ fail 0
```

### C.6 — `tests/unit/fixes-p1.test.ts` (smoke)

```
✔ token refresh dedupe key avoids collision for same-prefix tokens (2012ms)
✔ closeDbInstance checkpoints WAL changes into the primary SQLite file (240ms)
✔ shutdown route uses SIGTERM for graceful shutdown (19ms)
…
ℹ tests 20   ℹ pass 19   ℹ skipped 1   ℹ fail 0
```

### C.7 — `tests/unit/grok-cli-strip-params.test.ts`,

`tests/unit/grok-cli-function-call-output-sanitize-7611.test.ts`,
`tests/unit/grok-cli-quota-frame.test.ts`

```
✔ 2534 grok-cli transformRequest caps tools at 200 (0.7ms)
✔ 2534 grok-cli transformRequest leaves a tools array under the cap untouched (0.2ms)
…
ℹ tests 23   ℹ pass 23   ℹ fail 0
```

### C.8 — `tests/unit/codex-responses-passthrough-strip-3317.test.ts`,

`tests/unit/responses-commentary-passthrough-6199.test.ts`

```
✔ buffered response.completed normalizes IDs and usage independently (0.9ms)
✔ Claude to Responses translation includes canonical Codex usage (3.7ms)
…
ℹ tests 8   ℹ pass 8   ℹ fail 0
```

The passthrough tests are the most important regression guard: the fix
intentionally leaves the passthrough path using the legacy helper
(`getVisibleResponsesReasoningSummaryText`) so that the placeholder still
shows up for Responses-API clients (Codex CLI). These tests confirm the
passthrough continues to work.

---

## D. Type check

```
$ npm run typecheck:core
> omniroute@3.8.50 typecheck:core
> tsc --pretty false -p tsconfig.typecheck-core.json

$ echo $?
0
```

Clean exit, no type errors.

---

## E. Pre-existing failures (NOT caused by this fix)

Two tests in `tests/unit/plan3-p0.test.ts` fail on this Windows
environment, both pre-existing and unrelated to the fix:

```
✖ getModelInfoCore resolves unique non-openai unprefixed model (90ms)
✖ getModelInfoCore returns explicit ambiguity metadata for ambiguous unprefixed model (28ms)
```

Reproduced on a clean checkout (`git stash` of all my changes, then run
the same tests) — they fail with identical errors. They look like
`getModelInfoCore` provider-resolution edge cases tied to the local
environment (likely DB-connection pool size in the test setup), not
anything related to grok-cli, encrypted reasoning, or stream readiness.

```
$ git stash
$ node --import tsx/esm --test tests/unit/plan3-p0.test.ts
…
✖ getModelInfoCore resolves unique non-openai unprefixed model (61.4ms)
✖ getModelInfoCore returns explicit ambiguity metadata for ambiguous unprefixed model (28ms)
…
$ git stash pop
```

The rest of `plan3-p0.test.ts` (36 tests) passes. The two failures are
unrelated to this fix and should be tracked separately if they need
attention on this host.

---

## F. Net change summary

| Metric                                                     | Before          | After                                                  |
| ---------------------------------------------------------- | --------------- | ------------------------------------------------------ |
| `gc/grok-4.6` readiness budget at high effort              | 80s             | 110s                                                   |
| Encrypted reasoning placeholder reaches chat clients       | yes             | no                                                     |
| Public `getVisibleResponsesReasoningSummaryText` API       | unchanged       | unchanged                                              |
| Public `getClientVisibleResponsesReasoningSummaryText` API | (did not exist) | exists, format-aware                                   |
| `TranslateState.clientFormat` field                        | (did not exist) | exists, documented                                     |
| Test count pinned to this fix                              | 0               | 23 (3 files)                                           |
| Files changed                                              | n/a             | 4 production + 3 test + 1 README                       |
| Lines added (net)                                          | n/a             | +130 (mostly documentation + the new helper)           |
| Lines removed                                              | n/a             | -10 (no removals — the legacy helper is kept verbatim) |
