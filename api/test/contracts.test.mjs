import test from "node:test";
import assert from "node:assert/strict";
import { validateVideoJob } from "../src/contracts.mjs";
const job = { id: "job_001", title: "Demo", format: "vertical_9_16", durationSeconds: 30, scriptApproved: true, storyboardApproved: true };
test("accepts approved vertical job", () => assert.equal(validateVideoJob(job).id, "job_001"));
test("requires both approvals", () => assert.throws(() => validateVideoJob({ ...job, storyboardApproved: false }), /approval/));
test("rejects unsupported format", () => assert.throws(() => validateVideoJob({ ...job, format: "landscape" }), /vertical_9_16/));
test("rejects invalid duration", () => assert.throws(() => validateVideoJob({ ...job, durationSeconds: 120 }), /5-90/));