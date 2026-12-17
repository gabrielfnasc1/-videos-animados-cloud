export function describeRenderer() {
  return { name: "videos-animados-renderer", status: "scaffold", target: { width: 1080, height: 1920, fps: 30, format: "mp4" }, approvalRequired: ["script", "storyboard"] };
}
if (import.meta.url === `file://${process.argv[1]}`) console.log(JSON.stringify(describeRenderer(), null, 2));