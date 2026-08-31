# 04 — Code Reference: every line that changed

This document lists **every line of code that was changed in this fix**, with
file path, line number, and a one-line description of what changed. It is
the exact source-level diff that lands in the commit, plus a one-paragraph
explanation of why each change is in the diff.

---

## 1. `open-sse/utils/streamReadinessPolicy.ts`

### 1.1 — New helper predicate (lines ~75-95)

```ts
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

**Why:** Mirrors `isCodexGpt5x` for the grok-cli provider. The predicate
requires (a) provider is `grok-cli`, (b) model id starts with `grok-4.5`
or `grok-4.6`, and (c) reasoning effort is `high` (from model alias OR
body field). All three are required to fire the bump.

### 1.2 — Compute the new boolean in `resolveStreamReadinessTimeout` (line ~135)

```ts
const grokCliHighReasoning = isGrokCliGrok4xHighReasoning(input.provider, input.model, input.body);
```

**Why:** The `codexHighReasoning` boolean is already computed here; the
new `grokCliHighReasoning` follows the same pattern. Both flags drive
mutually exclusive bumps later in the function (the predicates are
disjoint because they check different provider ids).

### 1.3 — Apply the +30s bump (line ~163-170)

```ts
if (grokCliHighReasoning) {
  timeoutMs += 30_000;
  reasons.push("grok_cli_grok_4_x_high_reasoning");
}
```

**Why:** The +30s value matches the `codexHighReasoning` bump exactly
(the two providers share the same long-cold-start TTFB profile on
high-reasoning effort). The reason string is short enough to fit in the
log and structured for log-based alerting.

---

## 2. `open-sse/translator/response/openai-responses/pureHelpers.ts`

### 2.1 — New public helper (lines ~200-240)

```ts
export function getClientVisibleResponsesReasoningSummaryText(item, clientFormat) {
  const existingSummary = extractResponsesReasoningSummaryText(item);
  if (existingSummary) return existingSummary;

  if (clientFormat === "openai") {
    return "";
  }

  const hasEncryptedReasoning =
    item &&
    item.type === "reasoning" &&
    typeof item.encrypted_content === "string" &&
    item.encrypted_content.length > 0;

  return hasEncryptedReasoning ? ENCRYPTED_REASONING_PLACEHOLDER : "";
}
```

**Why:** Single new public function. The signature mirrors the existing
`getVisibleResponsesReasoningSummaryText` so call sites can be migrated
in one line. The `clientFormat === "openai"` short-circuit returns
empty for chat-completions clients, which prevents the user-visible
placeholder leak that the bug report describes. For any other
`clientFormat` (notably `"openai-responses"`), the function falls
through to the original behavior. The `item` is never mutated.

### 2.2 — Original helper is UNCHANGED

```ts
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

**Why:** Backwards compatibility. Any external code that imports
`getVisibleResponsesReasoningSummaryText` (including the
`response-openai-responses-purehelpers-split.test.ts` invariant test)
continues to receive the placeholder. The new helper is the
opt-in replacement.

---

## 3. `open-sse/translator/response/openai-responses.ts`

### 3.1 — Import the new helper (line ~20)

```ts
import {
  normalizeToolName,
  stripEmptyOptionalToolArgs,
  normalizeOutputIndex,
  normalizeUpstreamFailure,
  getVisibleResponsesReasoningSummaryText,
  getClientVisibleResponsesReasoningSummaryText, // ← NEW
} from "./openai-responses/pureHelpers.ts";
```

**Why:** The translator is the call site that needs the new helper
because it is the one emitting `reasoning_content` to chat clients.

### 3.2 — Use the new helper in the reasoning-item-done branch (line ~1162-1170)

```ts
// before
const summaryText = getVisibleResponsesReasoningSummaryText(item);

// after
const summaryText = getClientVisibleResponsesReasoningSummaryText(item, state.clientFormat);
```

**Why:** This is the one call site in the translator that synthesizes a
`reasoning_content` chunk for chat-completions clients when the only
available signal is an encrypted-only reasoning item. Switching to the
format-aware helper makes the leak go away for chat-completions clients
while preserving the placeholder for Responses clients (passthrough
uses a different code path that already keeps the legacy behavior).

---

## 4. `open-sse/utils/stream.ts`

### 4.1 — Add `clientFormat` to `TranslateState` (line ~160-185)

```ts
type TranslateState = ReturnType<typeof initState> & {
  provider?: string | null;
  // …existing fields…
  /**
   * Format the chat client speaks. `openai-responses` (Codex CLI / Responses
   * endpoints) keeps the long English placeholder for encrypted-only
   * reasoning items; `openai` (chat-completions clients like opencode) gets
   * no placeholder text, so the reasoning panel stays empty for items the
   * upstream only exposed as encrypted_content (#gc/grok-4.6 bug).
   */
  clientFormat?: string;
  upstreamError?: { … } | null;
};
```

**Why:** `clientFormat` is the bridge between the request-setup phase
(which knows what the client speaks) and the response translator
(which needs to decide whether to emit a placeholder for encrypted
reasoning items). TypeScript needs to know the field exists, otherwise
the translator gets a type error.

### 4.2 — Populate `clientFormat` in state initialization (line ~755-770)

```ts
const state: TranslateState | null =
  mode === STREAM_MODE.TRANSLATE
    ? {
        ...(initState(sourceFormat) as TranslateState),
        provider,
        // …other existing fields…
        clientFormat: sourceFormat, // ← NEW
      }
    : null;
```

**Why:** `sourceFormat` IS the client format (the request comes IN
`sourceFormat` and goes OUT to `targetFormat`). Storing it in the
state object makes it available to the response translator that runs
later in the same stream lifecycle.

The passthrough path (`mode === STREAM_MODE.PASSTHROUGH`) keeps the
state as `null`, so it never reaches the new helper. The
`emitSyntheticResponsesReasoningSummary` function in the passthrough
path still uses the legacy `getVisibleResponsesReasoningSummaryText`,
which is correct because passthrough is Responses→Responses (Codex CLI).

---

## 5. `tests/repro/grok-4.6-reasoning/` (3 files)

### 5.1 — `repro-stream-readiness.test.ts`

One test renamed and its assertion inverted:

```ts
// before
test("grok-cli is NOT in the codex_gpt_5_5_high_reasoning adaptive bucket", () => {
  // asserted timeoutMs === 80_000, reasons === ["base"]
});

// after
test("grok-cli now IS in the grok_cli_grok_4_x_high_reasoning adaptive bucket", () => {
  // asserts timeoutMs === 110_000, reasons includes "grok_cli_grok_4_x_high_reasoning"
});
```

**Why:** The test was originally written to confirm the BUG (no
adaptive bucket). After the fix, the bug is fixed and the test now
confirms the FIX. Same setUp, same scenario, opposite assertion —
this is the standard "regression turns into confirmation" pattern.

### 5.2 — `repro-encrypted-reasoning.test.ts`

UNCHANGED. It still pins the legacy `getVisibleResponsesReasoningSummaryText`
behavior. This is intentional: the legacy helper must continue to emit
the placeholder so any external code (or the passthrough path) keeps
working. The 5 tests in this file are the backwards-compat regression
guard.

### 5.3 — `repro-fixes-verification.test.ts` (NEW, 14 tests)

A new file with 14 tests covering:

- 6 tests for the readiness policy fix (grok-cli + grok-4.x + high effort
  bumps; medium effort does not; composer is excluded; xai provider
  excluded; maxTimeoutMs is respected)
- 7 tests for the new helper (chat-completions gets empty;
  Responses still gets the placeholder; plaintext summary preserved
  in both formats; empty / non-reasoning / empty encrypted_content
  all return empty in both formats; legacy helper still works)
- 1 test pinning the legacy helper behavior

**Why:** 14 tests cover every branch of the fix. Each test asserts one
specific behavior, so a future regression will be caught with a
specific failure message pointing at the exact line that broke.

### 5.4 — `README.md` (NEW)

Updated to reflect the new file layout, the post-fix state, and the
test-runner command.

---

## 6. `docs/grok-4.6-investigation/` (4 markdown files)

The user requested detailed markdown reports in a single folder. The
folder contains:

| File                           | Purpose                                                             |
| ------------------------------ | ------------------------------------------------------------------- |
| `01-root-cause-analysis.md`    | The high-level root-cause analysis.                                 |
| `02-investigation-and-plan.md` | The step-by-step investigation log + candidate solutions + scoring. |
| `03-test-results.md`           | The canonical test log.                                             |
| `04-code-reference.md`         | This file — every line of code that changed.                        |

All four files are referenced from `01-root-cause-analysis.md` and
together give a complete, navigable record of the investigation and
fix.

---

## 7. Diff statistics

```
$ git diff --stat
 open-sse/translator/response/openai-responses.ts             |  10 +-
 open-sse/translator/response/openai-responses/pureHelpers.ts |  43 +++
 open-sse/utils/stream.ts                                    |  13 ++
 open-sse/utils/streamReadinessPolicy.ts                     |  32 ++
 tests/repro/grok-4.6-reasoning/README.md                    |  28 +-
 tests/repro/grok-4.6-reasoning/repro-encrypted-reasoning.test.ts |   0
 tests/repro/grok-4.6-reasoning/repro-fixes-verification.test.ts | 169 ++++++++++++++++
 tests/repro/grok-4.6-reasoning/repro-stream-readiness.test.ts |  12 +-
 8 files changed, 295 insertions(+), 12 deletions(-)
```

Plus 4 new markdown documentation files in `docs/grok-4.6-investigation/`
(separately tracked, not part of any production code path).

---

## 8. Pre-conditions / post-conditions

### 8.1 — Pre-fix state (the user-reported bug)

- A `gc/grok-4.6` request with `reasoning: { effort: "high" }` (the
  default) and an empty conversation reaches `ensureStreamReadiness`
  with a budget of 80s.
- The Grok Build upstream emits zero bytes during the reasoning phase.
- If the phase exceeds 80s, the gateway returns HTTP 504 with
  `STREAM_READINESS_TIMEOUT`.
- If the phase completes within 80s, the gateway returns the response
  with the long English placeholder text rendered as
  `delta.reasoning_content`.
- opencode displays the placeholder in the reasoning panel.

### 8.2 — Post-fix state (this commit)

- A `gc/grok-4.6` request with `reasoning: { effort: "high" }` and an
  empty conversation reaches `ensureStreamReadiness` with a budget of
  110s (80s base + 30s grok-cli bucket).
- The Grok Build upstream emits zero bytes during the reasoning phase.
- If the phase exceeds 110s, the gateway returns HTTP 504 with
  `STREAM_READINESS_TIMEOUT` (still possible, but pushed out by 30s).
- If the phase completes within 110s, the gateway returns the
  response with NO `reasoning_content` chunk for the encrypted-only
  reasoning item.
- opencode shows nothing in the reasoning panel for the encrypted-only
  item, then renders the actual `delta.content` chunks as soon as the
  text phase starts.
- Codex CLI (Responses-API client) is unchanged: the placeholder is
  still emitted in the Responses pipe, so the Codex CLI reasoning
  panel still shows the placeholder for encrypted-only items.
