/**
 * Reproduction Test #2: Encrypted-only reasoning placeholder leaks to chat stream
 *
 * When Grok Build emits a reasoning item whose only content is `encrypted_content`
 * (no plaintext summary), OmniRoute's translator synthesizes a placeholder text
 * and emits it as `reasoning_content` in the chat-completions stream:
 *
 *   "Codex is reasoning, but the upstream Responses API exposed this reasoning
 *    block only as encrypted private reasoning. OmniRoute cannot recover the plaintext."
 *
 * opencode reads `delta.reasoning_content` from chat-completions streams
 * (`interleaved: { field: "reasoning_content" }`) and renders it verbatim in its
 * reasoning panel. So the placeholder text becomes user-visible.
 *
 * The fix has two viable directions:
 *  - Suppress the placeholder when no plaintext reasoning is recoverable
 *    (preferred; cleaner UX, matches the design intent of #7095/#7176)
 *  - Replace the placeholder with a short, neutral marker that opencode can
 *    suppress internally
 *
 * This test asserts that the CURRENT translator behavior does emit the long
 * placeholder, and verifies that the public helper used to decide it is
 * reachable / unit-testable so a fix can be layered on top without changing
 * public exports.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { getVisibleResponsesReasoningSummaryText } from "../../../open-sse/translator/response/openai-responses/pureHelpers.ts";

const ENCRYPTED_PLACEHOLDER_FRAGMENT =
  "Codex is reasoning, but the upstream Responses API exposed this reasoning block only as encrypted private reasoning";

test("encrypted-only reasoning item yields the long placeholder", () => {
  const item = {
    type: "reasoning",
    id: "rs_abc",
    encrypted_content: "BASE64_PAYLOAD",
  };
  const summary = getVisibleResponsesReasoningSummaryText(item);
  assert.ok(
    summary && summary.includes(ENCRYPTED_PLACEHOLDER_FRAGMENT),
    `expected placeholder text, got: ${summary}`
  );
});

test("plaintext reasoning summary is returned unchanged", () => {
  const item = {
    type: "reasoning",
    id: "rs_abc",
    summary: [{ type: "summary_text", text: "Hello, I am thinking." }],
  };
  const summary = getVisibleResponsesReasoningSummaryText(item);
  assert.equal(summary, "Hello, I am thinking.");
});

test("empty reasoning item yields empty summary (no placeholder)", () => {
  const item = { type: "reasoning", id: "rs_abc" };
  const summary = getVisibleResponsesReasoningSummaryText(item);
  assert.equal(summary, "");
});

test("non-reasoning item yields empty summary", () => {
  const item = { type: "message", id: "msg_1", content: "hi" };
  const summary = getVisibleResponsesReasoningSummaryText(item);
  assert.equal(summary, "");
});

test("encrypted reasoning item with empty encrypted_content is treated as empty", () => {
  // Defensive: the placeholder must NOT be emitted when the upstream produced
  // no encrypted_content at all (e.g. an empty summary item). Some Codex
  // responses emit empty encrypted blobs in degenerate cases.
  const item = { type: "reasoning", id: "rs_abc", encrypted_content: "" };
  const summary = getVisibleResponsesReasoningSummaryText(item);
  assert.equal(summary, "");
});
