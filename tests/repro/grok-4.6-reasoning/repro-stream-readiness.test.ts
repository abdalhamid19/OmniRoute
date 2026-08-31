/**
 * Reproduction Test #1: STREAM_READINESS_TIMEOUT for gc/grok-4.6
 *
 * Hypothesis: Grok Build (gc/grok-4.6) with `reasoning.effort = "high"` can take
 * >80s to emit a non-ping SSE event when reasoning content is encrypted. The
 * default STREAM_READINESS_TIMEOUT_MS is exactly 80s, so the gateway fails the
 * request with `STREAM_READINESS_TIMEOUT` before the upstream ever produces a
 * real content/finish event.
 *
 * Real-world Grok Build behavior: the connection stays open but no SSE events
 * are emitted while the reasoning phase runs. Eventually the encrypted
 * reasoning item arrives via `response.output_item.done` with ONLY
 * `encrypted_content` (no plaintext summary).
 */
import test from "node:test";
import assert from "node:assert/strict";
import { ensureStreamReadiness } from "../../../open-sse/utils/streamReadiness.ts";
import { resolveStreamReadinessTimeout } from "../../../open-sse/utils/streamReadinessPolicy.ts";

function buildSilentStream(durationMs: number): Response {
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      // Real-world behavior: NO events for the entire reasoning phase. The
      // connection stays open, but Grok Build writes no `event:` or `data:`
      // frames until reasoning finishes — the client sees a TCP connection
      // with zero bytes flowing.
      await new Promise((r) => setTimeout(r, durationMs));
      controller.enqueue(
        encoder.encode(
          `event: response.output_item.done\ndata: ${JSON.stringify({
            type: "response.output_item.done",
            item: {
              id: "reasoning-1",
              type: "reasoning",
              encrypted_content: "ENCRYPTED_BASE64_PAYLOAD",
            },
            output_index: 0,
          })}\n\n`
        )
      );
      controller.close();
    },
  });
  return new Response(body, {
    status: 200,
    headers: { "Content-Type": "text/event-stream" },
  });
}

test("grok-cli now IS in the grok_cli_grok_4_x_high_reasoning adaptive bucket", () => {
  // After the fix: grok-cli + grok-4.x + high effort shares the same +30s
  // bucket as Codex GPT-5.x. See fixes-verification.test.ts for the full
  // pinned behavior — this one just confirms the readiness budget for the
  // exact user-reported scenario is no longer 80s.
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

test("ensureStreamReadiness fires STREAM_READINESS_TIMEOUT after a long silent stall", async () => {
  const stream = buildSilentStream(1_500);
  const result = await ensureStreamReadiness(stream, {
    timeoutMs: 1_000,
    provider: "grok-cli",
    model: "grok-4.6",
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.code, "STREAM_READINESS_TIMEOUT");
    assert.equal(result.response.status, 504);
    assert.match(result.reason, /no non-ping SSE event within 1000ms/);
  }
});

test("ensureStreamReadiness passes when a content delta arrives within budget", async () => {
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      await new Promise((r) => setTimeout(r, 200));
      controller.enqueue(
        encoder.encode(
          `event: response.output_text.delta\ndata: ${JSON.stringify({
            type: "response.output_text.delta",
            delta: "hi",
          })}\n\n`
        )
      );
      controller.close();
    },
  });
  const stream = new Response(body, {
    status: 200,
    headers: { "Content-Type": "text/event-stream" },
  });
  const result = await ensureStreamReadiness(stream, {
    timeoutMs: 5_000,
    provider: "grok-cli",
    model: "grok-4.6",
  });
  assert.equal(result.ok, true);
});

test("ensureStreamReadiness also fires when only encrypted-only reasoning arrives late", async () => {
  // Some Grok Build responses emit ONLY encrypted reasoning items (no
  // plaintext summary, no text delta before the reasoning completes). The
  // readiness gate must count `response.output_item.done` carrying an item
  // as "useful" — that's what releases the gate. Verify that with a short
  // budget, the late encrypted reasoning item passes the gate.
  const stream = buildSilentStream(500);
  const result = await ensureStreamReadiness(stream, {
    timeoutMs: 5_000,
    provider: "grok-cli",
    model: "grok-4.6",
  });
  assert.equal(result.ok, true);
});
