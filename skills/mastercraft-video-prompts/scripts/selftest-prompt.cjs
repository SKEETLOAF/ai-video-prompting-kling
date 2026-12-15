"use strict";
// Regression checks for check-prompt.cjs. Run: node scripts/selftest-prompt.cjs
const assert = require("node:assert/strict");
const { checkPrompt, findHandles, speechSeconds, loadModels } = require("./check-prompt.cjs");
const has = (r, code) => r.issues.some(i => i.code === code);
let n = 0;
const t = (name, fn) => { fn(); n++; };

t("every model entry is well formed", () => {
  for (const [id, m] of Object.entries(loadModels())) {
    assert.ok(m.name, id);
    for (const k of ["max_prompt_chars", "max_prompt_tokens", "min_seconds", "max_seconds", "max_images", "max_videos", "max_audio", "advised_words"])
      if (m[k] !== undefined) assert.ok(Number.isFinite(m[k]) && m[k] >= 0, `${id}.${k}`);
    if (m.min_seconds && m.max_seconds) assert.ok(m.min_seconds <= m.max_seconds, id);
  }
});
t("higgsfield limit is 20,000", () => {
  assert.ok(!has(checkPrompt("a".repeat(20000), { model: "higgsfield-happywan" }), "TOO_LONG"));
  assert.ok(has(checkPrompt("a".repeat(20001), { model: "higgsfield-happywan" }), "TOO_LONG"));
});
t("smaller of host and model limit wins", () => {
  assert.ok(has(checkPrompt("a".repeat(1500), { model: "happywan", limit: 1000 }), "TOO_LONG"));
});
t("runway's 1,000 limit", () => assert.ok(has(checkPrompt("a".repeat(1001), { model: "runway-gen-4.5" }), "TOO_LONG")));
t("unknown model is an error", () => assert.ok(has(checkPrompt("x", { model: "nope" }), "UNKNOWN_MODEL")));
t("no limit known is only info", () => {
  const r = checkPrompt("A cat walks.", {});
  assert.ok(has(r, "NO_LIMIT") && !r.issues.some(i => i.level === "error"));
});
t("kling mixed-language limit", () => {
  assert.ok(has(checkPrompt("猫".repeat(12000), { model: "kling-4.0" }), "TOO_LONG_MIXED"));
  assert.ok(!has(checkPrompt("猫".repeat(5000), { model: "kling-4.0" }), "TOO_LONG_MIXED"));
});
t("handle forms are recognised", () => {
  const h = findHandles("@image1 and Image 2, @Video 1, 图片3, audio_2");
  assert.deepEqual([...h.image].sort(), [1, 2, 3]);
  assert.deepEqual([...h.video], [1]);
  assert.deepEqual([...h.audio], [2]);
});
t("a time range is not a handle", () => assert.equal(findHandles("Shot 1 (0-4s): video 2s long").video.size, 0));
t("handle beyond attached count", () => assert.ok(has(checkPrompt("@image3 is the set.", { images: 2 }), "HANDLE_MISSING")));
t("attached but unused", () => assert.ok(has(checkPrompt("@image1 is Mira.", { images: 2 }), "HANDLE_UNUSED")));
t("too many references for model", () => assert.ok(has(checkPrompt("Image 1. Image 2. Image 3. Image 4.", { model: "veo-3.1", images: 4 }), "TOO_MANY_REFS")));
t("clip longer than model allows", () => assert.ok(has(checkPrompt("A shot.", { model: "kling-3.0", seconds: 20 }), "CLIP_TOO_LONG")));
t("contiguous shots pass", () => {
  const r = checkPrompt("Shot 1 (0-4s): A. Shot 2 (4-7s): B. Shot 3 (7-10s): C.", { seconds: 10 });
  assert.ok(!has(r, "TIME_GAP") && !has(r, "TIME_OUTSIDE") && !has(r, "TIME_SHORT"));
});
t("gap and overrun caught", () => {
  const r = checkPrompt("Shot 1 (0-4s): A. Shot 2 (5-12s): B.", { seconds: 10 });
  assert.ok(has(r, "TIME_GAP") && has(r, "TIME_OUTSIDE"));
});
t("shot lengths must sum", () => assert.ok(has(checkPrompt("Shot 1 (3s): A. Shot 2 (4s): B.", { seconds: 10 }), "SHOT_SUM")));
t("speech too long for clip", () => {
  const line = '"' + "word ".repeat(30).trim() + '"';
  assert.ok(has(checkPrompt(`Mira says ${line}`, { seconds: 5 }), "SPEECH_FIT"));
});
t("japanese speech timing", () => assert.ok(speechSeconds("もう、誰にも奪わせない") > 1.5));
t("placeholders caught", () => assert.ok(has(checkPrompt("[handle] is Mira. {{style}}", {}), "PLACEHOLDER")));
t("empty words flagged as info only", () => {
  const r = checkPrompt("Epic cinematic 8K masterpiece of a dog.", {});
  assert.ok(has(r, "EMPTY_WORDS") && !r.issues.some(i => i.level === "error"));
});
t("vendor word advice", () => assert.ok(has(checkPrompt("w ".repeat(1200), { model: "seedance-2.5" }), "LONGER_THAN_ADVISED")));
t("token-limited model reports tokens, not missing limit", () => {
  const r = checkPrompt("A knight swings.", { model: "veo-3.1" });
  assert.ok(has(r, "TOKEN_ESTIMATE") && !has(r, "NO_LIMIT"));
});
console.log(`${n} prompt-checker tests passed.`);
