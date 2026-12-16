# Kling (Kuaishou)

## Versions
| Model | Length | Inputs | Prompt limit |
|---|---|---|---|
| 4.5 Preview | 3–45 s | Text, or first frame (+ optional last frame) | 52,000 English / 22,000 other-language characters (API); 16,000 tokens (MCP) |
| 4.0 | 3–30 s | Text; first/last frame plus up to 10 keyframes; Omni reference | 26,000 English / 11,000 other-language characters (API); manual also says 8,000 tokens |
| 4.0 Flash | 3–20 s, 720p | Text; first frame; Omni reference | As 4.0 |
| 3.0 / 3.0 Omni / 3.0 Turbo | 3–15 s | Multi-shot, elements, voice | 3,072 characters, 2,500 advised, 512 per shot; some hosts hold 2,500 |

Mixed-language prompts count against both limits together. 4.5 Preview has no references, elements or audio input. Over-length behaviour is not documented.

## Addressing references: it depends on where you are
- **Kling website and app:** type `@` and pick the asset, or use the Elements panel. Use what the picker inserts.
- **Kling API (3.0 Omni, 4.0):** `@` followed by the id you gave the asset, e.g. `@image_1` or `@Zhang`. Avoid ids that contain one another (`@Mia` and `@Mia2`).
- **Kling MCP connector, as in Claude:** `图片1`, `视频1`, `音频1` for inputs by slot number. Saved Elements are written `<<<id>>>` and also listed in the `elements` argument.
- **Other hosts:** follow the host. Some wrappers use `<<<image_1>>>`.

**4.0 Omni capacity:** 15 assets in total, of which up to 10 images, 5 videos (3–30 s, short edge at least 700 px), 7 elements and 3 audio or voice.

**Editing:** to edit a video rather than imitate it, start with "Edit @video_1." The word "reference" sends it to generation. Then say what changes and "Keep everything else unchanged."

## Prompt shape
For 4.0, Kling's own guide uses labelled sections in this order: style, characters (each asset's role), shots, camera, lighting, audio, constraints. Prose works equally well for single shots.

## Shots
- **4.0:** time ranges in the text: `00:00–00:03 | ...` or `Shot 1 — 0.00–4.00s`. For one take: "one continuous master shot with no visible cuts".
- **3.0:** native multi-shot, 1–6 shots whose durations add up to the total.
- Omni reference keeps smart multi-shot switched on, so a single take there needs the text instruction.

## Speech and sound
- Speech in double quotes, written in the spoken language.
- Audio can be native, the reference's original, or off.
- Voices: bind a saved voice to a character on Omni; a voice recording needs at least 3 s.
- No negative-prompt field. The prompt may include negatives; Kling itself recommends "no subtitles" and "no background music".

## Notes
- Billing for Omni is per second, and reference-video seconds count.
- 4.0 image-to-video: the first frame is the main driver; an empty prompt is allowed.

Sources: Kling API docs and 4.0 prompt guide (official); live Kling MCP model specification read 2026-12-15 (official); Replicate and Runway listings (host).

## Higgsfield-specific preflight (2026-12-15)
Higgsfield explicitly states that Kling 4.5 Preview accepts images only as optional start/end frames, with no independent References mode. Kling 4.0 offers separate image/video references, up to 30 s. Sources: https://higgsfield.ai/blog/kling-4-5-on-higgsfield and https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-kling. Do not label sheets as bound image_1 etc. in a 4.5 Frames-only prompt. Make a clean scene-specific first frame and optional compatible last frame using approved designs, or use 4.0 References in shorter joined clips. Endpoint conditioning does not guarantee mid-clip identity. The owner saw 22,000 characters for Kling on Higgsfield. No Higgsfield page states it, and it equals Kling 4.5's own API limit for non-English text, so the box is probably passing that through. Keep the 20,000 working ceiling as headroom unless the owner changes it. (Higgsfield's Kling 4.0 page mentions "up to 8,000 tokens".) Higgsfield allows an end frame alone, but Kling's own API requires a first frame whenever a last frame is used. Never infer reference binding from resemblance alone.
