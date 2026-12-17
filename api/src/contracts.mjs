export const JOB_STATUSES = Object.freeze(["draft","script_pending_approval","storyboard_pending_approval","queued","rendering","completed","failed","cancelled"]);
export function validateVideoJob(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new TypeError("Job must be an object.");
  const { id, title, format, durationSeconds, scriptApproved, storyboardApproved } = input;
  if (typeof id !== "string" || !/^[a-zA-Z0-9_-]{3,80}$/.test(id)) throw new TypeError("Invalid job id.");
  if (typeof title !== "string" || title.trim().length < 1 || title.length > 160) throw new TypeError("Invalid title.");
  if (format !== "vertical_9_16") throw new TypeError("Only vertical_9_16 is supported.");
  if (!Number.isInteger(durationSeconds) || durationSeconds < 5 || durationSeconds > 90) throw new TypeError("Duration must be 5-90 seconds.");
  if (scriptApproved !== true || storyboardApproved !== true) throw new Error("Human approval of script and storyboard is required.");
  return Object.freeze({ id, title: title.trim(), format, durationSeconds, scriptApproved, storyboardApproved });
}