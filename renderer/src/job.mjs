export function validateRenderRequest(request) {
  if (!request || typeof request !== "object" || Array.isArray(request)) throw new TypeError("Render request must be an object.");
  if (request.scriptApproved !== true || request.storyboardApproved !== true) throw new Error("Roteiro e storyboard precisam estar aprovados.");
  const durationSeconds = request.durationSeconds ?? 6;
  if (!Number.isInteger(durationSeconds) || durationSeconds < 5 || durationSeconds > 90) throw new RangeError("A duração deve ficar entre 5 e 90 segundos.");
  const title = request.title ?? "UMA IDEIA. UMA HISTÓRIA.";
  if (typeof title !== "string" || title.trim().length < 1 || title.length > 100) throw new TypeError("Título inválido.");
  const subtitle = request.subtitle ?? "Transforme informação em movimento.";
  if (typeof subtitle !== "string" || subtitle.length > 180) throw new TypeError("Subtítulo inválido.");
  return Object.freeze({ title: title.trim(), subtitle, durationSeconds, width: 1080, height: 1920, fps: 30 });
}
