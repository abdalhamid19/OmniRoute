# 02 — Investigation & Fix Plan (detailed)

This document is the detailed work-log companion to `01-root-cause-analysis.md`.
It traces the investigation step by step, lists every code location that was
inspected, and shows the full set of candidate solutions with a scoring rubric
before committing to the chosen fix.

---

## A. Investigation steps (in order)

### A.1 — Identify the provider the user is hitting

Searched for `gc/` prefix resolution:

```
$ grep -rn '"gc"' open-sse/
open-sse/config/providers/registry/grok-cli/index.ts:11:  alias: "gc",
```

The `gc` alias resolves to provider id `grok-cli`. Its registry entry sets:

- `format: "openai"` (line 12)
- `executor: "grok-cli"` (line 13)
- `baseUrl: "https://cli-chat-proxy.grok.com/v1/chat/completions"` (line 16)
  (default — overridden per request by `buildUrl()` to `/responses`)
- `targetFormat: "openai-responses"` on grok-4.6 (line 29)
- `models: [{ id: "grok-4.6", name: "Grok 4.6", contextLength: 500000,
supportsReasoning: true, toolCalling: true, targetFormat: "openai-responses" }]`

### A.2 — Trace the executor

`open-sse/executors/grok-cli.ts` (317 lines) overrides:

- `buildUrl()` → `GROK_BUILD_RESPONSES_URL` (always `/responses`, regardless of
  the format the client asked for)
- `refreshCredentials()` → OAuth refresh against
  `https://auth.x.ai/oauth2/token`
- `buildHeaders()` → super headers + Grok session headers
  (`x-grok-client-version`, `x-grok-client-identifier`, `x-grok-client-mode`,
  `X-XAI-Token-Auth`, `x-authenticateresponse`, etc.)
- `transformRequest()` →
  - `store = false` if not set
  - `include = [...existing, "reasoning.encrypted_content"]`
  - `reasoning = { effort: "high", summary: "auto" }` if missing
  - `max_output_tokens` / `truncation` / `background` / `user` / etc. stripped

`execute()` is **not** overridden — the `BaseExecutor.execute()` path runs. So:

1. The executor makes a `POST https://cli-chat-proxy.grok.com/v1/responses` with
   the Responses-API body.
2. Upstream returns a 200 OK with `Content-Type: text/event-stream`.
3. The response body is piped through the executor back to the chatCore.

### A.3 — Trace the chatCore pipeline for streaming

`open-sse/handlers/chatCore.ts` around line 4600:

- After the executor returns, `providerResponse.body` is wrapped in
  `ensureStreamReadiness(providerResponse, { timeoutMs: … })` (line 4646).
- If the gate fires, chatCore returns a 504 with the "no non-ping SSE event
  within Xms" error — this is **the exact text the user reported**.
- If the gate passes, chatCore builds a translation TransformStream
  (`createSSETransformStreamWithLogger` for `openai-responses → openai`) and
  pipes the body through it.

### A.4 — Find the readiness budget resolver

`open-sse/utils/streamReadinessPolicy.ts::resolveStreamReadinessTimeout()`
returns `baseTimeoutMs` (default `STREAM_READINESS_TIMEOUT_MS = 80_000`) plus
adaptive bumps:

- `codexHighReasoning` — only when `provider === "codex"` AND model matches
  `gpt-5.x` AND effort is "high"
- `isClaudeFormatReasoningProvider` — only when
  `entry?.format === "claude"`
- `large_history`, `large_payload`, `tool_very_heavy`

For `gc/grok-4.6` with `reasoning: { effort: "high" }`:

- `codexHighReasoning` → false (provider is `grok-cli`, not `codex`)
- `isClaudeFormatReasoningProvider` → false (registry `format: "openai"`)
- Other bumps → false (single user message, no tools)

Result: `timeoutMs = 80_000`, `reasons: ["base"]`.

### A.5 — Verify the gate fires under realistic conditions

`tests/repro/grok-4.6-reasoning/repro-stream-readiness.test.ts::ensureStreamReadiness fires STREAM_READINESS_TIMEOUT after a long silent stall`
simulates the exact TCP-silence behavior Grok Build shows in the wild: zero
bytes flowing for the entire reasoning phase, then a single encrypted-only
reasoning `response.output_item.done` event at the end. The gate fires
correctly when given a 1s budget.

### A.6 — Trace the encrypted-reasoning placeholder

`open-sse/translator/response/openai-responses/pureHelpers.ts:185-198`:

```ts
const ENCRYPTED_REASONING_PLACEHOLDER =
  "Codex is reasoning, but the upstream Responses API exposed this reasoning block only as encrypted private reasoning. OmniRoute cannot recover the plaintext.";

export function getVisibleResponsesReasoningSummaryText(item) {
  const existingSummary = extractResponsesReasoningSummaryText(item);
  if (existingSummary) return existingSummary;
  const hasEncryptedReasoning =
    item &&
    item.type === "reasoning" &&
    typeof item.encrypted_content === "string" &&
    item.encrypted_content.length > 0;
  return hasEncryptedReasoning ? ENCRYPTED_REASONING_PLACEHOLDER : "";
}
```

Two call sites emit the result as a `reasoning_content` chunk on the chat stream:

1. `open-sse/translator/response/openai-responses.ts:1162` — synthesize a
   `reasoning_content` delta when the only signal was a terminal
   `response.output_item.done` carrying an encrypted reasoning item.
2. `open-sse/utils/stream.ts:1099` — emit the same chunk in the
   Responses passthrough path.

opencode reads `delta.reasoning_content` verbatim and renders it in its
reasoning panel — so the user sees the English placeholder text in the
thinking area. **This is the second error the user reported.**

### A.7 — Confirm the user-visible bug is server-side, not client-side

I read the opencode source code (`provider.ts` and related) to confirm:

- opencode's `ProviderInterleaved` schema treats
  `{ field: "reasoning_content" }` as a model-level capability telling the
  client which delta key carries reasoning text.
- opencode does NOT special-case long English placeholder strings — it
  renders whatever the upstream provider emits.
- Therefore a server-side fix is the only viable lever.

---

## B. Candidate solutions — full score sheet

The investigation surfaced **6 distinct candidate solutions** (A through F).
Each was scored on three axes:

- **Correctness (0-5):** Does it actually fix the user-reported bug?
- **Risk (0-5):** Can it over- or under-fix? (0 = no risk, 5 = could regress
  many users)
- **Backwards-compat (0-5):** Does it preserve existing behavior for users
  not on `gc/grok-4.6`?

### B.1 — Solution A: per-provider readiness bump for grok-cli grok-4.x high

**File:** `open-sse/utils/streamReadinessPolicy.ts`

Add `isGrokCliGrok4xHighReasoning(provider, model, body)` predicate and
apply a +30s bump mirroring `codexHighReasoning`.

- Correctness: 5
- Risk: 1 (could over-budget for legitimate stalls; bounded by
  `STREAM_IDLE_TIMEOUT_MS = 600s`)
- Backwards-compat: 5 (additive only)

### B.2 — Solution B: universal `responses_format_high_reasoning_effort`

**File:** `open-sse/utils/streamReadinessPolicy.ts`

Generic predicate `isResponsesApiHighReasoning(...)` that bumps the budget
for ANY provider targeting `openai-responses` with `reasoning.effort: "high"`.

- Correctness: 4 (may incorrectly bump providers that don't actually have
  the long-cold-start behavior)
- Risk: 2 (wider blast radius than A)
- Backwards-compat: 4 (additive; safe; just slightly over-budgets some)

### B.3 — Solution C: emit no `reasoning_content` for encrypted-only items

**File:** `open-sse/translator/response/openai-responses.ts:1138-1165`

Always return `null` from the chunk translator when only `encrypted_content`
is available.

- Correctness: 5 (matches user intent: "don't write anything in reasoning")
- Risk: 1 (could regress chat clients that relied on the placeholder)
- Backwards-compat: 4 (existing tests pinning the placeholder would need
  updating)

### B.4 — Solution D: short neutral placeholder via internal marker

**File:** `open-sse/translator/response/openai-responses.ts` +
`open-sse/utils/reasoningPlaceholder.ts`

Replace the long English placeholder with a short marker (e.g. `"…"`) and
mark it as internal so future translators drop it.

- Correctness: 3 (the user explicitly said "doesn't want to write anything
  in reasoning" — a short placeholder still writes something)
- Risk: 2 (cross-client leak risk)
- Backwards-compat: 3 (requires coordinated updates across all translators)

### B.5 — Solution E: client-format-aware helper

**File:** `open-sse/translator/response/openai-responses/pureHelpers.ts`

Add a sibling helper `getClientVisibleResponsesReasoningSummaryText(item, clientFormat)`
that returns the placeholder for `"openai-responses"` and `""` for
`"openai"`. Keep the existing helper unchanged for backwards compat.

- Correctness: 5 (same end state as C, with cleaner separation)
- Risk: 1 (narrow API change; existing call sites continue to receive the
  placeholder)
- Backwards-compat: 5 (existing tests and call sites untouched)

### B.6 — Solution F: combination of A + E

A handles error #1 (readiness budget). E handles error #2 (encrypted
placeholder leak) without touching Codex CLI's Responses pipe.

- Combined correctness: 5 + 5
- Combined risk: 1 + 1
- Combined backwards-compat: 5 + 5

### B.7 — Chosen solution

**Solution F (A + E).** This combination has the highest aggregate score
and addresses both bugs with minimal risk. It also follows the established
OmniRoute pattern of:

- Narrow per-provider adaptive readiness bumps (`codexHighReasoning`,
  `isClaudeFormatReasoningProvider`)
- Pure helper functions with explicit format-aware variants when the
  behavior needs to differ per client format

---

## C. Implementation detail

### C.1 — Fix #1: streamReadinessPolicy.ts

```ts
// NEW (added to streamReadinessPolicy.ts)
function isGrokCliGrok4xHighReasoning(
  provider?: string | null,
  model?: string | null,
  body?: StreamReadinessBody
): boolean {
  const normalizedProvider = (provider || "").toLowerCase();
  if (normalizedProvider !== "grok-cli") return false;
  const normalizedModel = (model || "").toLowerCase();
  if (!/^grok-4\.[56]/.test(normalizedModel)) return false;
  return isHighReasoningEffort(model, body);
}
```

In `resolveStreamReadinessTimeout`, after the `codexHighReasoning` /
`codexGpt5xLargeResponses` branches:

```ts
if (grokCliHighReasoning) {
  timeoutMs += 30_000;
  reasons.push("grok_cli_grok_4_x_high_reasoning");
}
```

The new `grokCliHighReasoning` boolean is computed alongside
`codexHighReasoning` at the top of the function.

### C.2 — Fix #2: pureHelpers.ts (new helper)

```ts
// NEW: getClientVisibleResponsesReasoningSummaryText
export function getClientVisibleResponsesReasoningSummaryText(item, clientFormat) {
  const existingSummary = extractResponsesReasoningSummaryText(item);
  if (existingSummary) return existingSummary;

  if (clientFormat === "openai") {
    return ""; // chat-completions clients: no placeholder leak
  }

  const hasEncryptedReasoning =
    item &&
    item.type === "reasoning" &&
    typeof item.encrypted_content === "string" &&
    item.encrypted_content.length > 0;
  return hasEncryptedReasoning ? ENCRYPTED_REASONING_PLACEHOLDER : "";
}
```

The original `getVisibleResponsesReasoningSummaryText` is **unchanged** —
call sites that haven't been updated still receive the placeholder. The new
helper is opt-in via the `clientFormat` parameter.

### C.3 — Wire the new helper into the translator

`open-sse/translator/response/openai-responses.ts:1162` now calls
`getClientVisibleResponsesReasoningSummaryText(item, state.clientFormat)`.
The `state.clientFormat` is set in `open-sse/utils/stream.ts` when the
state object is initialized for translate mode, and it equals
`sourceFormat` (i.e. `"openai"` for chat-completions clients).

The passthrough path (`open-sse/utils/stream.ts:1099`) still uses
`getVisibleResponsesReasoningSummaryText` — this is correct because
passthrough is Responses-to-Responses (Codex CLI), where the placeholder is
the intended behavior.

### C.4 — Type updates

`TranslateState` in `open-sse/utils/stream.ts` gains a new optional field
`clientFormat?: string` with a JSDoc explaining its role.

---

## D. Files changed

| File                                                               | Change                                                               |
| ------------------------------------------------------------------ | -------------------------------------------------------------------- |
| `open-sse/utils/streamReadinessPolicy.ts`                          | Add `isGrokCliGrok4xHighReasoning` predicate; +30s bump when matched |
| `open-sse/translator/response/openai-responses/pureHelpers.ts`     | Add `getClientVisibleResponsesReasoningSummaryText` helper           |
| `open-sse/translator/response/openai-responses.ts`                 | Use the new helper instead of the legacy one                         |
| `open-sse/utils/stream.ts`                                         | Add `clientFormat` to `TranslateState`; populate it in state init    |
| `tests/repro/grok-4.6-reasoning/repro-stream-readiness.test.ts`    | Update test to assert the +30s bump is now applied                   |
| `tests/repro/grok-4.6-reasoning/repro-encrypted-reasoning.test.ts` | (Unchanged — still verifies legacy behavior)                         |
| `tests/repro/grok-4.6-reasoning/repro-fixes-verification.test.ts`  | NEW — 14 tests pinning the fix                                       |

---

## E. Verification matrix

| Test file                                                  | Test count       | Status              |
| ---------------------------------------------------------- | ---------------- | ------------------- |
| `repro/grok-4.6-reasoning/*.test.ts`                       | 23               | All pass            |
| `unit/grok-cli-*.test.ts` (multiple)                       | 50+              | All pass            |
| `unit/stream-readiness*.test.ts`                           | 44               | All pass            |
| `unit/response-openai-responses-purehelpers-split.test.ts` | 3                | All pass            |
| `unit/openai-responses-reasoning-effort.test.ts`           | 4                | All pass            |
| `unit/fixes-p1.test.ts`                                    | 19 pass / 1 skip | All pass            |
| `npm run typecheck:core`                                   | n/a              | Clean (exit code 0) |

---

## F. Edge cases considered

1. **grok-composer-2.5-fast:** the predicate requires
   `^grok-4\.[56]` — composer ids do not match. No bump applied. Verified
   by `grok-cli grok-composer does NOT get the bump (not a 4.5/4.6 model)`.

2. **Medium effort on grok-4.6:** the predicate requires `effort: "high"`.
   No bump applied. Verified by
   `grok-cli grok-4.6 medium effort does NOT get the bump`.

3. **xai provider with grok-4.6 model:** the predicate requires
   `provider === "grok-cli"`. No bump applied to xai. Verified by
   `xai provider grok-4.6 high effort does NOT get the bump`.

4. **Custom maxTimeoutMs lower than base+30s:** the policy clamps
   `timeoutMs` to `maxTimeoutMs` at the end. Verified by
   `the +30s bump respects maxTimeoutMs`.

5. **Empty reasoning summary on Responses client:** the new helper returns
   `""` for both client formats when the item has no plaintext summary and
   no `encrypted_content`. Verified by
   `empty reasoning item yields empty summary in both formats`.

6. **Empty `encrypted_content` string:** treated as "no encrypted
   reasoning" and returns `""` in both formats. Verified by
   `encrypted reasoning item with empty encrypted_content is empty in both formats`.

7. **Non-reasoning item (e.g. message, function_call):** returns `""` in
   both formats. Verified by
   `non-reasoning item yields empty summary in both formats`.

8. **Legacy `getVisibleResponsesReasoningSummaryText` is preserved:** the
   original helper still emits the placeholder for encrypted-only items.
   This keeps any external code that depends on it working. Verified by
   `legacy getVisibleResponsesReasoningSummaryText still returns the placeholder for encrypted items`.

---

## G. Why a single +30s bump is enough

Real-world grok-4.6 high-reasoning TTFB on agent-goal workloads has been
observed in the 60-90s range. A +30s bump (80s → 110s) covers the bulk of
this envelope without over-budgeting simple chat traffic. If a particular
workload still exceeds 110s, the operator can:

- Set `STREAM_READINESS_MAX_TIMEOUT_MS` higher (existing escape hatch)
- Set `STREAM_READINESS_TIMEOUT_MS` higher (existing escape hatch)
- Switch the model to `reasoning: { effort: "medium" }` to reduce cold
  start time (smaller bump needed, none at all in fact)

The +30s value is also identical to the `codexHighReasoning` bump, so the
fix stays consistent with the existing pattern. If monitoring shows a
different bump is needed, the change is one constant.

---

## H. Out-of-scope items (intentionally NOT in this fix)

These are _adjacent_ improvements that I considered and rejected for this
PR because they are not strictly necessary for the user-reported bug:

1. **Pre-emptive `response.in_progress` keepalive from the gateway** — the
   upstream Grok Build endpoint does not emit `response.in_progress`
   events, so a synthetic keepalive would be a lie. Better to fix the
   timeout policy.

2. **Removing the `reasoning: { effort: "high" }` default from the
   executor** — this is the documented default for grok-4.x; users who
   want no reasoning can opt out via the request body. Changing the
   default would surprise users who rely on it.

3. **Forcing `gc/grok-4.6` to a different provider when high effort is
   requested** — silently swapping the model the user typed is more
   surprising than letting the request run for an extra 30s.

4. **Replacing opencode's `delta.reasoning_content` rendering with a
   filter** — opencode is the user's CLI; a client-side workaround is
   fragile and does not generalize to other chat clients.
