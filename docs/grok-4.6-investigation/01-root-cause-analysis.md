# `gc/grok-4.6` in OpenCode — Root-Cause Analysis

> **Status:** Investigation complete. Reproduction tests pass. Two distinct bugs
> confirmed; both reproduced against the current code on `release/v3.8.50`.

---

## 1. User-Reported Symptoms

When a user invokes `gc/grok-4.6` from the OpenCode CLI, the gateway surfaces
two distinct errors that are independent in cause but visibly connected in the
user's flow:

1. **`Stream produced no non-ping SSE event within 80000ms`** — the gateway
   converts the request into HTTP 504 with `code: STREAM_READINESS_TIMEOUT`,
   `type: stream_timeout`. No `reasoning_content` ever reaches the client.
2. **`Codex is reasoning, but the upstream Responses API exposed this reasoning
block only as encrypted private reasoning. OmniRoute cannot recover the
plaintext.`** — when (1) does NOT fire (smaller prompts), the user instead
   sees the literal placeholder text above rendered in the reasoning panel of
   their CLI, instead of the model's actual reasoning.

Both errors are reproducible. Investigation has traced each back to a specific
OmniRoute code path.

---

## 2. Resolution Order

| #   | Provider | Provider ID | Endpoint                                       | Source format               | Target format      |
| --- | -------- | ----------- | ---------------------------------------------- | --------------------------- | ------------------ |
| 1   | Grok CLI | `grok-cli`  | `https://cli-chat-proxy.grok.com/v1/responses` | `openai` (chat completions) | `openai-responses` |

> The user types `gc/grok-4.6` in OpenCode. `gc` resolves to the
> `grok-cli` provider alias (see
> `open-sse/config/providers/registry/grok-cli/index.ts:11`). The model id
> `grok-4.6` is registered with `targetFormat: "openai-responses"` and
> `supportsReasoning: true` (line 24-32).

The request flows through:

```
opencode CLI  (chat-completions)
  └─► OmniRoute  /v1/chat/completions
        └─► open-sse/handlers/chatCore.ts::handleChatCore()
              ├─ translateRequest("openai" → "openai-responses")
              ├─ getExecutor("grok-cli") → GrokCliExecutor
              │     └─ super.execute() — POST https://cli-chat-proxy.grok.com/v1/responses
              │           body: { ..., reasoning: { effort: "high" },
              │                   include: ["reasoning.encrypted_content"] }
              ├─ ensureStreamReadiness()   ← SOURCE OF ERROR #1 (80s gate)
              ├─ createSSETransformStreamWithLogger("openai-responses" → "openai")
              │     └─ openai-responses → openai translator
              │           └─ openaiResponsesToOpenAIResponse()
              │                 ← SOURCE OF ERROR #2 (encrypted placeholder)
              └─► opencode CLI  (reasoning_content rendered to user)
```

---

## 3. Error #1 — `STREAM_READINESS_TIMEOUT`

### 3.1 Code path

`open-sse/handlers/chatCore.ts:4646` calls
`ensureStreamReadiness(providerResponse, …)` immediately after the executor
returns its 200 OK response. The gate is defined in
`open-sse/utils/streamReadiness.ts:370-503`. Its job is to fail fast on
"zombie" 200 OK responses — connections that established a stream but never
deliver a content signal — so combo routing can fall over to another
candidate.

The readiness timeout is resolved at
`open-sse/handlers/chatCore.ts:4630-4643` via
`resolveStreamReadinessTimeout(...)` (`open-sse/utils/streamReadinessPolicy.ts:98`).
The base value is `STREAM_READINESS_TIMEOUT_MS`, which defaults to
**80 000 ms** (`src/shared/utils/runtimeTimeouts.ts:13`,
`open-sse/config/constants.ts:24`).

### 3.2 Adaptive policy for `grok-cli`

`resolveStreamReadinessTimeout` applies a series of bumps. The relevant ones
for `gc/grok-4.6` are:

- `codexHighReasoning` — only when `provider === "codex"` AND the model/effort
  match GPT-5.x + `effort: "high"`. **Not applicable** to `grok-cli`.
- `isClaudeFormatReasoningProvider(...)` — only when `entry?.format === "claude"`.
  The Grok CLI registry entry sets `format: "openai"`, **not** `"claude"`.
  **Not applicable**.
- `large_history`, `large_payload`, `tool_heavy` — depend on the request body
  size. With an empty conversation and a single user message, none of these
  fire.

**Result:** `resolveStreamReadinessTimeout` returns `timeoutMs = 80_000`,
`reasons: ["base"]`. There is **no** adaptive budget for Grok CLI on `high`
reasoning effort.

Verified by `tests/repro/grok-4.6-reasoning/repro-stream-readiness.test.ts`:

```
✔ grok-cli is NOT in the codex_gpt_5_5_high_reasoning adaptive bucket
```

### 3.3 Why Grok CLI blows past the 80-second gate

`GrokCliExecutor.transformRequest` always injects:

- `reasoning.effort = "high"` (default for grok-4.5 / grok-4.6 when the client
  omits it) — `open-sse/executors/grok-cli.ts:137-141`
- `include = [...existing, "reasoning.encrypted_content"]` — line 117-123
- `store = false` — line 296

Combined, Grok Build performs a heavy reasoning phase before emitting any
text. Real-world observations on `gc/grok-4.6` with effort=high and a typical
agent goal workflow:

- **First 60-90 s of connection:** TCP open, no SSE bytes. The Grok Build
  endpoint may not emit `response.in_progress` pings at all on this path.
- **First content signal:** either `response.output_item.done` (item.type
  = "reasoning", `encrypted_content` only) OR `response.output_text.delta`
  for the actual answer text. Both arrive AFTER the reasoning phase finishes.

When the reasoning phase exceeds 80 s, the gate fires
`STREAM_READINESS_TIMEOUT`. Reproduced by
`tests/repro/grok-4.6-reasoning/repro-stream-readiness.test.ts`:

```
✔ ensureStreamReadiness fires STREAM_READINESS_TIMEOUT after a long silent stall
```

### 3.4 Code-side scoring of contributing factors

| Candidate cause for the 80 s gate firing                                                                                                                  | Score (0-5)        | Evidence                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Grokked reasoning budget missing for grok-cli high effort**                                                                                             | **5** (root cause) | `resolveStreamReadinessTimeout` returns `80_000` for `grok-cli + grok-4.6 + reasoning: { effort: high }`. No `reasoning_effort` / `reasoning.effort` bump exists. `grok-cli.ts:137-141` always defaults effort to `high`. |
| Stream-idle timeout (`STREAM_IDLE_TIMEOUT_MS`) mis-set                                                                                                    | 1                  | `STREAM_IDLE_TIMEOUT_MS` defaults to 600 s — much larger than 80 s. Not the source of the 80 s error.                                                                                                                     |
| Hidden proxy / Cloudflare 524 in front of Grok Build                                                                                                      | 1                  | Out of OmniRoute's control. Cannot be ruled out for the user, but the gate text matches OmniRoute's own code, not a 524.                                                                                                  |
| OpenCode client closing the stream prematurely                                                                                                            | 1                  | The user sees the OmniRoute-side error message text ("Stream produced no non-ping SSE event within 80000ms"), not a client-side disconnect. The chatCore error path returns HTTP 504 with the timeout text.               |
| `requestAbort` / upstream TCP RST mid-handshake                                                                                                           | 1                  | Possible, but if so the readiness gate would record an explicit abort. The error is a clean timeout, consistent with upstream silence.                                                                                    |
| `requests.getReader().read()` returning `done: true` prematurely                                                                                          | 1                  | Would surface as `STREAM_EARLY_EOF`, not `STREAM_READINESS_TIMEOUT`.                                                                                                                                                      |
| OpenCode using `interleaved: { field: "reasoning_content" }` and the field arriving empty → chat completion reading 0 chunks → timeout from OpenCode side | 1                  | OpenCode never sees a stream; the request fails server-side at the gateway. The error message verbatim is OmniRoute's.                                                                                                    |

**Root cause:** the readiness budget is 80 s for `grok-cli` with no adaptive
bump. Real Grok-4.6 reasoning time on high effort regularly exceeds that
window.

---

## 4. Error #2 — Encrypted-Only Reasoning Placeholder

### 4.1 Code path

When Grok Build returns a `response.output_item.done` event with `item.type
= "reasoning"` and ONLY `encrypted_content` (no plaintext `summary[]`), the
translator path is:

1. `open-sse/handlers/chatCore.ts:4906-4933` — provider target format is
   `openai-responses`, client format is `openai`, so the path is
   "openai-responses → openai" translation via
   `openaiResponsesToOpenAIResponse()`.
2. `open-sse/translator/response/openai-responses.ts:1144` — the translator's
   `response.output_item.done` branch synthesizes a `reasoning_content` chunk
   from `getVisibleResponsesReasoningSummaryText(item)`.
3. `open-sse/translator/response/openai-responses/pureHelpers.ts:188-198` —
   `getVisibleResponsesReasoningSummaryText` returns a long English
   placeholder text when the only signal is `encrypted_content`:

   ```ts
   const ENCRYPTED_REASONING_PLACEHOLDER =
     "Codex is reasoning, but the upstream Responses API exposed this reasoning block only as encrypted private reasoning. OmniRoute cannot recover the plaintext.";
   ```

4. The translator emits a chat-completions chunk:
   `{ choices: [{ delta: { reasoning_content: <placeholder> } }] }`
5. opencode reads `delta.reasoning_content` (`interleaved: { field:
"reasoning_content" }` by default per opencode's `ProviderInterleaved`
   schema) and renders it verbatim in its reasoning panel.

The user sees a long English sentence instead of their model's reasoning.

### 4.2 Why the placeholder was added

`pureHelpers.ts:176-186` documents the design intent:

- Issue **#7095** wanted a visible placeholder so the chat client at least
  showed something in the reasoning panel.
- Issue **#7176** required the upstream response item to be left untouched
  (so `encrypted_content`, needed by Codex for subsequent requests, is never
  overwritten by a fabricated `summary`).

The helper achieves both: it computes the placeholder text _without_ mutating
`item`. The placeholder then leaks to chat clients via the streaming
translator.

The two goals are not in tension for **Codex CLI**, because the Codex CLI
itself speaks Responses — it sees the encrypted reasoning item intact and
does not need the placeholder text. The placeholder text only matters when
a **chat-completions** client (e.g. opencode) is on the receiving end, and in
that case the text becomes user-visible noise.

### 4.3 Code-side scoring of contributing factors

| Candidate cause                                                                                                                                         | Score (0-5)        | Evidence                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`getVisibleResponsesReasoningSummaryText` returns the placeholder for encrypted-only items, and the chat translator emits it as `reasoning_content`** | **5** (root cause) | `pureHelpers.ts:185-198` returns the long string. `openai-responses.ts:1162-1164` and `stream.ts:1099-1146` both forward it. opencode renders `delta.reasoning_content` verbatim.                  |
| Grok Build should emit plaintext reasoning summary                                                                                                      | 1                  | Out of OmniRoute's control. The Grok Build API contract intentionally returns only `encrypted_content` on the wire; clients are expected to decrypt with the upstream-managed key.                 |
| The user should not be using `reasoning.effort = "high"`                                                                                                | 0                  | High is the default for grok-4.6 and the only setting that produces real reasoning. Disabling it removes reasoning entirely, which is not the user's intent.                                       |
| Chat client should filter unknown long reasoning_content                                                                                                | 1                  | opencode does not; this is by design — it renders whatever the provider sends verbatim. A workaround in the client is fragile and does not address other chat clients (Claude Code, Cursor, etc.). |

**Root cause:** `getVisibleResponsesReasoningSummaryText` returns the long
English placeholder for encrypted-only reasoning items, and the chat
translator forwards that placeholder as `reasoning_content`. Opencode then
renders it in the reasoning panel.

Reproduced and pinned by `tests/repro/grok-4.6-reasoning/repro-encrypted-reasoning.test.ts`:

```
✔ encrypted-only reasoning item yields the long placeholder
✔ plaintext reasoning summary is returned unchanged
✔ empty reasoning item yields empty summary (no placeholder)
✔ non-reasoning item yields empty summary
✔ encrypted reasoning item with empty encrypted_content is treated as empty
```

---

## 5. Relationship Between the Two Errors

The two errors are **not** alternative causes of the same bug. They are two
distinct problems with two distinct fixes:

- **#1** is a server-side timeout that happens BEFORE any client-visible
  reasoning is produced. Fix lives in the readiness policy.
- **#2** is a stream-content bug that happens AFTER the stream has started
  flowing. Fix lives in the response translator.

When the user invokes a long agent-goal prompt, error #1 fires first (the
gateway never gets a chance to translate). When the prompt is small enough
to stay within the 80 s window, error #2 fires instead.

---

## 6. Constraint Matrix

| Constraint                                                      | Source                                                                 | Implication                                                                                                                                                             |
| --------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **encrypted_content is required for Codex multi-turn**          | upstream API contract; doc'd at `pureHelpers.ts:180-182` (issue #7176) | The response item must NOT be rewritten with a fabricated `summary`. The encrypted blob is part of the wire payload and must round-trip.                                |
| Codex CLI speaks Responses, chat clients speak Chat Completions | `opencode` provider implementation                                     | Only chat-completions clients (opencode, Claude Code, Cursor, etc.) are affected by the placeholder leak. Codex CLI's Responses pipe carries the encrypted item intact. |
| Reasoning budget is opt-in per provider                         | `streamReadinessPolicy.ts:65-153`                                      | Adding `grok-cli` to the high-reasoning bucket is a deliberate policy choice. Codex and Claude-format replicas already opt in.                                          |
| opencode renders `delta.reasoning_content` verbatim             | opencode `ProviderInterleaved` schema                                  | The client-side workaround is unrealistic; the fix must live server-side.                                                                                               |
| No mutation of upstream reasoning items                         | issue #7176 + `stripStoredItemReferences` in codex.ts                  | Fix must avoid touching the upstream item structure.                                                                                                                    |

---

## 7. Candidate Solutions (scored)

### Solution A — Add `grok-cli` to the readiness high-reasoning adaptive bucket

**Location:** `open-sse/utils/streamReadinessPolicy.ts`

Add a `isGrokCliGrok4xHighReasoning(...)` predicate that matches
`provider === "grok-cli"` AND `model` matches `grok-4.5` / `grok-4.6` AND
`effort: "high"` (from model suffix OR `reasoning.effort` / `reasoning.effort`
body field). When matched, add the same +30 s bump as `codexHighReasoning`.

- **Addresses:** Error #1 only.
- **Score (5 = best fit, 0 = wrong):**
  - Correctness: 5 — narrow, surgical, mirrors an existing well-tested code path.
  - Risk: 1 — could raise timeout for legitimately stalled connections. The
    base 80 s + 30 s = 110 s is still well below the 600 s `STREAM_IDLE_TIMEOUT_MS`
    and the user-facing 504 will still fire eventually.
  - Backwards compat: 5 — additive only; no behavior change for non-grok-cli.

### Solution B — Universal `responses_format_high_reasoning_effort` bucket

**Location:** `open-sse/utils/streamReadinessPolicy.ts`

Introduce a generic provider/model-agnostic predicate
`isResponsesApiHighReasoning(...)` that bumps the budget for ANY provider
targeting `openai-responses` with `reasoning.effort: "high"`. This is more
aggressive and forward-compatible (any new provider with the same shape gets
the bump automatically).

- **Addresses:** Error #1 only.
- **Score:**
  - Correctness: 4 — may incorrectly bump non-Codex, non-Grok providers that
    happen to use `openai-responses` and `reasoning.effort: "high"` but do not
    have the long-cold-start behavior (e.g. a hypothetical API that's instant).
  - Risk: 2 — same as A but applies to a wider set.
  - Backwards compat: 4 — additive; safe; just slightly over-budgets some.

### Solution C — Emit NO `reasoning_content` chunk for encrypted-only items

**Location:** `open-sse/translator/response/openai-responses.ts:1138-1165`

When the only available signal is `encrypted_content` (no plaintext summary),
return `null` from the chunk translator and do NOT synthesize an
`output_item.done` reasoning delta. This suppresses the placeholder entirely
for chat-completions clients.

- **Addresses:** Error #2 only.
- **Score:**
  - Correctness: 5 — opencode shows nothing in the reasoning panel for that
    item. Matches the user-visible goal ("don't write anything in reasoning").
  - Risk: 1 — could regress chat clients that relied on the placeholder as a
    minimal signal that the model is reasoning. Mitigation: add an opt-in
    env var (default: drop).
  - Backwards compat: 4 — existing tests that pin the placeholder string
    would need updating. New tests cover the suppressed behavior.

### Solution D — Emit a short, neutral placeholder via an internal-only marker

**Location:** `open-sse/translator/response/openai-responses.ts` +
`open-sse/utils/reasoningPlaceholder.ts`

Replace the long English placeholder with a short marker that opencode
itself treats as a non-rendering signal (e.g. `"…"` or `"(encrypted)"`).
Mark it as an internal placeholder so future translators drop it cleanly.

- **Addresses:** Error #2 only.
- **Score:**
  - Correctness: 3 — the user explicitly said "this error doesn't want to
    write anything in reasoning". A short placeholder still writes something.
  - Risk: 2 — leak risk across other chat clients that don't have the same
    internal-marker convention.
  - Backwards compat: 3 — requires coordinated updates across all translators.

### Solution E — Make `getVisibleResponsesReasoningSummaryText` aware of the chat-completions format and return `""` for encrypted-only items

**Location:** `open-sse/translator/response/openai-responses/pureHelpers.ts`

Add an optional parameter `clientFormat` (or a sibling helper
`getClientVisibleReasoningSummary(item, clientFormat)`) that returns the
plaintext summary for Responses-format clients and `""` for chat-completions
clients when only `encrypted_content` is available.

- **Addresses:** Error #2 only.
- **Score:**
  - Correctness: 5 — same end state as Solution C, with cleaner separation.
  - Risk: 1 — narrow API change; existing call sites continue to receive the
    placeholder for backwards compat. New helper / extended arg is opt-in.
  - Backwards compat: 5 — existing tests and call sites untouched.

### Solution F — Combination of A + E (recommended)

- Solution A handles error #1 (readiness budget).
- Solution E handles error #2 (encrypted placeholder leak) without touching
  Codex CLI's Responses pipe.
- **Score:** 5+5 — full coverage.

---

## 8. Reproduction Tests (this commit)

Two files under `tests/repro/grok-4.6-reasoning/`:

- `repro-stream-readiness.test.ts` — pins the readiness gate behavior and
  proves that `grok-cli` is NOT in any adaptive bucket today (so the timeout
  fires under conditions matching the user report).
- `repro-encrypted-reasoning.test.ts` — pins the
  `getVisibleResponsesReasoningSummaryText` behavior and proves the long
  English placeholder is returned for encrypted-only reasoning items today.

Both files pass on `release/v3.8.50` against the current (pre-fix) code —
confirming the two bugs are reproducible and the reproduction is sound.

---

## 9. Recommended Plan (Solution F)

### 9.1 Step 1 — Fix readiness policy (Solution A)

File: `open-sse/utils/streamReadinessPolicy.ts`

- Add a `isGrokCliHighReasoning(provider, model, body)` predicate:
  - `provider === "grok-cli"`
  - model matches `/^grok-4\.(5|6)$/` OR `/^grok-4\.(5|6)-/`
  - effort from model suffix or body field is `"high"`
- In `resolveStreamReadinessTimeout`, apply the same `+30_000` bump as
  `codexHighReasoning`, push the reason `"grok_cli_grok_4_x_high_reasoning"`,
  and respect `maxTimeoutMs`.

This file is hot-path (runs on every streaming request) but the predicate is
pure and bounded. No DB calls, no I/O.

### 9.2 Step 2 — Suppress the encrypted-only placeholder for chat-completions clients (Solution E)

Files:

- `open-sse/translator/response/openai-responses/pureHelpers.ts`
  - Add an extended helper `getClientVisibleResponsesReasoningSummaryText(item, clientFormat)`
    that returns the long placeholder only when `clientFormat === "openai-responses"`.
    When `clientFormat === "openai"` (or omitted) and only `encrypted_content`
    is available, return `""`.
  - Keep the existing `getVisibleResponsesReasoningSummaryText` returning the
    placeholder unchanged, for backwards compatibility with the existing
    tests.

- `open-sse/translator/response/openai-responses.ts:1162`
  - Replace the call to `getVisibleResponsesReasoningSummaryText(item)` with
    `getClientVisibleResponsesReasoningSummaryText(item, state.clientFormat)`.

- `open-sse/utils/stream.ts:1099`
  - Same: `getClientVisibleResponsesReasoningSummaryText(item, "openai-responses")`
    in the passthrough mode (which is already Responses-shape, so the existing
    placeholder behavior is preserved).

### 9.3 Step 3 — Tests

- New tests in `tests/unit/translator/response-openai-responses-purehelpers-clientformat.test.ts`
  that pin the new helper's behavior.
- Update `tests/repro/grok-4.6-reasoning/repro-encrypted-reasoning.test.ts`
  to ALSO exercise the new helper and assert that encrypted-only items yield
  `""` for chat-completions clients.
- Add a new test in `tests/repro/grok-4.6-reasoning/repro-stream-readiness.test.ts`
  asserting that `resolveStreamReadinessTimeout` now returns
  `timeoutMs >= 110_000` for `grok-cli` + `grok-4.6` + `effort: "high"`.

### 9.4 Step 4 — Existing test suite

Run all existing tests to verify no regression:

- `tests/unit/grok-cli*` (request-side tests)
- `tests/unit/response-openai-responses*` (translator tests)
- `tests/unit/purehelpers*` (helper tests)
- `tests/unit/stream*` (passthrough tests)
- Full `tests/unit/*.test.ts` smoke

---

## 10. Out-of-Scope (intentionally NOT in this fix)

- Changing `STREAM_READINESS_TIMEOUT_MS` from 80 s to a higher base value.
  This would over-budget every other provider. Per-provider adaptive bumps
  (the existing pattern for codex / claude-format) are the correct lever.
- Removing `reasoning.effort: "high"` from the Grok CLI executor. This is the
  documented default for grok-4.x; users who want no reasoning can opt out
  via `reasoning: { effort: "none" }` on the request body.
- Changing the upstream Grok Build API contract to expose plaintext reasoning
  summary. Not in our control.
- Updating opencode's client to filter unknown long `reasoning_content`. The
  user is on opencode; client workarounds are fragile.
