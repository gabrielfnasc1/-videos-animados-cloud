import test from "node:test";
import assert from "node:assert/strict";
import { validateRenderRequest } from "../src/job.mjs";

const approved = { scriptApproved: true, storyboardApproved: true, durationSeconds: 20, title: "Lançamento", subtitle: "Uma nova história." };

test("accepts an approved render request", () => {
  const result = validateRenderRequest(approved);
  assert.equal(result.width, 1080);
  assert.equal(result.height, 1920);
  assert.equal(result.fps, 30);
});

test("blocks rendering until script and storyboard are approved", () => {
  assert.throws(() => validateRenderRequest({ ...approved, scriptApproved: false }), /precisam estar aprovados/);
});

test("rejects duration outside supported range", () => {
  assert.throws(() => validateRenderRequest({ ...approved, durationSeconds: 120 }), /5 e 90/);
});

test("rejects oversized titles", () => {
  assert.throws(() => validateRenderRequest({ ...approved, title: "x".repeat(101) }), /Título inválido/);
});
