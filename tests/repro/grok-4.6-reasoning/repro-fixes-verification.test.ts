/**
 * Reproduction Test #3: Fix verification for gc/grok-4.6 issues
 *
 * This test runs AFTER the fixes to verify:
 * 1. `resolveStreamReadinessTimeout` now bumps the readiness budget for
 *    `grok-cli + grok-4.6 + reasoning.effort: high` (was 80s, should now be
 *    110s with the +30s grok_cli_grok_4_x_high_reasoning bucket).
 * 2. `getClientVisibleResponsesReasoningSummaryText(item, "openai")` returns
 *    empty for encrypted-only reasoning items (was the long English
 *    placeholder text — the #gc/grok-4.6 user-visible leak).
 * 3. `getClientVisibleResponsesReasoningSummaryText(item, "openai-responses")`
 *    still returns the long placeholder for Codex CLI backwards compat.
 * 4. Plaintext reasoning summary is preserved across both formats.
 * 5. Non-reasoning / empty items return empty in both formats.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { resolveStreamReadinessTimeout } from "../../../open-sse/utils/streamReadinessPolicy.ts";
import {
  getVisibleResponsesReasoningSummaryText,
  getClientVisibleResponsesReasoningSummaryText,
} from "../../../open-sse/translator/response/openai-responses/pureHelpers.ts";

const ENCRYPTED_PLACEHOLDER_FRAGMENT =
  "Codex is reasoning, but the upstream Responses API exposed this reasoning block only as encrypted private reasoning";

// ─── FIX #1: readiness budget for grok-cli grok-4.x high reasoning ─────

test("grok-cli grok-4.6 high effort now gets the +30s adaptive bump", () => {
  const policy = resolveStreamReadinessTimeout({
    baseTimeoutMs: 80_000,
    provider: "grok-cli",
    model: "grok-4.6",
    body: {
      model: "grok-4.6",
      reasoning: { effort: "high" },
      input: [{ type: "message", role: "user", content: "hi" }],
    },
    maxTimeoutMs: 180_000,
  });
  assert.equal(policy.timeoutMs, 110_000, "+30s bump for grok-cli grok-4.6 high");
  assert.ok(
    policy.reasons.includes("grok_cli_grok_4_x_high_reasoning"),
    `reasons should include the grok-cli bucket, got: ${policy.reasons.join(",")}`
  );
});

test("grok-cli grok-4.5 high effort gets the same +30s bump", () => {
  const policy = resolveStreamReadinessTimeout({
    baseTimeoutMs: 80_000,
    provider: "grok-cli",
    model: "grok-4.5",
    body: {
      reasoning: { effort: "high" },
    },
    maxTimeoutMs: 180_000,
  });
  assert.equal(policy.timeoutMs, 110_000);
  assert.ok(policy.reasons.includes("grok_cli_grok_4_x_high_reasoning"));
});

test("grok-cli grok-composer does NOT get the bump (not a 4.5/4.6 model)", () => {
  const policy = resolveStreamReadinessTimeout({
    baseTimeoutMs: 80_000,
    provider: "grok-cli",
    model: "grok-composer-2.5-fast",
    body: {
      reasoning: { effort: "high" },
    },
    maxTimeoutMs: 180_000,
  });
  assert.equal(policy.timeoutMs, 80_000, "no bump for composer");
  assert.ok(!policy.reasons.includes("grok_cli_grok_4_x_high_reasoning"));
});

test("grok-cli grok-4.6 medium effort does NOT get the bump", () => {
  const policy = resolveStreamReadinessTimeout({
    baseTimeoutMs: 80_000,
    provider: "grok-cli",
    model: "grok-4.6",
    body: {
      reasoning: { effort: "medium" },
    },
    maxTimeoutMs: 180_000,
  });
  assert.equal(policy.timeoutMs, 80_000, "no bump for medium effort");
  assert.ok(!policy.reasons.includes("grok_cli_grok_4_x_high_reasoning"));
});

test("xai provider grok-4.6 high effort does NOT get the bump (provider is not grok-cli)", () => {
  // The xai provider uses different wiring and has its own readiness profile;
  // the grok-cli bucket must NOT be applied to it.
  const policy = resolveStreamReadinessTimeout({
    baseTimeoutMs: 80_000,
    provider: "xai",
    model: "grok-4.6",
    body: {
      reasoning: { effort: "high" },
    },
    maxTimeoutMs: 180_000,
  });
  assert.equal(policy.timeoutMs, 80_000, "no bump for xai provider");
  assert.ok(!policy.reasons.includes("grok_cli_grok_4_x_high_reasoning"));
});

test("the +30s bump respects maxTimeoutMs", () => {
  const policy = resolveStreamReadinessTimeout({
    baseTimeoutMs: 80_000,
    provider: "grok-cli",
    model: "grok-4.6",
    body: { reasoning: { effort: "high" } },
    maxTimeoutMs: 105_000,
  });
  assert.equal(policy.timeoutMs, 105_000, "clamped to maxTimeoutMs=105000");
});

// ─── FIX #2: encrypted-only placeholder suppressed for chat-completions ─

test("chat-completions client receives empty text for encrypted-only reasoning", () => {
  const item = {
    type: "reasoning",
    id: "rs_abc",
    encrypted_content: "BASE64_PAYLOAD",
  };
  const summary = getClientVisibleResponsesReasoningSummaryText(item, "openai");
  assert.equal(summary, "", "opencode receives no reasoning text for encrypted-only items");
});

test("responses client still receives the placeholder (backwards compat)", () => {
  const item = {
    type: "reasoning",
    id: "rs_abc",
    encrypted_content: "BASE64_PAYLOAD",
  };
  const summary = getClientVisibleResponsesReasoningSummaryText(item, "openai-responses");
  assert.ok(
    summary && summary.includes(ENCRYPTED_PLACEHOLDER_FRAGMENT),
    `expected placeholder for responses client, got: ${summary}`
  );
});

test("plaintext reasoning summary is preserved for chat-completions client", () => {
  const item = {
    type: "reasoning",
    id: "rs_abc",
    summary: [{ type: "summary_text", text: "Hello, I am thinking." }],
  };
  const summary = getClientVisibleResponsesReasoningSummaryText(item, "openai");
  assert.equal(summary, "Hello, I am thinking.");
});

test("plaintext reasoning summary is preserved for responses client", () => {
  const item = {
    type: "reasoning",
    id: "rs_abc",
    summary: [{ type: "summary_text", text: "Hello, I am thinking." }],
  };
  const summary = getClientVisibleResponsesReasoningSummaryText(item, "openai-responses");
  assert.equal(summary, "Hello, I am thinking.");
});

test("empty reasoning item yields empty summary in both formats", () => {
  const item = { type: "reasoning", id: "rs_abc" };
  assert.equal(getClientVisibleResponsesReasoningSummaryText(item, "openai"), "");
  assert.equal(getClientVisibleResponsesReasoningSummaryText(item, "openai-responses"), "");
});

test("non-reasoning item yields empty summary in both formats", () => {
  const item = { type: "message", id: "msg_1", content: "hi" };
  assert.equal(getClientVisibleResponsesReasoningSummaryText(item, "openai"), "");
  assert.equal(getClientVisibleResponsesReasoningSummaryText(item, "openai-responses"), "");
});

test("encrypted reasoning item with empty encrypted_content is empty in both formats", () => {
  const item = { type: "reasoning", id: "rs_abc", encrypted_content: "" };
  assert.equal(getClientVisibleResponsesReasoningSummaryText(item, "openai"), "");
  assert.equal(getClientVisibleResponsesReasoningSummaryText(item, "openai-responses"), "");
});

test("legacy getVisibleResponsesReasoningSummaryText still returns the placeholder for encrypted items", () => {
  // Backwards compat: the original helper must keep its behavior so existing
  // tests and call sites do not change shape.
  const item = {
    type: "reasoning",
    id: "rs_abc",
    encrypted_content: "BASE64_PAYLOAD",
  };
  const summary = getVisibleResponsesReasoningSummaryText(item);
  assert.ok(
    summary && summary.includes(ENCRYPTED_PLACEHOLDER_FRAGMENT),
    "legacy helper still emits placeholder for encrypted-only items"
  );
});
