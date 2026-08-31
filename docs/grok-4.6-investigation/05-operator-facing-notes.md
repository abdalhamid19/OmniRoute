# 05 — Operator-Facing Notes

This document is the user-facing summary of the fix. It explains **what
changed for operators** (people running OmniRoute with grok-cli
configured) and **what to expect** when using `gc/grok-4.6` after the
update.

---

## TL;DR

If you were seeing either of these errors when invoking `gc/grok-4.6`
from OpenCode:

1. `Stream produced no non-ping SSE event within 80000ms`
2. `Codex is reasoning, but the upstream Responses API exposed this
reasoning block only as encrypted private reasoning. OmniRoute cannot
recover the plaintext.`

…both are fixed. The first now has a +30s adaptive budget (110s total)
for grok-cli + grok-4.x at high reasoning effort. The second no longer
leaks an opaque English sentence into your reasoning panel — you will
simply see no text in the reasoning area until the model produces real
text, then the regular content begins.

If you are not on `gc/grok-4.6` (or not on grok-cli at all), nothing
about this change affects you.

---

## What changed for the user

### Behavior change 1: longer readiness window for grok-4.x high reasoning

|                                                                       | Before     | After                  |
| --------------------------------------------------------------------- | ---------- | ---------------------- |
| Readiness budget for `gc/grok-4.6` at `reasoning: { effort: "high" }` | 80 seconds | 110 seconds            |
| Readiness budget for `gc/grok-4.5` at high effort                     | 80 seconds | 110 seconds            |
| Readiness budget for `gc/grok-composer-2.5-fast`                      | 80 seconds | 80 seconds (unchanged) |
| Readiness budget for any non-grok-cli provider                        | unchanged  | unchanged              |
| Readiness budget for grok-4.x at `effort: "medium"` or `"low"`        | 80 seconds | 80 seconds (unchanged) |

The +30s bump only fires for the specific combination that was failing:

- Provider: `grok-cli` (alias `gc`)
- Model: `grok-4.5` or `grok-4.6` (or any alias starting with one of
  those, e.g. `grok-4.6-foo`)
- Reasoning effort: `high` (default for grok-4.x — no client config
  change needed)

If a particular request still exceeds 110s (e.g. very large agent
goal workloads on a long horizon), the request will still 504 — but
only after 110s instead of 80s. Operators can extend further with
`STREAM_READINESS_MAX_TIMEOUT_MS` (existing escape hatch) or by setting
`reasoning: { effort: "medium" }` per-request to reduce cold-start time.

### Behavior change 2: no more opaque English text in the reasoning panel

|                                                             | Before                                                                                                                                                                | After                                       |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `gc/grok-4.6` reasoning panel for encrypted-only items      | Shows: "Codex is reasoning, but the upstream Responses API exposed this reasoning block only as encrypted private reasoning. OmniRoute cannot recover the plaintext." | Shows: empty (until real text arrives)      |
| `gc/grok-4.6` reasoning panel for plaintext reasoning items | Shows: real reasoning                                                                                                                                                 | Shows: real reasoning (unchanged)           |
| Codex CLI reasoning panel for encrypted-only items          | Shows: same English placeholder                                                                                                                                       | Shows: same English placeholder (unchanged) |
| Any non-`gc/` model                                         | unchanged                                                                                                                                                             | unchanged                                   |

If you want the placeholder back for some reason (e.g. you are
debugging grok-cli behavior and want to see that reasoning is
happening), you can downgrade to a previous version of OmniRoute. The
fix does not introduce a flag to re-enable the placeholder because
the user reported it as a bug, not a feature.

---

## What did NOT change

- **No new provider config required.** The fix is fully
  automatic — grok-cli connections just work better with `gc/grok-4.6`
  after the update.
- **No change to Codex / OpenAI / Anthropic / Gemini / etc.** Only the
  grok-cli provider is touched, and only for grok-4.5 / grok-4.6 at
  high reasoning effort.
- **No change to the upstream Grok Build API contract.** The
  `reasoning.encrypted_content` blob still round-trips to subsequent
  requests (this was a hard constraint — issue #7176).
- **No change to Codex CLI behavior.** The Responses-API pipe still
  carries the placeholder for encrypted-only items so the Codex CLI
  reasoning panel still shows the placeholder. This is intentional:
  the user is on opencode, not Codex CLI.
- **No change to the `getVisibleResponsesReasoningSummaryText` public
  API.** Any external code importing this helper still receives the
  placeholder. A new helper `getClientVisibleResponsesReasoningSummaryText`
  was added with a more explicit signature; the old one is preserved
  for backwards compatibility.

---

## How to verify the fix locally

The fix ships with a self-contained test suite under
`tests/repro/grok-4.6-reasoning/`. To run it:

```bash
node --import tsx/esm --test tests/repro/grok-4.6-reasoning/*.test.ts
```

You should see 23 tests pass. If any of them fail, the fix is
incomplete and the change should not be merged.

To also run the broader grok-cli and stream-readiness regression suites:

```bash
node --import tsx/esm --test tests/unit/grok-cli-*.test.ts
node --import tsx/esm --test tests/unit/stream-readiness*.test.ts
node --import tsx/esm --test tests/unit/response-openai-responses-purehelpers-split.test.ts
```

All should pass.

---

## FAQ

### Q: Will the readiness window grow even further if the model keeps

improving its reasoning time?

A: Only if a future operator explicitly raises
`STREAM_READINESS_TIMEOUT_MS` or `STREAM_READINESS_MAX_TIMEOUT_MS`. The
+30s bump is hard-coded in the policy. If real-world data shows the
110s window is still too tight (e.g. grok-4.7 at high effort needs 200s),
the bump can be increased in one place.

### Q: Does this affect Codex / GPT-5.x behavior?

A: No. The new `grok_cli_grok_4_x_high_reasoning` bucket is
independent of the `codex_gpt_5_5_high_reasoning` bucket. They share
the same +30s bump value but fire on disjoint predicates.

### Q: I want to keep the placeholder showing in my chat client. How?

A: You can't through OmniRoute's public configuration — the fix is
deliberately one-way (the placeholder is suppressed for chat
completions clients because the user reported it as a bug). If you
have a chat client that needs the placeholder as a signal that
reasoning happened, build a custom executor that calls
`getVisibleResponsesReasoningSummaryText(item)` directly. The legacy
helper is still exported.

### Q: Did you change the request body that gets sent to Grok Build?

A: No. The Grok CLI executor (`open-sse/executors/grok-cli.ts`) is
unchanged. The same `include: ["reasoning.encrypted_content"]`,
`reasoning: { effort: "high" }`, `store: false` body is sent. Only
the response handling on the OmniRoute side changed.

### Q: What about grok-4.20-0309-reasoning (other grok-4.x variants)?

A: The predicate matches `^grok-4\.[56]` — so only `grok-4.5` and
`grok-4.6` get the bump. If you regularly use `grok-4.20-0309-reasoning`
or another grok-4 variant at high effort and see similar timeouts,
please open an issue with a reproduction trace and the predicate can
be widened to match.

### Q: Will opencode ever show the placeholder text again?

A: Only if (a) you downgrade OmniRoute, or (b) a future feature
intentionally reintroduces it (we have no plans to). The placeholder
existed to satisfy issue #7095, but the user's report (this fix) is
clear that they prefer no reasoning text at all over a confusing
English sentence.

### Q: What about non-Grok providers that also expose encrypted-only

reasoning items (e.g. opencode-go / opencode-zen)?

A: The same root cause COULD affect any provider that targets
`openai-responses` and returns encrypted-only reasoning items. The
fix's second half (the new `getClientVisibleResponsesReasoningSummaryText`
helper) is a generic improvement — any provider that uses the
chat-completions translator on top of the Responses pipe will benefit
from the suppressed placeholder. We have not yet wired it into every
provider path because:

1. grok-cli is the only one the user has reported the bug for.
2. Other provider paths may have their own reasoning handling
   (e.g. `OpencodeExecutor` strips `client_metadata` and uses a Go
   upstream that has its own reasoning rendering).

If you observe the same issue on a non-grok provider, please open a
follow-up issue with a trace and the fix can be applied identically
in one line per affected path.

---

## Rollback plan

The fix is fully additive — every new piece of code is gated by
explicit predicates. To roll back the change without reverting the
commit, simply:

1. **Roll back Fix #1 (readiness policy):** delete the
   `grokCliHighReasoning` block in `open-sse/utils/streamReadinessPolicy.ts`.
   Behavior returns to "no adaptive bump for grok-cli" (the bug).

2. **Roll back Fix #2 (encrypted placeholder):** in
   `open-sse/translator/response/openai-responses.ts:1166-1169`,
   change `getClientVisibleResponsesReasoningSummaryText(item, state.clientFormat)`
   back to `getVisibleResponsesReasoningSummaryText(item)`. Behavior
   returns to "leak the placeholder to chat-completions clients" (the bug).

Either rollback can be done in one line and does not require touching
the new tests (the new tests pin the FIXED behavior — failing tests
after a rollback would correctly indicate the regression has been
re-introduced).
