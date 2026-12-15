#!/usr/bin/env node
"use strict";
// Checks one paste-ready prompt: length, reference handles, timing, speech, leftovers.
// Local only. No network, no uploads, no generation. It cannot judge quality.
const fs = require("node:fs");
const path = require("node:path");

const LIMITS = path.join(__dirname, "..", "models", "limits.json");
const KINDS = { image: "images", video: "videos", audio: "audio" };
const CJK = /[぀-ヿ㐀-鿿가-힯]/g;

function loadModels() {
  return JSON.parse(fs.readFileSync(LIMITS, "utf8")).models;
}

// Rough only: about 4 Latin characters per token, about 1 CJK character per token.
function estimateTokens(text) {
  const cjk = (text.match(CJK) || []).length;
  return Math.ceil(cjk + (text.length - cjk) / 4);
}

function findHandles(text) {
  const found = { image: new Set(), video: new Set(), audio: new Set() };
  const names = { image: "image", video: "video", audio: "audio", "图片": "image", "视频": "video", "音频": "audio" };
  const re = /(image|video|audio|图片|视频|音频)[ _]?(\d{1,2})(?![\d.]*\s?(?:s\b|sec))/gi;
  for (const m of text.matchAll(re)) found[names[m[1].toLowerCase()]].add(Number(m[2]));
  return found;
}

function findRanges(text) {
  const re = /(\d+(?:\.\d+)?)\s*(?:s|sec|seconds)?\s*[-–—]\s*(\d+(?:\.\d+)?)\s*(?:s\b|sec\b|seconds\b)/gi;
  return [...text.matchAll(re)].map(m => ({ start: Number(m[1]), end: Number(m[2]), raw: m[0] }));
}

function findShotLengths(text) {
  const re = /shot\s*\d+\s*[(\[|,:-]*\s*(\d+(?:\.\d+)?)\s*(?:s|sec|seconds)\b(?!\s*[-–—]\s*\d)/gi;
  return [...text.matchAll(re)].map(m => Number(m[1]));
}

function findSpeech(text) {
  return [...text.matchAll(/"([^"\n]{2,})"|“([^”\n]{2,})”|「([^」\n]{2,})」/g)].map(m => m[1] || m[2] || m[3]);
}

// Conversational pace: about 2.5 English words or 6 Japanese/Chinese/Korean characters per second.
function speechSeconds(line) {
  const cjk = (line.match(CJK) || []).length;
  const words = line.replace(CJK, " ").split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;
  return cjk / 6 + words / 2.5;
}

function checkPrompt(text, opts = {}) {
  const issues = [];
  const add = (level, code, message) => issues.push({ level, code, message });
  const model = opts.model ? loadModels()[opts.model] : undefined;
  if (opts.model && !model) add("error", "UNKNOWN_MODEL", `No entry for "${opts.model}" in models/limits.json. Known: ${Object.keys(loadModels()).join(", ")}.`);

  const chars = text.length;
  const tokens = estimateTokens(text);
  const caps = [opts.limit, model && model.max_prompt_chars].filter(n => Number.isFinite(n) && n > 0);
  const cap = caps.length ? Math.min(...caps) : null;
  if (!text.trim()) add("error", "EMPTY", "The prompt is empty.");
  if (cap && chars > cap) {
    const tail = text.slice(cap).trim().slice(0, 80);
    const how = model && model.overflow === "truncated" ? "This model cuts the rest off without warning. " : "";
    add("error", "TOO_LONG", `${chars} characters, limit ${cap}. ${how}Lost text starts: "${tail}"`);
  } else if (cap && chars > cap * 0.95) add("warning", "NEAR_LIMIT", `${chars} of ${cap} characters. Hosts may count differently.`);
  const nonEnglish = model && model.max_prompt_chars_non_english;
  if (nonEnglish) {
    // Kling counts English and other-language text against separate limits: E/maxE + N/maxN must stay within 1.
    const other = [...text].filter(c => c.codePointAt(0) > 0x24f).length;
    const share = (chars - other) / model.max_prompt_chars + other / nonEnglish;
    if (other && share > 1) add("error", "TOO_LONG_MIXED", `${other} non-English characters use up the limit faster: this prompt is at ${Math.round(share * 100)}% of capacity.`);
  }
  if (!cap && !(model && model.max_prompt_tokens)) add("info", "NO_LIMIT", "No length limit known for this model or host. Check the counter in the tool.");
  if (!cap && model && model.max_prompt_tokens) add("info", "TOKEN_ESTIMATE", `About ${tokens} tokens of ${model.max_prompt_tokens} (estimate; the model counts tokens, not characters).`);
  if (model && model.max_prompt_tokens && tokens > model.max_prompt_tokens * 0.9) add("warning", "TOKENS", `Roughly ${tokens} tokens, limit ${model.max_prompt_tokens}. This is an estimate.`);
  if (model && model.advised_words) {
    const words = text.split(/\s+/).filter(Boolean).length;
    if (words > model.advised_words) add("warning", "LONGER_THAN_ADVISED", `${words} words. The vendor advises at most ${model.advised_words}; detail past that may be ignored.`);
  }

  const left = text.match(/\{\{[^}]+\}\}|\[(?:INSERT|handle|subject|design|place|line|image \d+|video \d+|audio \d+)[^\]]*\]|<YOUR_[^>]+>|\[AS ABOVE\]|\bTODO\b/gi);
  if (left) add("error", "PLACEHOLDER", `Unfilled placeholder: ${[...new Set(left)].join(", ")}`);

  const handles = findHandles(text);
  for (const [kind, flag] of Object.entries(KINDS)) {
    const used = [...handles[kind]].sort((a, b) => a - b);
    const given = opts[flag];
    if (Number.isFinite(given)) {
      for (const n of used) if (n < 1 || n > given) add("error", "HANDLE_MISSING", `The prompt uses ${kind} ${n}, but ${given} ${flag} will be attached.`);
      for (let n = 1; n <= given; n++) if (!handles[kind].has(n)) add("warning", "HANDLE_UNUSED", `${kind} ${n} is attached but never mentioned.`);
      const max = model && model["max_" + flag];
      if (Number.isFinite(max) && given > max) add("error", "TOO_MANY_REFS", `${given} ${flag}, limit ${max}.`);
    } else if (used.length) add("info", "HANDLES_FOUND", `Uses ${kind} ${used.join(", ")}. Pass --${flag} to check them.`);
  }

  const seconds = opts.seconds;
  if (model && Number.isFinite(seconds)) {
    if (model.max_seconds && seconds > model.max_seconds) add("error", "CLIP_TOO_LONG", `${seconds} s, limit ${model.max_seconds} s. Split into separate clips.`);
    if (model.min_seconds && seconds < model.min_seconds) add("error", "CLIP_TOO_SHORT", `${seconds} s, minimum ${model.min_seconds} s.`);
  }
  const ranges = findRanges(text);
  ranges.forEach((r, i) => {
    if (r.end <= r.start) add("error", "TIME_ORDER", `"${r.raw}" does not move forward.`);
    if (Number.isFinite(seconds) && r.end > seconds + 0.001) add("error", "TIME_OUTSIDE", `"${r.raw}" runs past ${seconds} s.`);
    if (i && Math.abs(r.start - ranges[i - 1].end) > 0.001) add("warning", "TIME_GAP", `"${r.raw}" does not start where "${ranges[i - 1].raw}" ends.`);
  });
  if (ranges.length > 1 && Number.isFinite(seconds) && ranges[ranges.length - 1].end < seconds - 0.001) add("warning", "TIME_SHORT", `Timed shots stop at ${ranges[ranges.length - 1].end} s of ${seconds} s.`);
  const lengths = ranges.length ? [] : findShotLengths(text);
  if (lengths.length > 1 && Number.isFinite(seconds)) {
    const sum = lengths.reduce((a, b) => a + b, 0);
    if (Math.abs(sum - seconds) > 0.001) add("warning", "SHOT_SUM", `Shots add up to ${sum} s, clip is ${seconds} s.`);
  }

  const speech = Math.round(findSpeech(text).reduce((a, l) => a + speechSeconds(l), 0) * 10) / 10;
  if (Number.isFinite(seconds) && speech > seconds * 0.9) add("warning", "SPEECH_FIT", `Quoted text takes about ${speech} s to say in a ${seconds} s clip. Ignore this if some of it is on-screen text.`);

  const empty = text.match(/\b(masterpiece|award[- ]winning|best quality|ultra[- ]?detailed|hyper[- ]?realistic|8k|epic)\b/gi);
  if (empty) add("info", "EMPTY_WORDS", `Says little to a model: ${[...new Set(empty.map(w => w.toLowerCase()))].join(", ")}. Replace with something visible.`);

  return { chars, estimated_tokens: tokens, limit: cap, speech_seconds_estimate: speech, issues };
}

module.exports = { checkPrompt, estimateTokens, findHandles, findRanges, speechSeconds, loadModels };

if (require.main === module) {
  const usage = "Usage: node scripts/check-prompt.cjs prompt.txt [--model id] [--limit n] [--images n] [--videos n] [--audio n] [--seconds n]";
  const opts = {};
  let file, bad = false;
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--model") opts.model = args[++i];
    else if (["--limit", "--images", "--videos", "--audio", "--seconds"].includes(a)) {
      const n = Number(args[++i]);
      if (!Number.isFinite(n) || n < 0) bad = true;
      opts[a.slice(2)] = n;
    } else if (a.startsWith("--") || file) bad = true;
    else file = a;
  }
  if (!file || bad) { console.error(usage); process.exitCode = 2; }
  else try {
    const text = fs.readFileSync(file, "utf8").replace(/^﻿/, "").replace(/\r\n/g, "\n").replace(/\n+$/, "");
    const r = checkPrompt(text, opts);
    console.log(JSON.stringify(r, null, 2));
    process.exitCode = r.issues.some(x => x.level === "error") ? 1 : 0;
  } catch (e) { console.error("Cannot check prompt:", e.message); process.exitCode = 2; }
}
