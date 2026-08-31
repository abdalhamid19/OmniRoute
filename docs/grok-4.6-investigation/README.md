# `gc/grok-4.6` Investigation & Fix — Index

> Two user-reported bugs:
>
> 1. `Stream produced no non-ping SSE event within 80000ms` — 504 timeout
>    before any reasoning reaches the client
> 2. `Codex is reasoning, but the upstream Responses API exposed this
reasoning block only as encrypted private reasoning. OmniRoute cannot
recover the plaintext.` — opaque English sentence rendered in the
>    user's reasoning panel
>
> Both bugs affect the `gc/grok-4.6` model invoked from OpenCode CLI.
> Both are fixed in this change.

---

## Documents in this folder

| File                                                           | What it contains                                                                                                                                                                                 |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`01-root-cause-analysis.md`](01-root-cause-analysis.md)       | High-level root-cause analysis with the request flow diagram, error #1 and error #2 traced through the codebase, constraint matrix, and a recommendation for the chosen fix.                     |
| [`02-investigation-and-plan.md`](02-investigation-and-plan.md) | Step-by-step investigation log + all 6 candidate solutions scored on correctness / risk / backwards-compat.                                                                                      |
| [`03-test-results.md`](03-test-results.md)                     | The canonical test log. Every test file that was run, in what order, what it covered, and the final status. Includes the typecheck result and the pre-existing failures (unrelated to this fix). |
| [`04-code-reference.md`](04-code-reference.md)                 | Every line of code that changed, with file path, line number, and explanation.                                                                                                                   |
| [`05-operator-facing-notes.md`](05-operator-facing-notes.md)   | User-facing summary of the fix. What changed for operators, FAQ, rollback plan.                                                                                                                  |

## Tests in this folder (and where they live)

| Test file                                                          | Purpose                                                                                                                                                                                                          | Status         |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `tests/repro/grok-4.6-reasoning/repro-stream-readiness.test.ts`    | Pins the readiness policy: before the fix, the gate fires under realistic grok-4.6 conditions; after the fix, the +30s bucket keeps the request alive long enough.                                               | 4/4 pass       |
| `tests/repro/grok-4.6-reasoning/repro-encrypted-reasoning.test.ts` | Pins the legacy `getVisibleResponsesReasoningSummaryText` behavior (the long English placeholder for encrypted-only items). Required for backwards compat — the legacy helper continues to emit the placeholder. | 5/5 pass       |
| `tests/repro/grok-4.6-reasoning/repro-fixes-verification.test.ts`  | Pins the new `getClientVisibleResponsesReasoningSummaryText` helper: chat-completions clients get `""` for encrypted-only items, Responses-API clients still get the placeholder.                                | 14/14 pass     |
| `tests/repro/grok-4.6-reasoning/README.md`                         | How to run the suite.                                                                                                                                                                                            | n/a            |
| **Total**                                                          |                                                                                                                                                                                                                  | **23/23 pass** |

---

## TL;DR for reviewers

1. **Two unrelated bugs**, two unrelated fixes.
2. **Fix #1** is one new predicate (`isGrokCliGrok4xHighReasoning`) in
   `open-sse/utils/streamReadinessPolicy.ts` that adds a +30s readiness
   budget when the user is on `grok-cli + grok-4.x + high effort`.
3. **Fix #2** is one new public helper
   (`getClientVisibleResponsesReasoningSummaryText`) in
   `open-sse/translator/response/openai-responses/pureHelpers.ts` that
   returns `""` for chat-completions clients on encrypted-only items
   (instead of the long English placeholder).
4. **No public API removed.** The legacy
   `getVisibleResponsesReasoningSummaryText` is preserved verbatim
   for backwards compatibility.
5. **No upstream contract changed.** Grok Build still gets the same
   request body and returns the same `reasoning.encrypted_content`
   blob; the round-trip invariant is preserved.
6. **Tests are self-contained** — `tests/repro/grok-4.6-reasoning/`
   has no DB, no isolation setup, no shared fixtures. They run in
   under a second total and are a clean regression guard.

---

## How to read this folder

If you only have 5 minutes, read `01-root-cause-analysis.md` and skim
the test files.

If you have 15 minutes, add `02-investigation-and-plan.md` (candidate
solutions) and `03-test-results.md` (verification log).

If you have 30 minutes, add `04-code-reference.md` (the actual diff)
and `05-operator-facing-notes.md` (the user-facing summary).
